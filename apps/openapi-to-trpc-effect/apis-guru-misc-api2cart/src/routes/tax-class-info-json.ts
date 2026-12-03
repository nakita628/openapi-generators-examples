import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TaxClassSchema } from '../components'

const t = initTRPC.create()

export const taxClassInfoJsonRouter = t.router({
  getTaxClassInfoJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tax_class_id: Schema.String,
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('tax_class_id,name,avail')),
          ),
          response_fields: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(TaxClassSchema),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
