import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const apisHandler = new Hono()
  .get(
    '/apis',
    describeRoute({
      description:
        'This call fetches all the APIs present in the specified workspace\n\nResponse contains an array named `apis` which would contain all the details of APIs present in the workspace.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getAllApIs',
      responses: { '200': { description: '' } },
      summary: 'Get all APIs',
      tags: ['API'],
    }),
    validator(
      'query',
      z.object({
        workspace: z
          .string()
          .meta({ examples: ['{{workspaceId}}'] })
          .exactOptional(),
        since: z
          .string()
          .meta({ examples: ['{{since}}'] })
          .exactOptional(),
        until: z
          .string()
          .meta({ examples: ['{{until}}'] })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({ examples: ['{{createdBy}}'] })
          .exactOptional(),
        updatedBy: z
          .string()
          .meta({ examples: ['{{updatedBy}}'] })
          .exactOptional(),
        isPublic: z
          .string()
          .meta({ examples: ['{{isPublic}}'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['{{name}}'] })
          .exactOptional(),
        summary: z
          .string()
          .meta({ examples: ['{{summary}}'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['{{description}}'] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['{{sort}}'] })
          .exactOptional(),
        direction: z
          .string()
          .meta({ examples: ['{{direction}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis',
    describeRoute({
      description:
        'This call creates a new API with a default API Version.  \n\nRequest body should contain an `api` object which should atleast have a property `name`.\n\nResponse contains an `api` object with all the details related to the created API, namely, `id`, `name`, `summary`, `description`, etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createApi',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Create API': {
                  value: {
                    api: {
                      createdAt: '2019-02-12 19:34:49',
                      createdBy: '5665',
                      description: 'This is supposed to handle markdown *descriptions*.',
                      id: '387c2863-6ee3-4a56-8210-225f774edade',
                      name: 'Sync API',
                      summary: 'This is a summary',
                      updatedAt: '2019-02-12 19:34:49',
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  api: z
                    .object({
                      createdAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                      createdBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                      description: z
                        .string()
                        .meta({ examples: ['This is supposed to handle markdown *descriptions*.'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['Sync API'] })
                        .exactOptional(),
                      summary: z
                        .string()
                        .meta({ examples: ['This is a summary'] })
                        .exactOptional(),
                      updatedAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Create API',
        },
      },
      summary: 'Create API',
      tags: ['API'],
    }),
    validator(
      'query',
      z.object({
        workspace: z
          .string()
          .meta({ examples: ['{{workspaceId}}'] })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        api: z
          .object({
            description: z
              .string()
              .meta({ examples: ['This is description.'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sync Service API'] })
              .exactOptional(),
            summary: z
              .string()
              .meta({ examples: ['This is supposed to be a short summary.'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId',
    describeRoute({
      description:
        'This call fetches a single API having the specified id.\n\nResponse contains an `api` object with all the details related to the queried API, namely, `id`, `name`, `summary`, `description` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'singleApi',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Get single API': {
                  value: {
                    api: {
                      createdAt: '2019-02-12 19:34:49',
                      createdBy: '5665',
                      description: 'This is a description.This is a description.',
                      id: '387c2863-6ee3-4a56-8210-225f774edade',
                      name: 'Sync API',
                      summary: 'This is a summary',
                      updatedAt: '2019-02-12 19:34:49',
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  api: z
                    .object({
                      createdAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                      createdBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                      description: z
                        .string()
                        .meta({ examples: ['This is a description.This is a description.'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['Sync API'] })
                        .exactOptional(),
                      summary: z
                        .string()
                        .meta({ examples: ['This is a summary'] })
                        .exactOptional(),
                      updatedAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Get single API',
        },
      },
      summary: 'Single API',
      tags: ['API'],
    }),
    validator('param', z.object({ apiId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId',
    describeRoute({
      description:
        'This call updates an existing API .  \n\nRequest body should contain an `api` object which should have the fields to be updated. Only `name`, `summary` and `description` fields can be edited for an API.\n\nResponse contains an `api` object with all the details related to the created API, namely, `id`, `name`, `summary`, `description` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'updateAnApi',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Update an API': {
                  value: {
                    api: {
                      createdAt: '2019-02-12 19:34:49',
                      createdBy: '5665',
                      description: 'This is a description.',
                      id: '387c2863-6ee3-4a56-8210-225f774edade',
                      name: 'Sync API',
                      summary: 'This is a summary',
                      updatedAt: '2019-02-12 19:34:49',
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  api: z
                    .object({
                      createdAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                      createdBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                      description: z
                        .string()
                        .meta({ examples: ['This is a description.'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['Sync API'] })
                        .exactOptional(),
                      summary: z
                        .string()
                        .meta({ examples: ['This is a summary'] })
                        .exactOptional(),
                      updatedAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Update an API',
        },
      },
      summary: 'Update an API',
      tags: ['API'],
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'json',
      z.object({
        api: z
          .object({
            description: z
              .string()
              .meta({ examples: ['This is an updated Description'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New name'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/:apiId',
    describeRoute({
      description:
        'This call deletes an existing API having the specified id.  \n\nResponse contains an `api` object with `id` of the API which was deleted.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteAnApi',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Delete an API': { value: { api: { id: '387c2863-6ee3-4a56-8210-225f774edade' } } },
              },
              schema: resolver(
                z.object({
                  api: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Delete an API',
        },
      },
      summary: 'Delete an API',
      tags: ['API'],
    }),
    validator('param', z.object({ apiId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions',
    describeRoute({
      description:
        'This call fetches details about the all the API Versions in the specified API.\n\nThe response will contain an array `versions` object which would be a list of all the API Version along with their details.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getAllApiVersions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Get All API versions': {
                  value: {
                    versions: [
                      {
                        createdAt: '2019-02-12 19:34:49',
                        createdBy: '5665',
                        description: 'Description',
                        id: '024660a6-c837-46ca-91d8-7e8dd7c669de',
                        name: '0.1',
                        summary: 'Summary',
                        updatedAt: '2019-02-12 19:34:49',
                      },
                      {
                        createdAt: '2019-02-12 19:34:49',
                        createdBy: '5665',
                        description: 'Description',
                        id: '00932d3b-20f1-454f-a77e-38b4023163ea',
                        name: '0.2',
                        summary: 'Summary',
                        updatedAt: '2019-02-12 19:34:49',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  versions: z
                    .array(
                      z.object({
                        createdAt: z
                          .string()
                          .meta({ examples: ['2019-02-12 19:34:49'] })
                          .exactOptional(),
                        createdBy: z
                          .string()
                          .meta({ examples: ['5665'] })
                          .exactOptional(),
                        description: z
                          .string()
                          .meta({ examples: ['Description'] })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ examples: ['024660a6-c837-46ca-91d8-7e8dd7c669de'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['0.1'] })
                          .exactOptional(),
                        summary: z
                          .string()
                          .meta({ examples: ['Summary'] })
                          .exactOptional(),
                        updatedAt: z
                          .string()
                          .meta({ examples: ['2019-02-12 19:34:49'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Get All API versions',
        },
      },
      summary: 'Get All API Versions',
      tags: ['API', 'API Version'],
    }),
    validator('param', z.object({ apiId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions',
    describeRoute({
      description:
        'This call creates a new API version in the specified API.  \n\nRequest body should contain a `version` object which should have fields:\n\n<table>\n<tr>\n\t<td>name</td>\n\t<td>Required. Name of the API Version</td>\n</tr>\n<tr>\n\t<td>source</td>\n\t<td>\n\t\tIf specified, it will copy the contents of the specified api version to create a new api verison.\n\t\t<table>\n\t\t\t<tr>\n\t\t\t\t<td>id</td>\n\t\t\t\t<td>Required. Id of the apiversion from where the details are to be copied</td>\n\t\t\t</tr>\n\t\t\t<tr>\n\t\t\t\t<td>schema</td>\n\t\t\t\t<td>Boolean. If true then copies the schema from the specified api version</td>\n\t\t\t</tr>\n\t\t\t<tr>\n\t\t\t\t<td>relations</td>\n\t\t\t\t<td>Object. {"&lt;relationType&gt;": true/false}.  \n\t\t\t\t\tAllowed relation types are `mock`, `monitor`, `documentation`, `contracttest`, `integrationtest`, `testsuite`, `environment`\n\t\t\t\tRelation types which should be copied over to the new api verison</td>\n\t\t\t</tr>\n\t\t</table>\n\t</td>\n</tr>\n</table>\n\nResponse contains a `version` object with all the details related to the created API Version, namely, `id`, `name`, `api`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createApiVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Create API version': {
                  value: {
                    version: {
                      api: '2b95d07c-8379-4bd1-924f-e7e1af185284',
                      id: 'd71cf403-c549-4c7c-9dc6-a6a105acf67c',
                      name: '1.0',
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  version: z
                    .object({
                      api: z
                        .string()
                        .meta({ examples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ examples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['1.0'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Create API version',
        },
      },
      summary: 'Create API Version',
      tags: ['API', 'API Version'],
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'json',
      z.object({
        version: z
          .object({
            name: z
              .string()
              .meta({ examples: ['1.0'] })
              .exactOptional(),
            source: z
              .object({
                id: z
                  .string()
                  .meta({ examples: ['{{apiVersionId}}'] })
                  .exactOptional(),
                relations: z
                  .object({
                    documentation: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    mock: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    monitor: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                schema: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId',
    describeRoute({
      description:
        'This call fetches details about the specified API Version.\n\nThe response will contain a `version` object which would contain all the details of the API Version.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getAnApiVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Get an API version': {
                  value: {
                    version: {
                      api: '06e41ca3-8bea-4bc5-a726-70338b9f1940',
                      createdAt: '2019-07-21T16:31:15.000Z',
                      createdBy: '5665',
                      id: '03c17f53-7e2e-427d-b55a-006b244f29ff',
                      name: '0.1',
                      schema: ['3484cd1e-e00d-4c39-aea4-539663afe898'],
                      updatedAt: '2019-07-21T16:31:15.000Z',
                      updatedBy: '5665',
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  version: z
                    .object({
                      api: z
                        .string()
                        .meta({ examples: ['06e41ca3-8bea-4bc5-a726-70338b9f1940'] })
                        .exactOptional(),
                      createdAt: z
                        .string()
                        .meta({ examples: ['2019-07-21T16:31:15.000Z'] })
                        .exactOptional(),
                      createdBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ examples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['0.1'] })
                        .exactOptional(),
                      schema: z
                        .array(
                          z.string().meta({ examples: ['3484cd1e-e00d-4c39-aea4-539663afe898'] }),
                        )
                        .exactOptional(),
                      updatedAt: z
                        .string()
                        .meta({ examples: ['2019-07-21T16:31:15.000Z'] })
                        .exactOptional(),
                      updatedBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Get an API version',
        },
      },
      summary: 'Get an API Version',
      tags: ['API', 'API Version'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId',
    describeRoute({
      description:
        'This call updates an existing API Version.  \n\nRequest body should contain a `version` object with the fields which need to be updated. Only field which can be updated is `name`.\n\nResponse contains a `version` object with all the details related to the created API Version, namely, `id`, `name`, `api` etc.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'updateAnApiVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Update an API version': {
                  value: {
                    version: {
                      api: '2b95d07c-8379-4bd1-924f-e7e1af185284',
                      createdAt: '2019-07-26T11:24:15.000Z',
                      createdBy: '12',
                      id: 'd71cf403-c549-4c7c-9dc6-a6a105acf67c',
                      name: '2.0',
                      updatedAt: '2019-08-09T09:27:36.000Z',
                      updatedBy: '5665',
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  version: z
                    .object({
                      api: z
                        .string()
                        .meta({ examples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'] })
                        .exactOptional(),
                      createdAt: z
                        .string()
                        .meta({ examples: ['2019-07-26T11:24:15.000Z'] })
                        .exactOptional(),
                      createdBy: z
                        .string()
                        .meta({ examples: ['12'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ examples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['2.0'] })
                        .exactOptional(),
                      updatedAt: z
                        .string()
                        .meta({ examples: ['2019-08-09T09:27:36.000Z'] })
                        .exactOptional(),
                      updatedBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Update an API version',
        },
      },
      summary: 'Update an API Version',
      tags: ['API', 'API Version'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    validator(
      'json',
      z.object({
        version: z
          .object({
            name: z
              .string()
              .meta({ examples: ['2.0'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/:apiId/versions/:apiVersionId',
    describeRoute({
      description:
        'This call deletes an existing API Version having the specified id.  \n\nResponse contains an `version` object with `id` of the API Version which was deleted.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteAnApiVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Delete an API version': {
                  value: { version: { id: '03c17f53-7e2e-427d-b55a-006b244f29ff' } },
                },
              },
              schema: resolver(
                z.object({
                  version: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Delete an API version',
        },
      },
      summary: 'Delete an API Version',
      tags: ['API', 'API Version'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/contracttest',
    describeRoute({
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getContractTestRelations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Get contract test relations': {
                  value: {
                    contracttest: [
                      {
                        collectionId: '7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745',
                        id: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2',
                        name: 'C test',
                        updatedAt: '2019-08-29T10:18:11.000Z',
                      },
                      {
                        collectionId: '7332157-a8bcd143-2b01-4b12-8c14-c7d05be77725',
                        id: '521b0486-ab91-4d3a-9189-43c9380a0533',
                        name: 'C1',
                        updatedAt: '2019-08-29T11:40:39.000Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  contracttest: z
                    .array(
                      z.object({
                        collectionId: z
                          .string()
                          .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['C test'] })
                          .exactOptional(),
                        updatedAt: z
                          .string()
                          .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Get contract test relations',
        },
      },
      summary: 'Get contract test relations',
      tags: ['API', 'Relations'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/documentation',
    describeRoute({
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getDocumentationRelations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Get documentation relations': {
                  value: {
                    documentation: [
                      {
                        collectionId: '7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745',
                        id: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2',
                        name: 'C test',
                        updatedAt: '2019-08-29T10:18:11.000Z',
                      },
                      {
                        collectionId: '7332157-a8bcd143-2b01-4b12-8c14-c7d05be77725',
                        id: '521b0486-ab91-4d3a-9189-43c9380a0533',
                        name: 'C1',
                        updatedAt: '2019-08-29T11:40:39.000Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  documentation: z
                    .array(
                      z.object({
                        collectionId: z
                          .string()
                          .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['C test'] })
                          .exactOptional(),
                        updatedAt: z
                          .string()
                          .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Get documentation relations',
        },
      },
      summary: 'Get  documentation relations',
      tags: ['API', 'Relations'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/environment',
    describeRoute({
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getEnvironmentRelations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Get environment relations': {
                  value: {
                    environment: [
                      {
                        id: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2',
                        name: 'C test',
                        updatedAt: '2019-08-29T10:18:11.000Z',
                      },
                      {
                        id: '521b0486-ab91-4d3a-9189-43c9380a0533',
                        name: 'C1',
                        updatedAt: '2019-08-29T11:40:39.000Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  environment: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['C test'] })
                          .exactOptional(),
                        updatedAt: z
                          .string()
                          .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Get environment relations',
        },
      },
      summary: 'Get environment relations',
      tags: ['API', 'Relations'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/integrationtest',
    describeRoute({
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getIntegrationTestRelations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Get integration test relations': {
                  value: {
                    integrationtest: [
                      {
                        collectionId: '7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745',
                        id: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2',
                        name: 'C test',
                        updatedAt: '2019-08-29T10:18:11.000Z',
                      },
                      {
                        collectionId: '7332157-a8bcd143-2b01-4b12-8c14-c7d05be77725',
                        id: '521b0486-ab91-4d3a-9189-43c9380a0533',
                        name: 'C1',
                        updatedAt: '2019-08-29T11:40:39.000Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  integrationtest: z
                    .array(
                      z.object({
                        collectionId: z
                          .string()
                          .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['C test'] })
                          .exactOptional(),
                        updatedAt: z
                          .string()
                          .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Get integration test relations',
        },
      },
      summary: 'Get integration test relations',
      tags: ['API', 'Relations'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/monitor',
    describeRoute({
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getMonitorRelations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Get monitor relations': {
                  value: {
                    monitor: [
                      {
                        id: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2',
                        monitorId: '7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745',
                        name: 'C test',
                        updatedAt: '2019-08-29T10:18:11.000Z',
                      },
                      {
                        id: '521b0486-ab91-4d3a-9189-43c9380a0533',
                        monitorId: '7332157-a8bcd143-2b01-4b12-8c14-c7d05be77725',
                        name: 'C1',
                        updatedAt: '2019-08-29T11:40:39.000Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  monitor: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                          .exactOptional(),
                        monitorId: z
                          .string()
                          .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['C test'] })
                          .exactOptional(),
                        updatedAt: z
                          .string()
                          .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Get monitor relations',
        },
      },
      summary: 'Get monitor relations',
      tags: ['API', 'Relations'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/relations',
    describeRoute({
      description:
        'This call fetches all the relations which are linked to the specified API version along with their details.\n\nThe response will contain a `relations` object which lists all the relation types which are linked to the API version. Each of the relation type will be an object which details the relations of this type. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getLinkedRelations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Get linked relations for an API version': {
                  value: {
                    relations: {
                      contracttest: {
                        '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2': {
                          id: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2',
                          name: 'C test',
                          updatedAt: '2019-08-29T10:18:11.000Z',
                        },
                      },
                      integrationtest: {
                        '521b0486-ab91-4d3a-9189-43c9380a0533': {
                          id: '521b0486-ab91-4d3a-9189-43c9380a0533',
                          name: 'C1',
                          updatedAt: '2019-08-29T11:40:39.000Z',
                        },
                        'a236b715-e682-460b-97b6-c1db24f7612e': {
                          id: 'a236b715-e682-460b-97b6-c1db24f7612e',
                          name: 'C test',
                          updatedAt: '2019-08-29T10:18:11.000Z',
                        },
                      },
                      mock: {
                        '4ccd755f-2c80-481b-a262-49b55e12f5e1': {
                          id: '4ccd755f-2c80-481b-a262-49b55e12f5e1',
                          name: 'Mock',
                          updatedAt: '2019-08-20T10:18:13.000Z',
                          url: 'https://4ccd755f-2c80-481b-a262-49b55e12f5e1.mock-beta.pstmn.io',
                        },
                      },
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  relations: z
                    .object({
                      contracttest: z
                        .object({
                          '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2': z
                            .object({
                              id: z
                                .string()
                                .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ examples: ['C test'] })
                                .exactOptional(),
                              updatedAt: z
                                .string()
                                .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      integrationtest: z
                        .object({
                          '521b0486-ab91-4d3a-9189-43c9380a0533': z
                            .object({
                              id: z
                                .string()
                                .meta({ examples: ['521b0486-ab91-4d3a-9189-43c9380a0533'] })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ examples: ['C1'] })
                                .exactOptional(),
                              updatedAt: z
                                .string()
                                .meta({ examples: ['2019-08-29T11:40:39.000Z'] })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          'a236b715-e682-460b-97b6-c1db24f7612e': z
                            .object({
                              id: z
                                .string()
                                .meta({ examples: ['a236b715-e682-460b-97b6-c1db24f7612e'] })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ examples: ['C test'] })
                                .exactOptional(),
                              updatedAt: z
                                .string()
                                .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      mock: z
                        .object({
                          '4ccd755f-2c80-481b-a262-49b55e12f5e1': z
                            .object({
                              id: z
                                .string()
                                .meta({ examples: ['4ccd755f-2c80-481b-a262-49b55e12f5e1'] })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ examples: ['Mock'] })
                                .exactOptional(),
                              updatedAt: z
                                .string()
                                .meta({ examples: ['2019-08-20T10:18:13.000Z'] })
                                .exactOptional(),
                              url: z
                                .string()
                                .meta({
                                  examples: [
                                    'https://4ccd755f-2c80-481b-a262-49b55e12f5e1.mock-beta.pstmn.io',
                                  ],
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Get linked relations for an API version',
        },
      },
      summary: 'Get linked relations',
      tags: ['API', 'Relations'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/relations',
    describeRoute({
      description:
        'This call allows you to add existing Postman entities as new relations to an API. The request body should contain the relations to be created along with an array of entity IDs. \n\n<table>\n  <tr>\n    <th>Relation</th>\n    <th>Entity ID type</th>\n  <tr>\n  <tr>\n    <td>contracttest</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>integrationtest</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>documentation</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>testsuite</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>environment</td>\n    <td>Environment UIDs</td>\n  </tr>\n  <tr>\n    <td>mock</td>\n    <td>Mock IDs</td>\n  </tr>\n  <tr>\n    <td>monitor</td>\n    <td>Monitor IDs</td>\n  </tr>\n</table>\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createRelations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Create multiple relations from existing collections': {
                  value: {
                    contracttest: ['5bcece87-ca4b-4e75-a967-2a6845626164'],
                    documentation: ['2084eba6-a17b-4751-8f03-ea60f30ba19c'],
                    testsuite: [
                      'e525fa71-035e-4620-acda-ce878524f1e7',
                      '17a974b2-ce79-4b95-9d3f-217d6ff7e979',
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  contracttest: z
                    .array(z.string().meta({ examples: ['5bcece87-ca4b-4e75-a967-2a6845626164'] }))
                    .exactOptional(),
                  documentation: z
                    .array(z.string().meta({ examples: ['2084eba6-a17b-4751-8f03-ea60f30ba19c'] }))
                    .exactOptional(),
                  testsuite: z
                    .array(z.string().meta({ examples: ['e525fa71-035e-4620-acda-ce878524f1e7'] }))
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Create multiple relations from existing collections',
        },
      },
      summary: 'Create relations',
      tags: ['API', 'Relations'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    validator(
      'json',
      z.object({
        contracttest: z.array(z.string().meta({ examples: ['collection-uid-1'] })).exactOptional(),
        documentation: z.array(z.string().meta({ examples: ['collection-uid-3'] })).exactOptional(),
        mock: z.array(z.string().meta({ examples: ['mock-uid-1'] })).exactOptional(),
        testsuite: z.array(z.string().meta({ examples: ['collection-uid-1'] })).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas',
    describeRoute({
      description:
        'This call creates a new schema.\n\nRequest body should contain a `schema` object which should atleast have these properties with `string` values:\n\n- **`type`**: Allowed types are `openapi3`, `openapi2`, `openapi1`, `raml` and `graphql`.\n- **`language`** : Allowed languages are `json` and `yaml` for OpenAPI and RAML schema types. GraphQL schema type accepts only `graphql` language.\n- **`schema`**: Optional. If passed, must be the content of the schema as a `string`.\n\nResponse contains a `schema` object with all the details related to the created schema, namely, `id`, `language`, `type` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createSchema',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'Create schema': { value: { schema: resolver(z.any()) } } },
              schema: resolver(
                z.object({
                  schema: z
                    .object({
                      apiVersion: z
                        .string()
                        .meta({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] })
                        .exactOptional(),
                      createdAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                      createdBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] })
                        .exactOptional(),
                      language: z
                        .string()
                        .meta({ examples: ['yaml'] })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({ examples: ['openapi3'] })
                        .exactOptional(),
                      updateBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                      updatedAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Create schema',
        },
      },
      summary: 'Create Schema',
      tags: ['API', 'Schema'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    validator(
      'json',
      z.object({
        schema: z
          .object({
            language: z
              .string()
              .meta({ examples: ['yaml'] })
              .exactOptional(),
            schema: z
              .string()
              .meta({
                examples: [
                  '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                ],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['openapi3'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    describeRoute({
      description:
        'This call fetches a single schema having the specified id.\n\nResponse contains a `schema` object with all the details related to the schema, namely, `id`, `language`, `type`, `schema` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getSchema',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'Get schema': { value: { schema: resolver(z.any()) } } },
              schema: resolver(
                z.object({
                  schema: z
                    .object({
                      apiVersion: z
                        .string()
                        .meta({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] })
                        .exactOptional(),
                      createdAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                      createdBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] })
                        .exactOptional(),
                      language: z
                        .string()
                        .meta({ examples: ['yaml'] })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({ examples: ['openapi3'] })
                        .exactOptional(),
                      updateBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                      updatedAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Get schema',
        },
      },
      summary: 'Get Schema',
      tags: ['API', 'Schema'],
    }),
    validator(
      'param',
      z.object({ apiId: z.string(), apiVersionId: z.string(), schemaId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    describeRoute({
      description:
        'This call updates an existing schema.\n\nRequest body should contain a `schema` object which should atleast have these properties with `string` values:\n\n- **`type`**: Allowed types are `openapi3`, `openapi2`, `openapi1`, `raml` and `graphql`.\n- **`language`** : Allowed languages are `json` and `yaml` for OpenAPI and RAML schema types. GraphQL schema type accepts only `graphql` language.\n- **`schema`**: Optional. If passed, must be the content of the schema as a `string`.\n\nResponse contains a `schema` object with all the details related to the created schema, namely, `id`, `language`, `type` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'updateSchema',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'Update schema': { value: { schema: resolver(z.any()) } } },
              schema: resolver(
                z.object({
                  schema: z
                    .object({
                      apiVersion: z
                        .string()
                        .meta({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] })
                        .exactOptional(),
                      createdAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                      createdBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] })
                        .exactOptional(),
                      language: z
                        .string()
                        .meta({ examples: ['yaml'] })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({ examples: ['openapi3'] })
                        .exactOptional(),
                      updateBy: z
                        .string()
                        .meta({ examples: ['5665'] })
                        .exactOptional(),
                      updatedAt: z
                        .string()
                        .meta({ examples: ['2019-02-12 19:34:49'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Update schema',
        },
      },
      summary: 'Update Schema',
      tags: ['API', 'Schema'],
    }),
    validator(
      'param',
      z.object({ apiId: z.string(), apiVersionId: z.string(), schemaId: z.string() }),
    ),
    validator(
      'json',
      z.object({
        schema: z
          .object({
            language: z
              .string()
              .meta({ examples: ['json'] })
              .exactOptional(),
            schema: z
              .string()
              .meta({
                examples: [
                  '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                ],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['openapi3'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId/collections',
    describeRoute({
      description:
        'This call creates a collection and links it to an API as one or multiple relations. \n\nRequest body requires two keys:\n- `name` - Name of the collection to be created.\n- `relations` - A list of relation(s) to be created.\n\nThe allowed relation types are `contracttest`, `integrationtest`, `testsuite`, and `documentation`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createCollectionFromSchema',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Create collection from schema': {
                  value: {
                    collection: {
                      id: 'e6b0d46a-8722-4f42-ab86-f5f473187ddf',
                      uid: '112098-e6b0d46a-8722-4f42-ab86-f5f473187ddf',
                    },
                    relations: [
                      { id: '4b40f06a-5a6a-448f-bfcd-a6dbcb68da22', type: 'contracttest' },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  collection: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['e6b0d46a-8722-4f42-ab86-f5f473187ddf'] })
                        .exactOptional(),
                      uid: z
                        .string()
                        .meta({ examples: ['112098-e6b0d46a-8722-4f42-ab86-f5f473187ddf'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  relations: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ examples: ['4b40f06a-5a6a-448f-bfcd-a6dbcb68da22'] })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ examples: ['contracttest'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Create collection from schema',
        },
      },
      summary: 'Create collection from schema',
      tags: ['API', 'Schema'],
    }),
    validator(
      'param',
      z.object({ apiId: z.string(), apiVersionId: z.string(), schemaId: z.string() }),
    ),
    validator(
      'query',
      z.object({
        workspace: z
          .string()
          .meta({ examples: ['{{workspaceId}}'] })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ examples: ['My generated collection'] })
          .exactOptional(),
        relations: z
          .array(
            z.object({
              type: z
                .string()
                .meta({ examples: ['contracttest'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/testsuite',
    describeRoute({
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getTestSuiteRelations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Get test suite relations': {
                  value: {
                    testsuite: [
                      {
                        collectionId: '7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745',
                        id: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2',
                        name: 'C test',
                        updatedAt: '2019-08-29T10:18:11.000Z',
                      },
                      {
                        collectionId: '7332157-a8bcd143-2b01-4b12-8c14-c7d05be77725',
                        id: '521b0486-ab91-4d3a-9189-43c9380a0533',
                        name: 'C1',
                        updatedAt: '2019-08-29T11:40:39.000Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  testsuite: z
                    .array(
                      z.object({
                        collectionId: z
                          .string()
                          .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['C test'] })
                          .exactOptional(),
                        updatedAt: z
                          .string()
                          .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Get test suite relations',
        },
      },
      summary: 'Get test suite relations',
      tags: ['API', 'Relations'],
    }),
    validator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/:entityType/:entityId/syncWithSchema',
    describeRoute({
      description:
        'This call allows you to keep the relation in sync with the API schema.\n\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'syncRelationsWithSchema',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'Successful sync': { value: { success: true } } },
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Successful sync',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Failed to sync': {
                  value: {
                    error: {
                      message:
                        'Unable to validate. Only the OpenAPI 3.0 schema format is supported.',
                      name: 'validationFailed',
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
                            'Unable to validate. Only the OpenAPI 3.0 schema format is supported.',
                          ],
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['validationFailed'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Failed to sync',
        },
      },
      summary: 'Sync relations with schema',
      tags: ['API', 'Relations'],
    }),
    validator(
      'param',
      z.object({
        apiId: z.string().meta({ examples: ['{{apiId}}'] }),
        apiVersionId: z.string().meta({ examples: ['{{apiVersionId}}'] }),
        entityType: z.string().meta({ examples: ['{{entityType}}'] }),
        entityId: z.string().meta({ examples: ['{{entityId}}'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
