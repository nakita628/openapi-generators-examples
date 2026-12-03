import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const opentelemetryProtoCollectorTraceV1TraceServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.trace.v1.TraceService/Export',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
