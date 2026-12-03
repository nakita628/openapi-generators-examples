import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DagWarningCollectionSchema } from '../components'

const t = initTRPC.create()

export const dagWarningsRouter = t.router({
  getDagWarnings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.optionalKey(Schema.String),
          warning_type: Schema.optionalKey(Schema.String),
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
    .output(Schema.toStandardSchemaV1(DagWarningCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
