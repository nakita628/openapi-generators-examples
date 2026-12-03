import { Elysia, t } from 'elysia'
import { WorkspacesModel } from './model'

export const workspaces = new Elysia()
  .get('/workspaces', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get all workspaces for the current user',
      operationId: 'getWorkspaces',
      security: [{ bearer: [] }],
    },
  })
  .get('/workspaces/:workspace_slug', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspace_slugParams,
    query: WorkspacesModel.getWorkspacesByWorkspace_slugQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get a workspace',
      operationId: 'getWorkspacesByWorkspace_slug',
      security: [{ bearer: [] }],
    },
  })
