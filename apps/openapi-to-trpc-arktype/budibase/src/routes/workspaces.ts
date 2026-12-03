import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeploymentOutputSchema,
  NameSearchSchema,
  UserGroupListSchema,
  WorkspaceOutputSchema,
  WorkspaceSchema,
  WorkspaceSearchSchema,
} from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  postWorkspaces: t.procedure
    .input(WorkspaceSchema)
    .output(WorkspaceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceId: t.procedure
    .input(type({ workspaceId: 'string' }))
    .output(WorkspaceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceId: t.procedure
    .input(
      type({
        workspaceId: 'string',
        name: type('string').describe('The name of the app.'),
        'url?': type('string').describe(
          'The URL by which the app is accessed, this must be URL encoded.',
        ),
      }),
    )
    .output(WorkspaceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(type({ workspaceId: 'string' }))
    .output(WorkspaceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdPublish: t.procedure
    .input(type({ workspaceId: 'string' }))
    .output(DeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdUnpublish: t.procedure
    .input(type({ workspaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdImport: t.procedure
    .input(type({ workspaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdExport: t.procedure
    .input(
      type({
        workspaceId: 'string',
        encryptPassword: type('string').describe(
          'An optional password used to encrypt the export.',
        ),
        excludeRows: type('boolean').describe(
          'Set whether the internal table rows should be excluded from the export.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdGroups: t.procedure
    .input(type({ workspaceId: 'string' }))
    .output(UserGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesSearch: t.procedure
    .input(NameSearchSchema)
    .output(WorkspaceSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
