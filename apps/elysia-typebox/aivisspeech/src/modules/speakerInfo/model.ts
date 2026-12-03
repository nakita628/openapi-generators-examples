import { t, type UnwrapSchema } from 'elysia'

export const SpeakerInfoModel = {
  speaker_infoQuery: t.Object({
    speaker_uuid: t.String({ title: 'Speaker Uuid' }),
    resource_format: t.Optional(
      t.UnionEnum(['base64', 'url'], { title: 'Resource Format', default: 'base64' }),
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

export type SpeakerInfoModel = {
  [k in keyof typeof SpeakerInfoModel]: UnwrapSchema<(typeof SpeakerInfoModel)[k]>
}
