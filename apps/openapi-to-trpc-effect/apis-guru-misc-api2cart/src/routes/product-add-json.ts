import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProductAddSchema } from '../components'

const t = initTRPC.create()

export const productAddJsonRouter = t.router({
  postProductAddJson: t.procedure
    .input(Schema.toStandardSchemaV1(ProductAddSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ product_id: Schema.optionalKey(Schema.String) }),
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
