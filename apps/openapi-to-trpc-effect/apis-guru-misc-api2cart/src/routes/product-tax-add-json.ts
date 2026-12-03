import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProductTaxAddSchema } from '../components'

const t = initTRPC.create()

export const productTaxAddJsonRouter = t.router({
  postProductTaxAddJson: t.procedure
    .input(Schema.toStandardSchemaV1(ProductTaxAddSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ tax_class_id: Schema.optionalKey(Schema.String) }),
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
