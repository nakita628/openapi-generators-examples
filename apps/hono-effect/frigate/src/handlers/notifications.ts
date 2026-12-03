import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const notificationsHandler = new Hono()
  .get('/notifications/pubkey', (c) => { throw new Error('Not implemented') })
  .post(
    '/notifications/register',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
