import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const opentelemetryProtoCollectorTraceV1TraceServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.trace.v1.TraceService/Export',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
