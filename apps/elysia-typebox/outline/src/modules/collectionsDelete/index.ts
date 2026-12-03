import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { CollectionsDeleteModel } from './model'

export const collectionsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/collections.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsDeleteModel.collectionsDeleteBody,
    response: {
      200: CollectionsDeleteModel.collectionsDeleteResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsDeleteModel.collectionsDeleteResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Delete a collection',
      description:
        'Delete a collection and all of its documents. This action can’t be undone so please be careful.',
      operationId: 'collectionsDelete',
    },
  })
