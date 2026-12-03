import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SimilarCompanySearchSchema } from '../components'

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
    deprecated: false,
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  calls_per_month: Type.Optional(Type.String()),
                  companies: Type.Optional(Type.Array(SimilarCompanySearchSchema)),
                  count_remaining: Type.Optional(Type.String()),
                  renewal_date: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'A successful operation',
      },
      '400': {
        description:
          'Your request was not valid. Please refer to the API documentation https://api-specs.byautomata.io.',
      },
      '403': {
        description:
          'Invalid API Key. Please refer to the API documentation https://api-specs.byautomata.io.',
      },
      '501': {
        description:
          'There was a server error. Please try again later or contact support@byautomata.io',
      },
    },
    summary: 'Send search terms to receive the most relevant companies along with text snippets.',
    tags: ['search'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        terms: Type.Object({
          link: Type.Optional(
            Type.String({
              description:
                'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
            }),
          ),
          terms: Type.Unknown(),
        }),
        page: Type.Optional(
          Type.Object(
            {
              link: Type.Optional(
                Type.String({
                  description:
                    'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
                }),
              ),
              page: Type.Unknown(),
            },
            { default: '0' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
