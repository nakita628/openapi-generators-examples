import { Hono } from 'hono'
import { postOpentelemetryProtoCollectorLogsV1LogsServiceExportHandler } from '../routes'

export const opentelemetryProtoCollectorLogsV1LogsServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.logs.v1.LogsService/Export',
  postOpentelemetryProtoCollectorLogsV1LogsServiceExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
