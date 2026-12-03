import { t, type UnwrapSchema } from 'elysia'
import { AccentPhraseSchema } from '../../components/schemas'

export const MoraLengthModel = {
  mora_lengthQuery: t.Object({
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
  mora_lengthBody: t.Array(AccentPhraseSchema, { title: 'Accent Phrases' }),
  mora_lengthResponse200: t.Array(AccentPhraseSchema, {
    title: 'Response Mora Length Mora Length Post',
  }),
} as const

export type MoraLengthModel = {
  [k in keyof typeof MoraLengthModel]: UnwrapSchema<(typeof MoraLengthModel)[k]>
}
