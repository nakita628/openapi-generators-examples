import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ApiCredentialsSchema,
  ApiKeySchema,
  FindCredentialsSchema,
  ProductCreateModifySchema,
  SubscriptionCreateModifySchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/KeysApi/Current/:serial',
    sValidator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Custom/:serial',
    sValidator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Expiry/:serial',
    sValidator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Find/:serial',
    sValidator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi',
    sValidator('json', type(ProductCreateModifySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/ProductsApi',
    sValidator('json', type(ProductCreateModifySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/ProductsApi/Count', sValidator('json', type(ApiKeySchema).or('null')), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/ProductsApi/Find',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).or('null'),
        ),
      }),
    ),
    sValidator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/List',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).or('null'),
        ),
      }),
    ),
    sValidator('json', type(ApiKeySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Save',
    sValidator('json', type(ProductCreateModifySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/:serial',
    sValidator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-api-key': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ProductsApi/:serial',
    sValidator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-api-key': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/SubscriptionsApi',
    sValidator('json', type(SubscriptionCreateModifySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi',
    sValidator('json', type(SubscriptionCreateModifySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Count',
    sValidator('json', type(ApiCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Disable',
    sValidator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Disable',
    sValidator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Enable',
    sValidator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Enable',
    sValidator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Find',
    sValidator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/List',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).or('null'),
        ),
      }),
    ),
    sValidator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Save',
    sValidator('json', type(SubscriptionCreateModifySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/:serial',
    sValidator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        keep: type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-api-key': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/SubscriptionsApi/:serial',
    sValidator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        keep: type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-api-key': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
