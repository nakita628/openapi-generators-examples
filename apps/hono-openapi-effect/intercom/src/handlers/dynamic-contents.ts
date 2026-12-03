import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DynamicContentSchema,
  DynamicContentListSchema,
  DynamicContentCreateRequestSchema,
  DynamicContentUpdateRequestSchema,
  ErrorSchema,
  IntercomVersionSchema,
  UnauthorizedResponse,
} from '../components'

export const dynamicContentsHandler = new Hono()
  .get(
    '/dynamic_contents',
    describeRoute({
      summary: 'List all dynamic content',
      tags: ['Dynamic Content'],
      operationId: 'listDynamicContents',
      description:
        'You can fetch a list of all dynamic content for a workspace, most recently updated first.\n\nRequires the `read_dynamic_content` or `read_write_dynamic_content` OAuth scope.\n',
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
                        type: 'dynamic_content',
                        id: '123',
                        name: 'Support phone number',
                        key: 'support-phone-number',
                        content_type: 'inline',
                        default_locale: 'en',
                        variations: [
                          {
                            type: 'dynamic_content_variation',
                            id: '456',
                            locale: 'en',
                            brand_id: null,
                            text_content: '+1-555-0100',
                            json_blocks: null,
                            intentionally_empty: false,
                            created_at: 1663597223,
                            updated_at: 1663597223,
                          },
                        ],
                        created_at: 1663597223,
                        updated_at: 1663597223,
                      },
                    ],
                    total_count: 1,
                    page: 1,
                    per_page: 50,
                    total_pages: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DynamicContentListSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Dynamic content is not enabled',
          content: {
            'application/json': {
              examples: {
                'Dynamic content is not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: '591a0c2f-78b3-41bb-bfa7-f1fae15107b9',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Dynamic content is not enabled for this workspace',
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
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50))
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
    '/dynamic_contents',
    describeRoute({
      summary: 'Create dynamic content',
      tags: ['Dynamic Content'],
      operationId: 'createDynamicContent',
      description:
        'You can create dynamic content.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n',
      responses: {
        '201': {
          description: 'Dynamic content created',
          content: {
            'application/json': {
              examples: {
                'Dynamic content created': {
                  value: {
                    type: 'dynamic_content',
                    id: '123',
                    name: 'Support phone number',
                    key: 'support-phone-number',
                    content_type: 'inline',
                    default_locale: 'en',
                    variations: [
                      {
                        type: 'dynamic_content_variation',
                        id: '456',
                        locale: 'en',
                        brand_id: null,
                        text_content: '+1-555-0100',
                        json_blocks: null,
                        intentionally_empty: false,
                        created_at: 1663597223,
                        updated_at: 1663597223,
                      },
                      {
                        type: 'dynamic_content_variation',
                        id: '457',
                        locale: 'fr',
                        brand_id: null,
                        text_content: '+33 1 23 45 67 89',
                        json_blocks: null,
                        intentionally_empty: false,
                        created_at: 1663597223,
                        updated_at: 1663597223,
                      },
                    ],
                    created_at: 1663597223,
                    updated_at: 1663597223,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DynamicContentSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Unknown field': {
                  value: {
                    type: 'error.list',
                    request_id: 'c9369cf1-9610-4a1a-91b9-bc3dfde9df4f',
                    errors: [
                      { code: 'parameter_invalid', message: 'found unpermitted parameter: :key' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Dynamic content is not enabled',
          content: {
            'application/json': {
              examples: {
                'Dynamic content is not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: '591a0c2f-78b3-41bb-bfa7-f1fae15107b9',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Dynamic content is not enabled for this workspace',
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
          description: 'Validation error',
          content: {
            'application/json': {
              examples: {
                'Name already in use': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'validation_error',
                        message: "A dynamic content named 'Support phone number' already exists",
                      },
                    ],
                  },
                },
                'Missing default locale variation': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'validation_error',
                        message:
                          "Variations must include a brand-agnostic variation for the default locale 'en'",
                      },
                    ],
                  },
                },
                'Missing text content': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'validation_error',
                        message: 'Inline-type variations require text_content',
                      },
                    ],
                  },
                },
                'Unknown brand': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'validation_error',
                        message: 'Variations must reference a brand in the same workspace',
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
    validator('json', Schema.toStandardSchemaV1(DynamicContentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dynamic_contents/:id',
    describeRoute({
      summary: 'Retrieve dynamic content',
      tags: ['Dynamic Content'],
      operationId: 'getDynamicContent',
      description:
        'You can fetch a single dynamic content by its id.\n\nRequires the `read_dynamic_content` or `read_write_dynamic_content` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'dynamic_content',
                    id: '124',
                    name: 'Refund policy',
                    key: 'refund-policy',
                    content_type: 'block',
                    default_locale: 'en',
                    variations: [
                      {
                        type: 'dynamic_content_variation',
                        id: '458',
                        locale: 'en',
                        brand_id: null,
                        text_content: null,
                        json_blocks: [
                          {
                            type: 'paragraph',
                            text: 'You can request a refund within 30 days of purchase.',
                          },
                        ],
                        intentionally_empty: false,
                        created_at: 1663597223,
                        updated_at: 1663597223,
                      },
                      {
                        type: 'dynamic_content_variation',
                        id: '459',
                        locale: 'en',
                        brand_id: '42',
                        text_content: null,
                        json_blocks: [
                          {
                            type: 'paragraph',
                            text: 'You can request a refund within 60 days of purchase.',
                          },
                        ],
                        intentionally_empty: false,
                        created_at: 1663597223,
                        updated_at: 1663597223,
                      },
                    ],
                    created_at: 1663597223,
                    updated_at: 1663597223,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DynamicContentSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Dynamic content is not enabled',
          content: {
            'application/json': {
              examples: {
                'Dynamic content is not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: '591a0c2f-78b3-41bb-bfa7-f1fae15107b9',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Dynamic content is not enabled for this workspace',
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
          description: 'Dynamic content not found',
          content: {
            'application/json': {
              examples: {
                'Dynamic content not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Dynamic content not found' }],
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
    '/dynamic_contents/:id',
    describeRoute({
      summary: 'Update dynamic content',
      tags: ['Dynamic Content'],
      operationId: 'updateDynamicContent',
      description:
        'You can update existing dynamic content. Only the fields you provide are changed.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Dynamic content updated',
          content: {
            'application/json': {
              examples: {
                'Dynamic content updated': {
                  value: {
                    type: 'dynamic_content',
                    id: '123',
                    name: 'Support phone number',
                    key: 'support-phone-number',
                    content_type: 'inline',
                    default_locale: 'en',
                    variations: [
                      {
                        type: 'dynamic_content_variation',
                        id: '456',
                        locale: 'en',
                        brand_id: null,
                        text_content: '+1-555-0199',
                        json_blocks: null,
                        intentionally_empty: false,
                        created_at: 1663597223,
                        updated_at: 1663597300,
                      },
                      {
                        type: 'dynamic_content_variation',
                        id: '457',
                        locale: 'fr',
                        brand_id: null,
                        text_content: '+33 1 23 45 67 89',
                        json_blocks: null,
                        intentionally_empty: false,
                        created_at: 1663597223,
                        updated_at: 1663597223,
                      },
                    ],
                    created_at: 1663597223,
                    updated_at: 1663597300,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DynamicContentSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Unknown field': {
                  value: {
                    type: 'error.list',
                    request_id: 'c3bf536d-e972-4310-86c4-f0c3503284ce',
                    errors: [
                      { code: 'parameter_invalid', message: 'found unpermitted parameter: :type' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Dynamic content is not enabled',
          content: {
            'application/json': {
              examples: {
                'Dynamic content is not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: '591a0c2f-78b3-41bb-bfa7-f1fae15107b9',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Dynamic content is not enabled for this workspace',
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
          description: 'Dynamic content not found',
          content: {
            'application/json': {
              examples: {
                'Dynamic content not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Dynamic content not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': {
              examples: {
                'Content type cannot change': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'validation_error',
                        message: 'content_type is immutable after creation',
                      },
                    ],
                  },
                },
                'Key cannot change': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      { code: 'validation_error', message: 'key is immutable after creation' },
                    ],
                  },
                },
                'Empty variations': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      { code: 'validation_error', message: 'At least one variation is required' },
                    ],
                  },
                },
                'Missing default locale variation': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'validation_error',
                        message:
                          "Variations must include a brand-agnostic variation for the default locale 'en'",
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
    validator('json', Schema.toStandardSchemaV1(DynamicContentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dynamic_contents/:id',
    describeRoute({
      summary: 'Delete dynamic content',
      tags: ['Dynamic Content'],
      operationId: 'deleteDynamicContent',
      description:
        "You can delete a single dynamic content by its id. Dynamic content that is still used in an article can't be deleted.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n",
      responses: {
        '204': { description: 'Dynamic content deleted' },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Dynamic content is not enabled',
          content: {
            'application/json': {
              examples: {
                'Dynamic content is not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: '591a0c2f-78b3-41bb-bfa7-f1fae15107b9',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Dynamic content is not enabled for this workspace',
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
          description: 'Dynamic content not found',
          content: {
            'application/json': {
              examples: {
                'Dynamic content not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Dynamic content not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Dynamic content is still in use',
          content: {
            'application/json': {
              examples: {
                'Dynamic content is still in use': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'validation_error',
                        message:
                          "Cannot delete 'Support phone number' because it is still used in 2 articles",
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
