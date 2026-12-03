import { t, type UnwrapSchema } from 'elysia'

export const CancellableSynthesisModel = {
  cancellable_synthesisQuery: t.Object({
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
} as const

export type CancellableSynthesisModel = {
  [k in keyof typeof CancellableSynthesisModel]: UnwrapSchema<(typeof CancellableSynthesisModel)[k]>
}
