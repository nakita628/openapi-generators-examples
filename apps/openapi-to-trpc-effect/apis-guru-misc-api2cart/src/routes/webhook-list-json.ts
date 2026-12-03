import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhookListJsonRouter = t.router({
  getWebhookListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('id,entity,action,callback')),
          ),
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          entity: Schema.optionalKey(Schema.String),
          action: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          ids: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ webhook: Schema.optionalKey(Schema.Array(WebhookSchema)) }),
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
