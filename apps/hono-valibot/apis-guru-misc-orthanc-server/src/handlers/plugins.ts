import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pluginsHandler = new Hono()
  .get('/plugins', (c) => { throw new Error('Not implemented') })
  .get('/plugins/explorer.js', (c) => { throw new Error('Not implemented') })
  .get('/plugins/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
