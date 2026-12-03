import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const announcementsHandler = new Hono()
  .get('/announcements', (c) => { throw new Error('Not implemented') })
  .post(
    '/announcements',
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(Type.String()),
        file: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
