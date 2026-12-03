import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { CollectionsMoveModel } from './model'

export const collectionsMove = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/collections.move', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsMoveModel.collectionsMoveBody,
    response: {
      200: CollectionsMoveModel.collectionsMoveResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsMoveModel.collectionsMoveResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Move a collection',
      description:
        'Move a collection to a new position in the sidebar. Collections are ordered using a fractional index; provide the new index to reposition the collection relative to its siblings.',
      operationId: 'collectionsMove',
    },
  })
