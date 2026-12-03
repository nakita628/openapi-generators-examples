import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const cartGiftcardAddJsonRouter = t.router({
  postCartGiftcardAddJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.Number,
          code: Schema.optionalKey(Schema.String),
          owner_email: Schema.optionalKey(Schema.String),
          recipient_email: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              code: Schema.optionalKey(Schema.String),
              id: Schema.optionalKey(Schema.String),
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
