import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ColorSchema, ErrorSchema, PossibleListsSchema } from '../components'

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

export const namesHandler = new Hono().get(
  '/names/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  colors: Type.Optional(Type.Array(ColorSchema)),
                  paletteTitle: Type.Optional(Type.String()),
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
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ name: Type.String(), list: Type.Optional(PossibleListsSchema) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
