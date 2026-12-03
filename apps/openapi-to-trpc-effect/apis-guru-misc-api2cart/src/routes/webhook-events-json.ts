import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const webhookEventsJsonRouter = t.router({
  getWebhookEventsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              events: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    action: Schema.optionalKey(Schema.String),
                    entity: Schema.optionalKey(Schema.String),
                    webhook_name: Schema.optionalKey(Schema.String),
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
