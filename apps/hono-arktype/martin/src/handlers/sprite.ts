import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const spriteHandler = new Hono()
  .get('/sprite/:source_ids.json', sValidator('param', type({ source_ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/sprite/:source_ids.png', sValidator('param', type({ source_ids: 'string' })), (c) => { throw new Error('Not implemented') })
