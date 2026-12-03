import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SigninSchema } from '../components'

const t = initTRPC.create()

export const signinsRouter = t.router({
  getSignins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          less_than: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SigninSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
