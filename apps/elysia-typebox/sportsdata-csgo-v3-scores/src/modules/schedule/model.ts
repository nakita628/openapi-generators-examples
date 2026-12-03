import { t, type UnwrapSchema } from 'elysia'
import { GameSchema } from '../../components/schemas'

export const ScheduleModel = {
  ScheduleParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    roundid: t.String(),
  }),
  ScheduleResponse200: t.Array(GameSchema),
} as const

export type ScheduleModel = {
  [k in keyof typeof ScheduleModel]: UnwrapSchema<(typeof ScheduleModel)[k]>
}
