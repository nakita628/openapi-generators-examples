import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProductImageAddSchema } from '../components'

const t = initTRPC.create()

export const productImageAddJsonRouter = t.router({
  postProductImageAddJson: t.procedure
    .input(Schema.toStandardSchemaV1(ProductImageAddSchema))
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
