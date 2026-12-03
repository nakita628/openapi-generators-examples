import { t, type UnwrapSchema } from 'elysia'
import { AccentPhraseSchema } from '../../components/schemas'

export const AccentPhrasesModel = {
  accent_phrasesQuery: t.Object({
    text: t.String({ title: 'Text' }),
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    is_kana: t.Optional(t.Boolean({ title: 'Is Kana', default: false })),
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
  accent_phrasesResponse200: t.Array(AccentPhraseSchema, {
    title: 'Response Accent Phrases Accent Phrases Post',
  }),
} as const

export type AccentPhrasesModel = {
  [k in keyof typeof AccentPhrasesModel]: UnwrapSchema<(typeof AccentPhrasesModel)[k]>
}
