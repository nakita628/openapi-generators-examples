import { Hono } from 'hono'
import { getRetrySegmentsRetrySegmentIdHandler } from '../routes'

export const retrySegmentsHandler = new Hono().get(
  '/retry_segments/:retry-segment-id',
  getRetrySegmentsRetrySegmentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
