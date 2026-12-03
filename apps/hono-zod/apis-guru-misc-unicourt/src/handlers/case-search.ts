import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const caseSearchHandler = new Hono()
  .get(
    '/caseSearch',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000),
        sort: z
          .enum(['filedDate', 'relevancy'])
          .default('filedDate')
          .meta({ examples: ['filedDate'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['desc'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseSearch/:caseSearchId',
    sValidator('param', z.object({ caseSearchId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
