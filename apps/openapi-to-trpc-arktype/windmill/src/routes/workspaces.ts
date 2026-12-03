import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateWorkspaceSchema, UserWorkspaceListSchema, WorkspaceSchema } from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesList: t.procedure.output(type(WorkspaceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkspacesAllowedDomainAutoInvite: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkspacesUsers: t.procedure.output(UserWorkspaceListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkspacesSessionWorkspaceStatus: t.procedure
    .input(type({ workspace_ids: 'string[]' }))
    .output(type({ '[string]': "'active' | 'archived' | 'deleted'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesSessionWorkspaceRetention: t.procedure
    .input(type({ workspace_ids: 'string[]' }))
    .output(type({ '[string]': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesListAsSuperadmin: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(type(WorkspaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesCreate: t.procedure.input(CreateWorkspaceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkspacesExists: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkspacesExistsUsername: t.procedure
    .input(type({ id: 'string', username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesUnarchiveWorkspace: t.procedure
    .input(type({ workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesDeleteWorkspace: t.procedure
    .input(type({ workspace: 'string', 'only_delete_forks?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
