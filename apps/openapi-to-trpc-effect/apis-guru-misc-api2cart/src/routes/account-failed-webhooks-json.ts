import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { A2CDateTimeSchema } from '../components'

const t = initTRPC.create()

export const accountFailedWebhooksJsonRouter = t.router({
  getAccountFailedWebhooksJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          ids: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              all_failed_webhook: Schema.optionalKey(Schema.String),
              webhook: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    entity_id: Schema.optionalKey(Schema.String),
                    time: Schema.optionalKey(A2CDateTimeSchema),
                    webhook_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
