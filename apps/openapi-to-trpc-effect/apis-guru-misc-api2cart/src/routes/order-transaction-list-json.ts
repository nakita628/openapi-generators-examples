import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ModelResponseOrderTransactionListSchema } from '../components'

const t = initTRPC.create()

export const orderTransactionListJsonRouter = t.router({
  getOrderTransactionListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          order_ids: Schema.String,
          store_id: Schema.optionalKey(Schema.String),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('id,order_id,amount,description')),
          ),
          response_fields: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelResponseOrderTransactionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
