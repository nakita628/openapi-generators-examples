import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const announcementsHandler = new Hono()
  .get('/announcements', (c) => { throw new Error('Not implemented') })
  .get('/announcements/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
