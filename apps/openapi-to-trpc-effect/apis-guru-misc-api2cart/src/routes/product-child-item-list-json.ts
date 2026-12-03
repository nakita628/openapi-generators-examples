import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ModelResponseProductChildItemListSchema } from '../components'

const t = initTRPC.create()

export const productChildItemListJsonRouter = t.router({
  getProductChildItemListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_cursor: Schema.optionalKey(Schema.String),
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          params: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('force_all'))),
          response_fields: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          created_from: Schema.optionalKey(Schema.String),
          created_to: Schema.optionalKey(Schema.String),
          modified_from: Schema.optionalKey(Schema.String),
          modified_to: Schema.optionalKey(Schema.String),
          product_id: Schema.optionalKey(Schema.String),
          product_ids: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
          currency_id: Schema.optionalKey(Schema.String),
          avail_sale: Schema.optionalKey(Schema.Boolean),
          report_request_id: Schema.optionalKey(Schema.String),
          disable_report_cache: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelResponseProductChildItemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
