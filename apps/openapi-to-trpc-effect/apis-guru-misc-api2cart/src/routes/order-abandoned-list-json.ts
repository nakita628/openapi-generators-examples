import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ModelResponseOrderAbandonedListSchema } from '../components'

const t = initTRPC.create()

export const orderAbandonedListJsonRouter = t.router({
  getOrderAbandonedListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.optionalKey(Schema.String),
          customer_email: Schema.optionalKey(Schema.String),
          created_to: Schema.optionalKey(Schema.String),
          created_from: Schema.optionalKey(Schema.String),
          modified_to: Schema.optionalKey(Schema.String),
          modified_from: Schema.optionalKey(Schema.String),
          skip_empty_email: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          store_id: Schema.optionalKey(Schema.String),
          page_cursor: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('customer,totals,items')),
          ),
          response_fields: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelResponseOrderAbandonedListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
