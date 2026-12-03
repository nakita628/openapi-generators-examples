import { Elysia, t } from 'elysia'
import { OpentelemetryProtoCollectorMetricsV1MetricsserviceModel } from './model'

export const opentelemetryProtoCollectorMetricsV1Metricsservice = new Elysia().post(
  '/opentelemetry.proto.collector.metrics.v1.MetricsService/Export',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: OpentelemetryProtoCollectorMetricsV1MetricsserviceModel.postOtlpGrpcMetricsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP metrics',
      description:
        'APM Server supports receiving metrics over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
      operationId: 'postOtlpGrpcMetrics',
    },
  },
)
