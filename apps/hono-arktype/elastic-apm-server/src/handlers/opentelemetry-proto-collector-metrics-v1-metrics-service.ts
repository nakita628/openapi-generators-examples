import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const opentelemetryProtoCollectorMetricsV1MetricsServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.metrics.v1.MetricsService/Export',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
