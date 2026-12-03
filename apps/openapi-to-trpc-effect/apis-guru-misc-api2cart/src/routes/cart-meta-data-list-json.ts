import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ModelResponseCartMetaDataListSchema } from '../components'

const t = initTRPC.create()

export const cartMetaDataListJsonRouter = t.router({
  getCartMetaDataListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String,
          entity: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('product'))),
          store_id: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          params: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('key,value'))),
          response_fields: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelResponseCartMetaDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
