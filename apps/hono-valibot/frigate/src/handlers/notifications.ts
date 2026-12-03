import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const notificationsHandler = new Hono()
  .get('/notifications/pubkey', (c) => { throw new Error('Not implemented') })
  .post('/notifications/register', sValidator('json', v.any()), (c) => { throw new Error('Not implemented') })
