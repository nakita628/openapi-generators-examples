import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionHandler = new Hono()
  .post(
    '/action/gravity',
    sValidator(
      'query',
      z.object({
        color: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/action/restartdns', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/logs', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/arp', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/network', (c) => { throw new Error('Not implemented') })
