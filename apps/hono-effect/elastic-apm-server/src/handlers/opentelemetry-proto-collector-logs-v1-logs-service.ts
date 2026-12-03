import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const opentelemetryProtoCollectorLogsV1LogsServiceHandler = new Hono().post(
  '/opentelemetry.proto.collector.logs.v1.LogsService/Export',
  sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
