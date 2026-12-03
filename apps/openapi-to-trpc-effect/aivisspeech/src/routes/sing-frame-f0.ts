import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FrameAudioQuerySchema, ScoreSchema } from '../components'

const t = initTRPC.create()

export const singFrameF0Router = t.router({
  postSingFrameF0: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speaker: Schema.Number.check(Schema.isInt()),
          core_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            }),
          ),
          score: ScoreSchema,
          frame_audio_query: FrameAudioQuerySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
