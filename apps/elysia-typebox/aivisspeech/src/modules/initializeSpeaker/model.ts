import { t, type UnwrapSchema } from 'elysia'

export const InitializeSpeakerModel = {
  initialize_speakerQuery: t.Object({
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    skip_reinit: t.Optional(
      t.Boolean({
        title: 'Skip Reinit',
        description: '既にロード済みの音声合成モデルの再ロードをスキップするかどうか',
        default: false,
      }),
    ),
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
} as const

export type InitializeSpeakerModel = {
  [k in keyof typeof InitializeSpeakerModel]: UnwrapSchema<(typeof InitializeSpeakerModel)[k]>
}
