import { Elysia, t } from 'elysia'
import { OpentelemetryProtoCollectorLogsV1LogsserviceModel } from './model'

export const opentelemetryProtoCollectorLogsV1Logsservice = new Elysia().post(
  '/opentelemetry.proto.collector.logs.v1.LogsService/Export',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: OpentelemetryProtoCollectorLogsV1LogsserviceModel.postOtlpGrpcLogsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP logs',
      description:
        'APM Server supports receiving logs over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
      operationId: 'postOtlpGrpcLogs',
    },
  },
)
