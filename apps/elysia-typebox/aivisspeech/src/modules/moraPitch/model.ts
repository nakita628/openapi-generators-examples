import { t, type UnwrapSchema } from 'elysia'
import { AccentPhraseSchema } from '../../components/schemas'

export const MoraPitchModel = {
  mora_pitchQuery: t.Object({
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
  mora_pitchBody: t.Array(AccentPhraseSchema, { title: 'Accent Phrases' }),
  mora_pitchResponse200: t.Array(AccentPhraseSchema, {
    title: 'Response Mora Pitch Mora Pitch Post',
  }),
} as const

export type MoraPitchModel = {
  [k in keyof typeof MoraPitchModel]: UnwrapSchema<(typeof MoraPitchModel)[k]>
}
