import { t, type UnwrapSchema } from 'elysia'

export const AudioQueryModel = {
  audio_queryQuery: t.Object({
    text: t.String({ title: 'Text' }),
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    enable_katakana_english: t.Optional(
      t.Boolean({
        title: 'Enable Katakana English',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        default: true,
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

export type AudioQueryModel = {
  [k in keyof typeof AudioQueryModel]: UnwrapSchema<(typeof AudioQueryModel)[k]>
}
