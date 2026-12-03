import { t, type UnwrapSchema } from 'elysia'

export const IdpplayergameprojectionstatsbyplayeridModel = {
  IdpProjectedPlayerGameStatsByPlayerWInjuriesLineupsDfsSalariesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    playerid: t.String(),
  }),
} as const

export type IdpplayergameprojectionstatsbyplayeridModel = {
  [k in keyof typeof IdpplayergameprojectionstatsbyplayeridModel]: UnwrapSchema<
    (typeof IdpplayergameprojectionstatsbyplayeridModel)[k]
  >
}
