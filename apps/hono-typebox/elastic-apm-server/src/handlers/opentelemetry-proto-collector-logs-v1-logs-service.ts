import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const opentelemetryProtoCollectorLogsV1LogsServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.logs.v1.LogsService/Export',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
