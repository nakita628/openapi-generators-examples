import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWorkspaceMembershipsSchema,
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
  getUserPermissionsRepositories: t.procedure
    .input(type({ 'q?': 'string', 'sort?': 'string' }))
    .output(PaginatedRepositoryPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserPermissionsWorkspaces: t.procedure
    .input(type({ 'q?': 'string', 'sort?': 'string' }))
    .output(PaginatedWorkspaceMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
