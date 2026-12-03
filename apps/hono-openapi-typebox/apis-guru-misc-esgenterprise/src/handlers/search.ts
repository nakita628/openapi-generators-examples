import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  company_name: Type.Optional(Type.String()),
                  environment_score: Type.Optional(Type.Number()),
                  governance_score: Type.Optional(Type.Number()),
                  last_processing_date: Type.Optional(Type.String({ format: 'date' })),
                  social_score: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
            ),
          },
        },
        description: 'An array of ESG Ratings',
        headers: { 'x-next': { description: 'ESG ratings', schema: { type: 'string' } } },
      },
    },
    security: [{ api_key: [] }],
    summary: 'List all company ESG Ratings',
    tags: ['rating'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ q: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
