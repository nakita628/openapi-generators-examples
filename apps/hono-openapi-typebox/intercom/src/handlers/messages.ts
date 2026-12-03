import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateMessageRequestSchema,
  ErrorSchema,
  IntercomVersionSchema,
  MessageSchema,
  WhatsappMessageStatusSchema,
  WhatsappMessageStatusListSchema,
} from '../components'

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

export const messagesHandler = new Hono()
  .post(
    '/messages',
    describeRoute({
      summary: 'Create a message',
      tags: ['Messages'],
      operationId: 'createMessage',
      description:
        'You can create a message that has been initiated by an admin. The conversation can be either an in-app message, an email or whatsapp.\n\n> 🚧 Sending for visitors\n>\n> There can be a short delay between when a contact is created and when a contact becomes available to be messaged through the API. A 404 Not Found error will be returned in this case.\n\nThis will return the Message model that has been created.\n\n> 🚧 Retrieving Associated Conversations\n>\n> For in-app and email messages, there will be no conversation present until the contact responds. Once they do, you will have to search for a contact\'s conversations with the id of the message.\n>\n> For `whatsapp` messages, the conversation is created when the message is sent, and its id is returned as `conversation_id`.\n\n{% admonition type="warning" name="Messages from contacts" %}\n`from` should be an admin. A request with a user or lead as `from` is not rejected: it creates a conversation initiated by that contact, as the Create a conversation endpoint (`POST /conversations`) does, and the `to`, `cc` and `bcc` fields are ignored. To create a conversation initiated by a contact, use `POST /conversations`.\n{% /admonition %}\n',
      responses: {
        '200': {
          description: 'admin message created',
          content: {
            'application/json': {
              examples: {
                'user message created': {
                  value: {
                    type: 'user_message',
                    id: '403918396',
                    created_at: 1734537780,
                    body: 'heyy',
                    message_type: 'inapp',
                    conversation_id: '613',
                  },
                },
                'lead message created': {
                  value: {
                    type: 'user_message',
                    id: '403918397',
                    created_at: 1734537783,
                    body: 'heyy',
                    message_type: 'inapp',
                    conversation_id: '614',
                  },
                },
                'admin message created': {
                  value: {
                    type: 'admin_message',
                    id: '19',
                    created_at: 1734537786,
                    subject: 'heyy',
                    body: 'heyy',
                    message_type: 'inapp',
                    owner: {
                      type: 'admin',
                      id: '991267816',
                      name: 'Ciaran299 Lee',
                      email: 'admin299@email.com',
                      away_mode_enabled: false,
                      away_mode_reassign: false,
                    },
                  },
                },
                'admin whatsapp message created': {
                  value: {
                    type: 'admin_message',
                    id: '20',
                    created_at: 1734537790,
                    body: 'Hi Username 123, your account is still active.',
                    message_type: 'whatsapp',
                    conversation_id: '615',
                    owner: {
                      type: 'admin',
                      id: '991267817',
                      name: 'Ciaran300 Lee',
                      email: 'admin300@email.com',
                      away_mode_enabled: false,
                      away_mode_reassign: false,
                    },
                    whatsapp_message_id: 'wamid.abc123',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(MessageSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              examples: {
                'No body supplied for message': {
                  value: {
                    type: 'error.list',
                    request_id: '3f3e74cc-65af-4408-9bf5-9e71b55c8166',
                    errors: [{ code: 'parameter_invalid', message: 'Body is required' }],
                  },
                },
                'No body supplied for email message': {
                  value: {
                    type: 'error.list',
                    request_id: '2d6abc61-1441-4860-9ef0-777852f8b24f',
                    errors: [{ code: 'parameter_invalid', message: 'Body is required' }],
                  },
                },
                'Recipient missing': {
                  value: {
                    type: 'error.list',
                    request_id: '8c1f3a52-6d0e-4f7b-9a41-2e5b7c9d0a11',
                    errors: [{ code: 'data_invalid', message: "Field 'to' is required" }],
                  },
                },
                'WhatsApp not enabled for workspace': {
                  value: {
                    type: 'error.list',
                    request_id: '4e1b7c92-3a5d-4f08-b6e2-9d7a0c3f5b18',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'This app is not allowed to send WhatsApp messages',
                      },
                    ],
                  },
                },
                'WhatsApp template missing': {
                  value: {
                    type: 'error.list',
                    request_id: 'a7d3e5f1-2b64-4c9a-8e17-5f0b3d9c6a24',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'template is required for WhatsApp messages',
                      },
                    ],
                  },
                },
                'WhatsApp components missing': {
                  value: {
                    type: 'error.list',
                    request_id: '6c2f9a8d-7e13-4b5c-a0d4-1e8b7f3c2d95',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Components must be provided for WhatsApp messages',
                      },
                    ],
                  },
                },
                'WhatsApp integration not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'd9e4b1a6-5c37-4f2e-9b80-3a6d2c7e1f43',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'No WhatsApp integration found for this app',
                      },
                    ],
                  },
                },
                'WhatsApp sender number invalid': {
                  value: {
                    type: 'error.list',
                    request_id: '2f8a6d3c-1b95-4e7a-8c42-7d0e5b9a3f61',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Sender WhatsApp number format is invalid',
                      },
                    ],
                  },
                },
                'WhatsApp sender number not registered': {
                  value: {
                    type: 'error.list',
                    request_id: 'b3c7e9f2-6a14-4d8b-9e05-2c1f8a4d7b36',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Sender WhatsApp number is not registered in this workspace',
                      },
                    ],
                  },
                },
                'WhatsApp template not found': {
                  value: {
                    type: 'error.list',
                    request_id: '5e0d2a7b-9c63-4f1e-a8b4-6d3c9e2f0a57',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "template 'order_update' does not exist",
                      },
                    ],
                  },
                },
                'WhatsApp recipient phone missing': {
                  value: {
                    type: 'error.list',
                    request_id: '8a4f1c6e-3d27-4b9a-b5e1-0f7c2a8d4e69',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'WhatsApp message payload must include phone.',
                      },
                    ],
                  },
                },
                'WhatsApp recipient phone invalid': {
                  value: {
                    type: 'error.list',
                    request_id: 'c1e6a3d8-4f52-4a7b-9d03-8b5e1c7f2a94',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Recipient does not have a valid phone number.',
                      },
                    ],
                  },
                },
                'WhatsApp template not available in locale': {
                  value: {
                    type: 'error.list',
                    request_id: '7b9d2e4f-8a16-4c3e-b7a5-1d0f6c3e9b28',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          "template 'order_update' is not available in locale 'fr' (available: en, es)",
                      },
                    ],
                  },
                },
                'WhatsApp template locale ambiguous': {
                  value: {
                    type: 'error.list',
                    request_id: 'e5a8c0b3-2d79-4f6a-8c14-9e3b7d1a5f02',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          "template 'order_update' exists in multiple regional variants (en_GB, en_US); pass an explicit locale",
                      },
                    ],
                  },
                },
                'WhatsApp multiple recipients': {
                  value: {
                    type: 'error.list',
                    request_id: '3d6f8b1a-7e42-4c9d-a2b5-4f0e8c6d3a71',
                    errors: [
                      {
                        code: 'data_invalid',
                        message: 'To field must not contains an array of recipients.',
                      },
                    ],
                  },
                },
                'WhatsApp monthly limit reached': {
                  value: {
                    type: 'error.list',
                    request_id: '1784636f-337d-44ef-8e5f-4aaadac491d5',
                    errors: [
                      {
                        code: 'whatsapp_monthly_limit_reached',
                        message:
                          'Monthly limit of 100,000 WhatsApp message sends reached. Sending resumes on the 1st of next month. To keep sending, contact your account manager.',
                      },
                    ],
                  },
                },
                'Too many recipients': {
                  value: {
                    type: 'error.list',
                    request_id: '1b7e9d34-5c28-4a6f-8e03-7d4a6b2c9f52',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Max Number of recipients per request reached',
                      },
                    ],
                  },
                },
                'Brand not found': {
                  value: {
                    type: 'error.list',
                    request_id: '5a2c8e71-3f94-4d0b-b6a8-0c9e1d7f3b64',
                    errors: [{ code: 'parameter_invalid', message: 'brand_id 1234 not found' }],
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
                    request_id: '2c8a20ee-ed09-42c0-a31d-a1b4f5d2742d',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'API plan restricted': {
                  value: {
                    type: 'error.list',
                    request_id: '72b6821e-54ff-4a25-adf9-abdfef5fe72b',
                    errors: [
                      { code: 'api_plan_restricted', message: 'Active subscription needed.' },
                    ],
                  },
                },
                'Recipient unsubscribed from emails': {
                  value: {
                    type: 'error.list',
                    request_id: 'e4d6b0a8-2c71-4f35-9d8e-6a1b3c5f7e20',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message: 'One or more users are unsubscribed from emails',
                      },
                    ],
                  },
                },
                'Recipient hard bounced': {
                  value: {
                    type: 'error.list',
                    request_id: '9f3a7c15-8b42-4e60-a1d9-5c7e2b4d6a83',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message:
                          'One or more users have hard bounced and cannot be messaged via email',
                      },
                    ],
                  },
                },
                'WhatsApp recipient blocked': {
                  value: {
                    type: 'error.list',
                    request_id: '9c3e7a1f-5b28-4d6e-8f04-2a9d6c1b7e53',
                    errors: [
                      {
                        code: 'whatsapp_recipient_blocked',
                        message:
                          'The recipient associated with this phone number has been blocked.',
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
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '7b0d4e92-6a53-4c18-9e2f-3a5c8d1b6f40',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              examples: {
                'No subject supplied for email message': {
                  value: {
                    type: 'error.list',
                    request_id: '97db463e-7070-4ac9-9846-9a5d31933772',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message: 'No subject supplied for email message',
                      },
                    ],
                  },
                },
                'Subject too long': {
                  value: {
                    type: 'error.list',
                    request_id: '3d8b5f90-7a16-4c2e-8f04-9b6d1e3a5c77',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Subject length must be under 255 characters',
                      },
                    ],
                  },
                },
                'Message too long': {
                  value: {
                    type: 'error.list',
                    request_id: 'c2e7a461-0d95-4b38-a7f6-4e8c0b2d9a15',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Message is too long. Maximum length is 300000',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              examples: {
                'WhatsApp message not sent': {
                  value: {
                    type: 'error.list',
                    request_id: 'f2b8d4a6-1c73-4e9f-b0a5-7d3e9c2f6a18',
                    errors: [
                      {
                        code: 'server_error',
                        message: 'Failed to send WhatsApp message: (#131026) Message undeliverable',
                      },
                    ],
                  },
                },
                'WhatsApp conversation not created': {
                  value: {
                    type: 'error.list',
                    request_id: '6a1d9f3c-8e54-4b2a-9c07-3f5b1e8d4a26',
                    errors: [
                      {
                        code: 'server_error',
                        message:
                          'Failed to create WhatsApp conversation - no conversation returned',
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
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(CreateMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/whatsapp/status',
    describeRoute({
      summary: 'Retrieve WhatsApp message delivery status',
      tags: ['Messages', 'WhatsApp'],
      operationId: 'RetrieveWhatsAppMessageStatus',
      description:
        'Retrieves the delivery status of a specific WhatsApp message by its message ID.\n\n\nReturns the current status, conversation details, and any error information if the message failed to deliver.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    conversation_id: '123456789',
                    status: 'delivered',
                    type: 'broadcast_outbound',
                    created_at: 1734537980,
                    updated_at: 1734538000,
                    template_name: 'appointment_reminder',
                    message_id: 'wamid_abc123',
                  },
                },
                'Failed message with error': {
                  value: {
                    conversation_id: '123456789',
                    status: 'failed',
                    type: 'broadcast_outbound',
                    created_at: 1734537980,
                    updated_at: 1734538000,
                    template_name: 'appointment_reminder',
                    message_id: 'wamid_abc123',
                    error: {
                      message: 'Message delivery failed',
                      details: 'Recipient phone number not on WhatsApp',
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WhatsappMessageStatusSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request - missing required parameters',
          content: {
            'application/json': {
              examples: {
                'missing message_id': {
                  value: {
                    type: 'error.list',
                    request_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                    errors: [{ code: 'parameter_not_found', message: 'message_id is required' }],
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
                    request_id: '8b2e4c6f-1234-5678-9abc-def012345678',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'API plan restricted',
          content: {
            'application/json': {
              examples: {
                'API plan restricted': {
                  value: {
                    type: 'error.list',
                    request_id: '76d8344a-bd94-424c-937b-cc19de8215bb',
                    errors: [
                      { code: 'api_plan_restricted', message: 'Active subscription needed.' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'WhatsApp message not found',
          content: {
            'application/json': {
              examples: {
                'Message not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'c4d5e6f7-8901-2345-6789-abcdef012345',
                    errors: [
                      { code: 'whatsapp_message_not_found', message: 'Whatsapp message not found' },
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
    validator('query', toStandardSchemaV1(Type.Object({ message_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/status',
    describeRoute({
      summary: 'Get statuses of all messages sent based on the specified ruleset_id',
      tags: ['Messages', 'WhatsApp'],
      operationId: 'getWhatsAppMessageStatus',
      description:
        'Retrieves statuses of messages sent from the Outbound module. Currently, this API only supports WhatsApp messages.\n\n\nThis endpoint returns paginated status events for WhatsApp messages sent via the Outbound module, providing\ninformation about delivery state and related message details.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'list',
                    ruleset_id: 12345,
                    pages: {
                      type: 'pages',
                      per_page: 50,
                      total_pages: 3,
                      next: { starting_after: 'abc123' },
                    },
                    total_count: 125,
                    events: [
                      {
                        id: 'event_1',
                        conversation_id: 'conv_123',
                        user_id: 'user_123',
                        status: 'delivered',
                        type: 'broadcast_outbound',
                        created_at: 1734537980,
                        updated_at: 1734538000,
                        whatsapp_message_id: 'wamid_123',
                        template_name: 'appointment_reminder',
                      },
                      {
                        id: 'event_2',
                        conversation_id: 'conv_456',
                        user_id: 'user_456',
                        status: 'sent',
                        type: 'broadcast_outbound',
                        created_at: 1734537970,
                        updated_at: 1734538010,
                        whatsapp_message_id: 'wamid_456',
                        template_name: 'order_update',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WhatsappMessageStatusListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request - missing required parameters',
          content: {
            'application/json': {
              examples: {
                'missing ruleset_id': {
                  value: {
                    type: 'error.list',
                    request_id: '71c45f21-af71-4b0a-a3c6-ef5e2b55740c',
                    errors: [{ code: 'parameter_not_found', message: 'ruleset_id is required' }],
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
                    request_id: 'd7997515-cd92-4fe4-966c-cb1f4bdda1d4',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'API plan restricted',
          content: {
            'application/json': {
              examples: {
                'API plan restricted': {
                  value: {
                    type: 'error.list',
                    request_id: '591a0c2f-78b3-41bb-bfa7-f1fae15107b0',
                    errors: [
                      { code: 'api_plan_restricted', message: 'Active subscription needed.' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': {
              examples: {
                'server error': {
                  value: {
                    type: 'error.list',
                    request_id: '591a0c2f-78b3-41bb-bfa7-f1fae15107b2',
                    errors: [
                      {
                        code: 'server_error',
                        message:
                          'Request failed due to an internal error. Please reach out to support',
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
          ruleset_id: Type.String(),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          starting_after: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
