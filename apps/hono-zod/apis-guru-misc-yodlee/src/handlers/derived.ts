import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const derivedHandler = new Hono()
  .get(
    '/derived/holdingSummary',
    sValidator(
      'query',
      z.object({
        accountIds: z.string().exactOptional(),
        classificationType: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/derived/networth',
    sValidator(
      'query',
      z.object({
        accountIds: z.string().exactOptional(),
        container: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        include: z.string().exactOptional(),
        interval: z.string().exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        toDate: z.string().exactOptional(),
        top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/derived/transactionSummary',
    sValidator(
      'query',
      z.object({
        accountId: z.string().exactOptional(),
        categoryId: z.string().exactOptional(),
        categoryType: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        groupBy: z.string(),
        include: z.string().exactOptional(),
        includeUserCategory: z.stringbool().exactOptional(),
        interval: z.string().exactOptional(),
        toDate: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
