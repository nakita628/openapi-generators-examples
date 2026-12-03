import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ImportErrorCollectionSchema, ImportErrorSchema } from '../components'

const t = initTRPC.create()

export const importErrorsRouter = t.router({
  getImportErrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportErrorCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportErrorsImportErrorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ import_error_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportErrorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
