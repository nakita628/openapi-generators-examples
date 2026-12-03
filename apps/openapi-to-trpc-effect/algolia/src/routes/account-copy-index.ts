import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const accountCopyIndexRouter = t.router({
  getAccountCopyIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceIndexName: Schema.String,
          destinationAppID: Schema.String,
          destinationApiKey: Schema.String,
          destinationIndexName: Schema.String,
          batchSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
