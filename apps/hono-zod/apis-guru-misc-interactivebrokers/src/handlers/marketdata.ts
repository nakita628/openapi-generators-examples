import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const marketdataHandler = new Hono()
  .get('/marketdata/exchange_components', (c) => { throw new Error('Not implemented') })
  .get(
    '/marketdata/snapshot',
    sValidator(
      'json',
      z.array(
        z.object({
          conid: z
            .number()
            .meta({
              description:
                'The internal IB identifier for the trading product specified as an integer.',
            })
            .exactOptional(),
          currency: z
            .string()
            .meta({ description: 'The currency in which the given pair trades.' })
            .exactOptional(),
          exchange: z
            .string()
            .meta({
              description:
                'The exchange on which the trading product is listed (required for type=STK).',
            })
            .exactOptional(),
          symbol: z
            .string()
            .meta({ description: 'The symbol that identifies the trading product.' })
            .exactOptional(),
          type: z
            .string()
            .meta({ description: 'The instrument type of the contract (CASH).' })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
