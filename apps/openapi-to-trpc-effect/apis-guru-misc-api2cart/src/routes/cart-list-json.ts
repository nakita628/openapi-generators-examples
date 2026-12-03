import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const cartListJsonRouter = t.router({
  getCartListJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              supported_carts: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    cart_id: Schema.optionalKey(Schema.String),
                    cart_name: Schema.optionalKey(Schema.String),
                    cart_versions: Schema.optionalKey(Schema.String),
                    params: Schema.optionalKey(Schema.Array(Schema.String)),
                  }),
                ),
              ),
            }),
          ),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
