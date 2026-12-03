import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AdminReplyTicketRequestSchema,
  ChangeTicketTypeRequestSchema,
  ContactReplyTicketRequestSchema,
  ConversationSchema,
  CreateTicketRequestSchema,
  ErrorSchema,
  JobsSchema,
  IntercomVersionSchema,
  SearchRequestSchema,
  TagSchema,
  TicketSchema,
  TicketDeletedSchema,
  TicketListSchema,
  TicketReplySchema,
  UpdateTicketRequestSchema,
} from '../components'

export const ticketsHandler = new Hono()
  .post(
    '/tickets/:ticket_id/reply',
    describeRoute({
      summary: 'Reply to a ticket',
      operationId: 'replyTicket',
      description:
        'You can reply to a ticket with a message from an admin or on behalf of a contact, or with a note for admins.',
      tags: ['Tickets'],
      responses: {
        '200': {
          description: 'Admin Reply to send Quick Reply Options',
          content: {
            'application/json': {
              examples: {
                'Admin reply': {
                  value: {
                    type: 'ticket_part',
                    id: '155',
                    part_type: 'comment',
                    body: "<p>Thanks for reaching out, we're looking into it!</p>",
                    created_at: 1734537880,
                    updated_at: 1734537880,
                    author: {
                      id: '991267940',
                      type: 'admin',
                      name: 'Ciaran418 Lee',
                      email: 'admin418@email.com',
                    },
                    attachments: [],
                    redacted: false,
                    app_package_code: 'test-integration',
                    translations: {
                      original: 'en',
                      en: "<p>Thanks for reaching out, we're looking into it!</p>",
                      fr: '<p>Merci de nous avoir contactés, nous nous en occupons !</p>',
                    },
                  },
                },
                'Admin note reply': {
                  value: {
                    type: 'ticket_part',
                    id: '156',
                    part_type: 'note',
                    body: '<h2>An Unordered HTML List</h2>\n<ul>\n<li>Coffee</li>\n<li>Tea</li>\n<li>Milk</li>\n</ul>\n<h2>An Ordered HTML List</h2>\n<ol>\n<li>Coffee</li>\n<li>Tea</li>\n<li>Milk</li>\n</ol>',
                    created_at: 1734537884,
                    updated_at: 1734537884,
                    author: {
                      id: '991267943',
                      type: 'admin',
                      name: 'Ciaran419 Lee',
                      email: 'admin419@email.com',
                    },
                    attachments: [],
                    redacted: false,
                    app_package_code: 'test-integration',
                  },
                },
                'Admin quick_reply reply': {
                  value: {
                    type: 'ticket_part',
                    id: '158',
                    part_type: 'quick_reply',
                    created_at: 1734537890,
                    updated_at: 1734537890,
                    author: {
                      id: '991267948',
                      type: 'admin',
                      name: 'Ciaran423 Lee',
                      email: 'admin423@email.com',
                    },
                    attachments: [],
                    redacted: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TicketReplySchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'User reply': {
                  value: {
                    type: 'error.list',
                    request_id: '603ce1da-f2bf-4641-a1ee-d1f13ebf9172',
                    errors: [
                      {
                        code: 'parameter_mismatch',
                        message: 'User replies are not allowed on Backoffice tickets',
                      },
                    ],
                  },
                },
                'Admin comment on a back-office ticket': {
                  value: {
                    type: 'error.list',
                    request_id: '7a1c9f02-5d3e-4b8a-9c21-6f0d84e5b713',
                    errors: [
                      {
                        code: 'parameter_mismatch',
                        message:
                          "Comments are not allowed on Backoffice tickets not shared with user. Use message_type 'note' instead, or share the ticket with the customer",
                      },
                    ],
                  },
                },
                'Admin comment on a tracker ticket': {
                  value: {
                    type: 'error.list',
                    request_id: 'c4e2a980-31bf-4d76-8a05-2e9cb17f4d6a',
                    errors: [
                      {
                        code: 'parameter_mismatch',
                        message:
                          "Comments are not allowed on Tracker tickets. Use message_type 'note' instead",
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
                    request_id: 'ed4305b3-4364-4fab-9f8d-e07e9a8190ab',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: '24561472-06a4-41b2-aca2-97b3ccd9ca19',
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
          ticket_id: Schema.String.annotate({
            description:
              'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
            jsonSchemaExamples: ['123'],
          }),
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
        Schema.Union([ContactReplyTicketRequestSchema, AdminReplyTicketRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/tags',
    describeRoute({
      summary: 'Add tag to a ticket',
      tags: ['Tags', 'Tickets'],
      operationId: 'attachTagToTicket',
      description:
        'You can tag a specific ticket. This will return a tag object for the tag that was added to the ticket.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'tag',
                    id: '121',
                    name: 'Manual tag',
                    applied_at: 1663597223,
                    applied_by: { type: 'admin', id: '456' },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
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
                    request_id: '2bed74fe-1b04-4c07-8813-02c700e8dcad',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Ticket not found',
          content: {
            'application/json': {
              examples: {
                'Ticket not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'b44cff1d-c6f8-4d60-ab6f-33522cd739d8',
                    errors: [{ code: 'ticket_not_found', message: 'Ticket not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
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
            description: 'The unique identifier for the tag which is given by Intercom',
            jsonSchemaExamples: ['7522907'],
          }),
          admin_id: Schema.String.annotate({
            description: 'The unique identifier for the admin which is given by Intercom.',
            jsonSchemaExamples: ['780'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id/tags/:tag_id',
    describeRoute({
      summary: 'Remove tag from a ticket',
      tags: ['Tags', 'Tickets'],
      operationId: 'detachTagFromTicket',
      description:
        'You can remove tag from a specific ticket. This will return a tag object for the tag that was removed from the ticket.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'tag',
                    id: '124',
                    name: 'Manual tag',
                    applied_at: 1663597223,
                    applied_by: { type: 'admin', id: '456' },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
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
                    request_id: '2e87c98e-4ffc-407e-b7bc-065d4d456ea7',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Tag not found',
          content: {
            'application/json': {
              examples: {
                'Ticket not found': {
                  value: {
                    type: 'error.list',
                    request_id: '734019dc-1d61-4fad-a86e-e3fb06244c4d',
                    errors: [{ code: 'ticket_not_found', message: 'Ticket not found' }],
                  },
                },
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3658b9a-3562-48a7-8afe-362284632d67',
                    errors: [{ code: 'tag_not_found', message: 'Tag not found' }],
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
      Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String, tag_id: Schema.String })),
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
          admin_id: Schema.String.annotate({
            description: 'The unique identifier for the admin which is given by Intercom.',
            jsonSchemaExamples: ['123'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/linked_conversations',
    describeRoute({
      summary: 'Link a conversation to a ticket',
      tags: ['Tickets'],
      operationId: 'linkConversationToTicket',
      description:
        'Link a conversation to an existing tracker ticket. The conversation can be\na regular conversation or one that has been converted into a customer ticket.\n\nUse this when related conversations surface after a tracker ticket has\nalready been created. The ticket in the path must be a tracker ticket, and\n`conversation_id` in the body is the conversation (or customer ticket) to\nlink to it. This returns the linked conversation.\n\nA tracker ticket can have up to 2,500 linked conversations; once that\nlimit is reached, further requests return `linked_conversation_limit_exceeded`.\n\nRequires the `write_tickets` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'conversation',
                    id: '204',
                    created_at: 1734537715,
                    updated_at: 1734537740,
                    source: {
                      type: 'conversation',
                      id: '403918350',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>Customer report</p>',
                      author: {
                        type: 'admin',
                        id: '991267645',
                        name: 'Ciaran176 Lee',
                        email: 'admin176@email.com',
                      },
                      attachments: [],
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1261bb69f9f2193bba7', external_id: '70' },
                      ],
                    },
                    open: true,
                    state: 'open',
                    linked_objects: {
                      type: 'list',
                      total_count: 1,
                      has_more: false,
                      data: [{ type: 'ticket', id: '207', category: 'Tracker' }],
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Not a tracker ticket': {
                  value: {
                    type: 'error.list',
                    request_id: '4f2d9c1a-7b3e-4a6c-9d21-8e5f0c2b1a34',
                    errors: [
                      {
                        code: 'invalid_ticket_type',
                        message: 'Only tracker tickets support linking conversations',
                      },
                    ],
                  },
                },
                'Already linked to a tracker': {
                  value: {
                    type: 'error.list',
                    request_id: '5a3e0d2b-8c4f-4b7d-ae32-9f6a1d3c2b45',
                    errors: [
                      {
                        code: 'already_linked_to_tracker',
                        message: 'A conversation can only have one tracker ticket',
                      },
                    ],
                  },
                },
                'Linked conversation limit exceeded': {
                  value: {
                    type: 'error.list',
                    request_id: '6b4f1e3c-9d50-4c8e-bf43-0a7b2e4d3c56',
                    errors: [
                      {
                        code: 'linked_conversation_limit_exceeded',
                        message:
                          'Ticket has reached the maximum number of conversations that can be linked',
                      },
                    ],
                  },
                },
                'Missing conversation_id': {
                  value: {
                    type: 'error.list',
                    request_id: '7c5a2f4d-ae61-4d9f-c054-1b8c3f5e4d67',
                    errors: [
                      { code: 'parameter_not_found', message: 'conversation_id not specified' },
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
                    request_id: 'af8d5c70-d194-40c2-f387-4e1f6c8b7091',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              examples: {
                'Ticket not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8d6b3a5e-bf72-4ea0-d165-2c9d4a6f5e78',
                    errors: [{ code: 'ticket_not_found', message: 'Ticket not found' }],
                  },
                },
                'Conversation not found': {
                  value: {
                    type: 'error.list',
                    request_id: '9e7c4b6f-c083-4fb1-e276-3d0e5b7a6f89',
                    errors: [{ code: 'conversation_not_found', message: 'Conversation not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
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
          conversation_id: Schema.String.annotate({
            description:
              'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
            jsonSchemaExamples: ['204'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id/linked_conversations/:id',
    describeRoute({
      summary: 'Unlink a conversation from a ticket',
      tags: ['Tickets'],
      operationId: 'unlinkConversationFromTicket',
      description:
        'Unlink a conversation (or converted customer ticket) from a tracker ticket\nit is currently linked to. The ticket in the path must be a tracker ticket.\nThis returns the conversation that was unlinked.\n\nRequires the `write_tickets` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'conversation',
                    id: '204',
                    created_at: 1734537715,
                    updated_at: 1734537752,
                    source: {
                      type: 'conversation',
                      id: '403918350',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>Customer report</p>',
                      author: {
                        type: 'admin',
                        id: '991267645',
                        name: 'Ciaran176 Lee',
                        email: 'admin176@email.com',
                      },
                      attachments: [],
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1261bb69f9f2193bba7', external_id: '70' },
                      ],
                    },
                    open: true,
                    state: 'open',
                    linked_objects: { type: 'list', total_count: 0, has_more: false, data: [] },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Not a tracker ticket': {
                  value: {
                    type: 'error.list',
                    request_id: 'b09e6d81-e2a5-41d3-9498-5f2a7d9c8102',
                    errors: [
                      {
                        code: 'invalid_ticket_type',
                        message: 'Only tracker tickets support unlinking conversations',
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
                    request_id: 'e3c19fb4-150d-44a6-a721-8c5daf2f1435',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              examples: {
                'Ticket not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'c1af7e92-f3b6-42e4-8509-6a3b8e0d9213',
                    errors: [{ code: 'ticket_not_found', message: 'Ticket not found' }],
                  },
                },
                'Conversation not linked': {
                  value: {
                    type: 'error.list',
                    request_id: 'd2b08fa3-04c7-43f5-9610-7b4c9f1e0324',
                    errors: [
                      {
                        code: 'conversation_not_found',
                        message: 'Conversation is not linked to this ticket',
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
      Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String, id: Schema.String })),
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
    '/tickets',
    describeRoute({
      summary: 'Create a ticket',
      tags: ['Tickets'],
      description: 'You can create a new ticket.',
      operationId: 'createTicket',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'ticket',
                    id: '626',
                    ticket_id: '33',
                    ticket_attributes: {
                      _default_title_: 'example',
                      _default_description_: 'there is a problem',
                    },
                    ticket_state: {
                      type: 'ticket_state',
                      id: '8481',
                      category: 'submitted',
                      internal_label: 'Submitted',
                      external_label: 'Submitted',
                    },
                    ticket_type: {
                      type: 'ticket_type',
                      id: '88',
                      name: 'my-ticket-type-23',
                      description: 'my ticket type description is awesome.',
                      icon: '🦁',
                      workspace_id: 'this_is_an_id688_that_should_be_at_least_',
                      archived: false,
                      created_at: 1734537943,
                      updated_at: 1734537943,
                      is_internal: false,
                      ticket_type_attributes: {
                        type: 'list',
                        data: [
                          {
                            type: 'ticket_type_attribute',
                            id: '196',
                            workspace_id: 'this_is_an_id688_that_should_be_at_least_',
                            name: '_default_title_',
                            description: 'ola',
                            data_type: 'string',
                            input_options: null,
                            order: 0,
                            required_to_create: true,
                            required_to_create_for_contacts: false,
                            visible_on_create: true,
                            visible_to_contacts: false,
                            default: false,
                            ticket_type_id: 88,
                            archived: false,
                            created_at: 1734537943,
                            updated_at: 1734537943,
                          },
                          {
                            type: 'ticket_type_attribute',
                            id: '197',
                            workspace_id: 'this_is_an_id688_that_should_be_at_least_',
                            name: '_default_description_',
                            description: 'ola',
                            data_type: 'string',
                            input_options: null,
                            order: 0,
                            required_to_create: true,
                            required_to_create_for_contacts: false,
                            visible_on_create: true,
                            visible_to_contacts: false,
                            default: false,
                            ticket_type_id: 88,
                            archived: false,
                            created_at: 1734537943,
                            updated_at: 1734537943,
                          },
                        ],
                      },
                      category: 'Back-office',
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f2d81bb69f9f2193bc54', external_id: '70' },
                      ],
                    },
                    admin_assignee_id: 0,
                    team_assignee_id: 0,
                    created_at: 1734537944,
                    updated_at: 1734537946,
                    ticket_parts: {
                      type: 'ticket_part.list',
                      ticket_parts: [
                        {
                          type: 'ticket_part',
                          id: '175',
                          part_type: 'ticket_state_updated_by_admin',
                          ticket_state: 'submitted',
                          previous_ticket_state: 'submitted',
                          created_at: 1734537945,
                          updated_at: 1734537945,
                          author: {
                            id: '991267999',
                            type: 'bot',
                            name: 'Fin',
                            email: 'operator+this_is_an_id688_that_should_be_at_least_@intercom.io',
                          },
                          attachments: [],
                          redacted: false,
                        },
                      ],
                      total_count: 1,
                    },
                    open: true,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    category: 'Back-office',
                    is_shared: false,
                    channel: 'messenger',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TicketSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Missing ticket_type_id': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2b344b-1521-412f-a1f9-c0ffeea166dd',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message: 'ticket_type_id is a required parameter',
                      },
                    ],
                  },
                },
                'Missing contact': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2b533a-152e-4132-a1fe-c0ffeea2fff6',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'You must pass in a single contact in an array',
                      },
                    ],
                  },
                },
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2b7229-153b-4135-a203-c0ffeea4990f',
                    errors: [{ code: 'parameter_invalid', message: 'User Not Found' }],
                  },
                },
                'Invalid ticket type': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2b9118-1548-4138-a208-c0ffeea63228',
                    errors: [
                      { code: 'parameter_invalid', message: 'Invalid ticket type provided' },
                    ],
                  },
                },
                'Missing required attributes': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2bb007-1555-413b-a20d-c0ffeea7cb41',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Missing required attributes: _default_title_',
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
                    request_id: 'c7bf358f-135e-48d7-8286-a4988a8a1d9b',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Conversation to link not found',
          content: {
            'application/json': {
              examples: {
                'Conversation to link not found': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2bcef6-1562-413e-a212-c0ffeea9645a',
                    errors: [
                      {
                        code: 'conversation_to_link_not_found',
                        message: "Couldn't find Conversation with ID=1234",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Ticket could not be created',
          content: {
            'application/json': {
              examples: {
                'Ticket creation failed': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2bede5-156f-4141-a217-c0ffeeaafd73',
                    errors: [{ code: 'ticket_creation', message: 'Error creating ticket' }],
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
    validator('json', Schema.toStandardSchemaV1(CreateTicketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/enqueue',
    describeRoute({
      summary: 'Enqueue create ticket',
      description:
        "Enqueues ticket creation for asynchronous processing, returning if the job was enqueued successfully to be processed. We attempt to perform a best-effort validation on inputs before tasks are enqueued. If the given parameters are incorrect, we won't enqueue the job.",
      operationId: 'enqueueCreateTicket',
      tags: ['Tickets'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'job',
                    id: '20',
                    status: 'pending',
                    url: 'https://api.intercom.io/jobs/status/20',
                    resource_type: 'ticket',
                    resource_id: null,
                    resource_url: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(JobsSchema)),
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
                    request_id: 'c7bf358f-135e-48d7-8286-a4988a8a1456',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'attributes: Missing required attributes: _default_title_',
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
                    request_id: 'c7bf358f-135e-48d7-8286-a4988a8a1d9b',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Job could not be enqueued',
          content: {
            'application/json': {
              examples: {
                'Enqueue failed': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2c0cd4-157c-4144-a21c-c0ffeeac968c',
                    errors: [
                      { code: 'ticket_creation', message: 'Failed to enqueue ticket creation job' },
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
    validator('json', Schema.toStandardSchemaV1(CreateTicketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tickets/:ticket_id',
    describeRoute({
      summary: 'Retrieve a ticket',
      tags: ['Tickets'],
      operationId: 'getTicket',
      description: 'You can fetch the details of a single ticket.',
      responses: {
        '200': {
          description: 'Ticket found',
          content: {
            'application/json': {
              examples: {
                'Ticket found': {
                  value: {
                    type: 'ticket',
                    id: '631',
                    ticket_id: '38',
                    ticket_attributes: {
                      _default_title_: 'attribute_value',
                      _default_description_: null,
                    },
                    ticket_state: {
                      type: 'ticket_state',
                      id: '8537',
                      category: 'submitted',
                      internal_label: 'Submitted',
                      external_label: 'Submitted',
                    },
                    ticket_type: {
                      type: 'ticket_type',
                      id: '95',
                      name: 'my-ticket-type-30',
                      description: 'my ticket type description is awesome.',
                      icon: '🦁',
                      workspace_id: 'this_is_an_id702_that_should_be_at_least_',
                      archived: false,
                      created_at: 1734537973,
                      updated_at: 1734537973,
                      is_internal: false,
                      ticket_type_attributes: {
                        type: 'list',
                        data: [
                          {
                            type: 'ticket_type_attribute',
                            id: '210',
                            workspace_id: 'this_is_an_id702_that_should_be_at_least_',
                            name: '_default_title_',
                            description: 'ola',
                            data_type: 'string',
                            input_options: null,
                            order: 0,
                            required_to_create: true,
                            required_to_create_for_contacts: false,
                            visible_on_create: true,
                            visible_to_contacts: false,
                            default: false,
                            ticket_type_id: 95,
                            archived: false,
                            created_at: 1734537973,
                            updated_at: 1734537973,
                          },
                          {
                            type: 'ticket_type_attribute',
                            id: '211',
                            workspace_id: 'this_is_an_id702_that_should_be_at_least_',
                            name: '_default_description_',
                            description: 'ola',
                            data_type: 'string',
                            input_options: null,
                            order: 0,
                            required_to_create: true,
                            required_to_create_for_contacts: false,
                            visible_on_create: true,
                            visible_to_contacts: false,
                            default: false,
                            ticket_type_id: 95,
                            archived: false,
                            created_at: 1734537973,
                            updated_at: 1734537973,
                          },
                        ],
                      },
                      category: 'Back-office',
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        {
                          type: 'contact',
                          id: '6762f2f61bb69f9f2193bc59',
                          external_id: 'b16afa36-2637-4880-adee-a46d145bc27f',
                        },
                      ],
                    },
                    admin_assignee_id: 0,
                    team_assignee_id: 0,
                    created_at: 1734537974,
                    updated_at: 1734537976,
                    ticket_parts: {
                      type: 'ticket_part.list',
                      ticket_parts: [
                        {
                          type: 'ticket_part',
                          id: '185',
                          part_type: 'ticket_state_updated_by_admin',
                          ticket_state: 'submitted',
                          previous_ticket_state: 'submitted',
                          created_at: 1734537975,
                          updated_at: 1734537975,
                          author: {
                            id: '991268047',
                            type: 'admin',
                            name: 'Ciaran509 Lee',
                            email: 'admin509@email.com',
                          },
                          attachments: [],
                          redacted: false,
                          app_package_code: 'test-integration',
                        },
                      ],
                      total_count: 1,
                    },
                    open: true,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    category: 'Back-office',
                    is_shared: false,
                    channel: 'messenger',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TicketSchema)),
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
                    request_id: 'd719ad4f-5ae2-492f-88d6-98ba0a9ab6cc',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Ticket not found',
          content: {
            'application/json': {
              examples: {
                'Ticket not found': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2ca77f-15bd-4153-a235-c0ffeeb49409',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tickets/:ticket_id',
    describeRoute({
      summary: 'Update a ticket',
      tags: ['Tickets'],
      operationId: 'updateTicket',
      description: 'You can update a ticket.',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'ticket',
                    id: '627',
                    ticket_id: '34',
                    ticket_attributes: {
                      _default_title_: 'example',
                      _default_description_: 'there is a problem',
                    },
                    ticket_state: {
                      type: 'ticket_state',
                      id: '8498',
                      category: 'in_progress',
                      internal_label: 'In progress',
                      external_label: 'In progress',
                    },
                    ticket_type: {
                      type: 'ticket_type',
                      id: '90',
                      name: 'my-ticket-type-25',
                      description: 'my ticket type description is awesome.',
                      icon: '🦁',
                      workspace_id: 'this_is_an_id692_that_should_be_at_least_',
                      archived: false,
                      created_at: 1734537948,
                      updated_at: 1734537948,
                      is_internal: false,
                      ticket_type_attributes: {
                        type: 'list',
                        data: [
                          {
                            type: 'ticket_type_attribute',
                            id: '200',
                            workspace_id: 'this_is_an_id692_that_should_be_at_least_',
                            name: '_default_title_',
                            description: 'ola',
                            data_type: 'string',
                            input_options: null,
                            order: 0,
                            required_to_create: true,
                            required_to_create_for_contacts: false,
                            visible_on_create: true,
                            visible_to_contacts: false,
                            default: false,
                            ticket_type_id: 90,
                            archived: false,
                            created_at: 1734537949,
                            updated_at: 1734537949,
                          },
                          {
                            type: 'ticket_type_attribute',
                            id: '201',
                            workspace_id: 'this_is_an_id692_that_should_be_at_least_',
                            name: '_default_description_',
                            description: 'ola',
                            data_type: 'string',
                            input_options: null,
                            order: 0,
                            required_to_create: true,
                            required_to_create_for_contacts: false,
                            visible_on_create: true,
                            visible_to_contacts: false,
                            default: false,
                            ticket_type_id: 90,
                            archived: false,
                            created_at: 1734537949,
                            updated_at: 1734537949,
                          },
                        ],
                      },
                      category: 'Back-office',
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        {
                          type: 'contact',
                          id: '6762f2dd1bb69f9f2193bc55',
                          external_id: '8df1fa21-b41d-4621-9229-d6f7a3a590ce',
                        },
                      ],
                    },
                    admin_assignee_id: 991268013,
                    team_assignee_id: 0,
                    created_at: 1734537950,
                    updated_at: 1734537955,
                    ticket_parts: {
                      type: 'ticket_part.list',
                      ticket_parts: [
                        {
                          type: 'ticket_part',
                          id: '176',
                          part_type: 'ticket_state_updated_by_admin',
                          ticket_state: 'submitted',
                          previous_ticket_state: 'submitted',
                          created_at: 1734537951,
                          updated_at: 1734537951,
                          author: {
                            id: '991268011',
                            type: 'admin',
                            name: 'Ciaran477 Lee',
                            email: 'admin477@email.com',
                          },
                          attachments: [],
                          redacted: false,
                        },
                        {
                          type: 'ticket_part',
                          id: '177',
                          part_type: 'ticket_attribute_updated_by_admin',
                          created_at: 1734537953,
                          updated_at: 1734537953,
                          author: {
                            id: '991268012',
                            type: 'bot',
                            name: 'Fin',
                            email: 'operator+this_is_an_id692_that_should_be_at_least_@intercom.io',
                          },
                          attachments: [],
                          redacted: false,
                          updated_attribute_data: {
                            attribute: { type: 'attribute', id: '10', label: 'Photo' },
                            value: { type: 'value', id: [2], label: ['photo.png'] },
                          },
                        },
                        {
                          type: 'ticket_part',
                          id: '178',
                          part_type: 'ticket_attribute_updated_by_admin',
                          created_at: 1734537953,
                          updated_at: 1734537953,
                          author: {
                            id: '991268012',
                            type: 'bot',
                            name: 'Fin',
                            email: 'operator+this_is_an_id692_that_should_be_at_least_@intercom.io',
                          },
                          attachments: [],
                          redacted: false,
                          updated_attribute_data: {
                            attribute: { type: 'attribute', id: '7', label: 'Progress' },
                            value: { type: 'value', id: 'Fast', label: 'Fast' },
                          },
                        },
                        {
                          type: 'ticket_part',
                          id: '179',
                          part_type: 'ticket_state_updated_by_admin',
                          ticket_state: 'in_progress',
                          previous_ticket_state: 'submitted',
                          created_at: 1734537954,
                          updated_at: 1734537954,
                          author: {
                            id: '991268012',
                            type: 'bot',
                            name: 'Fin',
                            email: 'operator+this_is_an_id692_that_should_be_at_least_@intercom.io',
                          },
                          attachments: [],
                          redacted: false,
                          app_package_code: 'test-integration',
                        },
                        {
                          type: 'ticket_part',
                          id: '180',
                          part_type: 'assignment',
                          created_at: 1734537954,
                          updated_at: 1734537954,
                          assigned_to: { type: 'admin', id: '991268013' },
                          author: {
                            id: '991268011',
                            type: 'admin',
                            name: 'Ciaran477 Lee',
                            email: 'admin477@email.com',
                          },
                          attachments: [],
                          redacted: false,
                        },
                        {
                          type: 'ticket_part',
                          id: '181',
                          part_type: 'snoozed',
                          created_at: 1734537955,
                          updated_at: 1734537955,
                          author: {
                            id: '991268012',
                            type: 'bot',
                            name: 'Fin',
                            email: 'operator+this_is_an_id692_that_should_be_at_least_@intercom.io',
                          },
                          attachments: [],
                          redacted: false,
                        },
                      ],
                      total_count: 6,
                    },
                    open: true,
                    snoozed_until: 1734627600,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    category: 'Back-office',
                    is_shared: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TicketSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Ticket state id is not valid or is not associated with the ticket type.': {
                  value: {
                    type: 'error.list',
                    request_id: '28b71de1-b451-433a-a08c-845f2b1736b6',
                    errors: [
                      {
                        code: 'ticket_state_id_invalid',
                        message:
                          'Ticket state id is not valid or is not associated with the ticket type',
                      },
                    ],
                  },
                },
                'Ticket cannot be unshared': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2c4ab2-1596-414a-a226-c0ffeeafc8be',
                    errors: [{ code: 'parameter_invalid', message: 'Tickets cannot be unshared' }],
                  },
                },
                'Ticket cannot be shared': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2c69a1-15a3-414d-a22b-c0ffeeb161d7',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Ticket cannot be shared. Tracker tickets cannot be shared and Customer tickets are shared by default. Back-Office tickets can only be shared if they are linked to a conversation and that conversation does not have any other shared linked tickets',
                      },
                    ],
                  },
                },
              },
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
                    request_id: '17db783e-1e43-41c9-b4db-0c05da78a909',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Ticket, admin or assignee not found',
          content: {
            'application/json': {
              examples: {
                'Admin not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'f9757add-b48a-4519-a6e0-04b2ef9c8c6c',
                    errors: [{ code: 'admin_not_found', message: 'Admin not found' }],
                  },
                },
                'Assignee not found': {
                  value: {
                    type: 'error.list',
                    request_id: '39cf6495-768c-450c-a2c4-c9c3c4ea2e01',
                    errors: [{ code: 'assignee_not_found', message: 'Assignee not found' }],
                  },
                },
                'Ticket not found': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2c2bc3-1589-4147-a221-c0ffeeae2fa5',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Conversation already assigned to the assignee',
          content: {
            'application/json': {
              examples: {
                'Already assigned': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2c8890-15b0-4150-a230-c0ffeeb2faf0',
                    errors: [
                      {
                        code: 'conversation_already_assigned_to_assignee',
                        message: 'The conversation is already assigned to the specified assignee',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateTicketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id',
    describeRoute({
      summary: 'Delete a ticket',
      tags: ['Tickets'],
      operationId: 'deleteTicket',
      description:
        '{% admonition type="warning" name="Irreversible operation" %}\nDeleting a ticket is permanent and cannot be reversed.\n{% /admonition %}\n\nDeleting a ticket permanently removes it from the inbox. All sensitive data is deleted, including admin and user replies, ticket attributes, uploads, and related content. The ticket will still appear in reporting, though some data may be incomplete due to the deletion.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: { successful: { value: { id: '632', object: 'ticket', deleted: true } } },
              schema: resolver(Schema.toStandardSchemaV1(TicketDeletedSchema)),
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
                    request_id: '50348131-55cd-4ca1-a65f-de093b232adb',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
                    request_id: '7a80b950-b392-499f-85db-ea7c6c424d37',
                    errors: [
                      { code: 'api_plan_restricted', message: 'Active subscription needed.' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Ticket not found',
          content: {
            'application/json': {
              examples: {
                'Ticket not found': {
                  value: {
                    type: 'error.list',
                    request_id: '34a070f1-122e-42dc-a94e-9b86768df26c',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Back-office ticket linked to a conversation',
          content: {
            'application/json': {
              examples: {
                'Linked to a conversation': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2cc66e-15ca-4156-a23a-c0ffeeb62d22',
                    errors: [
                      {
                        code: 'back_office_ticket_delete_exception',
                        message:
                          'Cannot delete back-office ticket with a linked conversation, delete conversation instead',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/change_type',
    describeRoute({
      summary: 'Change ticket type',
      tags: ['Tickets'],
      operationId: 'changeTicketType',
      description:
        'You can change the type of a ticket. The new ticket type must be in the same category as the current type. Attributes matching by name and type are automatically transferred from the old type; values provided in ticket_attributes override transferred values.',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'ticket',
                    id: '494',
                    ticket_id: '53',
                    ticket_attributes: {
                      _default_title_: 'example',
                      _default_description_: 'having a problem',
                    },
                    ticket_state: {
                      type: 'ticket_state',
                      id: '8481',
                      category: 'submitted',
                      internal_label: 'Submitted',
                      external_label: 'Submitted',
                    },
                    ticket_type: {
                      type: 'ticket_type',
                      id: '1234',
                      name: 'my-new-ticket-type',
                      description: 'my ticket type description is awesome.',
                      icon: '🦁',
                      workspace_id: 'this_is_an_id664_that_should_be_at_least_',
                      archived: false,
                      created_at: 1719493065,
                      updated_at: 1719493065,
                      is_internal: false,
                      ticket_type_attributes: { type: 'list', data: [] },
                      category: 'Back-office',
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '667d61c88a68186f43bafe93', external_id: '71' },
                      ],
                    },
                    admin_assignee_id: 0,
                    team_assignee_id: 0,
                    created_at: 1719493065,
                    updated_at: 1719493068,
                    ticket_parts: {
                      type: 'ticket_part.list',
                      ticket_parts: [
                        {
                          type: 'ticket_part',
                          id: '136',
                          part_type: 'ticket_state_updated_by_admin',
                          ticket_state: 'submitted',
                          previous_ticket_state: 'submitted',
                          created_at: 1719493065,
                          updated_at: 1719493065,
                          author: {
                            id: '991267920',
                            type: 'bot',
                            name: 'Operator',
                            email: 'operator+this_is_an_id664_that_should_be_at_least_@intercom.io',
                          },
                          attachments: [],
                          redacted: false,
                        },
                      ],
                      total_count: 1,
                    },
                    open: true,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    category: 'Back-office',
                    is_shared: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TicketSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Missing ticket_type_id': {
                  value: {
                    type: 'error.list',
                    request_id: 'a35b00e4-97b2-4b5d-a6f9-e82c4d8f7e12',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message: 'ticket_type_id is a required parameter',
                      },
                    ],
                  },
                },
                'Missing ticket_state_id': {
                  value: {
                    type: 'error.list',
                    request_id: 'b46c11f5-08c3-5c6e-b7a3-f93d5e8f9f23',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message: 'ticket_state_id is a required parameter',
                      },
                    ],
                  },
                },
                'Same ticket type': {
                  value: {
                    type: 'error.list',
                    request_id: 'f90a55j9-42g7-9g0i-f1e7-jd7h9i2j3j67',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Cannot change to the same ticket type',
                      },
                    ],
                  },
                },
                'Ticket state not in new ticket type': {
                  value: {
                    type: 'error.list',
                    request_id: 'g01b66k0-53h8-0h1j-g2f8-ke8i0j3k4k78',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "Ticket custom state doesn't belong to the new ticket type",
                      },
                    ],
                  },
                },
                'Unknown ticket attribute': {
                  value: {
                    type: 'error.list',
                    request_id: 'h12c77l1-64i9-1i2k-h3g9-lf9j1k4l5l89',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Extra attributes provided that are not found on ticket type: Priority',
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
                    request_id: 'c57d22g6-19d4-6d7f-c8b4-ga4e6f9g0g34',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Ticket not found',
          content: {
            'application/json': {
              examples: {
                'Ticket not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'e79f44i8-31f6-8f9h-e0d6-ic6g8h1i2i56',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeTicketTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/search',
    describeRoute({
      summary: 'Search tickets',
      operationId: 'searchTickets',
      tags: ['Tickets'],
      description:
        'You can search for multiple tickets by the value of their attributes in order to fetch exactly which ones you want.\n\nTo search for tickets, you send a `POST` request to `https://api.intercom.io/tickets/search`.\n\nThis will accept a query object in the body which will define your filters.\n{% admonition type="warning" name="Optimizing search queries" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `20` results per page and maximum is `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiples there can be:\n- There\'s a limit of max 2 nested filters\n- There\'s a limit of max 15 filters for each AND or OR group\n\n### Accepted Fields\n\nMost keys listed as part of the Ticket model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foobar"`).\nFields not in the table below, such as `source.body`, are rejected with a `400` error.\n\n| Field                                     | Type                                                                                     |\n| :---------------------------------------- | :--------------------------------------------------------------------------------------- |\n| id                                        | Integer                                                                                  |\n| created_at                                | Date (UNIX timestamp)                                                                    |\n| updated_at                                | Date (UNIX timestamp)                                                                    |\n| title                           | String                                                                                   |\n| description                     | String                                                                                   |\n| category                                  | String                                                                                   |\n| ticket_type_id                            | Integer                                                                                  |\n| contact_ids                               | String                                                                                   |\n| admin_assignee_id                         | Integer                                                                                  |\n| team_assignee_id                          | Integer                                                                                  |\n| open                                      | Boolean                                                                                  |\n| state                                     | String                                                                                   |\n| snoozed_until                             | Date (UNIX timestamp)                                                                    |\n| ticket_attribute.{id}                     | String or Boolean or Date (UNIX timestamp) or Float or Integer                           |\n\n{% admonition type="info" name="Searching by Category" %}\nWhen searching for tickets by the **`category`** field, specific terms must be used instead of the category names:\n* For **Customer** category tickets, use the term `request`.\n* For **Back-office** category tickets, use the term `task`.\n* For **Tracker** category tickets, use the term `tracker`.\n{% /admonition %}\n\n### Sorting\n\nYou can sort the results with a `sort` object, for example `{"field": "created_at", "order": "ascending"}`. `field` must be one of the fields in the table above, other than `ticket_attribute.{id}`, `title` and `description`. `order` is `ascending` or `descending`. Without `sort`, results are sorted by `updated_at`, newest first.\n\n### Accepted Operators\n\n{% admonition type="info" name="Searching based on `created_at`" %}\n  You may use the `<=` or `>=` operators to search by `created_at`.\n{% /admonition %}\n\nThe table below shows the operators you can use to define how you want to search for the value.  The operator should be put in as a string (`"="`). The operator has to be compatible with the field\'s type  (eg. you cannot search with `>` for a given string value as it\'s only compatible for integer\'s and dates).\n\n| Operator | Valid Types                    | Description                                                  |\n| :------- | :----------------------------- | :----------------------------------------------------------- |\n| =        | All                            | Equals                                                       |\n| !=       | All                            | Doesn\'t Equal                                                |\n| IN       | All                            | In  Shortcut for `OR` queries  Values most be in Array       |\n| NIN      | All                            | Not In  Shortcut for `OR !` queries  Values must be in Array |\n| >        | Integer  Date (UNIX Timestamp) | Greater (or equal) than                                      |\n| <       | Integer  Date (UNIX Timestamp) | Lower (or equal) than                                        |\n| ~        | String                         | Contains                                                     |\n| !~       | String                         | Doesn\'t Contain                                              |\n| ^        | String                         | Starts With                                                  |\n| $        | String                         | Ends With                                                    |\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'ticket.list',
                    pages: { type: 'pages', page: 1, per_page: 5, total_pages: 1 },
                    total_count: 1,
                    tickets: [
                      {
                        type: 'ticket',
                        id: '633',
                        ticket_id: '40',
                        ticket_attributes: {
                          _default_title_: 'attribute_value',
                          _default_description_: null,
                        },
                        ticket_state: {
                          type: 'ticket_state',
                          id: '8577',
                          category: 'submitted',
                          internal_label: 'Submitted',
                          external_label: 'Submitted',
                        },
                        ticket_type: {
                          type: 'ticket_type',
                          id: '100',
                          name: 'my-ticket-type-35',
                          description: 'my ticket type description is awesome.',
                          icon: '🦁',
                          workspace_id: 'this_is_an_id712_that_should_be_at_least_',
                          archived: false,
                          created_at: 1734537989,
                          updated_at: 1734537989,
                          is_internal: false,
                          ticket_type_attributes: {
                            type: 'list',
                            data: [
                              {
                                type: 'ticket_type_attribute',
                                id: '220',
                                workspace_id: 'this_is_an_id712_that_should_be_at_least_',
                                name: '_default_title_',
                                description: 'ola',
                                data_type: 'string',
                                input_options: null,
                                order: 0,
                                required_to_create: true,
                                required_to_create_for_contacts: false,
                                visible_on_create: true,
                                visible_to_contacts: false,
                                default: false,
                                ticket_type_id: 100,
                                archived: false,
                                created_at: 1734537989,
                                updated_at: 1734537989,
                              },
                              {
                                type: 'ticket_type_attribute',
                                id: '221',
                                workspace_id: 'this_is_an_id712_that_should_be_at_least_',
                                name: '_default_description_',
                                description: 'ola',
                                data_type: 'string',
                                input_options: null,
                                order: 0,
                                required_to_create: true,
                                required_to_create_for_contacts: false,
                                visible_on_create: true,
                                visible_to_contacts: false,
                                default: false,
                                ticket_type_id: 100,
                                archived: false,
                                created_at: 1734537989,
                                updated_at: 1734537989,
                              },
                            ],
                          },
                          category: 'Back-office',
                        },
                        contacts: {
                          type: 'contact.list',
                          contacts: [
                            {
                              type: 'contact',
                              id: '6762f3061bb69f9f2193bc5b',
                              external_id: '9b913927-c084-4391-b1db-098341b5ffe3',
                            },
                          ],
                        },
                        admin_assignee_id: 0,
                        team_assignee_id: 0,
                        created_at: 1734537990,
                        updated_at: 1734537992,
                        ticket_parts: {
                          type: 'ticket_part.list',
                          ticket_parts: [
                            {
                              type: 'ticket_part',
                              id: '188',
                              part_type: 'ticket_state_updated_by_admin',
                              ticket_state: 'submitted',
                              previous_ticket_state: 'submitted',
                              created_at: 1734537991,
                              updated_at: 1734537991,
                              author: {
                                id: '991268079',
                                type: 'admin',
                                name: 'Ciaran539 Lee',
                                email: 'admin539@email.com',
                              },
                              attachments: [],
                              redacted: false,
                            },
                          ],
                          total_count: 1,
                        },
                        open: true,
                        linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                        category: 'Back-office',
                        is_shared: false,
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TicketListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Invalid query': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2ce55d-15d7-4159-a23f-c0ffeeb7c63b',
                    errors: [
                      {
                        code: 'invalid_query',
                        message:
                          "Invalid query. Ensure 'field', 'operator', 'value' are present for simple queries. Ensure 'operator' and 'value' for composite queries. Ensure query is a JSON object.",
                      },
                    ],
                  },
                },
                'Invalid field': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2d044c-15e4-415c-a244-c0ffeeb95f54',
                    errors: [
                      { code: 'invalid_field', message: 'source.body is not a valid field' },
                    ],
                  },
                },
                'Invalid operator': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2d233b-15f1-415f-a249-c0ffeebaf86d',
                    errors: [{ code: 'invalid_operator', message: '== is not a valid operator' }],
                  },
                },
                'Invalid per_page': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2d422a-15fe-4162-a24e-c0ffeebc9186',
                    errors: [
                      {
                        code: 'invalid_per_page',
                        message: 'per_page must be an integer between 0 and 150',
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
    validator('json', Schema.toStandardSchemaV1(SearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
