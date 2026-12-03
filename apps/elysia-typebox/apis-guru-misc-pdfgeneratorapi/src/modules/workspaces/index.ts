import { Elysia } from 'elysia'
import { WorkspaceSchema } from '../../components/schemas'
import { WorkspacesModel } from './model'

export const workspaces = new Elysia()
  .model({ Workspace: WorkspaceSchema })
  .get('/workspaces/workspaceId', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkspacesModel.getWorkspaceQuery,
    response: {
      200: WorkspacesModel.getWorkspaceResponse200,
      401: WorkspacesModel.getWorkspaceResponse401,
      403: WorkspacesModel.getWorkspaceResponse403,
      404: WorkspacesModel.getWorkspaceResponse404,
      422: WorkspacesModel.getWorkspaceResponse422,
      500: WorkspacesModel.getWorkspaceResponse500,
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get workspace',
      description: 'Returns workspace information',
      operationId: 'getWorkspace',
    },
  })
  .delete('/workspaces/workspaceId', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkspacesModel.deleteWorkspaceQuery,
    response: {
      200: WorkspacesModel.deleteWorkspaceResponse200,
      401: WorkspacesModel.deleteWorkspaceResponse401,
      403: WorkspacesModel.deleteWorkspaceResponse403,
      404: WorkspacesModel.deleteWorkspaceResponse404,
      422: WorkspacesModel.deleteWorkspaceResponse422,
      500: WorkspacesModel.deleteWorkspaceResponse500,
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Delete workspace',
      description: 'Deletes the workspace',
      operationId: 'deleteWorkspace',
    },
  })
