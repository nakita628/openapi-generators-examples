import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { SimilarCompanySearchSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    deprecated: false,
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  calls_per_month: Schema.optionalKey(Schema.String),
                  companies: Schema.optionalKey(Schema.Array(SimilarCompanySearchSchema)),
                  count_remaining: Schema.optionalKey(Schema.String),
                  renewal_date: Schema.optionalKey(Schema.String),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        terms: Schema.StructWithRest(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['terms'].every((key) => key in input))),
        page: Schema.StructWithRest(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(Schema.makeFilter((input) => ['page'].every((key) => key in input)))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
