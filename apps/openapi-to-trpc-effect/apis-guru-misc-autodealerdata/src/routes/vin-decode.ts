import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const vinDecodeRouter = t.router({
  getVinDecode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jwt: Schema.String,
          vin: Schema.String,
          passEmpty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeRecall: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
