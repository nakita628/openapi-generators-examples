import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileVersionLegalHoldSchema, FileVersionLegalHoldsSchema } from '../components'

const t = initTRPC.create()

export const fileVersionLegalHoldsRouter = t.router({
  getFileVersionLegalHoldsFileVersionLegalHoldId: t.procedure
    .input(type({ file_version_legal_hold_id: 'string' }))
    .output(FileVersionLegalHoldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileVersionLegalHolds: t.procedure
    .input(
      type({
        policy_id: 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(FileVersionLegalHoldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
