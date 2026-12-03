import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const couponsRouter = t.router({
  postCoupons: t.procedure
    .input(
      type({
        collectionId: type('string.uuid.v4').describe(
          'The id of the coupon collection for which the coupons will be created',
        ),
        coupons: type(type(type('string').describe('Name of the coupon')).array())
          .and(type('1 <= unknown[] <= 10000'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
