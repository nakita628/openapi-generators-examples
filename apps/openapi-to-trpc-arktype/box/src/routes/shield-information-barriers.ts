import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EnterpriseBaseSchema,
  ShieldInformationBarrierSchema,
  ShieldInformationBarriersSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarriersRouter = t.router({
  getShieldInformationBarriersShieldInformationBarrierId: t.procedure
    .input(type({ shield_information_barrier_id: 'string' }))
    .output(ShieldInformationBarrierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarriersChangeStatus: t.procedure
    .input(
      type({
        id: type('string').describe('The ID of the shield information barrier.'),
        status: type("'pending' | 'disabled'").describe(
          'The desired status for the shield information barrier.',
        ),
      }),
    )
    .output(ShieldInformationBarrierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarriers: t.procedure
    .input(
      type({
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
    .output(ShieldInformationBarriersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarriers: t.procedure
    .input(
      type({
        enterprise: EnterpriseBaseSchema.describe(
          'The `type` and `id` of enterprise this barrier is under.',
        ),
      }),
    )
    .output(ShieldInformationBarrierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
