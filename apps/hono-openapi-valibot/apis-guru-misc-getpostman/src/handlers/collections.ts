import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    describeRoute({
      description:
        'The `/collections` endpoint returns a list of all [collections](https://www.getpostman.com/docs/collections) that are accessible by you. The list includes your own collections and the collections that you have subscribed to.\n\nThe response contains an array of collection information containing the `name`, `id`, `owner` and `uid` of each collection.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'allCollections',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Valid Response': {
                  value: {
                    collections: [
                      {
                        id: 'dac5eac9-148d-a32e-b76b-3edee9da28f7',
                        name: 'Cloud API',
                        owner: '631643',
                        uid: '631643-dac5eac9-148d-a32e-b76b-3edee9da28f7',
                      },
                      {
                        id: 'f2e66c2e-5297-e4a5-739e-20cbb90900e3',
                        name: 'Sample Collection',
                        owner: '631643',
                        uid: '631643-f2e66c2e-5297-e4a5-739e-20cbb90900e3',
                      },
                      {
                        id: 'f695cab7-6878-eb55-7943-ad88e1ccfd65',
                        name: 'Postman Echo',
                        owner: '631643',
                        uid: '631643-f695cab7-6878-eb55-7943-ad88e1ccfd65',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    collections: v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['dac5eac9-148d-a32e-b76b-3edee9da28f7'] }),
                          ),
                          name: v.pipe(v.string(), v.metadata({ examples: ['Cloud API'] })),
                          owner: v.pipe(v.string(), v.metadata({ examples: ['631643'] })),
                          uid: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: ['631643-dac5eac9-148d-a32e-b76b-3edee9da28f7'],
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
          description: 'Valid Response',
        },
      },
      summary: 'All Collections',
      tags: ['Collections'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections',
    describeRoute({
      description:
        'This endpoint allows you to create collections using the Postman Collection v2 format. For more information about the v2 schema, check the format [here](https://schema.getpostman.com/json/collection/v2.0.0/docs/index.html).\n\nOn successful creation of the collection, the response returns the collection `name`, `id` and the `uid`.\n\nYou can also specify the context of a workspace to create a collection in directly by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Create Collection in a Workspace': {
                  value: {
                    collection: {
                      id: '2412a72c-1d8e-491b-aced-93809c0e94e9',
                      name: 'Sample Collection',
                      uid: '5852-2412a72c-1d8e-491b-aced-93809c0e94e9',
                    },
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    collection: v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['2412a72c-1d8e-491b-aced-93809c0e94e9'] }),
                        ),
                        name: v.pipe(v.string(), v.metadata({ examples: ['Sample Collection'] })),
                        uid: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['5852-2412a72c-1d8e-491b-aced-93809c0e94e9'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Create Collection in a Workspace',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Malformed Request': {
                  value: {
                    error: {
                      message: 'Missing required property: name at info',
                      name: 'malformedRequestError',
                    },
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        message: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Missing required property: name at info'] }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['malformedRequestError'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Malformed Request',
        },
      },
      summary: 'Create Collection',
      tags: ['Collections'],
    }),
    validator(
      'json',
      v.partial(
        v.object({
          collection: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  description: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['This is just a sample collection.'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Sample Collection {{$randomInt}}'] }),
                  ),
                  schema: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: v.array(
                v.partial(
                  v.object({
                    item: v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Sample POST Request'] }),
                          ),
                          request: v.partial(
                            v.object({
                              body: v.partial(
                                v.object({
                                  mode: v.pipe(v.string(), v.metadata({ examples: ['raw'] })),
                                  raw: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['{"data": "123"}'] }),
                                  ),
                                }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['This is a sample POST Request'] }),
                              ),
                              header: v.array(
                                v.partial(
                                  v.object({
                                    key: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['Content-Type'] }),
                                    ),
                                    value: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['application/json'] }),
                                    ),
                                  }),
                                ),
                              ),
                              method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
                              url: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['https://postman-echo.com/post'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['This is a folder'] })),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/fork/:collection_uid',
    describeRoute({
      description:
        'This endpoint allows you to create a fork from an existing collection.\n\nOn successful creation of the collection, the response returns the collection `name`, `id`, `uid` along with `fork` information.\n\nYou can also specify the context of a workspace to fork a collection in by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createAFork',
      responses: { '200': { description: '' } },
      summary: 'Create a Fork',
      tags: ['Collections'],
    }),
    validator('param', v.object({ collection_uid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] })) }),
      ),
    ),
    validator(
      'json',
      v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['Fork name'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/merge',
    describeRoute({
      description:
        'This endpoint allows you to merge a forked collection back to its destination collection.\n\nOn successful creation of the collection, the response returns the collection `name`, `id` and `uid`.\n\nYou need to specify the fork UID (as `source`) and destination collection UID (as `destination`) in the request body.\n\nOptionally, you can also specify the merge strategy as either `deleteSource` or `updateSourceWithDestination`. Following is an explanation of the merge strategies\n\n| Merge Strategy | Behaviour |\n| --- | --- |\n| deleteSource | Forked collection is deleted after merging |\n| updateSourceWithDestination | Forked collection is up to date with changes in destination collection |\n\nIf the collections cannot be merged (due to conflicts), appropriate error messages will be returned.\n\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'mergeAFork',
      responses: { '200': { description: '' } },
      summary: 'Merge a Fork',
      tags: ['Collections'],
    }),
    validator(
      'json',
      v.partial(
        v.object({
          destination: v.pipe(
            v.string(),
            v.metadata({ examples: ['{{destination_collection_uid}}'] }),
          ),
          source: v.pipe(v.string(), v.metadata({ examples: ['{{source_collection_uid}}'] })),
          strategy: v.pipe(v.string(), v.metadata({ examples: ['deleteSource'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_uid',
    describeRoute({
      description:
        'Access the contents of a collection that is accessible to you using its unique id (`uid`).\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'singleCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Valid Response': {
                  value: {
                    collection: {
                      info: {
                        _postman_id: 'f2e66c2e-5297-e4a5-739e-20cbb90900e3',
                        description:
                          'This is a sample collection that makes a tiny request to Postman Echo service to get the list of request headers sent by a HTTP client.',
                        name: 'Sample Collection',
                        schema:
                          'https://schema.getpostman.com/json/collection/v2.0.0/collection.json',
                      },
                      item: [
                        {
                          event: [
                            {
                              listen: 'test',
                              script: {
                                exec: 'var responseJSON;\ntry {\n    tests["Body contains headers"] = responseBody.has("headers");\n    responseJSON = JSON.parse(responseBody);\n    tests["Header contains host"] = "host" in responseJSON.headers;\n    tests["Header contains test parameter sent as part of request header"] = "my-sample-header" in responseJSON.headers;\n}\ncatch (e) { }\n\n\n\n',
                                type: 'text/javascript',
                              },
                            },
                          ],
                          id: '82ee981b-e19f-962a-401e-ea34ebfb4848',
                          name: 'Request Headers',
                          request: {
                            body: { formdata: [], mode: 'formdata' },
                            description: '',
                            header: [
                              {
                                description: '',
                                key: 'my-sample-header',
                                value: 'Lorem ipsum dolor sit amet',
                              },
                            ],
                            method: 'GET',
                            url: 'https://echo.getpostman.com/headers',
                          },
                          response: [],
                        },
                      ],
                      variables: [],
                    },
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    collection: v.partial(
                      v.object({
                        info: v.partial(
                          v.object({
                            _postman_id: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['f2e66c2e-5297-e4a5-739e-20cbb90900e3'] }),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.metadata({
                                examples: [
                                  'This is a sample collection that makes a tiny request to Postman Echo service to get the list of request headers sent by a HTTP client.',
                                ],
                              }),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['Sample Collection'] }),
                            ),
                            schema: v.pipe(
                              v.string(),
                              v.metadata({
                                examples: [
                                  'https://schema.getpostman.com/json/collection/v2.0.0/collection.json',
                                ],
                              }),
                            ),
                          }),
                        ),
                        item: v.array(
                          v.partial(
                            v.object({
                              event: v.array(
                                v.partial(
                                  v.object({
                                    listen: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
                                    script: v.partial(
                                      v.object({
                                        exec: v.pipe(
                                          v.string(),
                                          v.metadata({
                                            examples: [
                                              'var responseJSON;\ntry {\n    tests["Body contains headers"] = responseBody.has("headers");\n    responseJSON = JSON.parse(responseBody);\n    tests["Header contains host"] = "host" in responseJSON.headers;\n    tests["Header contains test parameter sent as part of request header"] = "my-sample-header" in responseJSON.headers;\n}\ncatch (e) { }\n\n\n\n',
                                            ],
                                          }),
                                        ),
                                        type: v.pipe(
                                          v.string(),
                                          v.metadata({ examples: ['text/javascript'] }),
                                        ),
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['82ee981b-e19f-962a-401e-ea34ebfb4848'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['Request Headers'] }),
                              ),
                              request: v.partial(
                                v.object({
                                  body: v.partial(
                                    v.object({
                                      formdata: v.array(v.any()),
                                      mode: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['formdata'] }),
                                      ),
                                    }),
                                  ),
                                  description: v.pipe(v.string(), v.metadata({ examples: [''] })),
                                  header: v.array(
                                    v.partial(
                                      v.object({
                                        description: v.pipe(
                                          v.string(),
                                          v.metadata({ examples: [''] }),
                                        ),
                                        key: v.pipe(
                                          v.string(),
                                          v.metadata({ examples: ['my-sample-header'] }),
                                        ),
                                        value: v.pipe(
                                          v.string(),
                                          v.metadata({ examples: ['Lorem ipsum dolor sit amet'] }),
                                        ),
                                      }),
                                    ),
                                  ),
                                  method: v.pipe(v.string(), v.metadata({ examples: ['GET'] })),
                                  url: v.pipe(
                                    v.string(),
                                    v.metadata({
                                      examples: ['https://echo.getpostman.com/headers'],
                                    }),
                                  ),
                                }),
                              ),
                              response: v.array(v.any()),
                            }),
                          ),
                        ),
                        variables: v.array(v.any()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Valid Response',
        },
      },
      summary: 'Single Collection ',
      tags: ['Collections'],
    }),
    validator('param', v.object({ collection_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_uid',
    describeRoute({
      description:
        'This endpoint allows you to update an existing collection using the Postman Collection v2 format. For more information about the v2 schema, check the format [here](https://schema.getpostman.com/json/collection/v2.0.0/docs/index.html).\n\nOn successful updation of the collection, the response returns the collection `name`, `id` and `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.\n\nNote: Please be careful when trying to update the collection, as the existing collection will be replaced by the request body.',
      operationId: 'updateCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Collection Updated': {
                  value: {
                    collection: {
                      id: '1d3daef4-2037-4584-ab86-bafd8c8f8a55',
                      name: 'Sample Collection',
                      uid: '5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55',
                    },
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    collection: v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['1d3daef4-2037-4584-ab86-bafd8c8f8a55'] }),
                        ),
                        name: v.pipe(v.string(), v.metadata({ examples: ['Sample Collection'] })),
                        uid: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Collection Updated',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Collection ID Mismatch': {
                  value: {
                    error: {
                      message:
                        'The collection ID in the path does not match the collection ID in the request body.',
                      name: 'collectionMismatchError',
                    },
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        message: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: [
                              'The collection ID in the path does not match the collection ID in the request body.',
                            ],
                          }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['collectionMismatchError'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Collection ID Mismatch',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                'Not Enough Permissions': {
                  value: {
                    error: {
                      message: 'You do not have enough permissions to perform this action.',
                      name: 'forbiddenError',
                    },
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        message: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: [
                              'You do not have enough permissions to perform this action.',
                            ],
                          }),
                        ),
                        name: v.pipe(v.string(), v.metadata({ examples: ['forbiddenError'] })),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not Enough Permissions',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Collection Not Found': {
                  value: {
                    error: {
                      details: { id: '1d3daef4-2037-4584-ab86-bafd8c8f8a54', item: 'collection' },
                      message: 'The specified item does not exist.',
                      name: 'instanceNotFoundError',
                    },
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        details: v.partial(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['1d3daef4-2037-4584-ab86-bafd8c8f8a54'] }),
                            ),
                            item: v.pipe(v.string(), v.metadata({ examples: ['collection'] })),
                          }),
                        ),
                        message: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['The specified item does not exist.'] }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['instanceNotFoundError'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Collection Not Found',
        },
      },
      summary: 'Update Collection',
      tags: ['Collections'],
    }),
    validator('param', v.object({ collection_uid: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          collection: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  _postman_id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'] }),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['This is just a sample collection.'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Sample Collection {{$randomInt}}'] }),
                  ),
                  schema: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: v.array(
                v.partial(
                  v.object({
                    item: v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Sample POST Request'] }),
                          ),
                          request: v.partial(
                            v.object({
                              body: v.partial(
                                v.object({
                                  mode: v.pipe(v.string(), v.metadata({ examples: ['raw'] })),
                                  raw: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['{"data": "123"}'] }),
                                  ),
                                }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['This is a sample POST Request'] }),
                              ),
                              header: v.array(
                                v.partial(
                                  v.object({
                                    key: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['Content-Type'] }),
                                    ),
                                    value: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['application/json'] }),
                                    ),
                                  }),
                                ),
                              ),
                              method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
                              url: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['https://postman-echo.com/post'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['This is a folder'] })),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_uid',
    describeRoute({
      description:
        'This endpoint allows you to delete an existing collection.\n\nOn successful deletion of the collection, the response returns the `id` and `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Collection Deleted': {
                  value: {
                    collection: {
                      id: 'a14c6da7-afba-4a84-bf22-4febbaaced6c',
                      uid: '5852-a14c6da7-afba-4a84-bf22-4febbaaced6c',
                    },
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    collection: v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['a14c6da7-afba-4a84-bf22-4febbaaced6c'] }),
                        ),
                        uid: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['5852-a14c6da7-afba-4a84-bf22-4febbaaced6c'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Collection Deleted',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Collection Not Found': {
                  value: {
                    error: {
                      details: { id: 'a14c6da7-afba-4a84-bf22-4febbaaced6c', item: 'collection' },
                      message: 'The specified item does not exist.',
                      name: 'instanceNotFoundError',
                    },
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        details: v.partial(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['a14c6da7-afba-4a84-bf22-4febbaaced6c'] }),
                            ),
                            item: v.pipe(v.string(), v.metadata({ examples: ['collection'] })),
                          }),
                        ),
                        message: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['The specified item does not exist.'] }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['instanceNotFoundError'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Collection Not Found',
        },
      },
      summary: 'Delete Collection',
      tags: ['Collections'],
    }),
    validator('param', v.object({ collection_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
