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
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
