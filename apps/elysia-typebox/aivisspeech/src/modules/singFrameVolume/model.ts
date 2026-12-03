import { t, type UnwrapSchema } from 'elysia'

export const SingFrameVolumeModel = {
  sing_frame_volumeQuery: t.Object({
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
  sing_frame_volumeResponse200: t.Array(t.Number(), {
    title: 'Response Sing Frame Volume Sing Frame Volume Post',
  }),
} as const

export type SingFrameVolumeModel = {
  [k in keyof typeof SingFrameVolumeModel]: UnwrapSchema<(typeof SingFrameVolumeModel)[k]>
}
