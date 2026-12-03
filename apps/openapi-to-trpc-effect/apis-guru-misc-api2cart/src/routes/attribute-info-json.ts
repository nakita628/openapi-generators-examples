import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { StoreAttributeSchema } from '../components'

const t = initTRPC.create()

export const attributeInfoJsonRouter = t.router({
  getAttributeInfoJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
          params: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('force_all'))),
          exclude: Schema.optionalKey(Schema.String),
          response_fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(StoreAttributeSchema),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
