import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ConnectSessionInputSchema, ConnectSessionReconnectInputSchema } from '../components'

export const connectHandler = new Hono()
  .post('/connect/sessions', tbValidator('json', ConnectSessionInputSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/connect/sessions/reconnect',
    tbValidator('json', ConnectSessionReconnectInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/connect/session', (c) => { throw new Error('Not implemented') })
  .delete('/connect/session', (c) => { throw new Error('Not implemented') })
