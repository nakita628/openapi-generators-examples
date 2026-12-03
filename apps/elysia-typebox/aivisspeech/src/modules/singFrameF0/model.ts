import { t, type UnwrapSchema } from 'elysia'

export const SingFrameF0Model = {
  sing_frame_f0Query: t.Object({
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
  sing_frame_f0Response200: t.Array(t.Number(), {
    title: 'Response Sing Frame F0 Sing Frame F0 Post',
  }),
} as const

export type SingFrameF0Model = {
  [k in keyof typeof SingFrameF0Model]: UnwrapSchema<(typeof SingFrameF0Model)[k]>
}
