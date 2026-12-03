import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const indexExistsHandler = new Hono().get(
  '/indexExists',
  describeRoute({
    tags: ['search'],
    operationId: 'indexExists',
    summary: 'Check if an index exists or not',
    description:
      "You can initialize an index with any name. The index is created on Algolia's servers when you add objects or set settings. To prevent accidentally creating new indices, or changing existing indices, you can use the exists method. The exists method returns a boolean that indicates whether an initialized index has been created.\n",
    responses: {
      '200': {
        description: 'Index exists.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
        },
      },
    },
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ indexName: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
