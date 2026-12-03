import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminBuildCancelResultSchema,
  AdminSandboxKillResultSchema,
  AdminSandboxSchema,
  AdminTeamRunningSandboxCountsSchema,
  CreatedTeamAPIKeySchema,
  TeamAPIKeySchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminTeamsTeamIDSandboxesKill: t.procedure
    .input(type({ teamID: 'string.uuid' }))
    .output(AdminSandboxKillResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSandboxesRunningCounts: t.procedure
    .output(AdminTeamRunningSandboxCountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSandboxesSandboxID: t.procedure
    .input(type({ sandboxID: 'string' }))
    .output(AdminSandboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTeamsTeamIDBuildsCancel: t.procedure
    .input(type({ teamID: 'string.uuid' }))
    .output(AdminBuildCancelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminTeamsTeamIDApiKeys: t.procedure
    .input(type({ teamID: 'string.uuid' }))
    .output(type(TeamAPIKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTeamsTeamIDApiKeys: t.procedure
    .input(type({ teamID: 'string.uuid', name: type('string').describe('Name of the API key') }))
    .output(CreatedTeamAPIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminTeamsTeamIDApiKeysApiKeyID: t.procedure
    .input(type({ teamID: 'string.uuid', apiKeyID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
