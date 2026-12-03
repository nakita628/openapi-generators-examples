import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ConnectSessionInputSchema, ConnectSessionReconnectInputSchema } from '../components'

export const connectHandler = new Hono()
  .post('/connect/sessions', sValidator('json', ConnectSessionInputSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/connect/sessions/reconnect',
    sValidator('json', ConnectSessionReconnectInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/connect/session', (c) => { throw new Error('Not implemented') })
  .delete('/connect/session', (c) => { throw new Error('Not implemented') })
