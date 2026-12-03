import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const announcementsHandler = new Hono()
  .get('/announcements', (c) => { throw new Error('Not implemented') })
  .post(
    '/announcements',
    sValidator('form', type({ 'description?': 'string', 'file?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
