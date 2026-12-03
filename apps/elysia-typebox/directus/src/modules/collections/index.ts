import { Elysia, t } from 'elysia'
import { CollectionsSchema, ErrorSchema } from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({ Collections: CollectionsSchema, Error: ErrorSchema })
  .get('/collections', () => { throw new Error('Not implemented') }, {
    response: {
      200: CollectionsModel.getCollectionsResponse200,
      401: CollectionsModel.getCollectionsResponse401,
      404: CollectionsModel.getCollectionsResponse404,
    },
    detail: {
      tags: ['Collections'],
      summary: 'List Collections',
      description: 'Returns a list of the collections available in the project.',
      operationId: 'getCollections',
    },
  })
  .post('/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.createCollectionBody,
    response: {
      200: CollectionsModel.createCollectionResponse200,
      401: CollectionsModel.createCollectionResponse401,
      404: CollectionsModel.createCollectionResponse404,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Create a Collection',
      description: 'Create a new collection in Directus.',
      operationId: 'createCollection',
    },
  })
  .get('/collections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.getCollectionParams,
    response: {
      200: CollectionsModel.getCollectionResponse200,
      401: CollectionsModel.getCollectionResponse401,
      404: CollectionsModel.getCollectionResponse404,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Retrieve a Collection',
      description: 'Retrieves the details of a single collection.',
      operationId: 'getCollection',
    },
  })
  .delete('/collections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.deleteCollectionParams,
    response: {
      200: t.Void(),
      401: CollectionsModel.deleteCollectionResponse401,
      404: CollectionsModel.deleteCollectionResponse404,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Delete a Collection',
      description:
        'Delete an existing collection. Warning: This will delete the whole collection, including the items within. Proceed with caution.',
      operationId: 'deleteCollection',
    },
  })
  .patch('/collections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.updateCollectionParams,
    body: CollectionsModel.updateCollectionBody,
    response: {
      200: CollectionsModel.updateCollectionResponse200,
      401: CollectionsModel.updateCollectionResponse401,
      404: CollectionsModel.updateCollectionResponse404,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Update a Collection',
      description: 'Update an existing collection.',
      operationId: 'updateCollection',
    },
  })
