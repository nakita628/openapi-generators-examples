import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SubUserJSONWebTokenSchema } from '../components'

const t = initTRPC.create()

export const makeSubUserKeyRouter = t.router({
  postMakeSubUserKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiID: Schema.String,
          apiKey: Schema.String,
          siteName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('localhost'))),
          endPoints: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['*'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubUserJSONWebTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
