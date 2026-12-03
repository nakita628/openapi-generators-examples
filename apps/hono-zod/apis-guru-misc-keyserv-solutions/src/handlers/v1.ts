import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ serial: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/KeysApi/Custom/:serial', sValidator('param', z.object({ serial: z.guid() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/KeysApi/Expiry/:serial', sValidator('param', z.object({ serial: z.guid() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/KeysApi/Find/:serial', sValidator('param', z.object({ serial: z.guid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/ProductsApi',
    sValidator('json', z.xor([ProductCreateModifySchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/ProductsApi',
    sValidator('json', z.xor([ProductCreateModifySchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/ProductsApi/Count', sValidator('json', z.xor([ApiKeySchema]).nullable()), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/ProductsApi/Find',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.xor([FindCredentialsSchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/List',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.xor([ApiKeySchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Save',
    sValidator('json', z.xor([ProductCreateModifySchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/:serial',
    sValidator('param', z.object({ serial: z.guid() })),
    sValidator('header', z.object({ 'x-api-key': z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ProductsApi/:serial',
    sValidator('param', z.object({ serial: z.guid() })),
    sValidator('header', z.object({ 'x-api-key': z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/SubscriptionsApi',
    sValidator('json', z.xor([SubscriptionCreateModifySchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi',
    sValidator('json', z.xor([SubscriptionCreateModifySchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Count',
    sValidator('json', z.xor([ApiCredentialsSchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Disable',
    sValidator('json', z.xor([FindCredentialsSchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Disable',
    sValidator('json', z.xor([FindCredentialsSchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Enable',
    sValidator('json', z.xor([FindCredentialsSchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Enable',
    sValidator('json', z.xor([FindCredentialsSchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Find',
    sValidator('json', z.xor([FindCredentialsSchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/List',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.xor([FindCredentialsSchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Save',
    sValidator('json', z.xor([SubscriptionCreateModifySchema]).nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/:serial',
    sValidator('param', z.object({ serial: z.guid() })),
    sValidator(
      'query',
      z.object({
        keep: z.preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable()),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/SubscriptionsApi/:serial',
    sValidator('param', z.object({ serial: z.guid() })),
    sValidator(
      'query',
      z.object({
        keep: z.preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable()),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
