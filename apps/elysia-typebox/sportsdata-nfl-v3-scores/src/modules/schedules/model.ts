import { t, type UnwrapSchema } from 'elysia'
import { ScheduleSchema } from '../../components/schemas'

export const SchedulesModel = {
  ScheduleParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  ScheduleResponse200: t.Array(ScheduleSchema),
} as const

export type SchedulesModel = {
  [k in keyof typeof SchedulesModel]: UnwrapSchema<(typeof SchedulesModel)[k]>
}
