import { t, type UnwrapSchema } from 'elysia'

export const AudioQueryFromPresetModel = {
  audio_query_from_presetQuery: t.Object({
    text: t.String({ title: 'Text' }),
    preset_id: t.Integer({ maximum: 9007199254740991, title: 'Preset Id' }),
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

export type AudioQueryFromPresetModel = {
  [k in keyof typeof AudioQueryFromPresetModel]: UnwrapSchema<(typeof AudioQueryFromPresetModel)[k]>
}
