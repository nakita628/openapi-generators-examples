import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        latitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        longitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cuisine: Type.Optional(Type.String()),
        restaurantName: Type.Optional(Type.String()),
        brandName: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ authorization: Type.String(), 'accept-tenant': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/bypostcode/:postcode',
    tbValidator('param', Type.Object({ postcode: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cuisine: Type.Optional(Type.String()),
        restaurantName: Type.Optional(Type.String()),
        brandName: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'accept-tenant': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/restaurants/driver/eta', tbValidator('json', RestaurantETAsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/availabilities',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/categories',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/categories/:categoryId/items',
    tbValidator(
      'param',
      Type.Object({
        tenant: Type.String(),
        restaurantId: Type.String(),
        categoryId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups',
    tbValidator(
      'param',
      Type.Object({ tenant: Type.String(), restaurantId: Type.String(), itemId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups/:dealGroupId/dealitemvariations',
    tbValidator(
      'param',
      Type.Object({
        tenant: Type.String(),
        restaurantId: Type.String(),
        itemId: Type.String(),
        dealGroupId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/modifiergroups',
    tbValidator(
      'param',
      Type.Object({ tenant: Type.String(), restaurantId: Type.String(), itemId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/variations',
    tbValidator(
      'param',
      Type.Object({ tenant: Type.String(), restaurantId: Type.String(), itemId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/customerclaims',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fromDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        toDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        offset: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id',
    tbValidator(
      'param',
      Type.Object({ tenant: Type.String(), restaurantId: Type.String(), id: Type.String() }),
    ),
    tbValidator('header', Type.Object({ accept: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse',
    tbValidator(
      'param',
      Type.Object({ tenant: Type.String(), restaurantId: Type.String(), id: Type.String() }),
    ),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', OrderClaimRestaurantResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse/justification',
    tbValidator(
      'param',
      Type.Object({ tenant: Type.String(), restaurantId: Type.String(), id: Type.String() }),
    ),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', JustificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/fees',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    tbValidator('header', Type.Object({ 'user-agent': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/fees',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    tbValidator('header', Type.Object({ 'user-agent': Type.Optional(Type.String()) })),
    tbValidator('json', RestaurantFeesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/menu',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/menu',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ authorization: Type.String(), 'content-type': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', MenuSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/ordertimes',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/ordertimes/:dayOfWeek/:serviceType',
    tbValidator(
      'param',
      Type.Object({
        tenant: Type.String(),
        restaurantId: Type.String(),
        dayOfWeek: Type.Union([
          Type.Literal('Sunday'),
          Type.Literal('Monday'),
          Type.Literal('Tuesday'),
          Type.Literal('Wednesday'),
          Type.Literal('Thursday'),
          Type.Literal('Friday'),
          Type.Literal('Saturday'),
        ]),
        serviceType: Type.Union([Type.Literal('Delivery'), Type.Literal('Collection')]),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', UpdateOrderTimeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/servicetimes',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/servicetimes',
    tbValidator('param', Type.Object({ tenant: Type.String(), restaurantId: Type.String() })),
    tbValidator('json', ServiceTimesSchema),
    (c) => { throw new Error('Not implemented') },
  )
