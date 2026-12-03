import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono()
  .post('/v1/metrics', tbValidator('json', Type.Object({})), (c) => { throw new Error('Not implemented') })
  .post('/v1/traces', tbValidator('json', Type.Object({})), (c) => { throw new Error('Not implemented') })
  .post('/v1/logs', tbValidator('json', Type.Object({})), (c) => { throw new Error('Not implemented') })
