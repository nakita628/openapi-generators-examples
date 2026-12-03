import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const deliveryFeesHandler = new Hono().get(
  '/delivery-fees/:tenant',
  tbValidator('param', Type.Object({ tenant: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      restaurantIds: Type.Array(Type.String(), { maxItems: 200 }),
      deliveryTime: Type.String({ format: 'date-time' }),
      zone: Type.Optional(Type.String()),
      latlong: Type.Optional(
        Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          { minItems: 2, maxItems: 2 },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
