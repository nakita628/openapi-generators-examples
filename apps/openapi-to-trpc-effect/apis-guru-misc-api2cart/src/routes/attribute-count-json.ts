import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const attributeCountJsonRouter = t.router({
  getAttributeCountJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
          visible: Schema.optionalKey(Schema.Boolean),
          required: Schema.optionalKey(Schema.Boolean),
          system: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              attributes_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
