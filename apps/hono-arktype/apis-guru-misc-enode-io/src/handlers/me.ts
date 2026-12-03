import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .delete(
    '/me/vendors/:vendor',
    sValidator(
      'param',
      type({
        vendor: type(
          "'TESLA' | 'BMW' | 'AUDI' | 'VOLKSWAGEN' | 'HYUNDAI' | 'PEUGEOT' | 'NISSAN'",
        ).describe('Vendor ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
