import { Elysia } from 'elysia'
import { GenericResponseSchema } from '../../components/schemas'
import { ReindexModel } from './model'

export const reindex = new Elysia()
  .model({ GenericResponse: GenericResponseSchema })
  .put('/reindex', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GenericResponse' },
    detail: {
      tags: ['Classification'],
      summary: 'Reindex embeddings',
      description:
        '**Access:** Admin role required.\n\nReindexes the embeddings for all tracked objects.\n    Requires semantic search to be enabled in the configuration. Returns a success message or an error if semantic search is not enabled.',
      operationId: 'reindex_embeddings_reindex_put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
