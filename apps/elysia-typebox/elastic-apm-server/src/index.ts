import { Elysia } from 'elysia'
import { root } from './modules/root'
import { config } from './modules/config'
import { intake } from './modules/intake'
import { opentelemetryProtoCollectorMetricsV1Metricsservice } from './modules/opentelemetryProtoCollectorMetricsV1Metricsservice'
import { opentelemetryProtoCollectorTraceV1Traceservice } from './modules/opentelemetryProtoCollectorTraceV1Traceservice'
import { opentelemetryProtoCollectorLogsV1Logsservice } from './modules/opentelemetryProtoCollectorLogsV1Logsservice'
import { v1 } from './modules/v1'

export const app = new Elysia()
  .use(root)
  .use(config)
  .use(intake)
  .use(opentelemetryProtoCollectorMetricsV1Metricsservice)
  .use(opentelemetryProtoCollectorTraceV1Traceservice)
  .use(opentelemetryProtoCollectorLogsV1Logsservice)
  .use(v1)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
