import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const windowshostingsHandler = new Hono()
  .get(
    '/windowshostings',
    sValidator(
      'query',
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/windowshostings/:domainName',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'The Windows hosting domain name.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
