import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .post('/v1/metrics', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
  .post('/v1/traces', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
  .post('/v1/logs', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
