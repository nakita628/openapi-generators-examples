import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AcceptSellerLeadRequestSchema,
  BulkUpsertSellerCommissionsRequestSchema,
  CreateSellerLeadRequestSchema,
  ResendSellerLeadRequestRequestSchema,
  UpsertMappingRequestSchema,
  UpsertSellerCommissionsRequestSchema,
  UpsertSellerRequestSchema,
} from '../components'

export const sellerRegisterHandler = new Hono()
  .get(
    '/seller-register/pvt/seller-leads',
    sValidator(
      'query',
      type({
        accountName: 'string',
        environment: 'string',
        offset: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        limit: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        isConnected: 'string',
        search: 'string',
        status: 'string',
        orderBy: 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seller-register/pvt/seller-leads',
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', CreateSellerLeadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    sValidator('param', type({ sellerLeadId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    sValidator('param', type({ sellerLeadId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', AcceptSellerLeadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    sValidator('param', type({ sellerLeadId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/seller',
    sValidator('param', type({ sellerLeadId: 'string' })),
    sValidator(
      'query',
      type({
        accountName: 'string',
        environment: 'string',
        isActive: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/status',
    sValidator('param', type({ sellerLeadId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', ResendSellerLeadRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers',
    sValidator(
      'query',
      type({
        accountName: 'string',
        environment: 'string',
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'keyword?': 'string',
        'integration?': 'string',
        'group ?': 'string',
        'isActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isBetterScope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isVtex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sc?': 'string',
        'sellerType?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seller-register/pvt/sellers',
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', UpsertSellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string', 'sc?': 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/seller-register/pvt/sellers/:sellerId',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type(
        type({
          operation: type('string').describe(
            'The action being performed, which is always going to be `replace`.',
          ),
          path: type('string').describe(
            "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
          ),
          value: type('boolean').describe(
            'The value that is being updated. Notice that the type will depend on the path that is being updated.',
          ),
        }),
      )
        .array()
        .describe('array of objects'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/commissions',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/categories',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', type(BulkUpsertSellerCommissionsRequestSchema).array().describe('')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    sValidator('param', type({ sellerId: 'string', categoryId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    sValidator('param', type({ sellerId: 'string', categoryId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', UpsertSellerCommissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    sValidator('param', type({ sellerId: 'string', categoryId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string', an: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string', an: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', type(UpsertMappingRequestSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
