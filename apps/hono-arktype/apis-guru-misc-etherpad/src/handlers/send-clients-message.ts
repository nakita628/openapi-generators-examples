import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sendClientsMessageHandler = new Hono()
  .get(
    '/sendClientsMessage',
    sValidator('query', type({ 'padID?': 'string', 'msg?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sendClientsMessage',
    sValidator('query', type({ 'padID?': 'string', 'msg?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
