import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  RetrySegmentSchema,
} from '../../components/schemas'
import { RetrySegmentsModel } from './model'

export const retrySegments = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    RetrySegment: RetrySegmentSchema,
  })
  .get('/retry_segments/:retry-segment-id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RetrySegmentsModel.retrieve_a_retry_segmentParams,
    query: RetrySegmentsModel.retrieve_a_retry_segmentQuery,
    headers: RetrySegmentsModel.retrieve_a_retry_segmentHeaders,
    response: {
      200: RetrySegmentsModel.retrieve_a_retry_segmentResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['retry_segments'],
      summary: 'Retrieve a retry segment',
      operationId: 'retrieve_a_retry_segment',
      security: [{ BasicAuth: [] }],
    },
  })
