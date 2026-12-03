import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .post('/v1/metrics', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postOtlpHttpMetricsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP metrics',
      description:
        'APM Server supports receiving metrics over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
      operationId: 'postOtlpHttpMetrics',
    },
  })
  .post('/v1/traces', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postOtlpHttpTracesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP traces',
      description:
        'APM Server supports receiving traces over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
      operationId: 'postOtlpHttpTraces',
    },
  })
  .post('/v1/logs', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postOtlpHttpLogsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP logs',
      description:
        'APM Server supports receiving logs over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
      operationId: 'postOtlpHttpLogs',
    },
  })
