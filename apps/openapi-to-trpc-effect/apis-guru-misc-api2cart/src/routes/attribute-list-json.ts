import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ModelResponseAttributeListSchema } from '../components'

const t = initTRPC.create()

export const attributeListJsonRouter = t.router({
  getAttributeListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          type: Schema.optionalKey(Schema.String),
          attribute_ids: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('id,name,code,type')),
          ),
          exclude: Schema.optionalKey(Schema.String),
          response_fields: Schema.optionalKey(Schema.String),
          visible: Schema.optionalKey(Schema.Boolean),
          required: Schema.optionalKey(Schema.Boolean),
          system: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelResponseAttributeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
