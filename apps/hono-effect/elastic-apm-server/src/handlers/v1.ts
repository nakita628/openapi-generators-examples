import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono()
  .post('/v1/metrics', sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))), (c) => { throw new Error('Not implemented') })
  .post('/v1/traces', sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))), (c) => { throw new Error('Not implemented') })
  .post('/v1/logs', sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))), (c) => { throw new Error('Not implemented') })
