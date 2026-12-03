import { Hono } from 'hono'
import { postOpentelemetryProtoCollectorMetricsV1MetricsServiceExportHandler } from '../routes'

export const opentelemetryProtoCollectorMetricsV1MetricsServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.metrics.v1.MetricsService/Export',
  postOpentelemetryProtoCollectorMetricsV1MetricsServiceExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
