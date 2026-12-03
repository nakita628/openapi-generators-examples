import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspaceId}}'] }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{since}}'] })),
          until: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{until}}'] })),
          createdBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{createdBy}}'] }),
          ),
          updatedBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{updatedBy}}'] }),
          ),
          isPublic: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{isPublic}}'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{name}}'] })),
          summary: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{summary}}'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{description}}'] }),
          ),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{sort}}'] })),
          direction: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{direction}}'] }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    api: Schema.optionalKey(
                      Schema.Struct({
                        createdAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                        createdBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'This is supposed to handle markdown *descriptions*.',
                            ],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Sync API'] }),
                        ),
                        summary: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['This is a summary'] }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                      }),
                    ),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspaceId}}'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is description.'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sync Service API'] }),
              ),
              summary: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['This is supposed to be a short summary.'],
                }),
              ),
            }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    api: Schema.optionalKey(
                      Schema.Struct({
                        createdAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                        createdBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['This is a description.This is a description.'],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Sync API'] }),
                        ),
                        summary: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['This is a summary'] }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Get single API',
        },
      },
      summary: 'Single API',
      tags: ['API'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    api: Schema.optionalKey(
                      Schema.Struct({
                        createdAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                        createdBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['This is a description.'],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Sync API'] }),
                        ),
                        summary: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['This is a summary'] }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Update an API',
        },
      },
      summary: 'Update an API',
      tags: ['API'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is an updated Description'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['New name'] }),
              ),
            }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    api: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Delete an API',
        },
      },
      summary: 'Delete an API',
      tags: ['API'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    versions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          createdAt: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                          ),
                          createdBy: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Description'] }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['024660a6-c837-46ca-91d8-7e8dd7c669de'],
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['0.1'] }),
                          ),
                          summary: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Summary'] }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Get All API versions',
        },
      },
      summary: 'Get All API Versions',
      tags: ['API', 'API Version'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.Struct({
                        api: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['1.0'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Create API version',
        },
      },
      summary: 'Create API Version',
      tags: ['API', 'API Version'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.0'] })),
              source: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['{{apiVersionId}}'] }),
                  ),
                  relations: Schema.optionalKey(
                    Schema.Struct({
                      documentation: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      mock: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      monitor: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                    }),
                  ),
                  schema: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.Struct({
                        api: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['06e41ca3-8bea-4bc5-a726-70338b9f1940'],
                          }),
                        ),
                        createdAt: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2019-07-21T16:31:15.000Z'],
                          }),
                        ),
                        createdBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['0.1'] }),
                        ),
                        schema: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['3484cd1e-e00d-4c39-aea4-539663afe898'],
                            }),
                          ),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2019-07-21T16:31:15.000Z'],
                          }),
                        ),
                        updatedBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Get an API version',
        },
      },
      summary: 'Get an API Version',
      tags: ['API', 'API Version'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.Struct({
                        api: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'],
                          }),
                        ),
                        createdAt: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2019-07-26T11:24:15.000Z'],
                          }),
                        ),
                        createdBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['12'] }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2.0'] }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2019-08-09T09:27:36.000Z'],
                          }),
                        ),
                        updatedBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Update an API version',
        },
      },
      summary: 'Update an API Version',
      tags: ['API', 'API Version'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.0'] })),
            }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Delete an API version',
        },
      },
      summary: 'Delete an API Version',
      tags: ['API', 'API Version'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contracttest: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          collectionId: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Get contract test relations',
        },
      },
      summary: 'Get contract test relations',
      tags: ['API', 'Relations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    documentation: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          collectionId: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Get documentation relations',
        },
      },
      summary: 'Get  documentation relations',
      tags: ['API', 'Relations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    environment: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Get environment relations',
        },
      },
      summary: 'Get environment relations',
      tags: ['API', 'Relations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    integrationtest: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          collectionId: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Get integration test relations',
        },
      },
      summary: 'Get integration test relations',
      tags: ['API', 'Relations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    monitor: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                            }),
                          ),
                          monitorId: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Get monitor relations',
        },
      },
      summary: 'Get monitor relations',
      tags: ['API', 'Relations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    relations: Schema.optionalKey(
                      Schema.Struct({
                        contracttest: Schema.optionalKey(
                          Schema.Struct({
                            '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2': Schema.optionalKey(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                                ),
                                updatedAt: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'],
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        integrationtest: Schema.optionalKey(
                          Schema.Struct({
                            '521b0486-ab91-4d3a-9189-43c9380a0533': Schema.optionalKey(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['521b0486-ab91-4d3a-9189-43c9380a0533'],
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['C1'] }),
                                ),
                                updatedAt: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['2019-08-29T11:40:39.000Z'],
                                  }),
                                ),
                              }),
                            ),
                            'a236b715-e682-460b-97b6-c1db24f7612e': Schema.optionalKey(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['a236b715-e682-460b-97b6-c1db24f7612e'],
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                                ),
                                updatedAt: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'],
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        mock: Schema.optionalKey(
                          Schema.Struct({
                            '4ccd755f-2c80-481b-a262-49b55e12f5e1': Schema.optionalKey(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['4ccd755f-2c80-481b-a262-49b55e12f5e1'],
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['Mock'] }),
                                ),
                                updatedAt: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['2019-08-20T10:18:13.000Z'],
                                  }),
                                ),
                                url: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: [
                                      'https://4ccd755f-2c80-481b-a262-49b55e12f5e1.mock-beta.pstmn.io',
                                    ],
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Get linked relations for an API version',
        },
      },
      summary: 'Get linked relations',
      tags: ['API', 'Relations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contracttest: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['5bcece87-ca4b-4e75-a967-2a6845626164'],
                        }),
                      ),
                    ),
                    documentation: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['2084eba6-a17b-4751-8f03-ea60f30ba19c'],
                        }),
                      ),
                    ),
                    testsuite: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['e525fa71-035e-4620-acda-ce878524f1e7'],
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Create multiple relations from existing collections',
        },
      },
      summary: 'Create relations',
      tags: ['API', 'Relations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contracttest: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['collection-uid-1'] })),
          ),
          documentation: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['collection-uid-3'] })),
          ),
          mock: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['mock-uid-1'] })),
          ),
          testsuite: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['collection-uid-1'] })),
          ),
        }),
      ),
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
              examples: {
                'Create schema': {
                  value: { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    schema: Schema.optionalKey(
                      Schema.Struct({
                        apiVersion: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'],
                          }),
                        ),
                        createdAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                        createdBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'],
                          }),
                        ),
                        language: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['yaml'] }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
                        ),
                        updateBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Create schema',
        },
      },
      summary: 'Create Schema',
      tags: ['API', 'Schema'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema: Schema.optionalKey(
            Schema.Struct({
              language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['yaml'] }),
              ),
              schema: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                  ],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
              ),
            }),
          ),
        }),
      ),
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
              examples: {
                'Get schema': {
                  value: { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    schema: Schema.optionalKey(
                      Schema.Struct({
                        apiVersion: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'],
                          }),
                        ),
                        createdAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                        createdBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'],
                          }),
                        ),
                        language: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['yaml'] }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
                        ),
                        updateBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                      }),
                    ),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          schemaId: Schema.String,
        }),
      ),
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
              examples: {
                'Update schema': {
                  value: { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    schema: Schema.optionalKey(
                      Schema.Struct({
                        apiVersion: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'],
                          }),
                        ),
                        createdAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                        createdBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'],
                          }),
                        ),
                        language: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['yaml'] }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
                        ),
                        updateBy: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                        ),
                      }),
                    ),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          schemaId: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema: Schema.optionalKey(
            Schema.Struct({
              language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['json'] }),
              ),
              schema: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                  ],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
              ),
            }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    collection: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['e6b0d46a-8722-4f42-ab86-f5f473187ddf'],
                          }),
                        ),
                        uid: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['112098-e6b0d46a-8722-4f42-ab86-f5f473187ddf'],
                          }),
                        ),
                      }),
                    ),
                    relations: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['4b40f06a-5a6a-448f-bfcd-a6dbcb68da22'],
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['contracttest'] }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          schemaId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspaceId}}'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My generated collection'] }),
          ),
          relations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['contracttest'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    testsuite: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          collectionId: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Get test suite relations',
        },
      },
      summary: 'Get test suite relations',
      tags: ['API', 'Relations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        message: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'Unable to validate. Only the OpenAPI 3.0 schema format is supported.',
                            ],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['validationFailed'] }),
                        ),
                      }),
                    ),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String.annotate({ jsonSchemaExamples: ['{{apiId}}'] }),
          apiVersionId: Schema.String.annotate({ jsonSchemaExamples: ['{{apiVersionId}}'] }),
          entityType: Schema.String.annotate({ jsonSchemaExamples: ['{{entityType}}'] }),
          entityId: Schema.String.annotate({ jsonSchemaExamples: ['{{entityId}}'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
