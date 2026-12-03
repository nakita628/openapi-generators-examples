import { Elysia, t } from 'elysia'
import { OpentelemetryProtoCollectorTraceV1TraceserviceModel } from './model'

export const opentelemetryProtoCollectorTraceV1Traceservice = new Elysia().post(
  '/opentelemetry.proto.collector.trace.v1.TraceService/Export',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: OpentelemetryProtoCollectorTraceV1TraceserviceModel.postOtlpGrpcTracesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP traces',
      description:
        'APM Server supports receiving traces over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
      operationId: 'postOtlpGrpcTraces',
    },
  },
)
