import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v3Handler = new Hono().get(
  '/v3/accounts/:ican/transactions',
  sValidator(
    'param',
    z.object({
      ican: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'The ican of the account to retrieve' }),
    }),
  ),
  sValidator(
    'query',
    z.object({
      limit: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'The number of records to return. Defaults to 10 - max is 200.' })
        .exactOptional(),
      dateRangeFrom: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'A millisecond epoch time specifying the date range start date.' })
        .exactOptional(),
      dateRangeTo: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'A millisecond epoch time specifying the date range end date.' })
        .exactOptional(),
      startAfter: z
        .string()
        .meta({
          description:
            'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
