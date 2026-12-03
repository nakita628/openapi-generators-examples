import { t, type UnwrapSchema } from 'elysia'
import { TeamSchema, TeamSimpleSchema } from '../../components/schemas'

export const TeamsModel = {
  getTeamsParams: t.Object({ page_num: t.Integer({ maximum: 9007199254740991 }) }),
  getTeamsHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getTeamsResponse200: t.Array(TeamSchema),
  getTeamsKeysParams: t.Object({ page_num: t.Integer({ maximum: 9007199254740991 }) }),
  getTeamsKeysHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getTeamsKeysResponse200: t.Array(t.String()),
  getTeamsSimpleParams: t.Object({ page_num: t.Integer({ maximum: 9007199254740991 }) }),
  getTeamsSimpleHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getTeamsSimpleResponse200: t.Array(TeamSimpleSchema),
  getTeamsByYearParams: t.Object({ page_num: t.Integer({ maximum: 9007199254740991 }) }),
  getTeamsByYearHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getTeamsByYearResponse200: t.Array(TeamSchema),
  getTeamsByYearKeysParams: t.Object({ page_num: t.Integer({ maximum: 9007199254740991 }) }),
  getTeamsByYearKeysHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getTeamsByYearKeysResponse200: t.Array(t.String(), { description: 'Array of Team Keys' }),
  getTeamsByYearSimpleParams: t.Object({ page_num: t.Integer({ maximum: 9007199254740991 }) }),
  getTeamsByYearSimpleHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getTeamsByYearSimpleResponse200: t.Array(TeamSimpleSchema),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
