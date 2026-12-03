import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const cartScriptAddJsonRouter = t.router({
  postCartScriptAddJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          html: Schema.optionalKey(Schema.String),
          src: Schema.optionalKey(Schema.String),
          load_method: Schema.optionalKey(Schema.String),
          scope: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('storefront'))),
          store_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ script_id: Schema.optionalKey(Schema.String) }),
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
