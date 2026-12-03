import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const notificationsHandler = new Hono()
  .get('/notifications/pubkey', (c) => { throw new Error('Not implemented') })
  .post('/notifications/register', sValidator('json', type('unknown')), (c) => { throw new Error('Not implemented') })
