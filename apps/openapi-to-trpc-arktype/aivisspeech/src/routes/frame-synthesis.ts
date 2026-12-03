import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FramePhonemeSchema } from '../components'

const t = initTRPC.create()

export const frameSynthesisRouter = t.router({
  postFrameSynthesis: t.procedure
    .input(
      type({
        speaker: 'number.integer',
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
        f0: type('number[]').describe('フレームごとの基本周波数'),
        volume: type('number[]').describe('フレームごとの音量'),
        phonemes: type(FramePhonemeSchema).array().describe('音素のリスト'),
        volumeScale: type('number').describe('全体の音量'),
        outputSamplingRate: type('number.integer').describe('音声データの出力サンプリングレート'),
        outputStereo: type('boolean').describe('音声データをステレオ出力するか否か'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
