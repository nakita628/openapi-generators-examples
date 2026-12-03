import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .delete(
    '/me/vendors/:vendor',
    sValidator(
      'param',
      v.object({
        vendor: v.pipe(
          v.picklist(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN']),
          v.description('Vendor ID'),
          v.metadata({ examples: ['TESLA'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
