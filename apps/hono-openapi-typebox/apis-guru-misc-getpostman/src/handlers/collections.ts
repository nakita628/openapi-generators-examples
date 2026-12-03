import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    collections: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ examples: ['dac5eac9-148d-a32e-b76b-3edee9da28f7'] }),
                          ),
                          name: Type.Optional(Type.String({ examples: ['Cloud API'] })),
                          owner: Type.Optional(Type.String({ examples: ['631643'] })),
                          uid: Type.Optional(
                            Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    collection: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({ examples: ['2412a72c-1d8e-491b-aced-93809c0e94e9'] }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['Sample Collection'] })),
                        uid: Type.Optional(
                          Type.String({ examples: ['5852-2412a72c-1d8e-491b-aced-93809c0e94e9'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        message: Type.Optional(
                          Type.String({ examples: ['Missing required property: name at info'] }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['malformedRequestError'] })),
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
      toStandardSchemaV1(
        Type.Object({
          collection: Type.Optional(
            Type.Object({
              info: Type.Optional(
                Type.Object({
                  description: Type.Optional(
                    Type.String({ examples: ['This is just a sample collection.'] }),
                  ),
                  name: Type.Optional(
                    Type.String({ examples: ['Sample Collection {{$randomInt}}'] }),
                  ),
                  schema: Type.Optional(
                    Type.String({
                      examples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: Type.Optional(
                Type.Array(
                  Type.Object({
                    item: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(Type.String({ examples: ['Sample POST Request'] })),
                          request: Type.Optional(
                            Type.Object({
                              body: Type.Optional(
                                Type.Object({
                                  mode: Type.Optional(Type.String({ examples: ['raw'] })),
                                  raw: Type.Optional(
                                    Type.String({ examples: ['{"data": "123"}'] }),
                                  ),
                                }),
                              ),
                              description: Type.Optional(
                                Type.String({ examples: ['This is a sample POST Request'] }),
                              ),
                              header: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    key: Type.Optional(Type.String({ examples: ['Content-Type'] })),
                                    value: Type.Optional(
                                      Type.String({ examples: ['application/json'] }),
                                    ),
                                  }),
                                ),
                              ),
                              method: Type.Optional(Type.String({ examples: ['POST'] })),
                              url: Type.Optional(
                                Type.String({ examples: ['https://postman-echo.com/post'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: Type.Optional(Type.String({ examples: ['This is a folder'] })),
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
    validator('param', toStandardSchemaV1(Type.Object({ collection_uid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.Optional(Type.String({ examples: ['{{workspace_id}}'] })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ name: Type.Optional(Type.String({ examples: ['Fork name'] })) }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          destination: Type.Optional(Type.String({ examples: ['{{destination_collection_uid}}'] })),
          source: Type.Optional(Type.String({ examples: ['{{source_collection_uid}}'] })),
          strategy: Type.Optional(Type.String({ examples: ['deleteSource'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    collection: Type.Optional(
                      Type.Object({
                        info: Type.Optional(
                          Type.Object({
                            _postman_id: Type.Optional(
                              Type.String({ examples: ['f2e66c2e-5297-e4a5-739e-20cbb90900e3'] }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                examples: [
                                  'This is a sample collection that makes a tiny request to Postman Echo service to get the list of request headers sent by a HTTP client.',
                                ],
                              }),
                            ),
                            name: Type.Optional(Type.String({ examples: ['Sample Collection'] })),
                            schema: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://schema.getpostman.com/json/collection/v2.0.0/collection.json',
                                ],
                              }),
                            ),
                          }),
                        ),
                        item: Type.Optional(
                          Type.Array(
                            Type.Object({
                              event: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    listen: Type.Optional(Type.String({ examples: ['test'] })),
                                    script: Type.Optional(
                                      Type.Object({
                                        exec: Type.Optional(
                                          Type.String({
                                            examples: [
                                              'var responseJSON;\ntry {\n    tests["Body contains headers"] = responseBody.has("headers");\n    responseJSON = JSON.parse(responseBody);\n    tests["Header contains host"] = "host" in responseJSON.headers;\n    tests["Header contains test parameter sent as part of request header"] = "my-sample-header" in responseJSON.headers;\n}\ncatch (e) { }\n\n\n\n',
                                            ],
                                          }),
                                        ),
                                        type: Type.Optional(
                                          Type.String({ examples: ['text/javascript'] }),
                                        ),
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              id: Type.Optional(
                                Type.String({ examples: ['82ee981b-e19f-962a-401e-ea34ebfb4848'] }),
                              ),
                              name: Type.Optional(Type.String({ examples: ['Request Headers'] })),
                              request: Type.Optional(
                                Type.Object({
                                  body: Type.Optional(
                                    Type.Object({
                                      formdata: Type.Optional(Type.Array(Type.Any())),
                                      mode: Type.Optional(Type.String({ examples: ['formdata'] })),
                                    }),
                                  ),
                                  description: Type.Optional(Type.String({ examples: [''] })),
                                  header: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        description: Type.Optional(Type.String({ examples: [''] })),
                                        key: Type.Optional(
                                          Type.String({ examples: ['my-sample-header'] }),
                                        ),
                                        value: Type.Optional(
                                          Type.String({ examples: ['Lorem ipsum dolor sit amet'] }),
                                        ),
                                      }),
                                    ),
                                  ),
                                  method: Type.Optional(Type.String({ examples: ['GET'] })),
                                  url: Type.Optional(
                                    Type.String({
                                      examples: ['https://echo.getpostman.com/headers'],
                                    }),
                                  ),
                                }),
                              ),
                              response: Type.Optional(Type.Array(Type.Any())),
                            }),
                          ),
                        ),
                        variables: Type.Optional(Type.Array(Type.Any())),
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
    validator('param', toStandardSchemaV1(Type.Object({ collection_uid: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    collection: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({ examples: ['1d3daef4-2037-4584-ab86-bafd8c8f8a55'] }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['Sample Collection'] })),
                        uid: Type.Optional(
                          Type.String({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        message: Type.Optional(
                          Type.String({
                            examples: [
                              'The collection ID in the path does not match the collection ID in the request body.',
                            ],
                          }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['collectionMismatchError'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        message: Type.Optional(
                          Type.String({
                            examples: [
                              'You do not have enough permissions to perform this action.',
                            ],
                          }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['forbiddenError'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        details: Type.Optional(
                          Type.Object({
                            id: Type.Optional(
                              Type.String({ examples: ['1d3daef4-2037-4584-ab86-bafd8c8f8a54'] }),
                            ),
                            item: Type.Optional(Type.String({ examples: ['collection'] })),
                          }),
                        ),
                        message: Type.Optional(
                          Type.String({ examples: ['The specified item does not exist.'] }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['instanceNotFoundError'] })),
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
    validator('param', toStandardSchemaV1(Type.Object({ collection_uid: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          collection: Type.Optional(
            Type.Object({
              info: Type.Optional(
                Type.Object({
                  _postman_id: Type.Optional(
                    Type.String({ examples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'] }),
                  ),
                  description: Type.Optional(
                    Type.String({ examples: ['This is just a sample collection.'] }),
                  ),
                  name: Type.Optional(
                    Type.String({ examples: ['Sample Collection {{$randomInt}}'] }),
                  ),
                  schema: Type.Optional(
                    Type.String({
                      examples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: Type.Optional(
                Type.Array(
                  Type.Object({
                    item: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(Type.String({ examples: ['Sample POST Request'] })),
                          request: Type.Optional(
                            Type.Object({
                              body: Type.Optional(
                                Type.Object({
                                  mode: Type.Optional(Type.String({ examples: ['raw'] })),
                                  raw: Type.Optional(
                                    Type.String({ examples: ['{"data": "123"}'] }),
                                  ),
                                }),
                              ),
                              description: Type.Optional(
                                Type.String({ examples: ['This is a sample POST Request'] }),
                              ),
                              header: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    key: Type.Optional(Type.String({ examples: ['Content-Type'] })),
                                    value: Type.Optional(
                                      Type.String({ examples: ['application/json'] }),
                                    ),
                                  }),
                                ),
                              ),
                              method: Type.Optional(Type.String({ examples: ['POST'] })),
                              url: Type.Optional(
                                Type.String({ examples: ['https://postman-echo.com/post'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: Type.Optional(Type.String({ examples: ['This is a folder'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    collection: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({ examples: ['a14c6da7-afba-4a84-bf22-4febbaaced6c'] }),
                        ),
                        uid: Type.Optional(
                          Type.String({ examples: ['5852-a14c6da7-afba-4a84-bf22-4febbaaced6c'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        details: Type.Optional(
                          Type.Object({
                            id: Type.Optional(
                              Type.String({ examples: ['a14c6da7-afba-4a84-bf22-4febbaaced6c'] }),
                            ),
                            item: Type.Optional(Type.String({ examples: ['collection'] })),
                          }),
                        ),
                        message: Type.Optional(
                          Type.String({ examples: ['The specified item does not exist.'] }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['instanceNotFoundError'] })),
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
    validator('param', toStandardSchemaV1(Type.Object({ collection_uid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
