import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MarketEnumSchema, DirectionEnumSchema } from '../components'

export const marketMoversHandler = new Hono().get(
  '/market_movers/:market',
  tbValidator('param', Type.Object({ market: MarketEnumSchema })),
  tbValidator(
    'query',
    Type.Object({
      direction: Type.Optional(DirectionEnumSchema),
      outputsize: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 50,
            () => 'must be <= 50',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      country: Type.Optional(Type.String({ default: 'USA' })),
      price_greater_than: Type.Optional(Type.String()),
      dp: Type.Optional(Type.String({ default: '5' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
