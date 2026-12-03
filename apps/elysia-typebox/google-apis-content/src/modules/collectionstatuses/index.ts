import { Elysia } from 'elysia'
import {
  CollectionStatusSchema,
  CollectionStatusDestinationStatusSchema,
  CollectionStatusItemLevelIssueSchema,
  ListCollectionStatusesResponseSchema,
} from '../../components/schemas'
import { CollectionstatusesModel } from './model'

export const collectionstatuses = new Elysia()
  .model({
    CollectionStatus: CollectionStatusSchema,
    CollectionStatusDestinationStatus: CollectionStatusDestinationStatusSchema,
    CollectionStatusItemLevelIssue: CollectionStatusItemLevelIssueSchema,
    ListCollectionStatusesResponse: ListCollectionStatusesResponseSchema,
  })
  .get('/:cssGroupId/collectionstatuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionstatusesModel.contentCollectionstatusesListParams,
    query: CollectionstatusesModel.contentCollectionstatusesListQuery,
    response: { 200: 'ListCollectionStatusesResponse' },
    detail: {
      tags: ['collectionstatuses'],
      description: 'Lists the statuses of the collections in your Merchant Center account.',
      operationId: 'content.collectionstatuses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/collectionstatuses/:collectionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionstatusesModel.contentCollectionstatusesGetParams,
    query: CollectionstatusesModel.contentCollectionstatusesGetQuery,
    response: { 200: 'CollectionStatus' },
    detail: {
      tags: ['collectionstatuses'],
      description: 'Gets the status of a collection from your Merchant Center account.',
      operationId: 'content.collectionstatuses.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
