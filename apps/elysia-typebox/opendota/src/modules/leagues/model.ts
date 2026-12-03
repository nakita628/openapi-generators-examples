import { t, type UnwrapSchema } from 'elysia'

export const LeaguesModel = {
  get_leagues_by_league_idParams: t.Object({ league_id: t.Integer({ maximum: 9007199254740991 }) }),
  get_leagues_by_league_id_select_matchesParams: t.Object({
    league_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  get_leagues_by_league_id_select_match_idsParams: t.Object({
    league_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  get_leagues_by_league_id_select_teamsParams: t.Object({
    league_id: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type LeaguesModel = {
  [k in keyof typeof LeaguesModel]: UnwrapSchema<(typeof LeaguesModel)[k]>
}
