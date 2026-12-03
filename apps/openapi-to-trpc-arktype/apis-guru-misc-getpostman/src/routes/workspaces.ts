import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure
    .output(
      type({
        'workspaces?': type(
          type({ 'id?': 'string', 'name?': 'string', 'type?': 'string' }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaces: t.procedure
    .input(
      type({
        'workspace?': type({
          'collections?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'description?': 'string',
          'environments?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'mocks?': type(type({ 'id?': 'string' })).array(),
          'monitors?': type(type({ 'id?': 'string' })).array(),
          'name?': 'string',
          'type?': 'string',
        }),
      }),
    )
    .output(type({ 'workspace?': type({ 'id?': 'string', 'name?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceId: t.procedure
    .input(type({ workspace_id: 'string' }))
    .output(
      type({
        'workspace?': type({
          'collections?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'description?': 'string',
          'environments?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'id?': 'string',
          'name?': 'string',
          'type?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceId: t.procedure
    .input(
      type({
        workspace_id: 'string',
        'workspace?': type({
          'collections?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'description?': 'string',
          'environments?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'mocks?': type(type({ 'id?': 'string' })).array(),
          'monitors?': type(type({ 'id?': 'string' })).array(),
          'name?': 'string',
        }),
      }),
    )
    .output(type({ 'workspace?': type({ 'id?': 'string', 'name?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(type({ workspace_id: 'string' }))
    .output(type({ 'workspace?': type({ 'id?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
