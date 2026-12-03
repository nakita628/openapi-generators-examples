import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FramePhonemeSchema } from '../components'

const t = initTRPC.create()

export const frameSynthesisRouter = t.router({
  postFrameSynthesis: t.procedure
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
          f0: Schema.Array(Schema.Number).annotate({ description: 'フレームごとの基本周波数' }),
          volume: Schema.Array(Schema.Number).annotate({ description: 'フレームごとの音量' }),
          phonemes: Schema.Array(FramePhonemeSchema).annotate({ description: '音素のリスト' }),
          volumeScale: Schema.Number.annotate({ description: '全体の音量' }),
          outputSamplingRate: Schema.Number.check(Schema.isInt()).annotate({
            description: '音声データの出力サンプリングレート',
          }),
          outputStereo: Schema.Boolean.annotate({
            description: '音声データをステレオ出力するか否か',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
