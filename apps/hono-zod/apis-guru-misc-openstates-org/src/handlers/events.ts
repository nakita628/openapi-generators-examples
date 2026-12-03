import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EventIncludeSchema } from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or ID.' })
          .exactOptional(),
        deleted: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return events marked as deleted?' })
          .exactOptional(),
        before: z
          .string()
          .meta({ description: 'Limit results to those starting before a given datetime.' })
          .exactOptional(),
        after: z
          .string()
          .meta({ description: 'Limit results to those starting before a given datetime.' })
          .exactOptional(),
        require_bills: z
          .stringbool()
          .default(false)
          .meta({ description: 'Limit results to events with associated bills.' })
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Event response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:event_id',
    sValidator('param', z.object({ event_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Event response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
