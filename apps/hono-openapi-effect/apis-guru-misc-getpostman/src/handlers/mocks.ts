import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const mocksHandler = new Hono()
  .get(
    '/mocks',
    describeRoute({
      description:
        'This endpoint fetches all the mocks that you have created.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'allMocks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Response': {
                  value: {
                    mocks: [
                      {
                        collection: '1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc',
                        environment: '1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524',
                        id: '0fca2246-c108-41f5-8454-cc032def329f',
                        mockUrl: 'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                        owner: '1679925',
                        uid: '1679925-0fca2246-c108-41f5-8454-cc032def329f',
                      },
                      {
                        collection: '1679925-37294bb0-e27b-5e52-93ae-c07dd445216d',
                        id: '2c624389-705a-4e66-9777-05314b431796',
                        mockUrl: 'https://2c624389-705a-4e66-9777-05314b431796.mock.pstmn.io',
                        owner: '1679925',
                        uid: '1679925-2c624389-705a-4e66-9777-05314b431796',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    mocks: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          collection: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                            }),
                          ),
                          environment: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
                            }),
                          ),
                          mockUrl: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                              ],
                            }),
                          ),
                          owner: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['1679925'] }),
                          ),
                          uid: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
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
          description: 'Successful Response',
        },
      },
      summary: 'All Mocks',
      tags: ['Mocks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mocks',
    describeRoute({
      description:
        'This endpoint allows you to create a mock on a collection. You can also provide an environment UID to resolve any environment variables in the collection.\n\nYou can also specify the context of a workspace to create a mock in directly by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createMock',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Response': {
                  value: {
                    mock: {
                      collection: '1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc',
                      environment: '1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524',
                      id: '0fca2246-c108-41f5-8454-cc032def329f',
                      mockUrl: 'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                      owner: '1679925',
                      uid: '1679925-0fca2246-c108-41f5-8454-cc032def329f',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    mock: Schema.optionalKey(
                      Schema.Struct({
                        collection: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                          }),
                        ),
                        environment: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
                          }),
                        ),
                        mockUrl: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                            ],
                          }),
                        ),
                        owner: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['1679925'] }),
                        ),
                        uid: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful Response',
        },
      },
      summary: 'Create Mock',
      tags: ['Mocks'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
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
    '/mocks/:mock_uid',
    describeRoute({
      description:
        'This endpoint fetches you the basic information about a single mock using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'singleMock',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Response': {
                  value: {
                    mock: {
                      collection: '1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc',
                      environment: '1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524',
                      id: '0fca2246-c108-41f5-8454-cc032def329f',
                      mockUrl: 'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                      owner: '1679925',
                      uid: '1679925-0fca2246-c108-41f5-8454-cc032def329f',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    mock: Schema.optionalKey(
                      Schema.Struct({
                        collection: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                          }),
                        ),
                        environment: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
                          }),
                        ),
                        mockUrl: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                            ],
                          }),
                        ),
                        owner: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['1679925'] }),
                        ),
                        uid: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful Response',
        },
      },
      summary: 'Single Mock',
      tags: ['Mocks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mocks/:mock_uid',
    describeRoute({
      description:
        'This endpoint allows you to update a mock you have created using its `uid`. The endpoint allows you to edit fields,\n* name\n* environment\n* description\n* private\n* versionTag\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'updateMock',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'success Response': {
                  value: {
                    mock: {
                      collection: '11582779-fd6797e2-de6b-4699-975c-85290e4c2499',
                      config: {
                        headers: [],
                        matchBody: false,
                        matchQueryParams: true,
                        matchWildcards: true,
                      },
                      environment: '11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19',
                      id: '06040138-dd6b-4cce-9a02-7e1c1ab59723',
                      mockUrl: 'https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io',
                      name: 'My Mock Server',
                      owner: '11582779',
                      uid: '11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    mock: Schema.optionalKey(
                      Schema.Struct({
                        collection: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['11582779-fd6797e2-de6b-4699-975c-85290e4c2499'],
                          }),
                        ),
                        config: Schema.optionalKey(
                          Schema.Struct({
                            headers: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                            matchBody: Schema.optionalKey(
                              Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                            ),
                            matchQueryParams: Schema.optionalKey(
                              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                            ),
                            matchWildcards: Schema.optionalKey(
                              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                            ),
                          }),
                        ),
                        environment: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'],
                          }),
                        ),
                        mockUrl: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io',
                            ],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['My Mock Server'] }),
                        ),
                        owner: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['11582779'] }),
                        ),
                        uid: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'success Response',
        },
      },
      summary: 'Update Mock',
      tags: ['Mocks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['example describing update mock description'],
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['My Mock Server'] }),
              ),
              private: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
              versionTag: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mocks/:mock_uid',
    describeRoute({
      description:
        'This endpoint allows you to delete an existing mock using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteMock',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Response': {
                  value: {
                    mock: {
                      id: '0fca2246-c108-41f5-8454-cc032def329f',
                      uid: '1679925-0fca2246-c108-41f5-8454-cc032def329f',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    mock: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
                          }),
                        ),
                        uid: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful Response',
        },
      },
      summary: 'Delete Mock',
      tags: ['Mocks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mocks/:mock_uid/publish',
    describeRoute({
      description:
        'This endpoint publishes the mock you have created using its `uid`\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key ` request header or `apikey` URL query parameter.',
      operationId: 'publishMock',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Success Response': {
                  value: { mock: { id: '06040138-dd6b-4cce-9a02-7e1c1ab59723' } },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    mock: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success Response',
        },
      },
      summary: 'Publish Mock',
      tags: ['Mocks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mocks/:mock_uid/unpublish',
    describeRoute({
      description:
        'This endpoint unpublishes the mock you have created using its `uid`\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key ` request header or `apikey` URL query parameter.',
      operationId: 'unpublishMock',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Success Response': {
                  value: { mock: { id: '06040138-dd6b-4cce-9a02-7e1c1ab59723' } },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    mock: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success Response',
        },
      },
      summary: 'Unpublish Mock',
      tags: ['Mocks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
