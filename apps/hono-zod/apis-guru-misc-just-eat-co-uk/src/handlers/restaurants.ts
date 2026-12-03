import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  JustificationSchema,
  MenuSchema,
  OrderClaimRestaurantResponseSchema,
  RestaurantETAsSchema,
  RestaurantFeesSchema,
  ServiceTimesSchema,
  UpdateOrderTimeRequestSchema,
} from '../components'

export const restaurantsHandler = new Hono()
  .get(
    '/restaurants/bylatlong',
    sValidator(
      'query',
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        cuisine: z.string().exactOptional(),
        restaurantName: z.string().exactOptional(),
        brandName: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ authorization: z.string(), 'accept-tenant': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/bypostcode/:postcode',
    sValidator('param', z.object({ postcode: z.string() })),
    sValidator(
      'query',
      z.object({
        cuisine: z.string().exactOptional(),
        restaurantName: z.string().exactOptional(),
        brandName: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'accept-tenant': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/restaurants/driver/eta', sValidator('json', RestaurantETAsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/availabilities',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/categories',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/categories/:categoryId/items',
    sValidator(
      'param',
      z.object({ tenant: z.string(), restaurantId: z.string(), categoryId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups',
    sValidator(
      'param',
      z.object({ tenant: z.string(), restaurantId: z.string(), itemId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups/:dealGroupId/dealitemvariations',
    sValidator(
      'param',
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        itemId: z.string(),
        dealGroupId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/modifiergroups',
    sValidator(
      'param',
      z.object({ tenant: z.string(), restaurantId: z.string(), itemId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/variations',
    sValidator(
      'param',
      z.object({ tenant: z.string(), restaurantId: z.string(), itemId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/customerclaims',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    sValidator(
      'query',
      z.object({
        fromDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1).max(100),
              )
              .nullable()
              .default(20),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string(), id: z.string() })),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string(), id: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', OrderClaimRestaurantResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse/justification',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string(), id: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', JustificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/fees',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    sValidator('header', z.object({ 'user-agent': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/fees',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    sValidator('header', z.object({ 'user-agent': z.string().exactOptional() })),
    sValidator('json', RestaurantFeesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/menu',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/menu',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    sValidator(
      'header',
      z.object({ authorization: z.string(), 'content-type': z.string().exactOptional() }),
    ),
    sValidator('json', MenuSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/ordertimes',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/ordertimes/:dayOfWeek/:serviceType',
    sValidator(
      'param',
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        dayOfWeek: z.enum([
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ]),
        serviceType: z.enum(['Delivery', 'Collection']),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', UpdateOrderTimeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/servicetimes',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/servicetimes',
    sValidator('param', z.object({ tenant: z.string(), restaurantId: z.string() })),
    sValidator('json', ServiceTimesSchema),
    (c) => { throw new Error('Not implemented') },
  )
