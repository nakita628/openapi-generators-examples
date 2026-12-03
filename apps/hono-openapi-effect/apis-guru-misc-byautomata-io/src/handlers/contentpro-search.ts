import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

export const contentproSearchHandler = new Hono().get(
  '/contentpro-search',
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
                  count_remaining: Schema.optionalKey(Schema.String),
                  data: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        article: Schema.optionalKey(ArticleSchema),
                        company: Schema.optionalKey(ContentProCompanySchema),
                        snippets: Schema.optionalKey(ContentProSnippetsSchema),
                      }),
                    ),
                  ),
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
    summary: 'Send search terms to receive the most relevant articles and companies.',
    tags: ['contentpro-search'],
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
