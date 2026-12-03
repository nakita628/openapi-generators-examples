import { Elysia, t } from 'elysia'
import {
  AddWorkspaceRequestSchema,
  ErrorResponseSchema,
  GetAllWorkspacesResponseSchema,
  WorkspaceSchema,
} from '../../components/schemas'
import { WorkspacesModel } from './model'

export const workspaces = new Elysia()
  .model({
    AddWorkspaceRequest: AddWorkspaceRequestSchema,
    ErrorResponse: ErrorResponseSchema,
    GetAllWorkspacesResponse: GetAllWorkspacesResponseSchema,
    Workspace: WorkspaceSchema,
  })
  .get('/workspaces', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetAllWorkspacesResponse', 403: 'ErrorResponse', 405: 'ErrorResponse' },
    detail: {
      tags: ['workspaces'],
      summary: 'Get all workspaces you have access to',
      operationId: 'getAllWorkspaces',
    },
  })
  .post('/workspaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddWorkspaceRequest',
    response: { 201: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 405: 'ErrorResponse' },
    detail: {
      tags: ['workspaces'],
      summary: 'Claim a Mailscript workspace',
      description: 'An attendant address will be created as well',
      operationId: 'addWorkspace',
    },
  })
