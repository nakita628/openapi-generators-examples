import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConnzResponseSchema } from '../components'

const t = initTRPC.create()

export const connzRouter = t.router({
  getConnz: t.procedure
    .input(
      type({
        'sort?': "'in_msgs' | 'out_msgs' | 'in_bytes' | 'out_bytes'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'uid?': 'string',
        'node_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ConnzResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
