import { t, type UnwrapSchema } from 'elysia'
import { TeamSchema } from '../../components/schemas'

export const TeamsModel = {
  getTeamsQuery: t.Object({ conference: t.Optional(t.String()) }),
  getTeamsResponse200: t.Array(TeamSchema),
  getFbsTeamsQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 1869, maximum: 9007199254740991 })),
  }),
  getFbsTeamsResponse200: t.Array(TeamSchema),
  getTeamMatchupQuery: t.Object({
    team1: t.String(),
    team2: t.String(),
    minYear: t.Optional(t.Integer({ minimum: 1869, maximum: 9007199254740991 })),
    maxYear: t.Optional(t.Integer({ minimum: 1869, maximum: 9007199254740991 })),
  }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
