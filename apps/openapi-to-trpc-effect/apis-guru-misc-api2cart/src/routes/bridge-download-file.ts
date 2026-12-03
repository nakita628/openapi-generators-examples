import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const bridgeDownloadFileRouter = t.router({
  getBridgeDownloadFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          whitelabel: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
