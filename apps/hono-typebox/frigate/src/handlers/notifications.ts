import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const notificationsHandler = new Hono()
  .get('/notifications/pubkey', (c) => { throw new Error('Not implemented') })
  .post('/notifications/register', tbValidator('json', Type.Any()), (c) => { throw new Error('Not implemented') })
