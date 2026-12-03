import { Elysia, t } from 'elysia'
import {
  CollectionSchema,
  CollectionFeaturedProductSchema,
  ListCollectionsResponseSchema,
} from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({
    Collection: CollectionSchema,
    CollectionFeaturedProduct: CollectionFeaturedProductSchema,
    ListCollectionsResponse: ListCollectionsResponseSchema,
  })
  .get('/:cssGroupId/collections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.contentCollectionsListParams,
    query: CollectionsModel.contentCollectionsListQuery,
    response: { 200: 'ListCollectionsResponse' },
    detail: {
      tags: ['collections'],
      description:
        'Lists the collections in your Merchant Center account. The response might contain fewer items than specified by page_size. Rely on next_page_token to determine if there are more items to be requested.',
      operationId: 'content.collections.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/collections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.contentCollectionsCreateParams,
    query: CollectionsModel.contentCollectionsCreateQuery,
    body: 'Collection',
    response: { 200: 'Collection' },
    detail: {
      tags: ['collections'],
      description:
        'Uploads a collection to your Merchant Center account. If a collection with the same collectionId already exists, this method updates that entry. In each update, the collection is completely replaced by the fields in the body of the update request.',
      operationId: 'content.collections.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/collections/:collectionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.contentCollectionsGetParams,
    query: CollectionsModel.contentCollectionsGetQuery,
    response: { 200: 'Collection' },
    detail: {
      tags: ['collections'],
      description: 'Retrieves a collection from your Merchant Center account.',
      operationId: 'content.collections.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:cssGroupId/collections/:collectionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.contentCollectionsDeleteParams,
    query: CollectionsModel.contentCollectionsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['collections'],
      description: 'Deletes a collection from your Merchant Center account.',
      operationId: 'content.collections.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
