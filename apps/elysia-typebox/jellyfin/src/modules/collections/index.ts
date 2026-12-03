import { Elysia, t } from 'elysia'
import { CollectionCreationResultSchema } from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({ CollectionCreationResult: CollectionCreationResultSchema })
  .post('/Collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.CreateCollectionQuery,
    response: { 200: 'CollectionCreationResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Collection'],
      summary: 'Creates a new collection.',
      operationId: 'CreateCollection',
      security: [{ CustomAuthentication: ['CollectionManagement', 'DefaultAuthorization'] }],
    },
  })
  .post('/Collections/:collectionId/Items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.AddToCollectionParams,
    query: CollectionsModel.AddToCollectionQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Collection'],
      summary: 'Adds items to a collection.',
      operationId: 'AddToCollection',
      security: [{ CustomAuthentication: ['CollectionManagement', 'DefaultAuthorization'] }],
    },
  })
  .delete('/Collections/:collectionId/Items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.RemoveFromCollectionParams,
    query: CollectionsModel.RemoveFromCollectionQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Collection'],
      summary: 'Removes items from a collection.',
      operationId: 'RemoveFromCollection',
      security: [{ CustomAuthentication: ['CollectionManagement', 'DefaultAuthorization'] }],
    },
  })
