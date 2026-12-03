import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    mocks: v.array(
                      v.partial(
                        v.object({
                          collection: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                            }),
                          ),
                          environment: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
                            }),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
                          ),
                          mockUrl: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                              ],
                            }),
                          ),
                          owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
                          uid: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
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
                v.partial(
                  v.object({
                    mock: v.partial(
                      v.object({
                        collection: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                          }),
                        ),
                        environment: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
                          }),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
                        ),
                        mockUrl: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: [
                              'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                            ],
                          }),
                        ),
                        owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
                        uid: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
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
      v.partial(
        v.object({
          mock: v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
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
                v.partial(
                  v.object({
                    mock: v.partial(
                      v.object({
                        collection: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                          }),
                        ),
                        environment: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
                          }),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
                        ),
                        mockUrl: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: [
                              'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                            ],
                          }),
                        ),
                        owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
                        uid: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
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
    validator('param', v.object({ mock_uid: v.string() })),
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
                v.partial(
                  v.object({
                    mock: v.partial(
                      v.object({
                        collection: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: ['11582779-fd6797e2-de6b-4699-975c-85290e4c2499'],
                          }),
                        ),
                        config: v.partial(
                          v.object({
                            headers: v.array(v.any()),
                            matchBody: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                            matchQueryParams: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                            matchWildcards: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                          }),
                        ),
                        environment: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'],
                          }),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
                        ),
                        mockUrl: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: [
                              'https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io',
                            ],
                          }),
                        ),
                        name: v.pipe(v.string(), v.metadata({ examples: ['My Mock Server'] })),
                        owner: v.pipe(v.string(), v.metadata({ examples: ['11582779'] })),
                        uid: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: ['11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723'],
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
    validator('param', v.object({ mock_uid: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          mock: v.partial(
            v.object({
              description: v.pipe(
                v.string(),
                v.metadata({ examples: ['example describing update mock description'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['My Mock Server'] })),
              private: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              versionTag: v.pipe(
                v.string(),
                v.metadata({ examples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'] }),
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
                v.partial(
                  v.object({
                    mock: v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
                        ),
                        uid: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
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
    validator('param', v.object({ mock_uid: v.string() })),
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
                v.partial(
                  v.object({
                    mock: v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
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
    validator('param', v.object({ mock_uid: v.string() })),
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
                v.partial(
                  v.object({
                    mock: v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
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
    validator('param', v.object({ mock_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
