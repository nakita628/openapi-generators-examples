import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DeletedObjectSchema,
  ErrorSchema,
  IntercomVersionSchema,
  NewsItemSchema,
  NewsItemRequestSchema,
  UpdateNewsItemRequestSchema,
  NewsfeedSchema,
  PaginatedResponseSchema,
} from '../components'

export const newsHandler = new Hono()
  .get(
    '/news/news_items',
    describeRoute({
      summary: 'List all news items',
      tags: ['News'],
      operationId: 'listNewsItems',
      description:
        'You can fetch a list of all news items\n\nNews items are returned newest first, by creation date.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    pages: { page: 1, per_page: 10, total_pages: 1, type: 'pages' },
                    data: [
                      {
                        id: '29',
                        type: 'news-item',
                        workspace_id: 'this_is_an_id530_that_should_be_at_least_',
                        title: 'We have news',
                        body: '<p>Hello there,</p>',
                        sender_id: 991267825,
                        state: 'draft',
                        labels: [],
                        cover_image_url: null,
                        reactions: [],
                        deliver_silently: false,
                        created_at: 1734537793,
                        updated_at: 1734537793,
                        published_at: null,
                        newsfeed_assignments: [],
                      },
                      {
                        id: '30',
                        type: 'news-item',
                        workspace_id: 'this_is_an_id530_that_should_be_at_least_',
                        title: 'We have news',
                        body: '<p>Hello there,</p>',
                        sender_id: 991267827,
                        state: 'draft',
                        labels: [],
                        cover_image_url: null,
                        reactions: [],
                        deliver_silently: false,
                        created_at: 1734537793,
                        updated_at: 1734537793,
                        published_at: null,
                        newsfeed_assignments: [],
                      },
                    ],
                    total_count: 2,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(PaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Per page too small': {
                  value: {
                    type: 'error.list',
                    request_id: '1d4b6f2a-5c83-4e71-9a0d-2b6e8c47f310',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too small' }],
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
                    request_id: 'd7997515-cd92-4fe4-966c-cb1f4bdda1d4',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '3f7c91e4-6a25-4d8b-b1c3-7e95a2d6048f',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': { description: 'News is not enabled on the workspace. The response has no body.' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(20))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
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
    '/news/news_items',
    describeRoute({
      summary: 'Create a news item',
      tags: ['News'],
      operationId: 'createNewsItem',
      description:
        'You can create a news item\n\nRequires the `read_write_news_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '33',
                    type: 'news-item',
                    workspace_id: 'this_is_an_id534_that_should_be_at_least_',
                    title: 'Halloween is here!',
                    body: '<p>New costumes in store for this spooky season</p>',
                    sender_id: 991267834,
                    state: 'live',
                    labels: ['New', 'Product', 'Update'],
                    cover_image_url: null,
                    reactions: ['😆', '😅'],
                    deliver_silently: true,
                    created_at: 1734537797,
                    updated_at: 1734537797,
                    published_at: 1734537797,
                    newsfeed_assignments: [{ newsfeed_id: 53, published_at: 1664638214 }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NewsItemSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Title missing': {
                  value: {
                    type: 'error.list',
                    request_id: '5a2e8d16-9b47-4c30-8f6a-1c84e7b59d22',
                    errors: [
                      { code: 'parameter_not_found', message: 'Title is a required parameter' },
                    ],
                  },
                },
                'Sender missing': {
                  value: {
                    type: 'error.list',
                    request_id: '7c93f4b8-2d16-4a59-93e7-6b0d85f1c4a3',
                    errors: [
                      { code: 'parameter_not_found', message: 'sender_id is a required parameter' },
                    ],
                  },
                },
                'Invalid cover image URL': {
                  value: {
                    type: 'error.list',
                    request_id: '9e51a7c2-4f38-4b6d-a27c-85d3f960e1b4',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Invalid cover image URL. Must be a valid url of a PNG or JPG file',
                      },
                    ],
                  },
                },
                'Newsfeed does not exist': {
                  value: {
                    type: 'error.list',
                    request_id: '2b86d053-7e14-49af-8c35-4a71e2d9f806',
                    errors: [
                      { code: 'parameter_invalid', message: 'Newsfeed with id 123 does not exist' },
                    ],
                  },
                },
                'Invalid state': {
                  value: {
                    type: 'error.list',
                    request_id: '8d40b2f7-3c95-4e18-a6d1-5f27c09e4b83',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Invalid state. State can either be draft or live',
                      },
                    ],
                  },
                },
                'Published date in the future': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e61c58-7b04-4f92-8d3e-1c69f5b20a47',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Invalid published_at 4102444800. Date cannot be in the future. Scheduling is not supported through API',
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
                    request_id: '5142ad8e-883e-4b71-9adb-6494851e9b77',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '6f02b3a9-1c74-4d85-ae29-50b7c38d6e14',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description:
            'Sender not found. If News is not enabled on the workspace the response has no body.',
          content: {
            'application/json': {
              examples: {
                'Sender Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '4d19c6e7-8a52-4f03-b67d-93e5017ac2b8',
                    errors: [{ code: 'not_found', message: 'Admin not found' }],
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
    validator('json', Schema.toStandardSchemaV1(NewsItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/news/news_items/:news_item_id',
    describeRoute({
      summary: 'Retrieve a news item',
      tags: ['News'],
      operationId: 'retrieveNewsItem',
      description:
        'You can fetch the details of a single news item.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '34',
                    type: 'news-item',
                    workspace_id: 'this_is_an_id538_that_should_be_at_least_',
                    title: 'We have news',
                    body: '<p>Hello there,</p>',
                    sender_id: 991267837,
                    state: 'live',
                    labels: [],
                    cover_image_url: null,
                    reactions: [],
                    deliver_silently: false,
                    created_at: 1734537800,
                    updated_at: 1734537800,
                    published_at: 1734537800,
                    newsfeed_assignments: [{ newsfeed_id: 55, published_at: 1734537800 }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NewsItemSchema)),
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
                    request_id: '33ff62c6-ceb7-4bde-93d6-301bed6f24b2',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '0c63f8b1-5d27-4e94-82a6-7f91b35ce0d8',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description:
            'News Item Not Found. If News is not enabled on the workspace the response has no body.',
          content: {
            'application/json': {
              examples: {
                'News Item Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: 'da84e250-8626-47e8-815c-62b33f0f2c36',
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
          news_item_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/news/news_items/:news_item_id',
    describeRoute({
      summary: 'Update a news item',
      tags: ['News'],
      operationId: 'updateNewsItem',
      description:
        'You can update a news item.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\n`title`, `body`, `state`, `deliver_silently` and `cover_image_url` keep their current values when you leave them out. `labels` and `newsfeed_assignments` do not: leaving either out clears it, so send the full list on every update. Leaving `reactions` out disables reactions, although the list in the response does not change.\n\nRequires the `read_write_news_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '37',
                    type: 'news-item',
                    workspace_id: 'this_is_an_id544_that_should_be_at_least_',
                    title: 'Christmas is here!',
                    body: '<p>New gifts in store for the jolly season</p>',
                    sender_id: 991267845,
                    state: 'live',
                    labels: [],
                    cover_image_url: null,
                    reactions: ['😝', '😂'],
                    deliver_silently: false,
                    created_at: 1734537803,
                    updated_at: 1734537804,
                    published_at: 1734537804,
                    newsfeed_assignments: [],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NewsItemSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Invalid cover image URL': {
                  value: {
                    type: 'error.list',
                    request_id: '1e58a2c9-7f43-4b06-95d1-3c82e67a4f90',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Invalid cover image URL. Must be a valid url of a PNG or JPG file',
                      },
                    ],
                  },
                },
                'Invalid state': {
                  value: {
                    type: 'error.list',
                    request_id: '3a91d7f5-2e68-4c47-b830-6d15f92b8c07',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Invalid state. State can either be draft or live',
                      },
                    ],
                  },
                },
                'Newsfeed does not exist': {
                  value: {
                    type: 'error.list',
                    request_id: '5c74e019-4a3b-4d62-8e15-9f07a2c631d4',
                    errors: [
                      { code: 'parameter_invalid', message: 'Newsfeed with id 123 does not exist' },
                    ],
                  },
                },
                'Published date in the future': {
                  value: {
                    type: 'error.list',
                    request_id: 'f27c9d14-5a68-4b3e-90c2-7e81a4d6b359',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Invalid published_at 4102444800. Date cannot be in the future. Scheduling is not supported through API',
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
                    request_id: '5838c54e-dd15-460b-82dd-794c4d0e12c5',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '9d36c851-8e05-4a7b-b492-1a63f58d720e',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description:
            'News Item Not Found, or the sender was not found. Omitting `sender_id` also returns this status. If News is not enabled on the workspace the response has no body.',
          content: {
            'application/json': {
              examples: {
                'News Item Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '2014d867-b634-495a-9b4f-ce56c4d657a9',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Sender Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '7b20f6a4-6c81-4e39-a05b-2d48e71c9035',
                    errors: [{ code: 'not_found', message: 'Admin not found' }],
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
          news_item_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    validator('json', Schema.toStandardSchemaV1(UpdateNewsItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/news/news_items/:news_item_id',
    describeRoute({
      summary: 'Delete a news item',
      tags: ['News'],
      operationId: 'deleteNewsItem',
      description:
        'You can delete a single news item.\n\nRequires the `read_write_news_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: { successful: { value: { id: '40', object: 'news-item', deleted: true } } },
              schema: resolver(Schema.toStandardSchemaV1(DeletedObjectSchema)),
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
                    request_id: 'e5357876-89be-4a04-80c3-16735b7f53ff',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '2f85b4d7-0a19-4c63-8e74-5b92d16fa038',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description:
            'News Item Not Found. If News is not enabled on the workspace the response has no body.',
          content: {
            'application/json': {
              examples: {
                'News Item Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '23728e22-7b9f-44a9-9b8d-5028811b9cd0',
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
          news_item_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/news/newsfeeds/:newsfeed_id/items',
    describeRoute({
      summary: 'List all live newsfeed items',
      tags: ['News'],
      operationId: 'listLiveNewsfeedItems',
      description:
        'You can fetch a list of all news items that are live on a given newsfeed\n\nNews items are returned most recently published first.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    pages: { page: 1, per_page: 20, total_pages: 0, type: 'pages' },
                    data: [],
                    total_count: 0,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(PaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Per page too small': {
                  value: {
                    type: 'error.list',
                    request_id: '4a07e9b3-2c56-4f81-96d0-8e34b15c7d92',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too small' }],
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
                    request_id: '022ff8b0-d16f-437c-8217-754c13e16dee',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '8e71a3c6-6b90-4d48-85f2-3a07c14e9d26',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description:
            'Newsfeed not found. If News is not enabled on the workspace the response has no body.',
          content: {
            'application/json': {
              examples: {
                'Newsfeed Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '6c58d1f0-4e73-4a25-b8c9-0f26a93e5b14',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ newsfeed_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(20))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ jsonSchemaExamples: [20] }),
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
    '/news/newsfeeds',
    describeRoute({
      summary: 'List all newsfeeds',
      tags: ['News'],
      operationId: 'listNewsfeeds',
      description:
        'You can fetch a list of all newsfeeds\n\nNewsfeeds are returned newest first, by creation date.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    pages: { page: 1, per_page: 10, total_pages: 1, type: 'pages' },
                    data: [
                      {
                        id: '68',
                        type: 'newsfeed',
                        name: 'Visitor Feed',
                        created_at: 1734537813,
                        updated_at: 1734537813,
                      },
                      {
                        id: '69',
                        type: 'newsfeed',
                        name: 'Visitor Feed',
                        created_at: 1734537813,
                        updated_at: 1734537813,
                      },
                    ],
                    total_count: 2,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(PaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Per page too small': {
                  value: {
                    type: 'error.list',
                    request_id: '0b94f5e2-8d17-4b60-a3c7-5e29d60b847f',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too small' }],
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
                    request_id: 'caa26d8b-6512-445d-9418-9fc5849ca304',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '2d16c7a8-0f34-4e82-9b51-7c40e83f6a95',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': { description: 'News is not enabled on the workspace. The response has no body.' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(20))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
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
    '/news/newsfeeds/:newsfeed_id',
    describeRoute({
      summary: 'Retrieve a newsfeed',
      tags: ['News'],
      operationId: 'retrieveNewsfeed',
      description:
        'You can fetch the details of a single newsfeed\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '72',
                    type: 'newsfeed',
                    name: 'Visitor Feed',
                    created_at: 1734537815,
                    updated_at: 1734537815,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NewsfeedSchema)),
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
                    request_id: '6d9a1bf5-aa08-4c93-a61a-5a21130b6553',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '1a7d35c0-6e82-4b49-9f13-48c0d2e671ba',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description:
            'Newsfeed not found. If News is not enabled on the workspace the response has no body.',
          content: {
            'application/json': {
              examples: {
                'Newsfeed Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '4f38e9b0-2a51-4c06-83d7-9e62f05a1b48',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ newsfeed_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
