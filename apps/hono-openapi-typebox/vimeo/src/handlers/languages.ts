import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { LanguageSchema } from '../components'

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

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    summary: 'Get all languages',
    description: 'This method returns all the video languages that Vimeo supports.',
    operationId: 'get_languages',
    tags: ['Videos\\Languages'],
    responses: {
      '200': {
        description: 'The languages were returned.',
        content: {
          'application/vnd.vimeo.language+json': {
            schema: resolver(toStandardSchemaV1(Type.Array(LanguageSchema))),
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.Literal('texttracks')) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
