import { t, type UnwrapSchema } from 'elysia'

export const SingFrameAudioQueryModel = {
  sing_frame_audio_queryQuery: t.Object({
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
} as const

export type SingFrameAudioQueryModel = {
  [k in keyof typeof SingFrameAudioQueryModel]: UnwrapSchema<(typeof SingFrameAudioQueryModel)[k]>
}
