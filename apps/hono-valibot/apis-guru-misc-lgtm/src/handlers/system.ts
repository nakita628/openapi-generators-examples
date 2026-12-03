import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const systemHandler = new Hono()
  .get('/system/health', (c) => { throw new Error('Not implemented') })
  .get('/system/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/metrics/:metric-id',
    sValidator('param', v.object({ 'metric-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
