import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { RevisionsDeleteModel } from './model'

export const revisionsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/revisions.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: RevisionsDeleteModel.revisionsDeleteBody,
    response: {
      200: RevisionsDeleteModel.revisionsDeleteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: RevisionsDeleteModel.revisionsDeleteResponse429,
    },
    detail: {
      tags: ['Revisions'],
      summary: 'Delete a revision',
      description:
        'Delete a specific revision of a document. The latest revision of a document cannot be deleted.',
      operationId: 'revisionsDelete',
    },
  })
