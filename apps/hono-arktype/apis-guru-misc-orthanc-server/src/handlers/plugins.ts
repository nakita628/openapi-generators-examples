import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pluginsHandler = new Hono()
  .get('/plugins', (c) => { throw new Error('Not implemented') })
  .get('/plugins/explorer.js', (c) => { throw new Error('Not implemented') })
  .get('/plugins/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
