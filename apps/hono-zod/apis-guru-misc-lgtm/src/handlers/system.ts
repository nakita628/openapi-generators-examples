import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const systemHandler = new Hono()
  .get('/system/health', (c) => { throw new Error('Not implemented') })
  .get('/system/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/metrics/:metric-id',
    sValidator('param', z.object({ 'metric-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
