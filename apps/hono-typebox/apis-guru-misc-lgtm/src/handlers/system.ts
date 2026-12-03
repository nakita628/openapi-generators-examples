import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const systemHandler = new Hono()
  .get('/system/health', (c) => { throw new Error('Not implemented') })
  .get('/system/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/metrics/:metric-id',
    tbValidator('param', Type.Object({ 'metric-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
