import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      z.object({
        source_servicename: z.string().exactOptional(),
        source_hostid: z.string().exactOptional(),
        event_type: z
          .string()
          .regex(/^[a-z0-9-_.*]+$/)
          .exactOptional(),
        resource_type: z.string().exactOptional(),
        resource_id: z.string().exactOptional(),
        level: z.string().exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events',
    sValidator(
      'query',
      z.object({
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
        level: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId',
    sValidator('param', z.object({ eventId: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:eventId',
    sValidator('param', z.object({ eventId: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
