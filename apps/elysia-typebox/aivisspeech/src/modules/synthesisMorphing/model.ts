import { t, type UnwrapSchema } from 'elysia'

export const SynthesisMorphingModel = {
  _synthesis_morphingQuery: t.Object({
    base_speaker: t.Integer({ maximum: 9007199254740991, title: 'Base Speaker' }),
    target_speaker: t.Integer({ maximum: 9007199254740991, title: 'Target Speaker' }),
    morph_rate: t.Number({ minimum: 0, maximum: 1, title: 'Morph Rate' }),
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
} as const

export type SynthesisMorphingModel = {
  [k in keyof typeof SynthesisMorphingModel]: UnwrapSchema<(typeof SynthesisMorphingModel)[k]>
}
