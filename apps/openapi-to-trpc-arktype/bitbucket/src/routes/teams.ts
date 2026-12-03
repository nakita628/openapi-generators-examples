import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginatedPipelineVariablesSchema, PipelineVariableSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsUsernamePipelinesConfigVariables: t.procedure
    .input(type({ username: 'string' }))
    .output(PaginatedPipelineVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsUsernamePipelinesConfigVariables: t.procedure
    .input(type({ username: 'string', body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(type({ username: 'string', variable_uuid: 'string' }))
    .output(PipelineVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(type({ username: 'string', variable_uuid: 'string', body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(type({ username: 'string', variable_uuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
