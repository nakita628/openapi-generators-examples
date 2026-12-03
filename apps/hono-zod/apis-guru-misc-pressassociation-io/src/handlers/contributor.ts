import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const contributorHandler = new Hono()
  .get(
    '/contributor',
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
    '/contributor/:contributorId',
    sValidator('param', z.object({ contributorId: z.string() })),
    sValidator('query', z.object({ aliases: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
