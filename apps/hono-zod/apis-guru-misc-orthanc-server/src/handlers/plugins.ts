import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pluginsHandler = new Hono()
  .get('/plugins', (c) => { throw new Error('Not implemented') })
  .get('/plugins/explorer.js', (c) => { throw new Error('Not implemented') })
  .get('/plugins/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
