import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const announcementsHandler = new Hono()
  .get('/announcements', (c) => { throw new Error('Not implemented') })
  .post(
    '/announcements',
    sValidator('form', v.partial(v.object({ description: v.string(), file: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
