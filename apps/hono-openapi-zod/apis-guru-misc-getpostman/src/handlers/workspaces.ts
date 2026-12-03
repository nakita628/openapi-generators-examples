import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  workspaces: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ examples: ['4e6d34c2-cfdb-4b33-8868-12a875bebda3'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['My Workspace'] })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ examples: ['personal'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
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
                z.object({
                  workspace: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['New Workspace'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  error: z
                    .object({
                      message: z
                        .string()
                        .meta({ examples: ['Instance not found in the database.'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['instanceNotFoundError'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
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
      z.object({
        workspace: z
          .object({
            collections: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Straw hats'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Some description'] })
              .exactOptional(),
            environments: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['env'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            mocks: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            monitors: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['personal'] })
              .exactOptional(),
          })
          .exactOptional(),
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
                z.object({
                  workspace: z
                    .object({
                      collections: z
                        .array(
                          z.object({
                            id: z
                              .string()
                              .meta({ examples: ['7c31b469-bd43-4411-9283-6d397855ee0e'] })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ examples: ['Mock demo - collection'] })
                              .exactOptional(),
                            uid: z
                              .string()
                              .meta({ examples: ['1234-7c31b469-bd43-4411-9283-6d397855ee0e'] })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      description: z
                        .string()
                        .meta({ examples: ['Demos.'] })
                        .exactOptional(),
                      environments: z
                        .array(
                          z.object({
                            id: z
                              .string()
                              .meta({ examples: ['423fd955-a9c8-47cd-9ab0-09a6a575c4be'] })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ examples: ['Mock demo - CNX'] })
                              .exactOptional(),
                            uid: z
                              .string()
                              .meta({ examples: ['1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be'] })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ examples: ['f8801e9e-03a4-4c7b-b31e-5db5cd771696'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['Demo workspace'] })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({ examples: ['personal'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                z.object({
                  error: z
                    .object({
                      message: z
                        .string()
                        .meta({ examples: ['Instance not found in the database.'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['instanceNotFoundError'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Workspace Not Found',
        },
      },
      summary: 'Single workspace',
      tags: ['Workspaces'],
    }),
    validator('param', z.object({ workspace_id: z.string() })),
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
                z.object({
                  workspace: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['New Workspace'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  error: z
                    .object({
                      message: z
                        .string()
                        .meta({ examples: ['You do not have access to update this workspace.'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['forbiddenError'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  error: z
                    .object({
                      message: z
                        .string()
                        .meta({ examples: ['The specified workspace does not exist.'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['instanceNotFoundError'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Specified workspace/entities do not exist',
        },
      },
      summary: 'Update Workspace',
      tags: ['Workspaces'],
    }),
    validator('param', z.object({ workspace_id: z.string() })),
    validator(
      'json',
      z.object({
        workspace: z
          .object({
            collections: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Straw hats'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Some description'] })
              .exactOptional(),
            environments: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['env'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            mocks: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            monitors: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace updated'] })
              .exactOptional(),
          })
          .exactOptional(),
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
              schema: resolver(
                z.object({
                  workspace: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['{{workspace_id}}'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Successful Response',
        },
      },
      summary: 'Delete Workspace',
      tags: ['Workspaces'],
    }),
    validator('param', z.object({ workspace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
