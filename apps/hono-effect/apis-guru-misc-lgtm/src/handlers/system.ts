import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const systemHandler = new Hono()
  .get('/system/health', (c) => { throw new Error('Not implemented') })
  .get('/system/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/metrics/:metric-id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'metric-id': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
