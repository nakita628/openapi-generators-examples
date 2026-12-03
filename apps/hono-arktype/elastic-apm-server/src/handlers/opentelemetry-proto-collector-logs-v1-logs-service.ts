import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const opentelemetryProtoCollectorLogsV1LogsServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.logs.v1.LogsService/Export',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
