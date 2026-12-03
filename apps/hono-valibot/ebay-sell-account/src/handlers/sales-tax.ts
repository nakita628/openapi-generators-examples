import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SalesTaxBaseSchema } from '../components'

export const salesTaxHandler = new Hono()
  .get('/sales_tax', sValidator('query', v.object({ country_code: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator('param', v.object({ countryCode: v.string(), jurisdictionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator('param', v.object({ countryCode: v.string(), jurisdictionId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        SalesTaxBaseSchema,
        v.description('A container that describes the how the sales tax is calculated.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator('param', v.object({ countryCode: v.string(), jurisdictionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
