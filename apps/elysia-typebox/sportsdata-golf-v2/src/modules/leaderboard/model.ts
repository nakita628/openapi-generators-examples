import { t, type UnwrapSchema } from 'elysia'

export const LeaderboardModel = {
  LeaderboardParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    tournamentid: t.String(),
  }),
} as const

export type LeaderboardModel = {
  [k in keyof typeof LeaderboardModel]: UnwrapSchema<(typeof LeaderboardModel)[k]>
}
