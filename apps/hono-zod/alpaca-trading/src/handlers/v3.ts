import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MarketSchema } from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/calendar/:market',
    sValidator('param', z.object({ market: MarketSchema })),
    sValidator(
      'query',
      z.object({
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        timezone: z.literal('UTC').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/clock',
    sValidator(
      'query',
      z.object({
        markets: z.string().exactOptional(),
        time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
