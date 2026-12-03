import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const initializeSpeakerRouter = t.router({
  postInitializeSpeaker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speaker: Schema.Number.check(Schema.isInt()),
          skip_reinit: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: '既にロード済みの音声合成モデルの再ロードをスキップするかどうか',
          }),
          core_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
