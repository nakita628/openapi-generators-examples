import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OperationSchema } from '../components'

const t = initTRPC.create()

export const operationsRouter = t.router({
  getOperationsOperationId: t.procedure
    .input(
      type({
        'operation-id': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
