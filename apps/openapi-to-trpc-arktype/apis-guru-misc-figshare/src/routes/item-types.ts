import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ItemTypeSchema } from '../components'

const t = initTRPC.create()

export const itemTypesRouter = t.router({
  getItemTypes: t.procedure
    .input(
      type({
        'group_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type(ItemTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
