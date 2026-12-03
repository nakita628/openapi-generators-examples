import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProductVariantImageAddSchema } from '../components'

const t = initTRPC.create()

export const productVariantImageAddJsonRouter = t.router({
  postProductVariantImageAddJson: t.procedure
    .input(Schema.toStandardSchemaV1(ProductVariantImageAddSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              image_path: Schema.optionalKey(Schema.String),
            }),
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
