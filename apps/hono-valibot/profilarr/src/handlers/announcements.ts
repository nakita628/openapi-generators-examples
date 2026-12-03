import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const announcementsHandler = new Hono()
  .get('/announcements', (c) => { throw new Error('Not implemented') })
  .get('/announcements/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
