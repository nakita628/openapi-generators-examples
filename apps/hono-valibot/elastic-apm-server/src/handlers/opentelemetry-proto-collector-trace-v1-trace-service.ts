import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const opentelemetryProtoCollectorTraceV1TraceServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.trace.v1.TraceService/Export',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
