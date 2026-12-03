import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const systemHandler = new Hono()
  .get('/system/health', (c) => { throw new Error('Not implemented') })
  .get('/system/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/metrics/:metric-id',
    sValidator('param', type({ 'metric-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
