import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .post('/v1/metrics', sValidator('json', z.object({})), (c) => { throw new Error('Not implemented') })
  .post('/v1/traces', sValidator('json', z.object({})), (c) => { throw new Error('Not implemented') })
  .post('/v1/logs', sValidator('json', z.object({})), (c) => { throw new Error('Not implemented') })
