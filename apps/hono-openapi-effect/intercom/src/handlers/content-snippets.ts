import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ContentSnippetSchema,
  ContentSnippetListSchema,
  ContentSnippetCreateRequestSchema,
  ContentSnippetUpdateRequestSchema,
  ErrorSchema,
  IntercomVersionSchema,
  TagSchema,
  UnauthorizedResponse,
} from '../components'

export const contentSnippetsHandler = new Hono()
  .get(
    '/content_snippets',
    describeRoute({
      summary: 'List all content snippets',
      tags: ['Content Snippets'],
      operationId: 'listContentSnippets',
      description:
        'You can fetch a list of all content snippets for a workspace.\n\nRequires the `read_content_snippets` or `read_write_content_snippets` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'content_snippet',
                        id: '123',
                        title: 'How to reset your password',
                        locale: 'en',
                        json_blocks: [
                          {
                            type: 'paragraph',
                            text: 'Navigate to Settings > Security > Reset password.',
                          },
                        ],
                        body_markdown: 'Navigate to Settings \\> Security \\> Reset password.\n',
                        chatbot_availability: 2,
                        copilot_availability: 2,
                        ai_chatbot_availability: true,
                        ai_copilot_availability: true,
                        ai_sales_agent_availability: true,
                        created_at: 1663597223,
                        updated_at: 1663597223,
                        audience_ids: [1, 2],
                      },
                    ],
                    total_count: 1,
                    page: 1,
                    per_page: 50,
                    total_pages: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContentSnippetListSchema)),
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
                    request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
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
              .annotate({ jsonSchemaExamples: [20] }),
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
    '/content_snippets',
    describeRoute({
      summary: 'Create a content snippet',
      tags: ['Content Snippets'],
      operationId: 'createContentSnippet',
      description:
        'You can create a new content snippet.\n\n`title` is listed as required, but a missing, `null` or empty `title` is accepted and the snippet is created with a blank title. When `json_blocks` is omitted or `null` and `body_markdown` is omitted or blank, the snippet is created with a single empty paragraph.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      responses: {
        '201': {
          description: 'Content snippet created',
          content: {
            'application/json': {
              examples: {
                'Content snippet created': {
                  value: {
                    type: 'content_snippet',
                    id: '456',
                    title: 'How to reset your password',
                    locale: 'en',
                    json_blocks: [
                      {
                        type: 'paragraph',
                        text: 'Navigate to Settings > Security > Reset password.',
                      },
                    ],
                    body_markdown: 'Navigate to Settings \\> Security \\> Reset password.\n',
                    chatbot_availability: 2,
                    copilot_availability: 2,
                    ai_chatbot_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    created_at: 1663597223,
                    updated_at: 1663597223,
                    audience_ids: [1, 2],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContentSnippetSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid availability flag or audience_ids',
          content: {
            'application/json': {
              examples: {
                'Invalid availability flag': {
                  value: {
                    type: 'error.list',
                    request_id: '7c1d9e2a-3b4f-4a56-8d70-1e2f3a4b5c6d',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'ai_chatbot_availability must be a boolean',
                      },
                    ],
                  },
                },
                'Malformed audience_ids': {
                  value: {
                    type: 'error.list',
                    request_id: '9a8b7c6d-5e4f-4321-b0a9-8f7e6d5c4b3a',
                    errors: [{ code: 'data_invalid', message: 'audience_ids must be an array' }],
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
                    request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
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
          description: 'Unknown audience IDs',
          content: {
            'application/json': {
              examples: {
                'Unknown audience IDs': {
                  value: {
                    type: 'error.list',
                    request_id: '2b3c4d5e-6f70-4812-93a4-b5c6d7e8f901',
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
          description: 'Validation error, or body_markdown sent with json_blocks',
          content: {
            'application/json': {
              examples: {
                'Validation error': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'validation_error',
                        message: 'The language is not currently supported for Fin',
                      },
                    ],
                  },
                },
                'Body and JSON blocks both provided': {
                  value: {
                    type: 'error.list',
                    request_id: '4d5e6f70-8192-4a3b-8c4d-5e6f708192a3',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'body_markdown and json_blocks are mutually exclusive - please provide only one',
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
    validator('json', Schema.toStandardSchemaV1(ContentSnippetCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content_snippets/:id',
    describeRoute({
      summary: 'Retrieve a content snippet',
      tags: ['Content Snippets'],
      operationId: 'getContentSnippet',
      description:
        'You can fetch a single content snippet by its id.\n\nRequires the `read_content_snippets` or `read_write_content_snippets` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'content_snippet',
                    id: '123',
                    title: 'How to reset your password',
                    locale: 'en',
                    json_blocks: [
                      {
                        type: 'paragraph',
                        text: 'Navigate to Settings > Security > Reset password.',
                      },
                    ],
                    body_markdown: 'Navigate to Settings \\> Security \\> Reset password.\n',
                    chatbot_availability: 2,
                    copilot_availability: 2,
                    ai_chatbot_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    created_at: 1663597223,
                    updated_at: 1663597223,
                    audience_ids: [1, 2],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContentSnippetSchema)),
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
                    request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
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
          description: 'Content snippet not found',
          content: {
            'application/json': {
              examples: {
                'Content snippet not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Content snippet not found' }],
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
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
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
    '/content_snippets/:id',
    describeRoute({
      summary: 'Update a content snippet',
      tags: ['Content Snippets'],
      operationId: 'updateContentSnippet',
      description:
        'You can update an existing content snippet.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Content snippet updated',
          content: {
            'application/json': {
              examples: {
                'Content snippet updated': {
                  value: {
                    type: 'content_snippet',
                    id: '123',
                    title: 'How to reset your password (updated)',
                    locale: 'en',
                    json_blocks: [
                      {
                        type: 'paragraph',
                        text: 'Go to Settings > Security > Reset password and follow the steps.',
                      },
                    ],
                    body_markdown:
                      'Go to Settings \\> Security \\> Reset password and follow the steps.\n',
                    chatbot_availability: 2,
                    copilot_availability: 2,
                    ai_chatbot_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    created_at: 1663597223,
                    updated_at: 1663597300,
                    audience_ids: [1, 2],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContentSnippetSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid availability flag or audience_ids',
          content: {
            'application/json': {
              examples: {
                'Invalid availability flag': {
                  value: {
                    type: 'error.list',
                    request_id: '6f708192-a3b4-4c5d-9e6f-708192a3b4c5',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'ai_chatbot_availability must be a boolean',
                      },
                    ],
                  },
                },
                'Malformed audience_ids': {
                  value: {
                    type: 'error.list',
                    request_id: '8192a3b4-c5d6-4e7f-8091-a2b3c4d5e6f7',
                    errors: [{ code: 'data_invalid', message: 'audience_ids must be an array' }],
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
                    request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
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
          description: 'Content snippet or audience ID not found',
          content: {
            'application/json': {
              examples: {
                'Content snippet not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Content snippet not found' }],
                  },
                },
                'Unknown audience IDs': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3b4c5d6-e7f8-4091-a2b3-c4d5e6f70819',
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
            'Validation error, body_markdown sent with json_blocks, or the snippet is in a release running a live experiment',
          content: {
            'application/json': {
              examples: {
                'Validation error': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'validation_error', message: 'Title is too long' }],
                  },
                },
                'Body and JSON blocks both provided': {
                  value: {
                    type: 'error.list',
                    request_id: 'c5d6e7f8-0912-4a3b-b4c5-d6e7f8091a2b',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'body_markdown and json_blocks are mutually exclusive - please provide only one',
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
                          'Can\'t update this snippet while release "Q3 launch" is running a live experiment on it. Complete or stop the experiment first.',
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
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContentSnippetUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/content_snippets/:id',
    describeRoute({
      summary: 'Delete a content snippet',
      tags: ['Content Snippets'],
      operationId: 'deleteContentSnippet',
      description:
        'You can delete a single content snippet by its id.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      responses: {
        '204': { description: 'Content snippet deleted' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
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
          description: 'Content snippet not found',
          content: {
            'application/json': {
              examples: {
                'Content snippet not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Content snippet not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description:
            'Content snippet has procedure dependencies, or is in a release running a live experiment',
          content: {
            'application/json': {
              examples: {
                'Content snippet has procedure dependencies': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'content_has_procedure_dependencies',
                        message: 'Content snippet has dependent procedures and cannot be deleted',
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
                          'Can\'t delete this snippet while release "Q3 launch" is running a live experiment on it. Complete or stop the experiment first.',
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
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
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
    '/content_snippets/:content_snippet_id/tags',
    describeRoute({
      summary: 'Add a tag to a content snippet',
      tags: ['Content Snippets', 'Tags'],
      operationId: 'attachTagToContentSnippet',
      description:
        'Apply an existing tag to a content snippet. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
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
          description: 'Content snippet, tag or teammate not found',
          content: {
            'application/json': {
              examples: {
                'Content snippet not found': {
                  value: {
                    type: 'error.list',
                    request_id: '302049fb-b8c1-4dc8-a327-a8f6e1923484',
                    errors: [
                      { code: 'content_snippet_not_found', message: 'Content snippet not found' },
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
      Schema.toStandardSchemaV1(Schema.Struct({ content_snippet_id: Schema.String })),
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
    '/content_snippets/:content_snippet_id/tags/:id',
    describeRoute({
      summary: 'Remove a tag from a content snippet',
      tags: ['Content Snippets', 'Tags'],
      operationId: 'detachTagFromContentSnippet',
      description:
        'Remove a tag from a content snippet. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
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
          description: 'Content snippet, tag or teammate not found',
          content: {
            'application/json': {
              examples: {
                'Content snippet not found': {
                  value: {
                    type: 'error.list',
                    request_id: '302049fb-b8c1-4dc8-a327-a8f6e1923484',
                    errors: [
                      { code: 'content_snippet_not_found', message: 'Content snippet not found' },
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
        Schema.Struct({ content_snippet_id: Schema.String, id: Schema.String }),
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
