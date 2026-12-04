import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IPListEntrySchema } from '../components'

export const iplistsHandler = new Hono()
  .get(
    '/iplists/:type',
    sValidator(
      'param',
      z.object({
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({
            description:
              'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        from: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/iplists/:type',
    sValidator(
      'param',
      z.object({
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({
            description:
              'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
          }),
      }),
    ),
    sValidator('json', IPListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/iplists/:type/:ipornet',
    sValidator(
      'param',
      z.object({
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({
            description:
              'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
          }),
        ipornet: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iplists/:type/:ipornet',
    sValidator(
      'param',
      z.object({
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({
            description:
              'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
          }),
        ipornet: z.string(),
      }),
    ),
    sValidator('json', IPListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/iplists/:type/:ipornet',
    sValidator(
      'param',
      z.object({
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({
            description:
              'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
          }),
        ipornet: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
