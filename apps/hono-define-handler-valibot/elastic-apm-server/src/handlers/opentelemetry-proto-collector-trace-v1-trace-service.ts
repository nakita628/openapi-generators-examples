import { Hono } from 'hono'
import { postOpentelemetryProtoCollectorTraceV1TraceServiceExportHandler } from '../routes'

export const opentelemetryProtoCollectorTraceV1TraceServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.trace.v1.TraceService/Export',
  postOpentelemetryProtoCollectorTraceV1TraceServiceExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
