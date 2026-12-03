import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const logsHandler = new Hono()
  .get('/logs/dnsmasq', (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/ftl',
    sValidator(
      'query',
      z.object({
        nextID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/logs/webserver', (c) => { throw new Error('Not implemented') })
