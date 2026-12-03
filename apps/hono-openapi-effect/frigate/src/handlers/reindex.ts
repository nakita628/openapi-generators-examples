import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { GenericResponseSchema } from '../components'

export const reindexHandler = new Hono().put(
  '/reindex',
  describeRoute({
    tags: ['Classification'],
    summary: 'Reindex embeddings',
    description:
      '**Access:** Admin role required.\n\nReindexes the embeddings for all tracked objects.\n    Requires semantic search to be enabled in the configuration. Returns a success message or an error if semantic search is not enabled.',
    operationId: 'reindex_embeddings_reindex_put',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
          },
        },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
