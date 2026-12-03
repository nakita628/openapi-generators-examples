import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SalesTaxBaseSchema } from '../components'

export const salesTaxHandler = new Hono()
  .get('/sales_tax', tbValidator('query', Type.Object({ country_code: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sales_tax/:countryCode/:jurisdictionId',
    tbValidator(
      'param',
      Type.Object({ countryCode: Type.String(), jurisdictionId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sales_tax/:countryCode/:jurisdictionId',
    tbValidator(
      'param',
      Type.Object({ countryCode: Type.String(), jurisdictionId: Type.String() }),
    ),
    tbValidator('json', SalesTaxBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales_tax/:countryCode/:jurisdictionId',
    tbValidator(
      'param',
      Type.Object({ countryCode: Type.String(), jurisdictionId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
