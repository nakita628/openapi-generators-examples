import { Hono } from 'hono'
import { postTraceSegmentsHandler } from '../routes'

export const traceSegmentsHandler = new Hono().post(
  '/TraceSegments',
  postTraceSegmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
