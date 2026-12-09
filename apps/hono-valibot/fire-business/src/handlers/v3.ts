import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v3Handler = new Hono().get(
  '/v3/accounts/:ican/transactions',
  sValidator(
    'param',
    v.object({
      ican: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The ican of the account to retrieve',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The ican of the account to retrieve'),
      ),
    }),
  ),
  sValidator(
    'query',
    v.partial(
      v.object({
        limit: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return. Defaults to 10 - max is 200.',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The number of records to return. Defaults to 10 - max is 200.'),
        ),
        dateRangeFrom: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'A millisecond epoch time specifying the date range start date.',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('A millisecond epoch time specifying the date range start date.'),
        ),
        dateRangeTo: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'A millisecond epoch time specifying the date range end date.',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('A millisecond epoch time specifying the date range end date.'),
        ),
        startAfter: v.pipe(
          v.string(),
          v.description(
            'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
