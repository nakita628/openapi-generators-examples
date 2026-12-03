import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .delete(
    '/me/vendors/:vendor',
    sValidator(
      'param',
      z.object({
        vendor: z
          .enum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'])
          .meta({ description: 'Vendor ID', examples: ['TESLA'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
