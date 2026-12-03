import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const opentelemetryProtoCollectorTraceV1TraceServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.trace.v1.TraceService/Export',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
