import { Elysia } from 'elysia'
import {
  DatafeedStatusSchema,
  DatafeedStatusErrorSchema,
  DatafeedStatusExampleSchema,
  DatafeedstatusesCustomBatchRequestSchema,
  DatafeedstatusesCustomBatchRequestEntrySchema,
  DatafeedstatusesCustomBatchResponseSchema,
  DatafeedstatusesCustomBatchResponseEntrySchema,
  DatafeedstatusesListResponseSchema,
  ErrorSchema,
  ErrorsSchema,
} from '../../components/schemas'
import { DatafeedstatusesModel } from './model'

export const datafeedstatuses = new Elysia()
  .model({
    DatafeedStatus: DatafeedStatusSchema,
    DatafeedStatusError: DatafeedStatusErrorSchema,
    DatafeedStatusExample: DatafeedStatusExampleSchema,
    DatafeedstatusesCustomBatchRequest: DatafeedstatusesCustomBatchRequestSchema,
    DatafeedstatusesCustomBatchRequestEntry: DatafeedstatusesCustomBatchRequestEntrySchema,
    DatafeedstatusesCustomBatchResponse: DatafeedstatusesCustomBatchResponseSchema,
    DatafeedstatusesCustomBatchResponseEntry: DatafeedstatusesCustomBatchResponseEntrySchema,
    DatafeedstatusesListResponse: DatafeedstatusesListResponseSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
  })
  .post('/datafeedstatuses/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DatafeedstatusesModel.contentDatafeedstatusesCustombatchQuery,
    body: 'DatafeedstatusesCustomBatchRequest',
    response: { 200: 'DatafeedstatusesCustomBatchResponse' },
    detail: {
      tags: ['datafeedstatuses'],
      description: 'Gets multiple Merchant Center datafeed statuses in a single request.',
      operationId: 'content.datafeedstatuses.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/datafeedstatuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatafeedstatusesModel.contentDatafeedstatusesListParams,
    query: DatafeedstatusesModel.contentDatafeedstatusesListQuery,
    response: { 200: 'DatafeedstatusesListResponse' },
    detail: {
      tags: ['datafeedstatuses'],
      description: 'Lists the statuses of the datafeeds in your Merchant Center account.',
      operationId: 'content.datafeedstatuses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/datafeedstatuses/:datafeedId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatafeedstatusesModel.contentDatafeedstatusesGetParams,
    query: DatafeedstatusesModel.contentDatafeedstatusesGetQuery,
    response: { 200: 'DatafeedStatus' },
    detail: {
      tags: ['datafeedstatuses'],
      description: 'Retrieves the status of a datafeed from your Merchant Center account.',
      operationId: 'content.datafeedstatuses.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
