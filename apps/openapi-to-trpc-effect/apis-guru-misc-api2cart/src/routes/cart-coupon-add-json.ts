import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CartCouponAddSchema } from '../components'

const t = initTRPC.create()

export const cartCouponAddJsonRouter = t.router({
  postCartCouponAddJson: t.procedure
    .input(Schema.toStandardSchemaV1(CartCouponAddSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ coupon_id: Schema.optionalKey(Schema.String) }),
          ),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
