import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const assetHandler = new Hono()
  .get(
    '/asset',
    sValidator(
      'query',
      z.object({
        updatedAfter: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00.000Z')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        aliases: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asset/:assetId',
    sValidator('param', z.object({ assetId: z.string() })),
    sValidator('query', z.object({ aliases: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asset/:assetId/contributor',
    sValidator('param', z.object({ assetId: z.string() })),
    sValidator('query', z.object({ aliases: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
