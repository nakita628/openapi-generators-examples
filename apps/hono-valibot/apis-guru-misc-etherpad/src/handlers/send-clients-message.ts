import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sendClientsMessageHandler = new Hono()
  .get(
    '/sendClientsMessage',
    sValidator('query', v.partial(v.object({ padID: v.string(), msg: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sendClientsMessage',
    sValidator('query', v.partial(v.object({ padID: v.string(), msg: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
