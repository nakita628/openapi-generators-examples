import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const viewsHandler = new Hono()
  .get('/views/:view_id', sValidator('param', z.object({ view_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/views/:view_id', sValidator('param', z.object({ view_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
