import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const opentelemetryProtoCollectorTraceV1TraceServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.trace.v1.TraceService/Export',
  describeRoute({
    summary: 'Send OTLP traces',
    description:
      'APM Server supports receiving traces over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
    operationId: 'postOtlpGrpcTraces',
    tags: ['opentelemetry intake'],
    responses: { '200': { description: 'OK' } },
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
