import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasServiceLogsSchema, EnumSortOrderSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceLogsRouter = t.router({
  postDbaasServiceLogsServiceName: t.procedure
    .input(
      type({
        'service-name': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500'))
          .describe('How many log entries to receive at most, up to 500 (default: 100)'),
        'sort-order?': EnumSortOrderSchema.describe('Sort order for log messages (default: desc)'),
        'offset?': type('string').describe('Opaque offset identifier'),
      }),
    )
    .output(DbaasServiceLogsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
