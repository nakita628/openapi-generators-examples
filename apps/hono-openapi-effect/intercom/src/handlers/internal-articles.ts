import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  InternalArticleSchema,
  InternalArticleListSchema,
  InternalArticleSearchResponseSchema,
  CreateInternalArticleRequestSchema,
  DeletedInternalArticleObjectSchema,
  ErrorSchema,
  IntercomVersionSchema,
  TagSchema,
  UpdateInternalArticleRequestSchema,
  UnauthorizedResponse,
} from '../components'

export const internalArticlesHandler = new Hono()
  .get(
    '/internal_articles',
    describeRoute({
      summary: 'List all articles',
      tags: ['Internal Articles'],
      operationId: 'listInternalArticles',
      description:
        'You can fetch a list of all internal articles by making a GET request to `https://api.intercom.io/internal_articles`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description:
            'successful. `pages.page` and `pages.per_page` are returned as strings when you send `page` and `per_page` in the request, and as integers otherwise.',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    pages: { type: 'pages', page: 1, per_page: 50, total_pages: 1 },
                    total_count: 1,
                    data: [
                      {
                        id: 39,
                        title: 'Thanks for everything',
                        body: 'Body of the Article',
                        owner_id: 991266252,
                        author_id: 991266252,
                        locale: 'en',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(InternalArticleListSchema)),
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
                    request_id: '2e760b85-9020-471b-89dc-f579ec8a0104',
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [50] }),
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
    '/internal_articles',
    describeRoute({
      summary: 'Create an internal article',
      tags: ['Internal Articles'],
      operationId: 'createInternalArticle',
      description:
        'You can create a new internal article by making a POST request to `https://api.intercom.io/internal_articles`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'internal article created',
          content: {
            'application/json': {
              examples: {
                'internal article created': {
                  value: {
                    id: 42,
                    title: 'Thanks for everything',
                    body: 'Body of the Article',
                    owner_id: 991266252,
                    author_id: 991266252,
                    locale: 'en',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(InternalArticleSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad request. The request body is empty, in which case the response has no body, or `audience_ids` is not an array of integers',
          content: {
            'application/json': {
              examples: {
                'audience_ids is not an array': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'data_invalid', message: 'audience_ids must be an array' }],
                  },
                },
                'audience_ids contains a non-integer': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'data_invalid',
                        message: 'audience_ids must contain only integer values',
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
                    request_id: '85e91429-72df-4e69-8a12-b55793dff59f',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Teammate, folder or audience ID not found',
          content: {
            'application/json': {
              examples: {
                'Teammate not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      { code: 'parameter_invalid', message: 'Admin with ID 999999 not found' },
                    ],
                  },
                },
                'Folder not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      { code: 'parameter_invalid', message: 'Folder with ID 123 not found' },
                    ],
                  },
                },
                'Unknown audience IDs': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'audience_ids contains unknown audience IDs: 999',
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
          description:
            'Missing required parameters, body_markdown sent with body or json_blocks, or an ai_*_availability value that is not a boolean',
          content: {
            'application/json': {
              examples: {
                'Missing required parameters': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Missing required parameters: owner_id, author_id',
                      },
                    ],
                  },
                },
                'Body and JSON blocks both provided': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'body_markdown is mutually exclusive with body and json_blocks - please provide only one',
                      },
                    ],
                  },
                },
                'Non-boolean availability flag': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'ai_chatbot_availability must be a boolean (true or false)',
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateInternalArticleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/internal_articles/:internal_article_id',
    describeRoute({
      summary: 'Retrieve an internal article',
      tags: ['Internal Articles'],
      operationId: 'retrieveInternalArticle',
      description:
        'You can fetch the details of a single internal article by making a GET request to `https://api.intercom.io/internal_articles/<id>`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Internal article found',
          content: {
            'application/json': {
              examples: {
                'Internal article found': {
                  value: {
                    id: 45,
                    body: 'Body of the Article',
                    owner_id: 991266252,
                    author_id: 991266252,
                    locale: 'en',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(InternalArticleSchema)),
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
                    request_id: '2eab07fb-5092-49a4-ba74-44094f31f264',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Internal article not found',
          content: {
            'application/json': {
              examples: {
                'Internal article not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Resource not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Invalid article ID',
          content: {
            'application/json': {
              examples: {
                'Invalid article ID': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: 'id must be an integer' }],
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
          internal_article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/internal_articles/:internal_article_id',
    describeRoute({
      summary: 'Update an internal article',
      tags: ['Internal Articles'],
      operationId: 'updateInternalArticle',
      description:
        'You can update the details of a single internal article by making a PUT request to `https://api.intercom.io/internal_articles/<id>`.\n\nFields you leave out keep their current values.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: 48,
                    title: 'Thanks for everything',
                    body: 'Body of the Article',
                    body_markdown: 'Body of the Article\n',
                    owner_id: 991266252,
                    author_id: 991266252,
                    locale: 'en',
                    folder_id: null,
                    audience_ids: [1, 2],
                    ai_chatbot_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    created_at: 1672928359,
                    updated_at: 1672928610,
                    tags: { type: 'tag.list', tags: [] },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(InternalArticleSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad request. The request body is empty, in which case the response has no body, or `audience_ids` is not an array of integers',
          content: {
            'application/json': {
              examples: {
                'audience_ids is not an array': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'data_invalid', message: 'audience_ids must be an array' }],
                  },
                },
                'audience_ids contains a non-integer': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'data_invalid',
                        message: 'audience_ids must contain only integer values',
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
                    request_id: 'd1ea223d-bb62-42e3-8bcf-30fdcf7dbd99',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Internal article, teammate, folder or audience ID not found',
          content: {
            'application/json': {
              examples: {
                'Internal article not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Resource not found' }],
                  },
                },
                'Teammate not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      { code: 'parameter_invalid', message: 'Admin with ID 999999 not found' },
                    ],
                  },
                },
                'Folder not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      { code: 'parameter_invalid', message: 'Folder with ID 123 not found' },
                    ],
                  },
                },
                'Unknown audience IDs': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'audience_ids contains unknown audience IDs: 999',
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
          description:
            'body_markdown sent with body or json_blocks, an ai_*_availability value that is not a boolean, or the article is in a release running a live experiment',
          content: {
            'application/json': {
              examples: {
                'Body and JSON blocks both provided': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'body_markdown is mutually exclusive with body and json_blocks - please provide only one',
                      },
                    ],
                  },
                },
                'Non-boolean availability flag': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'ai_chatbot_availability must be a boolean (true or false)',
                      },
                    ],
                  },
                },
                'Release live experiment conflict': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'release_live_experiment_conflict',
                        message:
                          'Can\'t update this internal article while release "Q3 launch" is running a live experiment on it. Complete or stop the experiment first.',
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          internal_article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    validator('json', Schema.toStandardSchemaV1(UpdateInternalArticleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/internal_articles/:internal_article_id',
    describeRoute({
      summary: 'Delete an internal article',
      tags: ['Internal Articles'],
      operationId: 'deleteInternalArticle',
      description:
        'You can delete a single internal article by making a DELETE request to `https://api.intercom.io/internal_articles/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: { value: { id: '51', object: 'internal_article', deleted: true } },
              },
              schema: resolver(Schema.toStandardSchemaV1(DeletedInternalArticleObjectSchema)),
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
                    request_id: 'c6e86ce8-9402-4196-89c5-f1b2912b4bac',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Internal article not found',
          content: {
            'application/json': {
              examples: {
                'Internal article not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Resource not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description:
            'Invalid article ID, or the article is in a release running a live experiment',
          content: {
            'application/json': {
              examples: {
                'Invalid article ID': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: 'id must be an integer' }],
                  },
                },
                'Release live experiment conflict': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'release_live_experiment_conflict',
                        message:
                          'Can\'t delete this internal article while release "Q3 launch" is running a live experiment on it. Complete or stop the experiment first.',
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          internal_article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/internal_articles/:internal_article_id/tags',
    describeRoute({
      summary: 'Add a tag to an internal article',
      tags: ['Internal Articles', 'Tags'],
      operationId: 'attachTagToInternalArticle',
      description:
        'Apply an existing tag to an internal article. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Tag applied',
          content: {
            'application/json': {
              examples: {
                'Tag applied': {
                  value: {
                    type: 'tag',
                    id: '7522907',
                    name: 'Independent',
                    applied_at: 1663597223,
                    applied_by: { type: 'admin', id: '1234' },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                Forbidden: {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      {
                        code: 'forbidden',
                        message: 'Not authorized to manage knowledge base content',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Internal article, tag or teammate not found',
          content: {
            'application/json': {
              examples: {
                'Internal article not found': {
                  value: {
                    type: 'error.list',
                    request_id: '302049fb-b8c1-4dc8-a327-a8f6e1923484',
                    errors: [
                      { code: 'internal_article_not_found', message: 'Internal article not found' },
                    ],
                  },
                },
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8a3e4f88-ae65-433a-b4eb-46780ffc5402',
                    errors: [{ code: 'tag_not_found', message: 'Tag not found' }],
                  },
                },
                'Teammate not found': {
                  value: {
                    type: 'error.list',
                    request_id: '5d1f0c6e-7b7a-4c9d-8f3e-2a4b6c8d0e1f',
                    errors: [{ code: 'admin_not_found', message: 'Admin not found' }],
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
          internal_article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier of the tag to apply, as given by Intercom.',
            jsonSchemaExamples: ['7522907'],
          }),
          admin_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/internal_articles/:internal_article_id/tags/:id',
    describeRoute({
      summary: 'Remove a tag from an internal article',
      tags: ['Internal Articles', 'Tags'],
      operationId: 'detachTagFromInternalArticle',
      description:
        'Remove a tag from an internal article. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Tag removed',
          content: {
            'application/json': {
              examples: {
                'Tag removed': {
                  value: {
                    type: 'tag',
                    id: '7522907',
                    name: 'Independent',
                    applied_at: null,
                    applied_by: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                Forbidden: {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      {
                        code: 'forbidden',
                        message: 'Not authorized to manage knowledge base content',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Internal article, tag or teammate not found',
          content: {
            'application/json': {
              examples: {
                'Internal article not found': {
                  value: {
                    type: 'error.list',
                    request_id: '302049fb-b8c1-4dc8-a327-a8f6e1923484',
                    errors: [
                      { code: 'internal_article_not_found', message: 'Internal article not found' },
                    ],
                  },
                },
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8a3e4f88-ae65-433a-b4eb-46780ffc5402',
                    errors: [{ code: 'tag_not_found', message: 'Tag not found' }],
                  },
                },
                'Teammate not found': {
                  value: {
                    type: 'error.list',
                    request_id: '5d1f0c6e-7b7a-4c9d-8f3e-2a4b6c8d0e1f',
                    errors: [{ code: 'admin_not_found', message: 'Admin not found' }],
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
          internal_article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          id: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ admin_id: Schema.optionalKey(Schema.String) })),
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
    '/internal_articles/search',
    describeRoute({
      summary: 'Search for internal articles',
      tags: ['Internal Articles'],
      operationId: 'searchInternalArticles',
      description:
        'You can search for internal articles by making a GET request to `https://api.intercom.io/internal_articles/search`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Search successful',
          content: {
            'application/json': {
              examples: {
                'Search successful': {
                  value: {
                    type: 'list',
                    total_count: 1,
                    internal_articles: [
                      {
                        id: 55,
                        title: 'Thanks for everything',
                        body: 'Body of the Article',
                        body_markdown: 'Body of the Article\n',
                        owner_id: 991266252,
                        author_id: 991266252,
                        locale: 'en',
                        folder_id: 123,
                        audience_ids: [1, 2],
                        ai_chatbot_availability: true,
                        ai_copilot_availability: true,
                        ai_sales_agent_availability: true,
                        created_at: 1672928359,
                        updated_at: 1672928610,
                        tags: {
                          type: 'tag.list',
                          tags: [
                            {
                              type: 'tag',
                              id: '7522907',
                              name: 'Independent',
                              applied_at: 1663597223,
                              applied_by: { type: 'admin', id: '991266252' },
                            },
                          ],
                        },
                      },
                    ],
                    pages: { type: 'pages', page: 1, total_pages: 1, per_page: 10 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(InternalArticleSearchResponseSchema)),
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
                    request_id: 'c70746a8-a5b2-4772-afba-1a4b487ea75d',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Folder not found',
          content: {
            'application/json': {
              examples: {
                'Folder not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      { code: 'parameter_invalid', message: 'Folder with ID 123 not found' },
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [10] }),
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
