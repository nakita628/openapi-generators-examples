import { t, type UnwrapSchema } from 'elysia'
import { GameSchema } from '../../components/schemas'

export const TeamscheduleModel = {
  TeamScheduleParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    team: t.String(),
  }),
  TeamScheduleResponse200: t.Array(GameSchema),
} as const

export type TeamscheduleModel = {
  [k in keyof typeof TeamscheduleModel]: UnwrapSchema<(typeof TeamscheduleModel)[k]>
}
