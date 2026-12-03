import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    describeRoute({
      description:
        'The `/environments` endpoint returns a list of all [environments](https://www.getpostman.com/docs/environments) that belong to you..\n\nThe response contains an array of environments\' information containing the `name`, `id`, `owner` and `uid` of each environment.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'allEnvironments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Valid Response': {
                  value: {
                    environments: [
                      {
                        id: '357668d2-84f1-2264-438b-113095359f80',
                        name: 'Postman Cloud API',
                        owner: '631643',
                        uid: '631643-357668d2-84f1-2264-438b-113095359f80',
                      },
                      {
                        id: '84a119b6-f4b1-9120-5f11-a73b17818d70',
                        name: 'Postman Cloud API.template',
                        owner: '631643',
                        uid: '631643-84a119b6-f4b1-9120-5f11-a73b17818d70',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  environments: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ examples: ['357668d2-84f1-2264-438b-113095359f80'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['Postman Cloud API'] })
                          .exactOptional(),
                        owner: z
                          .string()
                          .meta({ examples: ['631643'] })
                          .exactOptional(),
                        uid: z
                          .string()
                          .meta({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] })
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
      summary: 'All Environments',
      tags: ['Environments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments',
    describeRoute({
      description:
        'A sample body is added to the request that conforms to the following JSON schema:\n\n```json\n{\n  "type": "object",\n  "properties": {\n    "environment": {\n      "type": "object",\n      "properties": {\n        "name": {\n              "type": "string",\n              "maxLength": 254,\n              "minLength": 1\n            },\n        "values": {\n          "type": "array",\n          "maxItems": 100,\n          "additionalItems": false,\n          "items": {\n              "type": "object",\n              "properties": {\n                "key": {\n                  "type": "string",\n                  "maxLength": 254\n                  "minLength": 1\n                },\n                "value": { "type": "string" },\n                "enabled": { "type": "boolean" }\n              },\n              "required": ["key", "value"]\n            }\n        }\n      },\n      "required": ["name"]\n    }\n  },\n  "required": ["environment"]\n}\n```\n\nOn successful creation of the environment, the API returns the environment name and `id`.\n\nYou can also specify the context of a workspace to create an environment in directly by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createEnvironment',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Response': {
                  value: {
                    environment: {
                      id: 'f158266e-306b-4702-a2b9-e4ede7878b7a',
                      name: 'Sample Environment Name (required)',
                      uid: '5665-f158266e-306b-4702-a2b9-e4ede7878b7a',
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  environment: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['f158266e-306b-4702-a2b9-e4ede7878b7a'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['Sample Environment Name (required)'] })
                        .exactOptional(),
                      uid: z
                        .string()
                        .meta({ examples: ['5665-f158266e-306b-4702-a2b9-e4ede7878b7a'] })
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
                'Failure Response': {
                  value: {
                    error: {
                      message: 'Missing required property: environment',
                      name: 'malformedRequestError',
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
                        .meta({ examples: ['Missing required property: environment'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['malformedRequestError'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Failure Response',
        },
      },
      summary: 'Create Environment',
      tags: ['Environments'],
    }),
    validator(
      'json',
      z.object({
        environment: z
          .object({
            name: z
              .string()
              .meta({ examples: ['Sample Environment Name (required)'] })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['variable_name_1'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['The value of the variable'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environment_uid',
    describeRoute({
      description:
        'Access the contents of an environment that is accessible to you using its unique id (`uid`).\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'singleEnvironment',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Valid Response': {
                  value: {
                    environment: {
                      id: '84a119b6-f4b1-9120-5f11-a73b17818d70',
                      name: 'Postman Cloud API.template',
                      values: [
                        {
                          enabled: true,
                          hovered: false,
                          key: 'postman_api_key',
                          type: 'text',
                          value: '',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  environment: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['84a119b6-f4b1-9120-5f11-a73b17818d70'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['Postman Cloud API.template'] })
                        .exactOptional(),
                      values: z
                        .array(
                          z.object({
                            enabled: z
                              .boolean()
                              .meta({ examples: [true] })
                              .exactOptional(),
                            hovered: z
                              .boolean()
                              .meta({ examples: [false] })
                              .exactOptional(),
                            key: z
                              .string()
                              .meta({ examples: ['postman_api_key'] })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({ examples: ['text'] })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ examples: [''] })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Valid Response',
        },
      },
      summary: 'Single Environment',
      tags: ['Environments'],
    }),
    validator('param', z.object({ environment_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/environments/:environment_uid',
    describeRoute({
      description:
        'This endpoint replaces an existing environment.\n\nA sample body is added to the request that conforms to the following JSON schema:\n\n```json\n{\n\t"type": "object",\n\t"properties": {\n\t\t"environment": {\n\t\t\t"type": "object",\n\t\t\t"properties": {\n\t\t\t\t"name": {\n\t\t\t\t\t"type": "string",\n\t\t\t\t\t"maxLength": 254,\n\t\t\t\t\t"minLength": 1\n\t\t\t\t},\n\t\t\t\t"values": {\n\t\t\t\t\t"type": "array",\n\t\t\t\t\t"maxItems": 100,\n\t\t\t\t\t"additionalItems": false,\n\t\t\t\t\t"items": {\n\t\t\t\t\t\t"type": "object",\n\t\t\t\t\t\t"properties": {\n\t\t\t\t\t\t\t"key": {\n\t\t\t\t\t\t\t\t"type": "string",\n\t\t\t\t\t\t\t\t"maxLength": 254,\n\t\t\t\t\t\t\t\t"minLength": 1\n\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t"value": {\n\t\t\t\t\t\t\t\t"type": "string",\n\t\t\t\t\t\t\t\t"maxLength": 254,\n\t\t\t\t\t\t\t\t"minLength": 1\n\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t"type": {\n\t\t\t\t\t\t\t\t"type": "string"\n\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t"enabled": {\n\t\t\t\t\t\t\t\t"type": "boolean"\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t},\n\t\t\t\t\t\t"required": [\n\t\t\t\t\t\t\t"key",\n\t\t\t\t\t\t\t"value"\n\t\t\t\t\t\t]\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t},\n\t"required": [\n\t\t"environment"\n\t]\n}\n```\n\nOn successful updation of the environment, the API returns the environment name and `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'updateEnvironment',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Response': {
                  value: {
                    environment: {
                      id: '357668d2-84f1-2264-438b-113095359f80',
                      name: 'New Name',
                      uid: '631643-357668d2-84f1-2264-438b-113095359f80',
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  environment: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['357668d2-84f1-2264-438b-113095359f80'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['New Name'] })
                        .exactOptional(),
                      uid: z
                        .string()
                        .meta({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] })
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
                'Failure Response': {
                  value: {
                    error: {
                      message: 'Invalid type: null (expected object) at environment.values.0',
                      name: 'malformedRequestError',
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
                        .meta({
                          examples: [
                            'Invalid type: null (expected object) at environment.values.0',
                          ],
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['malformedRequestError'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Failure Response',
        },
      },
      summary: 'Update Environment',
      tags: ['Environments'],
    }),
    validator('param', z.object({ environment_uid: z.string() })),
    validator(
      'json',
      z.object({
        environment: z
          .object({
            name: z
              .string()
              .meta({ examples: ['New Name'] })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['name'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['Bruce Wayne'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environment_uid',
    describeRoute({
      description:
        'This endpoint allows you to delete a single environment based on an environment\'s unique `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteEnvironment',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Environment Deleted': {
                  value: {
                    environment: {
                      id: '4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce',
                      uid: '5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce',
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  environment: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] })
                        .exactOptional(),
                      uid: z
                        .string()
                        .meta({ examples: ['5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Environment Deleted',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Environment Not Found': {
                  value: {
                    error: {
                      message: 'The specified environment does not exist.',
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
                        .meta({ examples: ['The specified environment does not exist.'] })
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
          description: 'Environment Not Found',
        },
      },
      summary: 'Delete Environment',
      tags: ['Environments'],
    }),
    validator('param', z.object({ environment_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
