import { Elysia } from 'elysia'
import {
  CollectionSchema,
  MediaInfoSchema,
  MediaRequestSchema,
  MovieResultSchema,
  UserSchema,
} from '../../components/schemas'
import { CollectionModel } from './model'

export const collection = new Elysia()
  .model({
    Collection: CollectionSchema,
    MediaInfo: MediaInfoSchema,
    MediaRequest: MediaRequestSchema,
    MovieResult: MovieResultSchema,
    User: UserSchema,
  })
  .get('/collection/:collectionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionModel.getCollectionByCollectionIdParams,
    query: CollectionModel.getCollectionByCollectionIdQuery,
    response: { 200: 'Collection' },
    detail: {
      tags: ['collection'],
      summary: 'Get collection details',
      description: 'Returns full collection details in a JSON object.',
      operationId: 'getCollectionByCollectionId',
    },
  })
