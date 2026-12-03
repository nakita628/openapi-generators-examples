import { t, type UnwrapSchema } from 'elysia'
import { GameSchema } from '../../components/schemas'

export const UpcomingschedulebyplayerModel = {
  UpcomingScheduleByPlayerParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    playerid: t.String(),
  }),
  UpcomingScheduleByPlayerResponse200: t.Array(GameSchema),
} as const

export type UpcomingschedulebyplayerModel = {
  [k in keyof typeof UpcomingschedulebyplayerModel]: UnwrapSchema<
    (typeof UpcomingschedulebyplayerModel)[k]
  >
}
