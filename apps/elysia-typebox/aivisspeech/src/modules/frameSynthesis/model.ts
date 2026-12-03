import { t, type UnwrapSchema } from 'elysia'

export const FrameSynthesisModel = {
  frame_synthesisQuery: t.Object({
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
} as const

export type FrameSynthesisModel = {
  [k in keyof typeof FrameSynthesisModel]: UnwrapSchema<(typeof FrameSynthesisModel)[k]>
}
