import { Hono } from 'hono'
import { postTraceGraphHandler } from '../routes'

export const traceGraphHandler = new Hono().post(
  '/TraceGraph',
  postTraceGraphHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
