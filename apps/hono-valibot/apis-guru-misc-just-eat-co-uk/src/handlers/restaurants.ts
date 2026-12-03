import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        cuisine: v.optional(v.string()),
        restaurantName: v.optional(v.string()),
        brandName: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({ authorization: v.string(), 'accept-tenant': v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/bypostcode/:postcode',
    sValidator('param', v.object({ postcode: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ cuisine: v.string(), restaurantName: v.string(), brandName: v.string() }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'accept-tenant': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/restaurants/driver/eta', sValidator('json', RestaurantETAsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/availabilities',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/categories',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/categories/:categoryId/items',
    sValidator(
      'param',
      v.object({ tenant: v.string(), restaurantId: v.string(), categoryId: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups',
    sValidator(
      'param',
      v.object({ tenant: v.string(), restaurantId: v.string(), itemId: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups/:dealGroupId/dealitemvariations',
    sValidator(
      'param',
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        itemId: v.string(),
        dealGroupId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/modifiergroups',
    sValidator(
      'param',
      v.object({ tenant: v.string(), restaurantId: v.string(), itemId: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/variations',
    sValidator(
      'param',
      v.object({ tenant: v.string(), restaurantId: v.string(), itemId: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/customerclaims',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    sValidator(
      'query',
      v.object({
        fromDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        toDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                  v.minValue(1),
                  v.maxValue(100),
                ),
              ),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
            ),
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ accept: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string(), id: v.string() })),
    sValidator('header', v.partial(v.object({ accept: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string(), id: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', OrderClaimRestaurantResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse/justification',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string(), id: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', JustificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/fees',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    sValidator('header', v.partial(v.object({ 'user-agent': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/fees',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    sValidator('header', v.partial(v.object({ 'user-agent': v.string() }))),
    sValidator('json', RestaurantFeesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/menu',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/menu',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    sValidator(
      'header',
      v.object({ authorization: v.string(), 'content-type': v.optional(v.string()) }),
    ),
    sValidator('json', MenuSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/ordertimes',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/ordertimes/:dayOfWeek/:serviceType',
    sValidator(
      'param',
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        dayOfWeek: v.picklist([
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ]),
        serviceType: v.picklist(['Delivery', 'Collection']),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', UpdateOrderTimeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/servicetimes',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/servicetimes',
    sValidator('param', v.object({ tenant: v.string(), restaurantId: v.string() })),
    sValidator('json', ServiceTimesSchema),
    (c) => { throw new Error('Not implemented') },
  )
