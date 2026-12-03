import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const opentelemetryProtoCollectorLogsV1LogsServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.logs.v1.LogsService/Export',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
