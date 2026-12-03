import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ArticleSchema } from '../components'

export const institutionsHandler = new Hono().get(
  '/institutions/:institution_string_id/articles/filter-by',
  describeRoute({
    description: 'Returns a list of articles belonging to the institution',
    operationId: 'institution_articles',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleSchema))),
          },
        },
        description: 'OK. An array of articles',
      },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Public Licenses',
    tags: ['institutions'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ institution_string_id: Schema.String })),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ resource_id: Schema.String, filename: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
