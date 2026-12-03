import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .post('/v1/metrics', sValidator('json', v.object({})), (c) => { throw new Error('Not implemented') })
  .post('/v1/traces', sValidator('json', v.object({})), (c) => { throw new Error('Not implemented') })
  .post('/v1/logs', sValidator('json', v.object({})), (c) => { throw new Error('Not implemented') })
