import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ItemSchema,
  LocationSchema,
  MerchantSchema,
  ModifierSchema,
  ModifierGroupSchema,
  ModifierGroupFilterSchema,
  OrderSchema,
  OrderTypeSchema,
  PosPaymentSchema,
  TenderSchema,
} from '../components'

export const posHandler = new Hono()
  .get(
    '/pos/items',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/items',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/items/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/items/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/items/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/locations',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/locations',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', LocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/locations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/locations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/locations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', LocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/merchants',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/merchants',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', MerchantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/merchants/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/merchants/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/merchants/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', MerchantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/modifier-groups',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/modifier-groups',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ModifierGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/modifier-groups/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/modifier-groups/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/modifier-groups/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ModifierGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/modifiers',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/modifiers',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ModifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/modifiers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        filter: ModifierGroupFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/modifiers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        filter: ModifierGroupFilterSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/modifiers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ModifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/order-types',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/order-types',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', OrderTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/order-types/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/order-types/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/order-types/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', OrderTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/orders',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        location_id: z.string().exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/orders',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', OrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/orders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/orders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/orders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', OrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/orders/:id/pay',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', OrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/payments',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/payments',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', PosPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/payments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/payments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/payments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', PosPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/tenders',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/tenders',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', TenderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/tenders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/tenders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/tenders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', TenderSchema),
    (c) => { throw new Error('Not implemented') },
  )
