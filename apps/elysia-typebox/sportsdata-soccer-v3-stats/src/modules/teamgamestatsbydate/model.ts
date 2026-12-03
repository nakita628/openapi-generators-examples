import { t, type UnwrapSchema } from 'elysia'
import { TeamGameSchema } from '../../components/schemas'

export const TeamgamestatsbydateModel = {
  TeamGameStatsByDateParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    date: t.String(),
  }),
  TeamGameStatsByDateResponse200: t.Array(TeamGameSchema),
} as const

export type TeamgamestatsbydateModel = {
  [k in keyof typeof TeamgamestatsbydateModel]: UnwrapSchema<(typeof TeamgamestatsbydateModel)[k]>
}
