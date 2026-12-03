import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const infoHandler = new Hono()
  .get('/info/client', (c) => { throw new Error('Not implemented') })
  .get('/info/system', (c) => { throw new Error('Not implemented') })
  .get('/info/database', (c) => { throw new Error('Not implemented') })
  .get('/info/ftl', (c) => { throw new Error('Not implemented') })
  .get('/info/host', (c) => { throw new Error('Not implemented') })
  .get('/info/sensors', (c) => { throw new Error('Not implemented') })
  .get('/info/version', (c) => { throw new Error('Not implemented') })
  .get('/info/messages', (c) => { throw new Error('Not implemented') })
  .delete(
    '/info/messages/:message_id',
    sValidator(
      'param',
      z.object({
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/info/messages/count', (c) => { throw new Error('Not implemented') })
  .get('/info/metrics', (c) => { throw new Error('Not implemented') })
  .get('/info/login', (c) => { throw new Error('Not implemented') })
