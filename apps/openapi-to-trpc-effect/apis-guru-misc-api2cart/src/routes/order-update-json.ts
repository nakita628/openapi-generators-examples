import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const orderUpdateJsonRouter = t.router({
  putOrderUpdateJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String,
          store_id: Schema.optionalKey(Schema.String),
          order_status: Schema.optionalKey(Schema.String),
          comment: Schema.optionalKey(Schema.String),
          admin_comment: Schema.optionalKey(Schema.String),
          admin_private_comment: Schema.optionalKey(Schema.String),
          date_modified: Schema.optionalKey(Schema.String),
          date_finished: Schema.optionalKey(Schema.String),
          financial_status: Schema.optionalKey(Schema.String),
          fulfillment_status: Schema.optionalKey(Schema.String),
          order_payment_method: Schema.optionalKey(Schema.String),
          send_notifications: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
