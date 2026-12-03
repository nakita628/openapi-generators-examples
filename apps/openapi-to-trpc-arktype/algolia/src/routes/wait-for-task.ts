import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const waitForTaskRouter = t.router({
  getWaitForTask: t.procedure
    .input(
      type({
        indexName: 'string',
        taskID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
