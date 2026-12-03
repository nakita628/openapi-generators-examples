import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SalesTaxBaseSchema } from '../components'

export const salesTaxHandler = new Hono()
  .get('/sales_tax', sValidator('query', type({ country_code: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator('param', type({ countryCode: 'string', jurisdictionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator('param', type({ countryCode: 'string', jurisdictionId: 'string' })),
    sValidator(
      'json',
      SalesTaxBaseSchema.describe(
        'A container that describes the how the sales tax is calculated.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator('param', type({ countryCode: 'string', jurisdictionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
