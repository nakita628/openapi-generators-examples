import { t, type UnwrapSchema } from 'elysia'

export const TeamsModel = {
  get_teamsQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  get_teams_by_team_idParams: t.Object({ team_id: t.Integer({ maximum: 9007199254740991 }) }),
  get_teams_by_team_id_select_matchesParams: t.Object({
    team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  get_teams_by_team_id_select_playersParams: t.Object({
    team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  get_teams_by_team_id_select_heroesParams: t.Object({
    team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
