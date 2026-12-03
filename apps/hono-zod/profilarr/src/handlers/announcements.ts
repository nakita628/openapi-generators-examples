import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const announcementsHandler = new Hono()
  .get('/announcements', (c) => { throw new Error('Not implemented') })
  .get('/announcements/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
