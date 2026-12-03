import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CollectionSchema,
  HelpCenterRedirectSchema,
  HelpCenterRedirectListSchema,
  CreateHelpCenterRedirectRequestSchema,
  DeletedHelpCenterRedirectObjectSchema,
  CollectionListSchema,
  CreateCollectionRequestSchema,
  DeletedCollectionObjectSchema,
  ErrorSchema,
  HelpCenterSchema,
  HelpCenterListSchema,
  IntercomVersionSchema,
  UpdateCollectionRequestSchema,
} from '../components'

export const helpCenterHandler = new Hono()
  .get(
    '/help_center/help_centers/:help_center_id/redirects',
    describeRoute({
      summary: 'List all redirects for a help center',
      tags: ['Help Center'],
      operationId: 'listHelpCenterRedirects',
      description:
        'You can fetch a list of all URL redirects for a help center by making a GET request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects`.\n\nRedirects are returned in ascending alphabetical order of `from_url`.\n\nRequires the `read_help_center_redirects_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        id: '26',
                        type: 'help_center_redirect',
                        from_url: 'http://help-center.test/lovelyhelpcenter/legacy-page',
                        locale: 'en',
                        help_center_id: '7',
                        target_type: 'article',
                        target_id: '11',
                        created_at: 1781619405,
                        updated_at: 1781619405,
                      },
                    ],
                    total_count: 1,
                    pages: { type: 'pages', page: 1, per_page: 50, total_pages: 1 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(HelpCenterRedirectListSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '12c2d3a0-77ef-462e-a5ed-e67ddff50b6e',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Help center not found',
          content: {
            'application/json': {
              examples: {
                'Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '6c2d3a0a-77ef-462e-a5ed-e67ddff50b6e',
                    errors: [{ code: 'not_found', message: 'Resource not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ help_center_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/help_center/help_centers/:help_center_id/redirects',
    describeRoute({
      summary: 'Create a redirect',
      tags: ['Help Center'],
      operationId: 'createHelpCenterRedirect',
      description:
        'You can create a new URL redirect by making a POST request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects`.\n\nRequires the `read_write_help_center_redirects_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'redirect created',
          content: {
            'application/json': {
              examples: {
                'redirect created': {
                  value: {
                    id: '26',
                    type: 'help_center_redirect',
                    from_url: 'http://help-center.test/lovelyhelpcenter/old-page',
                    locale: 'en',
                    help_center_id: '7',
                    target_type: 'article',
                    target_id: '11',
                    created_at: 1781619405,
                    updated_at: 1781619405,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(HelpCenterRedirectSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Missing parameter': {
                  value: {
                    type: 'error.list',
                    request_id: '816186b3-3187-4b47-adf8-e201bea32208',
                    errors: [{ code: 'parameter_not_found', message: 'from_url is required' }],
                  },
                },
                'Invalid target_type': {
                  value: {
                    type: 'error.list',
                    request_id: '816186b3-3187-4b47-adf8-e201bea32209',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "target_type must be 'article' or 'collection'",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '25d96ec2-641f-4354-b24e-83a85d33bd30',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Help center not found',
          content: {
            'application/json': {
              examples: {
                'Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '55d96ec2-641f-4354-b24e-83a85d33bd33',
                    errors: [{ code: 'not_found', message: 'Resource not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              examples: {
                Conflict: {
                  value: {
                    type: 'error.list',
                    request_id: '35d96ec2-641f-4354-b24e-83a85d33bd31',
                    errors: [
                      {
                        code: 'resource_conflict',
                        message: 'A redirect with that URL already exists',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'Invalid data': {
                  value: {
                    type: 'error.list',
                    request_id: '45d96ec2-641f-4354-b24e-83a85d33bd32',
                    errors: [
                      {
                        code: 'data_invalid',
                        message:
                          "from_url must be an absolute URL within this help center's URL space",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ help_center_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateHelpCenterRedirectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/help_center/help_centers/:help_center_id/redirects/:id',
    describeRoute({
      summary: 'Retrieve a redirect',
      tags: ['Help Center'],
      operationId: 'retrieveHelpCenterRedirect',
      description:
        'You can fetch the details of a single redirect by making a GET request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects/{id}`.\n\nRequires the `read_help_center_redirects_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    id: '26',
                    type: 'help_center_redirect',
                    from_url: 'http://help-center.test/lovelyhelpcenter/old-page',
                    locale: 'en',
                    help_center_id: '7',
                    target_type: 'article',
                    target_id: '11',
                    created_at: 1781619405,
                    updated_at: 1781619405,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(HelpCenterRedirectSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '12c2d3a0-77ef-462e-a5ed-e67ddff50b6e',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '6c2d3a0a-77ef-462e-a5ed-e67ddff50b6e',
                    errors: [{ code: 'not_found', message: 'Resource not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ help_center_id: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/help_center/help_centers/:help_center_id/redirects/:id',
    describeRoute({
      summary: 'Delete a redirect',
      tags: ['Help Center'],
      operationId: 'deleteHelpCenterRedirect',
      description:
        'You can delete a single redirect by making a DELETE request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects/{id}`.\n\nRequires the `read_write_help_center_redirects_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'redirect deleted',
          content: {
            'application/json': {
              examples: {
                'redirect deleted': {
                  value: { id: '26', object: 'help_center_redirect', deleted: true },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DeletedHelpCenterRedirectObjectSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '25d96ec2-641f-4354-b24e-83a85d33bd30',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '6c2d3a0a-77ef-462e-a5ed-e67ddff50b6e',
                    errors: [{ code: 'not_found', message: 'Resource not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ help_center_id: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/help_center/collections',
    describeRoute({
      summary: 'List all collections',
      tags: ['Help Center'],
      operationId: 'listAllCollections',
      description:
        'You can fetch a list of all collections by making a GET request to `https://api.intercom.io/help_center/collections`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        id: '159',
                        type: 'collection',
                        workspace_id: 'this_is_an_id96_that_should_be_at_least_4',
                        name: 'English collection title',
                        url: 'http://help-center.test/myapp-96/en/collections/159-english-collection-title',
                        order: 17,
                        created_at: 1734537309,
                        updated_at: 1734537309,
                        description: 'english collection description',
                        icon: 'bookmark',
                        parent_id: null,
                        help_center_id: 79,
                      },
                      {
                        id: '160',
                        type: 'collection',
                        workspace_id: 'this_is_an_id96_that_should_be_at_least_4',
                        name: 'English section title',
                        url: 'http://help-center.test/myapp-96/en/collections/160-english-section-title',
                        order: 1,
                        created_at: 1734537309,
                        updated_at: 1734537309,
                        description: null,
                        icon: 'bookmark',
                        parent_id: '159',
                        help_center_id: null,
                      },
                    ],
                    total_count: 2,
                    pages: { type: 'pages', page: 1, per_page: 20, total_pages: 1 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CollectionListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Per page too large': {
                  value: {
                    type: 'error.list',
                    request_id: 'a53bbddf-0c1f-5347-ad35-6e77920c9856',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too big' }],
                  },
                },
                'Invalid help center': {
                  value: {
                    type: 'error.list',
                    request_id: '806bb340-2357-544e-8fc2-8500543d72bd',
                    errors: [{ code: 'invalid_help_center_id', message: 'Invalid help center id' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '12c2d3a0-77ef-462e-a5ed-e67ddff50b6e',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)),
          ),
          help_center_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/help_center/collections',
    describeRoute({
      summary: 'Create a collection',
      tags: ['Help Center'],
      operationId: 'createCollection',
      description:
        'You can create a new collection by making a POST request to `https://api.intercom.io/help_center/collections`.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      responses: {
        '200': {
          description: 'collection created',
          content: {
            'application/json': {
              examples: {
                'collection created': {
                  value: {
                    id: '165',
                    type: 'collection',
                    workspace_id: 'this_is_an_id100_that_should_be_at_least_',
                    name: 'Thanks for everything',
                    url: 'http://help-center.test/myapp-100/en/collections/165-thanks-for-everything',
                    order: 1,
                    created_at: 1734537312,
                    updated_at: 1734537312,
                    description: '',
                    icon: 'book-bookmark',
                    parent_id: null,
                    help_center_id: 81,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CollectionSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Bad Request': {
                  value: {
                    type: 'error.list',
                    request_id: '816186b3-3187-4b47-adf8-e201bea32208',
                    errors: [
                      { code: 'parameter_not_found', message: 'Name is a required parameter.' },
                    ],
                  },
                },
                'Invalid help center': {
                  value: {
                    type: 'error.list',
                    request_id: '68bc842d-927f-5ac0-a16c-27cfa23c2f2f',
                    errors: [{ code: 'invalid_help_center_id', message: 'Invalid help center id' }],
                  },
                },
                'Parent collection not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'aefba0b8-1416-5186-9b13-2d2ea4c4eedd',
                    errors: [
                      { code: 'parameter_invalid', message: "Parent collection doesn't exist" },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '25d96ec2-641f-4354-b24e-83a85d33bd30',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateCollectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/help_center/collections/:collection_id',
    describeRoute({
      summary: 'Retrieve a collection',
      tags: ['Help Center'],
      operationId: 'retrieveCollection',
      description:
        'You can fetch the details of a single collection by making a GET request to `https://api.intercom.io/help_center/collections/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Collection found',
          content: {
            'application/json': {
              examples: {
                'Collection found': {
                  value: {
                    id: '170',
                    type: 'collection',
                    workspace_id: 'this_is_an_id106_that_should_be_at_least_',
                    name: 'English collection title',
                    url: 'http://help-center.test/myapp-106/en/collections/170-english-collection-title',
                    order: 22,
                    created_at: 1734537315,
                    updated_at: 1734537315,
                    description: 'english collection description',
                    icon: 'bookmark',
                    parent_id: null,
                    help_center_id: 84,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CollectionSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'a29395a5-181c-4f3b-b069-5b2f32604c58',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Collection not found',
          content: {
            'application/json': {
              examples: {
                'Collection not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'a074a09e-97d1-44e2-b164-b703559c9f23',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/help_center/collections/:collection_id',
    describeRoute({
      summary: 'Update a collection',
      tags: ['Help Center'],
      operationId: 'updateCollection',
      description:
        "You can update the details of a single collection by making a PUT request to `https://api.intercom.io/help_center/collections/<id>`.\n\n`help_center_id` is checked but never applied. It must match the help center of the collection's articles and sub-collections, or the request returns a `400`. A collection with no content rejects any `help_center_id`, so leave it out. Moving a collection to another help center isn't supported.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '176',
                    type: 'collection',
                    workspace_id: 'this_is_an_id112_that_should_be_at_least_',
                    name: 'Update collection name',
                    url: 'http://help-center.test/myapp-112/en/collections/176-update-collection-name',
                    order: 25,
                    created_at: 1734537318,
                    updated_at: 1734537319,
                    description: 'english collection description',
                    icon: 'folder',
                    parent_id: null,
                    help_center_id: 87,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CollectionSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Help center mismatch': {
                  value: {
                    type: 'error.list',
                    request_id: '9bd76817-9f0d-5cc1-9ea0-bba489c1469c',
                    errors: [
                      {
                        code: 'invalid_help_center_id',
                        message:
                          "Supplied help center id doesn't match the collection's help center id.",
                      },
                    ],
                  },
                },
                'Parent collection not found': {
                  value: {
                    type: 'error.list',
                    request_id: '9a35a830-4e68-528c-bf1b-7f1d3c689edf',
                    errors: [
                      { code: 'parameter_invalid', message: "Parent collection doesn't exist" },
                    ],
                  },
                },
                'Unsupported locale': {
                  value: {
                    type: 'error.list',
                    request_id: '0ff611e4-cde8-52c8-8665-1f307615e359',
                    errors: [{ code: 'data_invalid', message: "Locale 'xx' isn't supported." }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b286edcc-453d-43af-bf2f-40f303708c61',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Collection Not Found',
          content: {
            'application/json': {
              examples: {
                'Collection Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '198e3add-d017-4e18-b478-fbe2cb8c538b',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateCollectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/help_center/collections/:collection_id',
    describeRoute({
      summary: 'Delete a collection',
      tags: ['Help Center'],
      operationId: 'deleteCollection',
      description:
        'You can delete a single collection by making a DELETE request to `https://api.intercom.io/help_center/collections/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: { value: { id: '182', object: 'collection', deleted: true } },
              },
              schema: resolver(Schema.toStandardSchemaV1(DeletedCollectionObjectSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'd0d16fb5-93e6-45ca-b07d-f98fb92fd733',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'collection Not Found',
          content: {
            'application/json': {
              examples: {
                'collection Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: 'f0d0ea9b-ffaf-48f5-95d0-e99531c379e2',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/help_center/help_centers/:help_center_id',
    describeRoute({
      summary: 'Retrieve a Help Center',
      tags: ['Help Center'],
      operationId: 'retrieveHelpCenter',
      description:
        'You can fetch the details of a single Help Center by making a GET request to `https://api.intercom.io/help_center/help_centers/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Help Center found',
          content: {
            'application/json': {
              examples: {
                'Help Center found': {
                  value: {
                    id: '93',
                    workspace_id: 'this_is_an_id124_that_should_be_at_least_',
                    created_at: 1734537325,
                    updated_at: 1734537325,
                    identifier: 'help-center-1',
                    website_turned_on: false,
                    display_name: 'Intercom Help Center',
                    url: 'https://help.mycompany.com',
                    custom_domain: 'help.mycompany.com',
                    default: true,
                    locales: ['en'],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(HelpCenterSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'c7c301f6-9206-418b-9792-98821970e48b',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Help Center not found',
          content: {
            'application/json': {
              examples: {
                'Help Center not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'bbd5de60-49c4-4850-afff-1226cdaa0beb',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          help_center_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/help_center/help_centers',
    describeRoute({
      summary: 'List all Help Centers',
      tags: ['Help Center'],
      operationId: 'listHelpCenters',
      description:
        'You can list all Help Centers by making a GET request to `https://api.intercom.io/help_center/help_centers`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Help Centers found',
          content: {
            'application/json': {
              examples: { 'Help Centers found': { value: { type: 'list', data: [] } } },
              schema: resolver(Schema.toStandardSchemaV1(HelpCenterListSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '76edbbb7-e463-4f6a-817a-b7905d467535',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
