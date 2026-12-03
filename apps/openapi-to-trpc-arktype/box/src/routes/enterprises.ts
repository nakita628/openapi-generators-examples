import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DevicePinnersSchema } from '../components'

const t = initTRPC.create()

export const enterprisesRouter = t.router({
  getEnterprisesEnterpriseIdDevicePinners: t.procedure
    .input(
      type({
        enterprise_id: 'string',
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
        'direction?': "'ASC' | 'DESC'",
      }),
    )
    .output(DevicePinnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
