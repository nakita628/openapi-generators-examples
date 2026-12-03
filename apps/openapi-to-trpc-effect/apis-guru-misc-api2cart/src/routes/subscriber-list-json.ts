import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SubscriberSchema } from '../components'

const t = initTRPC.create()

export const subscriberListJsonRouter = t.router({
  getSubscriberListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          subscribed: Schema.optionalKey(Schema.Boolean),
          store_id: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          params: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('force_all'))),
          exclude: Schema.optionalKey(Schema.String),
          created_from: Schema.optionalKey(Schema.String),
          created_to: Schema.optionalKey(Schema.String),
          modified_from: Schema.optionalKey(Schema.String),
          modified_to: Schema.optionalKey(Schema.String),
          page_cursor: Schema.optionalKey(Schema.String),
          response_fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              subscribers: Schema.optionalKey(Schema.Array(SubscriberSchema)),
              total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
