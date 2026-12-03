import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const batchHandler = new Hono()
  .get('/batch', (c) => { throw new Error('Not implemented') })
  .post(
    '/batch',
    sValidator(
      'json',
      z.object({
        domains: z.array(z.string()).meta({ examples: [['foo.com', 'foo.net', 'foo.io']] }),
        operation: z.enum(['whois', 'check']),
        options: z
          .object({ format: z.enum(['raw', 'formatted', 'json']).exactOptional() })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/batch/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/batch/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
