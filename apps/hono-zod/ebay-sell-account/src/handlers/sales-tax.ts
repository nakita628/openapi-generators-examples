import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SalesTaxBaseSchema } from '../components'

export const salesTaxHandler = new Hono()
  .get('/sales_tax', sValidator('query', z.object({ country_code: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator('param', z.object({ countryCode: z.string(), jurisdictionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator('param', z.object({ countryCode: z.string(), jurisdictionId: z.string() })),
    sValidator(
      'json',
      SalesTaxBaseSchema.meta({
        description: 'A container that describes the how the sales tax is calculated.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator('param', z.object({ countryCode: z.string(), jurisdictionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
