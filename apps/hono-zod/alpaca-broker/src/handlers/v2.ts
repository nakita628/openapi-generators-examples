import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MarketSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/calendar/:market',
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
    '/v2/clock',
    sValidator(
      'query',
      z.object({
        markets: z.string().exactOptional(),
        time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/admin-actions',
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/funding/status',
    sValidator(
      'query',
      z.object({
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/ipos',
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/journals/status',
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
        id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/rebalancer',
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'last-event-id': z.ulid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/system',
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/trades',
    sValidator(
      'query',
      z.object({
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
