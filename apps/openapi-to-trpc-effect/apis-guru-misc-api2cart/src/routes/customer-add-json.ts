import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CustomerAddSchema } from '../components'

const t = initTRPC.create()

export const customerAddJsonRouter = t.router({
  postCustomerAddJson: t.procedure
    .input(Schema.toStandardSchemaV1(CustomerAddSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ customer_id: Schema.optionalKey(Schema.String) }),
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
