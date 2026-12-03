import { t, type UnwrapSchema } from 'elysia'
import { AudioQuerySchema } from '../../components/schemas'

export const MultiSynthesisModel = {
  multi_synthesisQuery: t.Object({
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    enable_interrogative_upspeak: t.Optional(
      t.Boolean({
        title: 'Enable Interrogative Upspeak',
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
  multi_synthesisBody: t.Array(AudioQuerySchema, { title: 'Queries' }),
} as const

export type MultiSynthesisModel = {
  [k in keyof typeof MultiSynthesisModel]: UnwrapSchema<(typeof MultiSynthesisModel)[k]>
}
