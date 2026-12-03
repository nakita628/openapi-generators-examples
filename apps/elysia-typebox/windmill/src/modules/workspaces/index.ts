import { Elysia, t } from 'elysia'
import {
  AuthorLevelSchema,
  CreateWorkspaceSchema,
  OperatorSettingsSchema,
  RoleCapabilitiesSchema,
  RoleVisibilitySchema,
  UserWorkspaceListSchema,
  WorkspaceSchema,
} from '../../components/schemas'
import { WorkspacesModel } from './model'

export const workspaces = new Elysia()
  .model({
    AuthorLevel: AuthorLevelSchema,
    CreateWorkspace: CreateWorkspaceSchema,
    OperatorSettings: OperatorSettingsSchema,
    RoleCapabilities: RoleCapabilitiesSchema,
    RoleVisibility: RoleVisibilitySchema,
    UserWorkspaceList: UserWorkspaceListSchema,
    Workspace: WorkspaceSchema,
  })
  .get('/workspaces/list', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkspacesModel.listWorkspacesResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list all workspaces visible to me',
      operationId: 'listWorkspaces',
    },
  })
  .get('/workspaces/allowed_domain_auto_invite', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkspacesModel.isDomainAllowedResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'is domain allowed for auto invi',
      operationId: 'isDomainAllowed',
    },
  })
  .get('/workspaces/users', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserWorkspaceList' },
    detail: {
      tags: ['workspace'],
      summary: 'list all workspaces visible to me with user info',
      operationId: 'listUserWorkspaces',
    },
  })
  .post('/workspaces/session_workspace_status', ({ body }) => { throw new Error('Not implemented') }, {
    body: WorkspacesModel.getSessionWorkspaceStatusBody,
    response: { 200: WorkspacesModel.getSessionWorkspaceStatusResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get the lifecycle status of workspaces referenced by client-side sessions',
      operationId: 'getSessionWorkspaceStatus',
    },
  })
  .post('/workspaces/session_workspace_retention', ({ body }) => { throw new Error('Not implemented') }, {
    body: WorkspacesModel.getSessionWorkspaceRetentionBody,
    response: { 200: WorkspacesModel.getSessionWorkspaceRetentionResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get the AI session retention of workspaces referenced by client-side sessions',
      operationId: 'getSessionWorkspaceRetention',
    },
  })
  .get('/workspaces/list_as_superadmin', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkspacesModel.listWorkspacesAsSuperAdminQuery,
    response: { 200: WorkspacesModel.listWorkspacesAsSuperAdminResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list all workspaces as super admin (require to be super admin)',
      operationId: 'listWorkspacesAsSuperAdmin',
    },
  })
  .post('/workspaces/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWorkspace',
    response: { 201: t.Void() },
    detail: { tags: ['workspace'], summary: 'create workspace', operationId: 'createWorkspace' },
  })
  .post('/workspaces/exists', ({ body }) => { throw new Error('Not implemented') }, {
    body: WorkspacesModel.existsWorkspaceBody,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'exists workspace', operationId: 'existsWorkspace' },
  })
  .post('/workspaces/exists_username', ({ body }) => { throw new Error('Not implemented') }, {
    body: WorkspacesModel.existsUsernameBody,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'exists username', operationId: 'existsUsername' },
  })
  .post('/workspaces/unarchive/:workspace', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.unarchiveWorkspaceParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'unarchive workspace',
      operationId: 'unarchiveWorkspace',
    },
  })
  .delete('/workspaces/delete/:workspace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.deleteWorkspaceParams,
    query: WorkspacesModel.deleteWorkspaceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'delete workspace (require super admin)',
      operationId: 'deleteWorkspace',
    },
  })
