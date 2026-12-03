import { Elysia, t } from 'elysia'
import {
  DatafeedSchema,
  DatafeedFetchScheduleSchema,
  DatafeedFormatSchema,
  DatafeedTargetSchema,
  DatafeedsCustomBatchRequestSchema,
  DatafeedsCustomBatchRequestEntrySchema,
  DatafeedsCustomBatchResponseSchema,
  DatafeedsCustomBatchResponseEntrySchema,
  DatafeedsFetchNowResponseSchema,
  DatafeedsListResponseSchema,
  ErrorSchema,
  ErrorsSchema,
} from '../../components/schemas'
import { DatafeedsModel } from './model'

export const datafeeds = new Elysia()
  .model({
    Datafeed: DatafeedSchema,
    DatafeedFetchSchedule: DatafeedFetchScheduleSchema,
    DatafeedFormat: DatafeedFormatSchema,
    DatafeedTarget: DatafeedTargetSchema,
    DatafeedsCustomBatchRequest: DatafeedsCustomBatchRequestSchema,
    DatafeedsCustomBatchRequestEntry: DatafeedsCustomBatchRequestEntrySchema,
    DatafeedsCustomBatchResponse: DatafeedsCustomBatchResponseSchema,
    DatafeedsCustomBatchResponseEntry: DatafeedsCustomBatchResponseEntrySchema,
    DatafeedsFetchNowResponse: DatafeedsFetchNowResponseSchema,
    DatafeedsListResponse: DatafeedsListResponseSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
  })
  .post('/datafeeds/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DatafeedsModel.contentDatafeedsCustombatchQuery,
    body: 'DatafeedsCustomBatchRequest',
    response: { 200: 'DatafeedsCustomBatchResponse' },
    detail: {
      tags: ['datafeeds'],
      description:
        'Deletes, fetches, gets, inserts and updates multiple datafeeds in a single request.',
      operationId: 'content.datafeeds.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/datafeeds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatafeedsModel.contentDatafeedsListParams,
    query: DatafeedsModel.contentDatafeedsListQuery,
    response: { 200: 'DatafeedsListResponse' },
    detail: {
      tags: ['datafeeds'],
      description: 'Lists the configurations for datafeeds in your Merchant Center account.',
      operationId: 'content.datafeeds.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/datafeeds', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DatafeedsModel.contentDatafeedsInsertParams,
    query: DatafeedsModel.contentDatafeedsInsertQuery,
    body: 'Datafeed',
    response: { 200: 'Datafeed' },
    detail: {
      tags: ['datafeeds'],
      description: 'Registers a datafeed configuration with your Merchant Center account.',
      operationId: 'content.datafeeds.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/datafeeds/:datafeedId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatafeedsModel.contentDatafeedsGetParams,
    query: DatafeedsModel.contentDatafeedsGetQuery,
    response: { 200: 'Datafeed' },
    detail: {
      tags: ['datafeeds'],
      description: 'Retrieves a datafeed configuration from your Merchant Center account.',
      operationId: 'content.datafeeds.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .put('/:cssGroupId/datafeeds/:datafeedId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DatafeedsModel.contentDatafeedsUpdateParams,
    query: DatafeedsModel.contentDatafeedsUpdateQuery,
    body: 'Datafeed',
    response: { 200: 'Datafeed' },
    detail: {
      tags: ['datafeeds'],
      description:
        'Updates a datafeed configuration of your Merchant Center account. Any fields that are not provided are deleted from the resource.',
      operationId: 'content.datafeeds.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:cssGroupId/datafeeds/:datafeedId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatafeedsModel.contentDatafeedsDeleteParams,
    query: DatafeedsModel.contentDatafeedsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['datafeeds'],
      description: 'Deletes a datafeed configuration from your Merchant Center account.',
      operationId: 'content.datafeeds.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/datafeeds/:datafeedId/fetchNow', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatafeedsModel.contentDatafeedsFetchnowParams,
    query: DatafeedsModel.contentDatafeedsFetchnowQuery,
    response: { 200: 'DatafeedsFetchNowResponse' },
    detail: {
      tags: ['datafeeds'],
      description:
        'Invokes a fetch for the datafeed in your Merchant Center account. If you need to call this method more than once per day, we recommend you use the [Products service](https://developers.google.com/shopping-content/reference/rest/v2.1/products) to update your product data.',
      operationId: 'content.datafeeds.fetchnow',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
