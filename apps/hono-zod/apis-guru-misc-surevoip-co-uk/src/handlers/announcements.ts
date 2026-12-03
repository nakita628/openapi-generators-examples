import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const announcementsHandler = new Hono()
  .get('/announcements', (c) => { throw new Error('Not implemented') })
  .post(
    '/announcements',
    sValidator(
      'form',
      z.object({ description: z.string().exactOptional(), file: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
