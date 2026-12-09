import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TransactionSchema } from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3AccountsIcanTransactions: t.procedure
    .input(
      type({
        ican: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ican of the account to retrieve'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of records to return. Defaults to 10 - max is 200.'),
        'dateRangeFrom?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('A millisecond epoch time specifying the date range start date.'),
        'dateRangeTo?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('A millisecond epoch time specifying the date range end date.'),
        'startAfter?': type('string').describe(
          'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
        ),
      }),
    )
    .output(
      type({
        'links?': type(
          type({
            'rel?': type('string').describe(
              'The relationship of this link to the current object - self, next, prev page.',
            ),
            'href?': type('string').describe('The URL of the linked page'),
          }),
        ).array(),
        'content?': type(TransactionSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
