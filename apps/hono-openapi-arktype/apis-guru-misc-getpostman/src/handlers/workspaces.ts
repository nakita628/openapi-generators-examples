import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    describeRoute({
      description:
        'The `/workspaces` endpoint returns a list of all [workspaces](https://www.getpostman.com/docs/v6/postman/workspaces/intro_to_workspaces) that is accessible by you. The list includes your own workspaces and the workspaces that you have access to.\n\nThe response contains an array of collection information containing the `name`, `id`, and `type` of each workspace.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'allWorkspaces',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Valid Response': {
                  value: {
                    workspaces: [
                      {
                        id: '4e6d34c2-cfdb-4b33-8868-12a875bebda3',
                        name: 'My Workspace',
                        type: 'personal',
                      },
                      {
                        id: 'f8801e9e-03a4-4c7b-b31e-5db5cd771696',
                        name: 'Team workspace',
                        type: 'team',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'workspaces?': type(
                    type({ 'id?': 'string', 'name?': 'string', 'type?': 'string' }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'Valid Response',
        },
      },
      summary: 'All workspaces',
      tags: ['Workspaces'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces',
    describeRoute({
      description:
        'This endpoint allows you to create a workspace and populate it with entities like `collections`, `environments`, `mocks` and `monitors` using their `uid`.\n\nOn successful creation of the workspace, the response returns the workspcae `name` and `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Response': {
                  value: {
                    workspace: {
                      id: 'cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f',
                      name: 'New Workspace',
                    },
                  },
                },
              },
              schema: resolver(
                type({ 'workspace?': type({ 'id?': 'string', 'name?': 'string' }) }),
              ),
            },
          },
          description: 'Successful Response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Instance supplied not found': {
                  value: {
                    error: {
                      message: 'Instance not found in the database.',
                      name: 'instanceNotFoundError',
                    },
                  },
                },
              },
              schema: resolver(
                type({ 'error?': type({ 'message?': 'string', 'name?': 'string' }) }),
              ),
            },
          },
          description: 'Instance supplied not found',
        },
      },
      summary: 'Create Workspace',
      tags: ['Workspaces'],
    }),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_id',
    describeRoute({
      description:
        'Access the contents of a workspace that is accessible to you using its id (`id`). Includes the collections, environments, mocks and monitors of that workspace.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'singleWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Valid Response': {
                  value: {
                    workspace: {
                      collections: [
                        {
                          id: '7c31b469-bd43-4411-9283-6d397855ee0e',
                          name: 'Mock demo - collection',
                          uid: '1234-7c31b469-bd43-4411-9283-6d397855ee0e',
                        },
                        {
                          id: '356fe068-a0f8-4f31-b34d-d12149eac681',
                          name: 'Mock demo - response code',
                          uid: '1234-356fe068-a0f8-4f31-b34d-d12149eac681',
                        },
                      ],
                      description: 'Demos.',
                      environments: [
                        {
                          id: '423fd955-a9c8-47cd-9ab0-09a6a575c4be',
                          name: 'Mock demo - CNX',
                          uid: '1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be',
                        },
                        {
                          id: '24c45c84-5147-4c15-bb9a-c3186b81d3cc',
                          name: 'Mock Demo - response code',
                          uid: '1234-24c45c84-5147-4c15-bb9a-c3186b81d3cc',
                        },
                      ],
                      id: 'f8801e9e-03a4-4c7b-b31e-5db5cd771696',
                      name: 'Demo workspace',
                      type: 'personal',
                    },
                  },
                },
              },
              schema: resolver(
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
              ),
            },
          },
          description: 'Valid Response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Workspace Not Found': {
                  value: {
                    error: {
                      message: 'Instance not found in the database.',
                      name: 'instanceNotFoundError',
                    },
                  },
                },
              },
              schema: resolver(
                type({ 'error?': type({ 'message?': 'string', 'name?': 'string' }) }),
              ),
            },
          },
          description: 'Workspace Not Found',
        },
      },
      summary: 'Single workspace',
      tags: ['Workspaces'],
    }),
    validator('param', type({ workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_id',
    describeRoute({
      description:
        'This endpoint allows you to update a workspace and update it\'s association to entities like `collections`, `environments`, `mocks` and `monitors` using their `uid`.\n\nOn successful updation of the workspace, the response returns the workspcae `name` and `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.\n\n**Note** : The endpoint expects you to send the desired state of the workspace in terms of the associated entities so be careful when trying to update these entities.\n\nFor eg. if your workspace has collections A and B, and in the update call, you send C\'s uid in the collections array, then A and B would be removed from the workspace and C would be added.',
      operationId: 'updateWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Response': {
                  value: {
                    workspace: {
                      id: 'cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f',
                      name: 'New Workspace',
                    },
                  },
                },
              },
              schema: resolver(
                type({ 'workspace?': type({ 'id?': 'string', 'name?': 'string' }) }),
              ),
            },
          },
          description: 'Successful Response',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                'Not enough permissions': {
                  value: {
                    error: {
                      message: 'You do not have access to update this workspace.',
                      name: 'forbiddenError',
                    },
                  },
                },
              },
              schema: resolver(
                type({ 'error?': type({ 'message?': 'string', 'name?': 'string' }) }),
              ),
            },
          },
          description: 'Not enough permissions',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Specified workspace/entities do not exist': {
                  value: {
                    error: {
                      message: 'The specified workspace does not exist.',
                      name: 'instanceNotFoundError',
                    },
                  },
                },
              },
              schema: resolver(
                type({ 'error?': type({ 'message?': 'string', 'name?': 'string' }) }),
              ),
            },
          },
          description: 'Specified workspace/entities do not exist',
        },
      },
      summary: 'Update Workspace',
      tags: ['Workspaces'],
    }),
    validator('param', type({ workspace_id: 'string' })),
    validator(
      'json',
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
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace_id',
    describeRoute({
      description:
        'This endpoint allows you to delete an existing workspace.\n\nOn successful deletion of the workspace, the response returns the `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Response': { value: { workspace: { id: '{{workspace_id}}' } } },
              },
              schema: resolver(type({ 'workspace?': type({ 'id?': 'string' }) })),
            },
          },
          description: 'Successful Response',
        },
      },
      summary: 'Delete Workspace',
      tags: ['Workspaces'],
    }),
    validator('param', type({ workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
