import { t, type UnwrapSchema } from 'elysia'

export const TeamsModel = {
  getPipelineVariablesForTeamParams: t.Object({ username: t.String() }),
  createPipelineVariableForTeamParams: t.Object({ username: t.String() }),
  getPipelineVariableForTeamParams: t.Object({ username: t.String(), variable_uuid: t.String() }),
  updatePipelineVariableForTeamParams: t.Object({
    username: t.String(),
    variable_uuid: t.String(),
  }),
  deletePipelineVariableForTeamParams: t.Object({
    username: t.String(),
    variable_uuid: t.String(),
  }),
  searchTeamParams: t.Object({ username: t.String() }),
  searchTeamQuery: t.Object({
    search_query: t.String(),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pagelen: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
