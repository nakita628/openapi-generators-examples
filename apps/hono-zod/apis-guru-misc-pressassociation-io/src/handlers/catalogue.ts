import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const catalogueHandler = new Hono()
  .get('/catalogue', (c) => { throw new Error('Not implemented') })
  .get(
    '/catalogue/:catalogueId',
    sValidator('param', z.object({ catalogueId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogue/:catalogueId/asset',
    sValidator('param', z.object({ catalogueId: z.string() })),
    sValidator(
      'query',
      z.object({
        title: z.string().exactOptional(),
        start: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00')
          .exactOptional(),
        end: z
          .string()
          .regex(/date-time/)
          .default('2015-05-06T00:00:00')
          .exactOptional(),
        updatedAfter: z
          .string()
          .regex(/date-time/)
          .default('2015-05-06T00:00:00')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(500)
          .exactOptional(),
        aliases: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogue/:catalogueId/asset/:assetId',
    sValidator('param', z.object({ catalogueId: z.string(), assetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
