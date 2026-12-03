import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  LogoSchema,
  StoreCreationWithMerchantCodeRequestSchema,
  TerminalSettingsSchema,
  UpdateStoreRequestSchema,
} from '../components'

export const storesHandler = new Hono()
  .get(
    '/stores',
    sValidator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference?': 'string',
        'merchantId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stores', sValidator('json', StoreCreationWithMerchantCodeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/stores/:storeId', sValidator('param', type({ storeId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/stores/:storeId',
    sValidator('param', type({ storeId: 'string' })),
    sValidator('json', UpdateStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId/terminalLogos',
    sValidator('param', type({ storeId: 'string' })),
    sValidator('query', type({ model: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId/terminalLogos',
    sValidator('param', type({ storeId: 'string' })),
    sValidator('query', type({ model: 'string' })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId/terminalSettings',
    sValidator('param', type({ storeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId/terminalSettings',
    sValidator('param', type({ storeId: 'string' })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores/:storeId/terminalThemes/unapply',
    sValidator('param', type({ storeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores/:storeId/terminalThemes/:id/apply',
    sValidator('param', type({ storeId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
