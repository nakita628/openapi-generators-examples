import { t, type UnwrapSchema } from 'elysia'

export const FantasydefensebyseasonbyteamModel = {
  FantasyDefenseSeasonStatsByTeamParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    team: t.String(),
  }),
} as const

export type FantasydefensebyseasonbyteamModel = {
  [k in keyof typeof FantasydefensebyseasonbyteamModel]: UnwrapSchema<
    (typeof FantasydefensebyseasonbyteamModel)[k]
  >
}
