import { t, type UnwrapSchema } from 'elysia'

export const FantasydefensebygamebyteamModel = {
  FantasyDefenseGameStatsByTeamParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    team: t.String(),
  }),
} as const

export type FantasydefensebygamebyteamModel = {
  [k in keyof typeof FantasydefensebygamebyteamModel]: UnwrapSchema<
    (typeof FantasydefensebygamebyteamModel)[k]
  >
}
