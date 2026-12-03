import { t, type UnwrapSchema } from 'elysia'
import { AccentPhraseSchema } from '../../components/schemas'

export const MoraDataModel = {
  mora_dataQuery: t.Object({
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
  mora_dataBody: t.Array(AccentPhraseSchema, { title: 'Accent Phrases' }),
  mora_dataResponse200: t.Array(AccentPhraseSchema, { title: 'Response Mora Data Mora Data Post' }),
} as const

export type MoraDataModel = {
  [k in keyof typeof MoraDataModel]: UnwrapSchema<(typeof MoraDataModel)[k]>
}
