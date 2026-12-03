import { t, type UnwrapSchema } from 'elysia'
import { TimeframeSchema } from '../../components/schemas'

export const TimeframesModel = {
  TimeframesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    type: t.UnionEnum(['current', 'upcoming', 'completed', 'recent', 'all'], {
      default: 'current',
    }),
  }),
  TimeframesResponse200: t.Array(TimeframeSchema),
} as const

export type TimeframesModel = {
  [k in keyof typeof TimeframesModel]: UnwrapSchema<(typeof TimeframesModel)[k]>
}
