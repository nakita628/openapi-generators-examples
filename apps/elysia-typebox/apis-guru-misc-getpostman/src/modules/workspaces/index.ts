import { Elysia } from 'elysia'
import { WorkspacesModel } from './model'

export const workspaces = new Elysia()
  .get('/workspaces', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkspacesModel.allWorkspacesResponse200 },
    detail: {
      tags: ['Workspaces'],
      summary: 'All workspaces',
      description:
        'The `/workspaces` endpoint returns a list of all [workspaces](https://www.getpostman.com/docs/v6/postman/workspaces/intro_to_workspaces) that is accessible by you. The list includes your own workspaces and the workspaces that you have access to.\n\nThe response contains an array of collection information containing the `name`, `id`, and `type` of each workspace.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'allWorkspaces',
    },
  })
  .post('/workspaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: WorkspacesModel.createWorkspaceBody,
    response: {
      200: WorkspacesModel.createWorkspaceResponse200,
      400: WorkspacesModel.createWorkspaceResponse400,
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Create Workspace',
      description:
        'This endpoint allows you to create a workspace and populate it with entities like `collections`, `environments`, `mocks` and `monitors` using their `uid`.\n\nOn successful creation of the workspace, the response returns the workspcae `name` and `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createWorkspace',
    },
  })
  .get('/workspaces/:workspace_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.singleWorkspaceParams,
    response: {
      200: WorkspacesModel.singleWorkspaceResponse200,
      404: WorkspacesModel.singleWorkspaceResponse404,
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Single workspace',
      description:
        'Access the contents of a workspace that is accessible to you using its id (`id`). Includes the collections, environments, mocks and monitors of that workspace.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'singleWorkspace',
    },
  })
  .put('/workspaces/:workspace_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.updateWorkspaceParams,
    body: WorkspacesModel.updateWorkspaceBody,
    response: {
      200: WorkspacesModel.updateWorkspaceResponse200,
      403: WorkspacesModel.updateWorkspaceResponse403,
      404: WorkspacesModel.updateWorkspaceResponse404,
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Update Workspace',
      description:
        'This endpoint allows you to update a workspace and update it\'s association to entities like `collections`, `environments`, `mocks` and `monitors` using their `uid`.\n\nOn successful updation of the workspace, the response returns the workspcae `name` and `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.\n\n**Note** : The endpoint expects you to send the desired state of the workspace in terms of the associated entities so be careful when trying to update these entities.\n\nFor eg. if your workspace has collections A and B, and in the update call, you send C\'s uid in the collections array, then A and B would be removed from the workspace and C would be added.',
      operationId: 'updateWorkspace',
    },
  })
  .delete('/workspaces/:workspace_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.deleteWorkspaceParams,
    response: { 200: WorkspacesModel.deleteWorkspaceResponse200 },
    detail: {
      tags: ['Workspaces'],
      summary: 'Delete Workspace',
      description:
        'This endpoint allows you to delete an existing workspace.\n\nOn successful deletion of the workspace, the response returns the `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteWorkspace',
    },
  })
