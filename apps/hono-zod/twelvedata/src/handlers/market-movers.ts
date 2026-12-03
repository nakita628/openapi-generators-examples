import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MarketEnumSchema, DirectionEnumSchema } from '../components'

export const marketMoversHandler = new Hono().get(
  '/market_movers/:market',
  sValidator('param', z.object({ market: MarketEnumSchema })),
  sValidator(
    'query',
    z.object({
      direction: DirectionEnumSchema.exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64().min(1n).max(50n)).default(30n).exactOptional(),
      country: z.string().default('USA').exactOptional(),
      price_greater_than: z.string().exactOptional(),
      dp: z.string().default('5').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
