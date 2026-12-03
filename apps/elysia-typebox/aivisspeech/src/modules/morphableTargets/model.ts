import { t, type UnwrapSchema } from 'elysia'
import { MorphableTargetInfoSchema } from '../../components/schemas'

export const MorphableTargetsModel = {
  morphable_targetsQuery: t.Object({
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
  morphable_targetsBody: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    title: 'Base Style Ids',
  }),
  morphable_targetsResponse200: t.Array(t.Record(t.String(), MorphableTargetInfoSchema), {
    title: 'Response Morphable Targets Morphable Targets Post',
  }),
} as const

export type MorphableTargetsModel = {
  [k in keyof typeof MorphableTargetsModel]: UnwrapSchema<(typeof MorphableTargetsModel)[k]>
}
