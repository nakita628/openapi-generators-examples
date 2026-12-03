import { Elysia, t } from 'elysia'
import {
  DeploymentOutputSchema,
  NameSearchSchema,
  UserGroupListSchema,
  WorkspaceSchema,
  WorkspaceExportSchema,
  WorkspaceOutputSchema,
  WorkspaceSearchSchema,
} from '../../components/schemas'
import { WorkspacesModel } from './model'

export const workspaces = new Elysia()
  .model({
    DeploymentOutput: DeploymentOutputSchema,
    NameSearch: NameSearchSchema,
    UserGroupList: UserGroupListSchema,
    Workspace: WorkspaceSchema,
    WorkspaceExport: WorkspaceExportSchema,
    WorkspaceOutput: WorkspaceOutputSchema,
    WorkspaceSearch: WorkspaceSearchSchema,
  })
  .post('/workspaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Workspace',
    response: { 200: 'WorkspaceOutput' },
    detail: { tags: ['workspaces'], summary: 'Create a workspace', operationId: 'workspaceCreate' },
  })
  .get('/workspaces/:workspaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.workspaceGetByIdParams,
    response: { 200: 'WorkspaceOutput' },
    detail: {
      tags: ['workspaces'],
      summary: 'Retrieve a workspace',
      operationId: 'workspaceGetById',
    },
  })
  .put('/workspaces/:workspaceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.workspaceUpdateParams,
    body: 'Workspace',
    response: { 200: 'WorkspaceOutput' },
    detail: { tags: ['workspaces'], summary: 'Update a workspace', operationId: 'workspaceUpdate' },
  })
  .delete('/workspaces/:workspaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.workspaceDestroyParams,
    response: { 200: 'WorkspaceOutput' },
    detail: {
      tags: ['workspaces'],
      summary: 'Delete a workspace',
      operationId: 'workspaceDestroy',
    },
  })
  .post('/workspaces/:workspaceId/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.workspacePublishParams,
    response: { 200: 'DeploymentOutput' },
    detail: {
      tags: ['workspaces'],
      summary: 'Publish a workspace',
      operationId: 'workspacePublish',
    },
  })
  .post('/workspaces/:workspaceId/unpublish', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.workspaceUnpublishParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['workspaces'],
      summary: 'Unpublish a workspace',
      operationId: 'workspaceUnpublish',
    },
  })
  .post('/workspaces/:workspaceId/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.workspaceImportParams,
    body: WorkspacesModel.workspaceImportBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['workspaces'],
      summary: 'Import a workspace to an existing workspace 🔒',
      description: 'This endpoint is only available on an enterprise license.',
      operationId: 'workspaceImport',
    },
  })
  .post('/workspaces/:workspaceId/export', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.workspaceExportParams,
    body: 'WorkspaceExport',
    response: { 200: t.Void() },
    detail: {
      tags: ['workspaces'],
      summary: 'Export a workspace 🔒',
      description: 'This endpoint is only available on an enterprise license.',
      operationId: 'workspaceExport',
    },
  })
  .get('/workspaces/:workspaceId/groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.workspaceListGroupsParams,
    response: { 200: 'UserGroupList' },
    detail: {
      tags: ['workspaces'],
      summary: 'List user groups for a workspace',
      description:
        'Returns groups that grant role or builder access to this workspace. Requires a global admin API key and the user groups and expanded public API features. Both development and production workspace IDs are accepted. SCIM-managed groups are included but their memberships cannot be changed through the public user API.',
      operationId: 'workspaceListGroups',
    },
  })
  .post('/workspaces/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NameSearch',
    response: { 200: 'WorkspaceSearch' },
    detail: {
      tags: ['workspaces'],
      summary: 'Search for workspaces',
      description: 'Based on workspace properties (currently only name) search for workspaces.',
      operationId: 'workspaceSearch',
    },
  })
