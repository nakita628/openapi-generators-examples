import { t, type UnwrapSchema } from 'elysia'
import { DailyFantasyPlayerSchema } from '../../components/schemas'

export const DailyfantasyplayersModel = {
  DailyFantasyPlayersParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    date: t.String(),
  }),
  DailyFantasyPlayersResponse200: t.Array(DailyFantasyPlayerSchema),
} as const

export type DailyfantasyplayersModel = {
  [k in keyof typeof DailyfantasyplayersModel]: UnwrapSchema<(typeof DailyfantasyplayersModel)[k]>
}
