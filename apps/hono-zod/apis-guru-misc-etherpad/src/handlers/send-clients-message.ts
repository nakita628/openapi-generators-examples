import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sendClientsMessageHandler = new Hono()
  .get(
    '/sendClientsMessage',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), msg: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sendClientsMessage',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), msg: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
