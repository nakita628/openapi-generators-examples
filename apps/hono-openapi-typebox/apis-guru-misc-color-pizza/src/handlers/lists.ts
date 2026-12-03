import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, ListDescriptionSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const listsHandler = new Hono().get(
  '/lists/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  listDescriptions: Type.Optional(
                    Type.Object({
                      basic: Type.Optional(ListDescriptionSchema),
                      bestOf: Type.Optional(ListDescriptionSchema),
                      chineseTraditional: Type.Optional(ListDescriptionSchema),
                      default: Type.Optional(ListDescriptionSchema),
                      french: Type.Optional(ListDescriptionSchema),
                      html: Type.Optional(ListDescriptionSchema),
                      japaneseTraditional: Type.Optional(ListDescriptionSchema),
                      leCorbusier: Type.Optional(ListDescriptionSchema),
                      nbsIscc: Type.Optional(ListDescriptionSchema),
                      ntc: Type.Optional(ListDescriptionSchema),
                      osxcrayons: Type.Optional(ListDescriptionSchema),
                      ral: Type.Optional(ListDescriptionSchema),
                      ridgway: Type.Optional(ListDescriptionSchema),
                      risograph: Type.Optional(ListDescriptionSchema),
                      sanzoWadaI: Type.Optional(ListDescriptionSchema),
                      thesaurus: Type.Optional(ListDescriptionSchema),
                      werner: Type.Optional(ListDescriptionSchema),
                      wikipedia: Type.Optional(ListDescriptionSchema),
                      windows: Type.Optional(ListDescriptionSchema),
                      x11: Type.Optional(ListDescriptionSchema),
                      xkcd: Type.Optional(ListDescriptionSchema),
                    }),
                  ),
                  localAvailableColorNameLists: Type.Optional(Type.Array(Type.String())),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'NOT FOUND',
      },
    },
    summary: 'Get all colors of the default color name list',
  }),
  (c) => { throw new Error('Not implemented') },
)
