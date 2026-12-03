import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dnsHandler = new Hono()
  .get('/dns/blocking', (c) => { throw new Error('Not implemented') })
  .post(
    '/dns/blocking',
    sValidator(
      'json',
      z.intersection(
        z.object({
          blocking: z
            .boolean()
            .default(true)
            .meta({ description: 'Blocking status', examples: [true] })
            .exactOptional(),
        }),
        z.object({
          timer: z
            .number()
            .nullable()
            .meta({
              description: 'Remaining seconds until blocking mode is automatically changed',
              examples: [15],
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
