import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ModelResponseCartCatalogPriceRulesListSchema } from '../components'

const t = initTRPC.create()

export const cartCatalogPriceRulesListJsonRouter = t.router({
  getCartCatalogPriceRulesListJson: t.procedure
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
          ids: Schema.optionalKey(Schema.String),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('id,name,description')),
          ),
          response_fields: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelResponseCartCatalogPriceRulesListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
