import { t, type UnwrapSchema } from 'elysia'
import { SpeakerSchema } from '../../components/schemas'

export const SingersModel = {
  singersQuery: t.Object({
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
  singersResponse200: t.Array(SpeakerSchema, { title: 'Response Singers Singers Get' }),
} as const

export type SingersModel = {
  [k in keyof typeof SingersModel]: UnwrapSchema<(typeof SingersModel)[k]>
}
