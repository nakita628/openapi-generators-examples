import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ArticleSchema } from '../components'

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

export const institutionsHandler = new Hono().get(
  '/institutions/:institution_string_id/articles/filter-by',
  describeRoute({
    description: 'Returns a list of articles belonging to the institution',
    operationId: 'institution_articles',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ArticleSchema))) },
        },
        description: 'OK. An array of articles',
      },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Public Licenses',
    tags: ['institutions'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ institution_string_id: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ resource_id: Type.String(), filename: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
