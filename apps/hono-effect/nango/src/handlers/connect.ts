import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConnectSessionInputSchema, ConnectSessionReconnectInputSchema } from '../components'

export const connectHandler = new Hono()
  .post(
    '/connect/sessions',
    sValidator('json', Schema.toStandardSchemaV1(ConnectSessionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connect/sessions/reconnect',
    sValidator('json', Schema.toStandardSchemaV1(ConnectSessionReconnectInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/connect/session', (c) => { throw new Error('Not implemented') })
  .delete('/connect/session', (c) => { throw new Error('Not implemented') })
