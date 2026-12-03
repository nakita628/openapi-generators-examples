import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const subscriptionHandler = new Hono()
  .get('/subscription', (c) => { throw new Error('Not implemented') })
  .post('/subscription', (c) => { throw new Error('Not implemented') })
  .get('/subscription/supports', (c) => { throw new Error('Not implemented') })
  .delete(
    '/subscription/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
