import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, IntercomVersionSchema, MacroSchema, MacroListSchema } from '../components'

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

export const macrosHandler = new Hono()
  .get(
    '/macros/:id',
    describeRoute({
      summary: 'Retrieve a macro',
      tags: ['Macros'],
      operationId: 'getMacro',
      description:
        'You can fetch a single macro (saved reply) by its ID. The macro will only be returned if it is visible to the authenticated user based on its visibility settings.\n\n**Visibility Rules**\n\nA macro is returned based on its `visible_to` setting:\n- `everyone`: Always visible to all team members\n- `specific_teams`: Only visible if the authenticated user belongs to one of the teams specified in `visible_to_team_ids`\n\nIf a macro exists but is not visible to the authenticated user, a 404 error is returned.\n\n**Placeholder Transformation**\n\nThe API transforms Intercom placeholders to a more standard XML-like format in the `body` field:\n- From: `{{user.name | fallback: \'there\'}}`\n- To: `<attribute key="user.name" default="there"/>`\n\nDefault values in placeholders are HTML-escaped for security.\n',
      responses: {
        '200': {
          description: 'Macro found',
          content: {
            'application/json': {
              examples: {
                support_macro: {
                  summary: 'Customer support macro with placeholders',
                  value: {
                    type: 'macro',
                    id: '789',
                    name: 'Refund Process Explanation',
                    body: '<p>Hi <attribute key="user.first_name" default="there"/>,</p><p>I understand you\'d like a refund for order #<attribute key="conversation.custom_attributes.order_number"/>. The refund will be processed within 3-5 business days to your <attribute key="user.custom_attributes.payment_method" default="original payment method"/>.</p><p>Is there anything else I can help you with?</p>',
                    body_text:
                      'Hi {{user.first_name|fallback:"there"}},\n\nI understand you\'d like a refund for order #{{conversation.custom_attributes.order_number}}. The refund will be processed within 3-5 business days to your {{user.custom_attributes.payment_method|fallback:"original payment method"}}.\n\nIs there anything else I can help you with?',
                    created_at: '2025-07-21T14:44:35.000Z',
                    updated_at: '2025-07-21T14:44:35.000Z',
                    visible_to: 'specific_teams',
                    visible_to_team_ids: ['support_team_1', 'support_team_2'],
                    available_on: ['inbox', 'messenger'],
                  },
                },
                sales_macro: {
                  summary: 'Sales team macro for product inquiries',
                  value: {
                    type: 'macro',
                    id: '456',
                    name: 'Product Demo Request',
                    body: '<p>Hello <attribute key="user.name" default="valued customer"/>,</p><p>Thank you for your interest in <attribute key="product.name" default="our products"/>! I\'d love to schedule a personalized demo for your team at <attribute key="company.name" default="your company"/>.</p><p>Would <attribute key="suggested_time" default="next Tuesday at 2 PM EST"/> work for you?</p>',
                    body_text:
                      'Hello {{user.name|fallback:"valued customer"}},\n\nThank you for your interest in {{product.name|fallback:"our products"}}! I\'d love to schedule a personalized demo for your team at {{company.name|fallback:"your company"}}.\n\nWould {{suggested_time|fallback:"next Tuesday at 2 PM EST"}} work for you?',
                    created_at: '2025-07-22T11:06:40.000Z',
                    updated_at: '2025-07-23T00:00:00.000Z',
                    visible_to: 'specific_teams',
                    visible_to_team_ids: ['sales_team_us', 'sales_team_eu'],
                    available_on: ['messenger'],
                  },
                },
                technical_support: {
                  summary: 'Technical support macro with nested attributes',
                  value: {
                    type: 'macro',
                    id: '890',
                    name: 'API Integration Help',
                    body: '<p>Hi <attribute key="user.name"/>,</p><p>I see you\'re having trouble with the <attribute key="conversation.custom_attributes.api_endpoint" default="API"/> integration. Your API key for app <attribute key="app.id"/> is configured correctly.</p><p>Error code: <attribute key="conversation.custom_attributes.error_code" default="unknown"/></p><p>Let me help you resolve this issue.</p>',
                    body_text:
                      'Hi {{user.name}},\n\nI see you\'re having trouble with the {{conversation.custom_attributes.api_endpoint|fallback:"API"}} integration. Your API key for app {{app.id}} is configured correctly.\n\nError code: {{conversation.custom_attributes.error_code|fallback:"unknown"}}\n\nLet me help you resolve this issue.',
                    created_at: '2025-07-18T09:15:00.000Z',
                    updated_at: '2025-07-18T09:15:00.000Z',
                    visible_to: 'everyone',
                    visible_to_team_ids: [],
                    available_on: ['inbox'],
                  },
                },
                simple_greeting: {
                  summary: 'Simple macro without placeholders',
                  value: {
                    type: 'macro',
                    id: '123',
                    name: 'Thank You Response',
                    body: '<p>Thank you for reaching out! We appreciate your message and will get back to you as soon as possible.</p>',
                    body_text:
                      'Thank you for reaching out! We appreciate your message and will get back to you as soon as possible.',
                    created_at: '2025-07-17T11:18:08.000Z',
                    updated_at: '2025-07-17T15:30:24.000Z',
                    visible_to: 'everyone',
                    visible_to_team_ids: [],
                    available_on: ['inbox', 'messenger'],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(MacroSchema)),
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
                    request_id: 'e097e446-9ae6-44a8-8e13-2bf3008b87ef',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - missing required OAuth scope',
          content: {
            'application/json': {
              examples: {
                'Missing required scope': {
                  summary: 'OAuth token lacks read_conversations scope',
                  value: {
                    type: 'error.list',
                    request_id: 'f097e446-9ae6-44a8-8e13-2bf3008b87ef',
                    errors: [
                      {
                        code: 'forbidden',
                        message:
                          'You do not have the required scope (read_conversations) to access this resource',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Macro not found or not accessible',
          content: {
            'application/json': {
              examples: {
                'Macro not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'bc300b1a-492a-405f-924e-a5881cb72e3a',
                    errors: [{ code: 'not_found', message: 'Macro not found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/macros',
    describeRoute({
      summary: 'List all macros',
      tags: ['Macros'],
      operationId: 'listMacros',
      description:
        'You can fetch a list of all macros (saved replies) in your workspace for use in automating responses.\n\nThe macros are returned in descending order by updated_at.\n\n**Pagination**\n\nThis endpoint uses cursor-based pagination via the `starting_after` parameter. The cursor is a Base64-encoded JSON array containing `[updated_at, id]` of the last item from the previous page.\n\n**Placeholder Transformation**\n\nThe API transforms Intercom placeholders to a more standard XML-like format:\n- From: `{{user.name | fallback: \'there\'}}`\n- To: `<attribute key="user.name" default="there"/>`\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                basic_list: {
                  summary: 'Basic list of macros',
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'macro',
                        id: '123',
                        name: 'Order Status Update',
                        body: '<p>Hi <attribute key="user.name" default="there"/>, your order #<attribute key="order.number"/> is ready for pickup!</p>',
                        body_text:
                          'Hi {{user.name|fallback:"there"}}, your order #{{order.number}} is ready for pickup!',
                        created_at: '2025-07-17T11:18:08.000Z',
                        updated_at: '2025-07-17T15:30:24.000Z',
                        visible_to: 'everyone',
                        visible_to_team_ids: [],
                        available_on: ['inbox', 'messenger'],
                      },
                      {
                        type: 'macro',
                        id: '456',
                        name: 'Welcome Message',
                        body: '<p>Welcome to our support! I\'m <attribute key="teammate.name"/>. How can I help you today?</p>',
                        body_text:
                          "Welcome to our support! I'm {{teammate.name}}. How can I help you today?",
                        created_at: '2025-07-21T14:44:35.000Z',
                        updated_at: '2025-07-21T14:44:35.000Z',
                        visible_to: 'specific_teams',
                        visible_to_team_ids: ['789', '101'],
                        available_on: ['inbox'],
                      },
                    ],
                    pages: {
                      type: 'pages',
                      per_page: 50,
                      next: { starting_after: 'WzE3MTk0OTM3NTcuMCwgIjEyMyJd' },
                    },
                  },
                },
                pagination_with_cursor: {
                  summary: 'Paginated response using starting_after cursor',
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'macro',
                        id: '789',
                        name: 'Refund Process',
                        body: '<p>I understand you\'d like a refund for order #<attribute key="conversation.custom_attributes.order_number"/>. The refund will be processed within 3-5 business days.</p>',
                        body_text:
                          "I understand you'd like a refund for order #{{conversation.custom_attributes.order_number}}. The refund will be processed within 3-5 business days.",
                        created_at: '2025-07-21T07:15:34.000Z',
                        updated_at: '2025-07-21T07:15:34.000Z',
                        visible_to: 'everyone',
                        visible_to_team_ids: [],
                        available_on: ['inbox', 'messenger'],
                      },
                      {
                        type: 'macro',
                        id: '101',
                        name: 'Product Inquiry Response',
                        body: '<p>Thank you for your interest in <attribute key="product.name" default="our products"/>. I\'d be happy to provide more information!</p>',
                        body_text:
                          'Thank you for your interest in {{product.name|fallback:"our products"}}. I\'d be happy to provide more information!',
                        created_at: '2025-07-20T05:33:20.000Z',
                        updated_at: '2025-07-21T10:00:00.000Z',
                        visible_to: 'everyone',
                        visible_to_team_ids: [],
                        available_on: ['inbox', 'messenger'],
                      },
                    ],
                    pages: {
                      type: 'pages',
                      per_page: 50,
                      next: { starting_after: 'WzE3MTk0MDAwMDAuMCwgIjEwMSJd' },
                    },
                  },
                },
                filtered_by_timestamp: {
                  summary: 'Macros filtered by updated_since parameter',
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'macro',
                        id: '234',
                        name: 'Shipping Update Template',
                        body: '<p>Your order has been shipped via <attribute key="shipping.carrier" default="our shipping partner"/>. Tracking number: <attribute key="shipping.tracking_number"/></p>',
                        body_text:
                          'Your order has been shipped via {{shipping.carrier|fallback:"our shipping partner"}}. Tracking number: {{shipping.tracking_number}}',
                        created_at: '2025-07-22T05:31:01.000Z',
                        updated_at: '2025-07-22T18:45:12.000Z',
                        visible_to: 'everyone',
                        visible_to_team_ids: [],
                        available_on: ['inbox'],
                      },
                    ],
                    pages: { type: 'pages', per_page: 50, next: null },
                  },
                },
                complex_placeholders: {
                  summary: 'Macros with various placeholder formats',
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'macro',
                        id: '567',
                        name: 'Account Status Review',
                        body: '<p>Hi <attribute key="user.first_name" default="there"/>,</p><p>Your account status: <attribute key="user.custom_attributes.account_status" default="pending review"/></p><p>Last activity: <attribute key="user.last_seen_at"/></p>',
                        body_text:
                          'Hi {{user.first_name|fallback:"there"}},\n\nYour account status: {{user.custom_attributes.account_status|fallback:"pending review"}}\n\nLast activity: {{user.last_seen_at}}',
                        created_at: '2025-07-21T09:00:00.000Z',
                        updated_at: '2025-07-21T09:00:00.000Z',
                        visible_to: 'specific_teams',
                        visible_to_team_ids: ['security_team'],
                        available_on: ['inbox'],
                      },
                    ],
                    pages: { type: 'pages', per_page: 50, next: null },
                  },
                },
                empty_result: {
                  summary: 'Empty macro list (no macros or all filtered out)',
                  value: {
                    type: 'list',
                    data: [],
                    pages: { type: 'pages', per_page: 50, next: null },
                  },
                },
                large_list_preview: {
                  summary: 'Large list with performance optimization',
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'macro',
                        id: '1001',
                        name: 'Quick Response 1',
                        body: null,
                        body_text: null,
                        created_at: '2025-07-22T11:08:20.000Z',
                        updated_at: '2025-07-23T11:08:20.000Z',
                        visible_to: 'everyone',
                        visible_to_team_ids: [],
                        available_on: ['inbox'],
                      },
                    ],
                    pages: {
                      type: 'pages',
                      per_page: 50,
                      next: { starting_after: 'WzE3MTk0OTAxMDAuMCwgIjEwMDIiXQ==' },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(MacroListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Invalid parameter': {
                  value: {
                    type: 'error.list',
                    request_id: 'bc300b1a-492a-405f-924e-a5881cb72e3a',
                    errors: [
                      { code: 'parameter_invalid', message: 'Invalid updated_since timestamp' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
                    request_id: 'e097e446-9ae6-44a8-8e13-2bf3008b87ef',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - missing required OAuth scope',
          content: {
            'application/json': {
              examples: {
                'Missing required scope': {
                  summary: 'OAuth token lacks read_conversations scope',
                  value: {
                    type: 'error.list',
                    request_id: 'f097e446-9ae6-44a8-8e13-2bf3008b87ef',
                    errors: [
                      {
                        code: 'forbidden',
                        message:
                          'You do not have the required scope (read_conversations) to access this resource',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          starting_after: Type.Optional(Type.String()),
          updated_since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
