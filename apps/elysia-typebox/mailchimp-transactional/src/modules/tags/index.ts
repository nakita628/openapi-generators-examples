import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  ServerErrorSchema,
  StatsWindowSchema,
  TagInvalidNameErrorSchema,
  TagsAllTimeSeriesRequestSchema,
  TagsAllTimeSeriesResponseSchema,
  TagsDeleteRequestSchema,
  TagsDeleteResponseSchema,
  TagsInfoRequestSchema,
  TagsInfoResponseSchema,
  TagsListRequestSchema,
  TagsListResponseSchema,
  TagsTagSchema,
  TagsTagTimeSeriesSchema,
  TagsTimeSeriesRequestSchema,
  TagsTimeSeriesResponseSchema,
  TagsTimeSeriesWithTagSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    ServerError: ServerErrorSchema,
    StatsWindow: StatsWindowSchema,
    TagInvalidNameError: TagInvalidNameErrorSchema,
    TagsAllTimeSeriesRequest: TagsAllTimeSeriesRequestSchema,
    TagsAllTimeSeriesResponse: TagsAllTimeSeriesResponseSchema,
    TagsDeleteRequest: TagsDeleteRequestSchema,
    TagsDeleteResponse: TagsDeleteResponseSchema,
    TagsInfoRequest: TagsInfoRequestSchema,
    TagsInfoResponse: TagsInfoResponseSchema,
    TagsListRequest: TagsListRequestSchema,
    TagsListResponse: TagsListResponseSchema,
    TagsTag: TagsTagSchema,
    TagsTagTimeSeries: TagsTagTimeSeriesSchema,
    TagsTimeSeriesRequest: TagsTimeSeriesRequestSchema,
    TagsTimeSeriesResponse: TagsTimeSeriesResponseSchema,
    TagsTimeSeriesWithTag: TagsTimeSeriesWithTagSchema,
  })
  .post('/tags/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagsListRequest',
    response: { 200: 'TagsListResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Tags'],
      summary: 'List all user-defined tags',
      description: 'Return all of the user-defined tag information',
      operationId: 'tags/list',
    },
  })
  .post('/tags/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagsDeleteRequest',
    response: {
      200: 'TagsDeleteResponse',
      400: 'TagInvalidNameError',
      401: 'InvalidKeyError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Tags'],
      summary: 'Delete a tag permanently',
      description:
        "Deletes a tag permanently. Deleting a tag removes the tag from any messages that have been sent, and also deletes the tag's stats. There is no way to undo this operation, so use it carefully.",
      operationId: 'tags/delete',
    },
  })
  .post('/tags/info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagsInfoRequest',
    response: {
      200: 'TagsInfoResponse',
      400: 'TagInvalidNameError',
      401: 'InvalidKeyError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get detailed information about a tag',
      description:
        'Return more detailed information about a single tag, including aggregates of recent stats',
      operationId: 'tags/info',
    },
  })
  .post('/tags/time-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagsTimeSeriesRequest',
    response: {
      200: 'TagsTimeSeriesResponse',
      400: 'TagInvalidNameError',
      401: 'InvalidKeyError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get time series data for a specific tag',
      description: 'Return the recent history (hourly stats for the last 30 days) for a tag',
      operationId: 'tags/time-series',
    },
  })
  .post('/tags/all-time-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagsAllTimeSeriesRequest',
    response: { 200: 'TagsAllTimeSeriesResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Tags'],
      summary: 'Get time series data for all tags',
      description: 'Return the recent history (hourly stats for the last 30 days) for all tags',
      operationId: 'tags/all-time-series',
    },
  })
