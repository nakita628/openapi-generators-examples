import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const productVariantDeleteJsonRouter = t.router({
  deleteProductVariantDeleteJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, product_id: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.String) })),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
