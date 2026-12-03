import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const opentelemetryProtoCollectorMetricsV1MetricsServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.metrics.v1.MetricsService/Export',
  describeRoute({
    summary: 'Send OTLP metrics',
    description:
      'APM Server supports receiving metrics over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
    operationId: 'postOtlpGrpcMetrics',
    tags: ['opentelemetry intake'],
    responses: { '200': { description: 'OK' } },
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
