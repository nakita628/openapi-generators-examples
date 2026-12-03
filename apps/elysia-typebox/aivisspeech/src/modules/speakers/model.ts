import { t, type UnwrapSchema } from 'elysia'
import { SpeakerSchema } from '../../components/schemas'

export const SpeakersModel = {
  speakersQuery: t.Object({
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
  speakersResponse200: t.Array(SpeakerSchema, { title: 'Response Speakers Speakers Get' }),
} as const

export type SpeakersModel = {
  [k in keyof typeof SpeakersModel]: UnwrapSchema<(typeof SpeakersModel)[k]>
}
