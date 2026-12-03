import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const webhookCreateJsonRouter = t.router({
  postWebhookCreateJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.String,
          action: Schema.String,
          callback: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('force_all'))),
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          store_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
