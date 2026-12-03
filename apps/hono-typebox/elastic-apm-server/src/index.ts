import { Hono } from 'hono'
import {
  rootHandler,
  configHandler,
  intakeHandler,
  opentelemetryProtoCollectorLogsV1LogsServiceHandler,
  opentelemetryProtoCollectorMetricsV1MetricsServiceHandler,
  opentelemetryProtoCollectorTraceV1TraceServiceHandler,
  v1Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', configHandler)
  .route('/', intakeHandler)
  .route('/', opentelemetryProtoCollectorLogsV1LogsServiceHandler)
  .route('/', opentelemetryProtoCollectorMetricsV1MetricsServiceHandler)
  .route('/', opentelemetryProtoCollectorTraceV1TraceServiceHandler)
  .route('/', v1Handler)

export default app
