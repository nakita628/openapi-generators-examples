import { t, type UnwrapSchema } from 'elysia'

export const IsInitializedSpeakerModel = {
  is_initialized_speakerQuery: t.Object({
    speaker: t.Integer({ maximum: 9007199254740991, title: 'Speaker' }),
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
  is_initialized_speakerResponse200: t.Boolean({
    title: 'Response Is Initialized Speaker Is Initialized Speaker Get',
  }),
} as const

export type IsInitializedSpeakerModel = {
  [k in keyof typeof IsInitializedSpeakerModel]: UnwrapSchema<(typeof IsInitializedSpeakerModel)[k]>
}
