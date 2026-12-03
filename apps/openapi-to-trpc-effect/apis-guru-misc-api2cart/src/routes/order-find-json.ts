import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { OrderSchema } from '../components'

const t = initTRPC.create()

export const orderFindJsonRouter = t.router({
  getOrderFindJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.optionalKey(Schema.String),
          customer_email: Schema.optionalKey(Schema.String),
          order_status: Schema.optionalKey(Schema.String),
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('order_id,customer,totals,address,items,bundles,status'),
            ),
          ),
          exclude: Schema.optionalKey(Schema.String),
          created_to: Schema.optionalKey(Schema.String),
          created_from: Schema.optionalKey(Schema.String),
          modified_to: Schema.optionalKey(Schema.String),
          modified_from: Schema.optionalKey(Schema.String),
          financial_status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ order: Schema.optionalKey(Schema.Array(OrderSchema)) }),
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
