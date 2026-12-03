import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProductPriceAddSchema } from '../components'

const t = initTRPC.create()

export const productPriceAddJsonRouter = t.router({
  postProductPriceAddJson: t.procedure
    .input(Schema.toStandardSchemaV1(ProductPriceAddSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Struct({ status: Schema.optionalKey(Schema.String) })),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
