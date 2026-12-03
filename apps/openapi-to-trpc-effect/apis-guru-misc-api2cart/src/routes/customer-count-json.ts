import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const customerCountJsonRouter = t.router({
  getCustomerCountJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.optionalKey(Schema.String),
          created_from: Schema.optionalKey(Schema.String),
          created_to: Schema.optionalKey(Schema.String),
          modified_from: Schema.optionalKey(Schema.String),
          modified_to: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          customer_list_id: Schema.optionalKey(Schema.String),
          avail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              customers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
