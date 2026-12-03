import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AudioQuerySchema } from '../components'

const t = initTRPC.create()

export const multiSynthesisRouter = t.router({
  postMultiSynthesis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speaker: Schema.Number.check(Schema.isInt()),
          enable_interrogative_upspeak: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          }),
          core_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            }),
          ),
          body: Schema.Array(AudioQuerySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
