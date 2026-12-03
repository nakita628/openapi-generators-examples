import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWorkspaceAccessSchema,
  WorkspaceMembershipSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(AccountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserEmails: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserEmailsEmail: t.procedure.input(type({ email: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserWorkspaces: t.procedure
    .input(type({ 'sort?': 'string', 'administrator?': 'boolean' }))
    .output(PaginatedWorkspaceAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWorkspacesWorkspacePermission: t.procedure
    .input(type({ workspace: 'string' }))
    .output(WorkspaceMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWorkspacesWorkspacePermissionsRepositories: t.procedure
    .input(type({ workspace: 'string', 'q?': 'string', 'sort?': 'string' }))
    .output(PaginatedRepositoryPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
