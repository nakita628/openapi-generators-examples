import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const announcementsHandler = new Hono()
  .get('/announcements', (c) => { throw new Error('Not implemented') })
  .get('/announcements/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
