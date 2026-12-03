import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, TopSearchesSchema } from '../components'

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

export const topSearchesHandler = new Hono().get(
  '/top_searches',
  describeRoute({
    description: 'Lists the 10 most searched terms.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TopSearchesSchema)) },
        },
        description: 'OK',
      },
      '5XX': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Server error.',
      },
    },
    summary: 'Get list of the 10 most searched terms',
    tags: ['Autocomplete'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ locale: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
