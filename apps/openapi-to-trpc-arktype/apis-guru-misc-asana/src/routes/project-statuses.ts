import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmptyResponseSchema, ProjectStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const projectStatusesRouter = t.router({
  getProjectStatusesProjectStatusGid: t.procedure
    .input(
      type({ project_status_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }),
    )
    .output(type({ 'data?': ProjectStatusResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectStatusesProjectStatusGid: t.procedure
    .input(
      type({ project_status_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }),
    )
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
