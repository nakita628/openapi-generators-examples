import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const customGatewayRouter = t.router({
  postCustomGatewayPaymentOwnershipId: t.procedure
    .input(
      type({
        ownershipId: 'string',
        amount: 'number.integer',
        'date?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'feeAmount?': 'number.integer',
        'marketplaceAmount?': 'number.integer',
        'developerAmount?': 'number.integer',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomGatewayRefundOwnershipId: t.procedure
    .input(
      type({
        ownershipId: 'string',
        amount: 'number.integer',
        'date?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'feeAmount?': 'number.integer',
        'marketplaceAmount?': 'number.integer',
        'developerAmount?': 'number.integer',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
