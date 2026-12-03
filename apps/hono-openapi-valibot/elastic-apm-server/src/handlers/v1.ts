import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .post(
    '/v1/metrics',
    describeRoute({
      summary: 'Send OTLP metrics',
      description:
        'APM Server supports receiving metrics over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
      operationId: 'postOtlpHttpMetrics',
      tags: ['opentelemetry intake'],
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/traces',
    describeRoute({
      summary: 'Send OTLP traces',
      description:
        'APM Server supports receiving traces over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
      operationId: 'postOtlpHttpTraces',
      tags: ['opentelemetry intake'],
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/logs',
    describeRoute({
      summary: 'Send OTLP logs',
      description:
        'APM Server supports receiving logs over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
      operationId: 'postOtlpHttpLogs',
      tags: ['opentelemetry intake'],
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
