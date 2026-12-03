import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AssignConversationRequestSchema,
  AttachContactToConversationRequestSchema,
  ConversationParticipantsResponseSchema,
  CloseConversationRequestSchema,
  ConversationSchema,
  ConversationDeletedSchema,
  CreateConversationStreamTokenRequestSchema,
  ConversationStreamTokenSchema,
  DeletedConversationListSchema,
  ConversationListSchema,
  RateConversationRequestSchema,
  RatedConversationSchema,
  ConvertConversationToTicketRequestSchema,
  CreateConversationRequestSchema,
  ConversationAttributeSchema,
  ConversationAttributeListSchema,
  CreateConversationAttributeOptionRequestSchema,
  UpdateConversationAttributeOptionRequestSchema,
  CreateConversationAttributeRequestSchema,
  UpdateConversationAttributeRequestSchema,
  DetachContactFromConversationRequestSchema,
  ErrorSchema,
  HandlingEventListSchema,
  HitlEventListSchema,
  SideConversationListSchema,
  IntercomVersionSchema,
  MergeConversationsRequestSchema,
  MessageSchema,
  OpenConversationRequestSchema,
  RedactConversationRequestSchema,
  ReplyConversationRequestSchema,
  SearchRequestSchema,
  SnoozeConversationRequestSchema,
  TagSchema,
  TicketSchema,
  UpdateConversationRequestSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/:conversation_id/tags',
    describeRoute({
      summary: 'Add tag to a conversation',
      tags: ['Tags', 'Conversations'],
      operationId: 'attachTagToConversation',
      description:
        'You can tag a specific conversation. This will return a tag object for the tag that was added to the conversation.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'tag',
                    id: '86',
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
                    request_id: '617bb25d-4dea-4a68-ae74-2fb8f4e87b39',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': {
              examples: {
                'Conversation not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'c6e8c74f-a354-4dfd-a5be-6061d2d26341',
                    errors: [{ code: 'not_found', message: 'Conversation not found' }],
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
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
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
    '/conversations/:conversation_id/tags/:tag_id',
    describeRoute({
      summary: 'Remove tag from a conversation',
      tags: ['Tags', 'Conversations'],
      operationId: 'detachTagFromConversation',
      description:
        'You can remove tag from a specific conversation. This will return a tag object for the tag that was removed from the conversation.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'tag',
                    id: '89',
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
                    request_id: 'df73b7b4-2352-44fd-8d14-4ea8536ad138',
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
                'Conversation not found': {
                  value: {
                    type: 'error.list',
                    request_id: '84db22c5-0fef-465a-a909-2643d8a22c69',
                    errors: [{ code: 'not_found', message: 'Conversation not found' }],
                  },
                },
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: '1fe3e9ec-6a5b-4abc-b51c-a515f77d9577',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, tag_id: Schema.String }),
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
          admin_id: Schema.String.annotate({
            description: 'The unique identifier for the admin which is given by Intercom.',
            jsonSchemaExamples: ['123'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations',
    describeRoute({
      summary: 'List all conversations',
      tags: ['Conversations'],
      operationId: 'listConversations',
      description:
        'You can fetch a list of all conversations.\n\nYou can optionally request the result page size and the cursor to start after to fetch the result.\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `20` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param.\n{% /admonition %}\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'conversation.list',
                    pages: { type: 'pages', page: 1, per_page: 20, total_pages: 1 },
                    total_count: 1,
                    conversations: [
                      {
                        type: 'conversation',
                        id: '471',
                        created_at: 1734537460,
                        updated_at: 1734537460,
                        waiting_since: null,
                        snoozed_until: null,
                        source: {
                          type: 'conversation',
                          id: '403918320',
                          delivered_as: 'admin_initiated',
                          subject: '',
                          body: '<p>this is the message body</p>',
                          author: {
                            type: 'admin',
                            id: '991267628',
                            name: 'Ciaran166 Lee',
                            email: 'admin166@email.com',
                          },
                          attachments: [],
                          url: null,
                          redacted: false,
                        },
                        contacts: {
                          type: 'contact.list',
                          contacts: [
                            { type: 'contact', id: '6762f0f31bb69f9f2193bb8b', external_id: '70' },
                          ],
                        },
                        first_contact_reply: null,
                        admin_assignee_id: 991267715,
                        team_assignee_id: 5017691,
                        open: false,
                        state: 'closed',
                        read: false,
                        tags: { type: 'tag.list', tags: [] },
                        priority: 'none',
                        sla_applied: null,
                        statistics: null,
                        conversation_rating: null,
                        teammates: null,
                        title: null,
                        custom_attributes: {},
                        topics: {},
                        ticket: null,
                        linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                        ai_agent: null,
                        ai_agent_participated: false,
                        sales_agent_participated: false,
                        sales_agent: null,
                        company: null,
                        external_references: [],
                        channel: { initial: 'messenger', current: 'messenger' },
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationListSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              examples: {
                'Invalid per_page': {
                  value: {
                    type: 'error.list',
                    request_id: '3b6e9d52-7a04-4c81-b5f3-0d8a2e4c1f69',
                    errors: [
                      {
                        code: 'invalid_per_page',
                        message: 'per_page must be an integer between 0 and 150',
                      },
                    ],
                  },
                },
                'Invalid starting_after': {
                  value: {
                    type: 'error.list',
                    request_id: 'c9a5e130-6d72-4f48-8b0e-2a7c4d1f5b83',
                    errors: [
                      {
                        code: 'client_error',
                        message:
                          'Invalid starting_after param. Please try again using a starting_after value from a paginated response',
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
                    request_id: 'b14d75ab-7d26-4191-b33f-77ca0a4d4ede',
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
                    request_id: '591a0c2f-78b3-41bb-bfa7-f1fae15107b9',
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
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(150))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          starting_after: Schema.optionalKey(Schema.String),
          include_monitors: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          include_scorecards: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
    '/conversations',
    describeRoute({
      summary: 'Creates a conversation',
      tags: ['Conversations'],
      operationId: 'createConversation',
      description:
        'You can create a conversation that has been initiated by a contact (ie. user or lead).\nThe conversation can be an in-app message only.\n\n{% admonition type="info" name="Sending for visitors" %}\nYou can also send a message from a visitor by specifying their `id` value in the `from` field, along with a `type` field value of `lead`.\nThis visitor will be automatically converted to a contact with a lead role once the conversation is created.\n{% /admonition %}\n\nThis will return the Message model that has been created.\n\n',
      responses: {
        '200': {
          description: 'conversation created',
          content: {
            'application/json': {
              examples: {
                'conversation created': {
                  value: {
                    type: 'user_message',
                    id: '403918330',
                    created_at: 1734537501,
                    body: 'Hello there',
                    message_type: 'inapp',
                    conversation_id: '499',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(MessageSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              examples: {
                'Sender missing': {
                  value: {
                    type: 'error.list',
                    request_id: '2a9c6e13-5d70-4b84-8f21-6c3e0a7d9b58',
                    errors: [{ code: 'data_invalid', message: "Field 'from' must be an object" }],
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
                    request_id: '68e42c33-8220-48ea-906f-75584c3ec440',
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
                    request_id: 'dcf1b373-3e66-4026-a987-98c16f00a908',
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
          description: 'Contact Not Found',
          content: {
            'application/json': {
              examples: {
                'Contact Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: 'd7eb553e-74ae-4341-820b-5d38a94d4a99',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              examples: {
                'Message too long': {
                  value: {
                    type: 'error.list',
                    request_id: 'f0b4d728-1e63-4a95-b7c0-8d2a5e9c3f16',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Message is too long. Maximum length is 300000',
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
    validator('json', Schema.toStandardSchemaV1(CreateConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id',
    describeRoute({
      summary: 'Retrieve a conversation',
      tags: ['Conversations'],
      operationId: 'retrieveConversation',
      description:
        '\nYou can fetch the details of a single conversation.\n\nThis will return a single Conversation model with all its conversation parts.\n\n{% admonition type="warning" name="Hard limit of 500 parts" %}\nThe maximum number of conversation parts that can be returned via the API is 500. If you have more than that we will return the 500 most recent conversation parts.\n{% /admonition %}\n\nFor AI agent conversation metadata, please note that you need to have the agent enabled in your workspace, which is a [paid feature](https://www.intercom.com/help/en/articles/8205718-fin-resolutions#h_97f8c2e671).\n',
      responses: {
        '200': {
          description: 'conversation found',
          content: {
            'application/json': {
              examples: {
                'conversation found': {
                  value: {
                    type: 'conversation',
                    id: '503',
                    created_at: 1734537511,
                    updated_at: 1734537511,
                    waiting_since: null,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918334',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267645',
                        name: 'Ciaran176 Lee',
                        email: 'admin176@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1261bb69f9f2193bba7', external_id: '70' },
                      ],
                    },
                    first_contact_reply: null,
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: false,
                    state: 'closed',
                    read: false,
                    tags: {
                      type: 'tag.list',
                      tags: [
                        {
                          type: 'tag',
                          id: '123456',
                          name: 'Test tag',
                          applied_at: 1663597223,
                          applied_by: { type: 'contact', id: '1a2b3c' },
                        },
                      ],
                    },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: {},
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '1',
                          part_type: 'comment',
                          body: '<p>Okay!</p>',
                          created_at: 1663597223,
                          updated_at: 1663597260,
                          notified_at: 1663597260,
                          assigned_to: null,
                          author: {
                            type: 'admin',
                            id: '274',
                            name: 'Operator',
                            email: 'operator+abcd1234@intercom.io',
                          },
                          attachments: [],
                          external_id: 'abcd1234',
                          redacted: false,
                          email_message_metadata: null,
                          state: 'open',
                          tags: [{ type: 'tag', id: '123456', name: 'Test tag' }],
                          event_details: null,
                          app_package_code: null,
                          translations: { original: 'en', en: '<p>Okay!</p>', es: '<p>¡Vale!</p>' },
                        },
                        {
                          type: 'conversation_part',
                          id: '2',
                          part_type: 'custom_action_started',
                          body: null,
                          created_at: 1740141842,
                          updated_at: 1740141842,
                          notified_at: 1740141842,
                          assigned_to: null,
                          author: {
                            type: 'admin',
                            id: '274',
                            name: 'Jamie Oliver',
                            email: 'jamie+abcd1234@intercom.io',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          email_message_metadata: null,
                          state: 'open',
                          tags: [],
                          event_details: { action: { name: 'Jira Create Issue' } },
                          app_package_code: 'test-integration',
                        },
                        {
                          type: 'conversation_part',
                          id: '3',
                          part_type: 'conversation_attribute_updated_by_admin',
                          body: null,
                          created_at: 1740141851,
                          updated_at: 1740141851,
                          notified_at: 1740141851,
                          assigned_to: null,
                          author: {
                            type: 'bot',
                            id: '278',
                            name: 'Fin',
                            email: 'operator+abcd1234@intercom.io',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          email_message_metadata: null,
                          state: 'open',
                          tags: [],
                          event_details: {
                            attribute: { name: 'jira_issue_key' },
                            value: { name: 'PROJ-007' },
                          },
                          app_package_code: null,
                        },
                        {
                          type: 'conversation_part',
                          id: '4',
                          part_type: 'custom_action_finished',
                          body: null,
                          created_at: 1740141857,
                          updated_at: 1740141857,
                          notified_at: 1740141857,
                          assigned_to: null,
                          author: {
                            type: 'admin',
                            id: '274',
                            name: 'Jamie Oliver',
                            email: 'jamie+abcd1234@intercom.io',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          email_message_metadata: null,
                          state: 'closed',
                          tags: [],
                          event_details: {
                            action: { name: 'Jira Create Issue', result: 'success' },
                          },
                          app_package_code: null,
                        },
                      ],
                      total_count: 4,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationSchema)),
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
                    request_id: '1350c241-0f22-48ca-bab9-169080340870',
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
                    request_id: '8b3deed3-fd8b-43d6-b6a8-428c9e17aabb',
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
          description: 'Not found',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8c288c4f-b699-4209-9de4-064398f02785',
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
          conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_as: Schema.optionalKey(Schema.String),
          include_translations: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_email_history: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          parts_created_after: Schema.optionalKey(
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
          parts_created_before: Schema.optionalKey(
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
          include_monitors: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          include_scorecards: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
    '/conversations/:conversation_id',
    describeRoute({
      summary: 'Update a conversation',
      tags: ['Conversations', 'Custom Object Instances'],
      operationId: 'updateConversation',
      description:
        '\nYou can update an existing conversation.\n\n{% admonition type="info" name="Replying and other actions" %}\nIf you want to reply to a coveration or take an action such as assign, unassign, open, close or snooze, take a look at the reply and manage endpoints.\n{% /admonition %}\n\n{% admonition type="info" %}\n  This endpoint handles both **conversation updates** and **custom object associations**.\n\n  See _`update a conversation with an association to a custom object instance`_ in the request/response examples to see the custom object association format.\n{% /admonition %}\n\n{% admonition type="danger" name="Breaking change: duplicate custom attribute names" %}\nThe `PUT /conversations/{id}` endpoint now returns a `400 INVALID_PARAMETER` error when the request includes `custom_attributes` and your workspace contains multiple non-archived conversation custom attributes with the same name. Previously, the update would silently apply to a non-deterministic attribute. To resolve, rename or archive the duplicate attribute in your workspace settings, then retry the request.\n{% /admonition %}\n\n',
      responses: {
        '200': {
          description: 'update a conversation with an association to a custom object instance',
          content: {
            'application/json': {
              examples: {
                'conversation found': {
                  value: {
                    type: 'conversation',
                    id: '507',
                    created_at: 1734537521,
                    updated_at: 1734537523,
                    waiting_since: null,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918338',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267653',
                        name: 'Ciaran180 Lee',
                        email: 'admin180@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1301bb69f9f2193bbab', external_id: '70' },
                      ],
                    },
                    first_contact_reply: null,
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: false,
                    state: 'closed',
                    read: true,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: { issue_type: 'Billing', priority: 'High' },
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '129',
                          part_type: 'conversation_attribute_updated_by_admin',
                          body: null,
                          created_at: 1734537523,
                          updated_at: 1734537523,
                          notified_at: 1734537523,
                          assigned_to: null,
                          author: {
                            id: '991267654',
                            type: 'bot',
                            name: 'Fin',
                            email: 'operator+this_is_an_id354_that_should_be_at_least_@intercom.io',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                        },
                        {
                          type: 'conversation_part',
                          id: '130',
                          part_type: 'conversation_attribute_updated_by_admin',
                          body: null,
                          created_at: 1734537523,
                          updated_at: 1734537523,
                          notified_at: 1734537523,
                          assigned_to: null,
                          author: {
                            id: '991267654',
                            type: 'bot',
                            name: 'Fin',
                            email: 'operator+this_is_an_id354_that_should_be_at_least_@intercom.io',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                        },
                      ],
                      total_count: 2,
                    },
                  },
                },
                'update a conversation with an association to a custom object instance': {
                  value: {
                    type: 'conversation',
                    id: '508',
                    created_at: 1734537525,
                    updated_at: 1734537525,
                    waiting_since: null,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918339',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267659',
                        name: 'Ciaran185 Lee',
                        email: 'admin185@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1341bb69f9f2193bbac', external_id: '70' },
                      ],
                    },
                    first_contact_reply: null,
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: false,
                    state: 'closed',
                    read: false,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: {
                      order: {
                        type: 'Order.list',
                        instances: [
                          {
                            id: '21',
                            external_id: '123',
                            external_created_at: 1392036272,
                            external_updated_at: 1392036272,
                            custom_attributes: { order_number: 'ORDER-12345', total_amount: 99.99 },
                            type: 'Order',
                          },
                        ],
                      },
                    },
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [],
                      total_count: 0,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              examples: {
                'Side conversation': {
                  value: {
                    type: 'error.list',
                    request_id: 'c6a1d739-8e25-4f40-b9c7-2d5e0a3b7f19',
                    errors: [
                      {
                        code: 'side_conversation',
                        message: 'action can not be performed on a side conversation',
                      },
                    ],
                  },
                },
                'Unknown conversation attribute': {
                  value: {
                    type: 'error.list',
                    request_id: '83b4e6f0-2d17-4a59-8c36-0e9a1b5d7c42',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "Conversation attribute 'Region' does not exist",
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
                    request_id: 'de63ddb2-c525-4ebf-ad38-82ed8b44c896',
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
                    request_id: '34072e07-6b70-4f59-96bf-3106a3563a24',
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
          description: 'Not found',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'de1be01d-a0d3-48a6-9ea6-9789931a6887',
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
          conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ display_as: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id',
    describeRoute({
      summary: 'Delete a conversation',
      tags: ['Conversations'],
      operationId: 'deleteConversation',
      description:
        '{% admonition type="warning" name="Irreversible after the recovery window" %}\nWith `retain_metrics=false`, deleting a conversation is permanent and cannot be reversed. With the default `retain_metrics=true`, the conversation\'s data is retained for 7 days before being permanently deleted, and recovering it during that window isn\'t available through the API.\n{% /admonition %}\n\nYou can delete a single conversation. The behavior depends on the `retain_metrics` parameter:\n\n- **With `retain_metrics=true` (default)**: Deletes the conversation while retaining reporting data. The conversation will still appear in reporting, though some data may be incomplete due to the deletion.\n\n- **With `retain_metrics=false`**: Deletes the conversation and all associated reporting data. The conversation will be completely removed from both the inbox and all reporting.\n\n{% admonition type="info" name="Required scope for retain_metrics=false" %}\nUsing `retain_metrics=false` requires the `delete_conversations_and_metrics` OAuth scope.\n{% /admonition %}\n\nFor more info, see [this help center article](https://www.intercom.com/help/en/articles/13885146-deleting-a-conversation).\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: { value: { id: '512', object: 'conversation', deleted: true } },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationDeletedSchema)),
            },
          },
        },
        '400': {
          description: 'Side conversation',
          content: {
            'application/json': {
              examples: {
                'Side conversation': {
                  value: {
                    type: 'error.list',
                    request_id: '44656d97-2081-44b1-b5f7-c14d0bb1b894',
                    errors: [
                      {
                        code: 'side_conversation',
                        message: 'action can not be performed on a side conversation',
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
                    request_id: '310f55b0-2660-43e8-bed4-7e82b2f40920',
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
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          retain_metrics: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
    '/conversations/search',
    describeRoute({
      summary: 'Search conversations',
      tags: ['Conversations'],
      operationId: 'searchConversations',
      description:
        'You can search for multiple conversations by the value of their attributes in order to fetch exactly which ones you want.\n\nTo search for conversations, you need to send a `POST` request to `https://api.intercom.io/conversations/search`.\n\nThis will accept a query object in the body which will define your filters in order to search for conversations.\n{% admonition type="warning" name="Optimizing search queries" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `20` results per page and maximum is `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiple\'s there can be:\n- There\'s a limit of max 2 nested filters\n- There\'s a limit of max 15 filters for each AND or OR group\n\n### Accepted Fields\n\nMost keys listed in the conversation model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foorbar"`).\nThe `source.body` field is unique as the search will not be performed against the entire value, but instead against every element of the value separately. For example, when searching for a conversation with a `"I need support"` body - the query should contain a `=` operator with the value `"support"` for such conversation to be returned. A query with a `=` operator and a `"need support"` value will not yield a result.\n\n| Field                                     | Type                                                                                                                                                   |\n| :---------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |\n| id                                        | Integer                                                                                                                                                |\n| type                                      | String                                                                                                                                                 |\n| created_at                                | Date (UNIX timestamp)                                                                                                                                  |\n| updated_at                                | Date (UNIX timestamp)                                                                                                                                  |\n| source.type                               | String<br>Accepted fields are `conversation`, `email`, `facebook`, `instagram`, `phone_call`, `phone_switch`, `push`, `sms`, `twitter` and `whatsapp`. |\n| source.id                                 | Integer                                                                                                                                                |\n| source.delivered_as                       | String                                                                                                                                                 |\n| source.subject                            | String                                                                                                                                                 |\n| source.body                               | String                                                                                                                                                 |\n| source.author.id                          | String                                                                                                                                                 |\n| source.author.type                        | String                                                                                                                                                 |\n| source.author.name                        | String                                                                                                                                                 |\n| source.author.email                       | String                                                                                                                                                 |\n| source.url                                | String                                                                                                                                                 |\n| contact_ids                               | String                                                                                                                                                 |\n| teammate_ids                              | String                                                                                                                                                 |\n| admin_assignee_id                         | Integer                                                                                                                                                |\n| team_assignee_id                          | Integer                                                                                                                                                |\n| channel_initiated                         | String                                                                                                                                                 |\n| open                                      | Boolean                                                                                                                                                |\n| read                                      | Boolean                                                                                                                                                |\n| state                                     | String                                                                                                                                                 |\n| waiting_since                             | Date (UNIX timestamp)                                                                                                                                  |\n| snoozed_until                             | Date (UNIX timestamp)                                                                                                                                  |\n| tag_ids                                   | String                                                                                                                                                 |\n| priority                                  | String                                                                                                                                                 |\n| statistics.time_to_assignment             | Integer                                                                                                                                                |\n| statistics.time_to_admin_reply            | Integer                                                                                                                                                |\n| statistics.time_to_first_close            | Integer                                                                                                                                                |\n| statistics.time_to_last_close             | Integer                                                                                                                                                |\n| statistics.median_time_to_reply           | Integer                                                                                                                                                |\n| statistics.first_contact_reply_at         | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.first_assignment_at            | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.first_admin_reply_at           | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.first_close_at                 | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_assignment_at             | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_assignment_admin_reply_at | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_contact_reply_at          | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_admin_reply_at            | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_close_at                  | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_closed_by_id              | Integer                                                                                                                                                |\n| statistics.count_reopens                  | Integer                                                                                                                                                |\n| statistics.count_assignments              | Integer                                                                                                                                                |\n| statistics.count_conversation_parts       | Integer                                                                                                                                                |\n| conversation_rating.requested_at          | Date (UNIX timestamp)                                                                                                                                  |\n| conversation_rating.replied_at            | Date (UNIX timestamp)                                                                                                                                  |\n| conversation_rating.score                 | Integer                                                                                                                                                |\n| conversation_rating.remark                | String                                                                                                                                                 |\n| conversation_rating.contact_id            | String                                                                                                                                                 |\n| conversation_rating.admin_id              | String                                                                                                                                                 |\n| ai_agent_participated                     | Boolean                                                                                                                                                |\n| ai_agent.resolution_state                 | String                                                                                                                                                 |\n| ai_agent.last_answer_type                 | String                                                                                                                                                 |\n| ai_agent.rating                           | Integer                                                                                                                                                |\n| ai_agent.rating_remark                    | String                                                                                                                                                 |\n| ai_agent.source_type                      | String                                                                                                                                                 |\n| ai_agent.source_title                     | String                                                                                                                                                 |\n\n### Accepted Operators\n\nThe table below shows the operators you can use to define how you want to search for the value.  The operator should be put in as a string (`"="`). The operator has to be compatible with the field\'s type  (eg. you cannot search with `>` for a given string value as it\'s only compatible for integer\'s and dates).\n\n| Operator | Valid Types                    | Description                                                  |\n| :------- | :----------------------------- | :----------------------------------------------------------- |\n| =        | All                            | Equals                                                       |\n| !=       | All                            | Doesn\'t Equal                                                |\n| IN       | All                            | In  Shortcut for `OR` queries  Values most be in Array       |\n| NIN      | All                            | Not In  Shortcut for `OR !` queries  Values must be in Array |\n| >       | Integer  Date (UNIX Timestamp) | Greater than                                                 |\n| >=      | Integer  Date (UNIX Timestamp) | Greater than or equal to                                     |\n| <       | Integer  Date (UNIX Timestamp) | Lower than                                                   |\n| <=      | Integer  Date (UNIX Timestamp) | Lower than or equal to                                       |\n| ~        | String                         | Contains                                                     |\n| !~       | String                         | Doesn\'t Contain                                              |\n| ^        | String                         | Starts With                                                  |\n| $        | String                         | Ends With                                                    |\n### Sorting\n\nResults are sorted by `updated_at`, newest first. To sort differently, add a `sort` object to the request body with a `field` and an `order` of `ascending` or `descending`. `field` is required whenever `sort` is sent, and must be one of the fields in the table above, other than `type`, `state`, `source.subject`, `source.body`, `source.author.id`, `source.author.type`, `source.author.name`, `source.author.email`, `conversation_rating.remark`, `ai_agent.rating_remark` and `ai_agent.source_title`, which can\'t be sorted. A missing `field`, or one that isn\'t searchable, returns a `400` error with the code `invalid_field`.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'conversation.list',
                    pages: { type: 'pages', page: 1, per_page: 5, total_pages: 1 },
                    total_count: 1,
                    conversations: [
                      {
                        type: 'conversation',
                        id: '515',
                        created_at: 1734537546,
                        updated_at: 1734537546,
                        waiting_since: null,
                        snoozed_until: null,
                        source: {
                          type: 'conversation',
                          id: '403918346',
                          delivered_as: 'admin_initiated',
                          subject: '',
                          body: '<p>this is the message body</p>',
                          author: {
                            type: 'admin',
                            id: '991267691',
                            name: 'Ciaran210 Lee',
                            email: 'admin210@email.com',
                          },
                          attachments: [],
                          url: null,
                          redacted: false,
                        },
                        contacts: {
                          type: 'contact.list',
                          contacts: [
                            { type: 'contact', id: '6762f14a1bb69f9f2193bbb3', external_id: '70' },
                          ],
                        },
                        first_contact_reply: null,
                        admin_assignee_id: 991267715,
                        team_assignee_id: 5017691,
                        open: false,
                        state: 'closed',
                        read: false,
                        tags: { type: 'tag.list', tags: [] },
                        priority: 'none',
                        sla_applied: null,
                        statistics: null,
                        conversation_rating: null,
                        teammates: null,
                        title: null,
                        custom_attributes: {},
                        topics: {},
                        ticket: null,
                        linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                        ai_agent: null,
                        ai_agent_participated: false,
                        sales_agent_participated: false,
                        sales_agent: null,
                        company: null,
                        external_references: [],
                        channel: { initial: 'messenger', current: 'messenger' },
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationListSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              examples: {
                'Invalid query': {
                  value: {
                    type: 'error.list',
                    request_id: '5e0a9c24-6f18-4d73-a2b5-8c1e3d7f9a60',
                    errors: [
                      {
                        code: 'invalid_query',
                        message:
                          "Invalid query. Ensure 'field', 'operator', 'value' are present for simple queries. Ensure 'operator' and 'value' for composite queries. Ensure query is a JSON object.",
                      },
                    ],
                  },
                },
                'Invalid operator': {
                  value: {
                    type: 'error.list',
                    request_id: 'a1c7e439-0b52-4f86-9d24-3e6a8c0b5d71',
                    errors: [
                      {
                        code: 'invalid_operator',
                        message: 'Composite operators must be of type AND or OR',
                      },
                    ],
                  },
                },
                'Invalid field': {
                  value: {
                    type: 'error.list',
                    request_id: '2f8d6b05-9a31-4c47-b1e8-7d0c5a3e9f36',
                    errors: [{ code: 'invalid_field', message: 'foo is not a valid search field' }],
                  },
                },
                'Invalid per_page': {
                  value: {
                    type: 'error.list',
                    request_id: 'e9b3a728-4d60-4a15-8f7c-1c5e0d2b6a94',
                    errors: [
                      {
                        code: 'invalid_per_page',
                        message: 'per_page must be an integer between 0 and 150',
                      },
                    ],
                  },
                },
                'Invalid starting_after': {
                  value: {
                    type: 'error.list',
                    request_id: '74a0c5d1-8e39-4b62-a9f4-6b2d1e8c3a07',
                    errors: [
                      {
                        code: 'client_error',
                        message:
                          'Invalid starting_after param. Please try again using a starting_after value from a paginated response',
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
                    request_id: 'd0c4f817-3a96-4e25-8b1d-5f7a2c9e0b38',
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
          include_monitors: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          include_scorecards: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/reply',
    describeRoute({
      summary: 'Reply to a conversation',
      tags: ['Conversations'],
      operationId: 'replyConversation',
      description:
        'You can reply to a conversation with a message from an admin or on behalf of a contact, or with a note for admins.\n\n{% admonition type="warning" name="Bot replies to inbound email" %}\nBy default, bot or Operator replies to an inbound email conversation aren\'t sent to your customer. The reply is stored as an unnotifiable bot comment, and no `seen` receipt is generated until an email is actually delivered.\n\nTo send these replies as outbound emails, reach out to your accounts team to enable the email-reply feature flag for your workspace.\n{% /admonition %}\n\n{% admonition type="info" name="Managing a conversation" %}\nTo close, open, snooze or assign a conversation, use [Manage a conversation](/docs/references/rest-api/api.intercom.io/conversations/manageconversation).\n{% /admonition %}',
      responses: {
        '200': {
          description: 'User last conversation reply',
          content: {
            'application/json': {
              examples: {
                'User reply': {
                  value: {
                    type: 'conversation',
                    id: '524',
                    created_at: 1734537559,
                    updated_at: 1734537561,
                    waiting_since: 1734537561,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918349',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267694',
                        name: 'Ciaran212 Lee',
                        email: 'admin212@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1571bb69f9f2193bbbb', external_id: '70' },
                      ],
                    },
                    first_contact_reply: {
                      created_at: 1734537561,
                      type: 'conversation',
                      url: null,
                    },
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: true,
                    state: 'open',
                    read: false,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: {},
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '132',
                          part_type: 'open',
                          body: '<p>Thanks again :)</p>',
                          created_at: 1734537561,
                          updated_at: 1734537561,
                          notified_at: 1734537561,
                          assigned_to: null,
                          author: {
                            id: '6762f1571bb69f9f2193bbbb',
                            type: 'user',
                            name: 'Joe Bloggs',
                            email: 'joe@bloggs.com',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                        },
                      ],
                      total_count: 1,
                    },
                  },
                },
                'Admin Reply with a Note': {
                  value: {
                    type: 'conversation',
                    id: '525',
                    created_at: 1734537563,
                    updated_at: 1734537565,
                    waiting_since: null,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918350',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267696',
                        name: 'Ciaran213 Lee',
                        email: 'admin213@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f15b1bb69f9f2193bbbc', external_id: '70' },
                      ],
                    },
                    first_contact_reply: null,
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: false,
                    state: 'closed',
                    read: false,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: {},
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '133',
                          part_type: 'note',
                          body: '<h2>An Unordered HTML List</h2>\n<ul>\n<li>Coffee</li>\n<li>Tea</li>\n<li>Milk</li>\n</ul>\n<h2>An Ordered HTML List</h2>\n<ol>\n<li>Coffee</li>\n<li>Tea</li>\n<li>Milk</li>\n</ol>',
                          created_at: 1734537565,
                          updated_at: 1734537565,
                          notified_at: 1734537565,
                          assigned_to: null,
                          author: {
                            id: '991267696',
                            type: 'admin',
                            name: 'Ciaran213 Lee',
                            email: 'admin213@email.com',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                        },
                      ],
                      total_count: 1,
                    },
                  },
                },
                'Admin Reply to send Quick Reply Options': {
                  value: {
                    type: 'conversation',
                    id: '526',
                    created_at: 1734537567,
                    updated_at: 1734537568,
                    waiting_since: null,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918351',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267698',
                        name: 'Ciaran214 Lee',
                        email: 'admin214@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f15e1bb69f9f2193bbbd', external_id: '70' },
                      ],
                    },
                    first_contact_reply: null,
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: false,
                    state: 'closed',
                    read: false,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: {},
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '134',
                          part_type: 'quick_reply',
                          body: null,
                          created_at: 1734537568,
                          updated_at: 1734537568,
                          notified_at: 1734537568,
                          assigned_to: null,
                          author: {
                            id: '991267698',
                            type: 'admin',
                            name: 'Ciaran214 Lee',
                            email: 'admin214@email.com',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                        },
                      ],
                      total_count: 1,
                    },
                  },
                },
                'User last conversation reply': {
                  value: {
                    type: 'conversation',
                    id: '527',
                    created_at: 1734537571,
                    updated_at: 1734537572,
                    waiting_since: 1734537572,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918352',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267700',
                        name: 'Ciaran215 Lee',
                        email: 'admin215@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1621bb69f9f2193bbbe', external_id: '70' },
                      ],
                    },
                    first_contact_reply: {
                      created_at: 1734537572,
                      type: 'conversation',
                      url: null,
                    },
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: true,
                    state: 'open',
                    read: false,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: {},
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '135',
                          part_type: 'open',
                          body: '<p>Thanks again :)</p>',
                          created_at: 1734537572,
                          updated_at: 1734537572,
                          notified_at: 1734537572,
                          assigned_to: null,
                          author: {
                            id: '6762f1621bb69f9f2193bbbe',
                            type: 'user',
                            name: 'Joe Bloggs',
                            email: 'joe@bloggs.com',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                        },
                      ],
                      total_count: 1,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              examples: {
                'Side conversation': {
                  value: {
                    type: 'error.list',
                    request_id: 'b5e90d26-7c14-4a83-8f3b-1d6a2c9e4b70',
                    errors: [
                      {
                        code: 'side_conversation',
                        message: 'action can not be performed on a side conversation',
                      },
                    ],
                  },
                },
                'Unsupported message type': {
                  value: {
                    type: 'error.list',
                    request_id: '4c7a1e85-2f90-4d63-a5b8-9e3d0c6f1a27',
                    errors: [{ code: 'parameter_invalid', message: 'Unsupported message type' }],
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
                    request_id: '50f1e8d1-cf1a-450c-a7b5-87a264076241',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
                    request_id: '48ad16d0-525c-40bf-b733-89239feb70e3',
                    errors: [
                      { code: 'api_plan_restricted', message: 'Active subscription needed.' },
                    ],
                  },
                },
                'Admin lacks permission': {
                  value: {
                    type: 'error.list',
                    request_id: 'd3a6f081-5b27-4e94-8c1d-7a0e9b2c4f68',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message:
                          "The admin doesn't have the permissions required to reply to this conversation",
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
          description: 'Not found',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: '06234918-c245-4caa-a2cc-90247983c6ff',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '19e8b3c6-0a74-4f52-b6d1-3c9a5e7d2b04',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              examples: {
                'No conversation for the contact': {
                  value: {
                    type: 'error.list',
                    request_id: '0e5c9a37-4b82-4d16-a3f7-7c1d8b6e2a49',
                    errors: [
                      { code: 'parameter_invalid', message: 'No conversation for this user' },
                    ],
                  },
                },
                'Message too long': {
                  value: {
                    type: 'error.list',
                    request_id: '7f2d5a98-1c46-4b03-9e7a-6b8c0d3f5a21',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Message is too long. Maximum length is 300000',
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
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReplyConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/parts',
    describeRoute({
      summary: 'Manage a conversation',
      tags: ['Conversations'],
      operationId: 'manageConversation',
      description:
        'For managing conversations you can:\n- Close a conversation\n- Snooze a conversation to reopen on a future date\n- Open a conversation which is `snoozed` or `closed`\n- Assign a conversation to an admin and/or team.\n\n{% admonition type="info" name="Sending messages" %}\nTo send a comment, note or quick reply, use [Reply to a conversation](/docs/references/rest-api/api.intercom.io/conversations/replyconversation).\n{% /admonition %}\n',
      responses: {
        '200': {
          description: 'Assign a conversation',
          content: {
            'application/json': {
              examples: {
                'Close a conversation': {
                  value: {
                    type: 'conversation',
                    id: '531',
                    created_at: 1734537582,
                    updated_at: 1734537584,
                    waiting_since: null,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918356',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267708',
                        name: 'Ciaran219 Lee',
                        email: 'admin219@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f16e1bb69f9f2193bbc2', external_id: '70' },
                      ],
                    },
                    first_contact_reply: null,
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: false,
                    state: 'closed',
                    read: false,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: {},
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '136',
                          part_type: 'close',
                          body: '<p>Goodbye :)</p>',
                          created_at: 1734537584,
                          updated_at: 1734537584,
                          notified_at: 1734537584,
                          assigned_to: null,
                          author: {
                            id: '991267708',
                            type: 'admin',
                            name: 'Ciaran219 Lee',
                            email: 'admin219@email.com',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                          translations: {
                            original: 'en',
                            en: '<p>Goodbye :)</p>',
                            es: '<p>¡Adiós! :)</p>',
                          },
                        },
                      ],
                      total_count: 1,
                    },
                  },
                },
                'Snooze a conversation': {
                  value: {
                    type: 'conversation',
                    id: '532',
                    created_at: 1734537586,
                    updated_at: 1734537587,
                    waiting_since: null,
                    snoozed_until: 1734541187,
                    source: {
                      type: 'conversation',
                      id: '403918357',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267710',
                        name: 'Ciaran220 Lee',
                        email: 'admin220@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1711bb69f9f2193bbc3', external_id: '70' },
                      ],
                    },
                    first_contact_reply: null,
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: true,
                    state: 'snoozed',
                    read: false,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: {},
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '137',
                          part_type: 'snoozed',
                          body: null,
                          created_at: 1734537587,
                          updated_at: 1734537587,
                          notified_at: 1734537587,
                          assigned_to: null,
                          author: {
                            id: '991267710',
                            type: 'admin',
                            name: 'Ciaran220 Lee',
                            email: 'admin220@email.com',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                        },
                      ],
                      total_count: 1,
                    },
                  },
                },
                'Open a conversation': {
                  value: {
                    type: 'conversation',
                    id: '537',
                    created_at: 1734537587,
                    updated_at: 1734537601,
                    waiting_since: null,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918358',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267712',
                        name: 'Ciaran221 Lee',
                        email: 'admin221@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1781bb69f9f2193bbc8', external_id: '74' },
                      ],
                    },
                    first_contact_reply: null,
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: true,
                    state: 'open',
                    read: true,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: '',
                    custom_attributes: {},
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '139',
                          part_type: 'open',
                          body: null,
                          created_at: 1734537601,
                          updated_at: 1734537601,
                          notified_at: 1734537601,
                          assigned_to: null,
                          author: {
                            id: '991267712',
                            type: 'admin',
                            name: 'Ciaran221 Lee',
                            email: 'admin221@email.com',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                        },
                      ],
                      total_count: 1,
                    },
                  },
                },
                'Assign a conversation': {
                  value: {
                    type: 'conversation',
                    id: '542',
                    created_at: 1734537603,
                    updated_at: 1734537605,
                    waiting_since: null,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918361',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267715',
                        name: 'Ciaran223 Lee',
                        email: 'admin223@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1831bb69f9f2193bbcc', external_id: '70' },
                      ],
                    },
                    first_contact_reply: null,
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: true,
                    state: 'open',
                    read: false,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: {},
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '140',
                          part_type: 'assign_and_reopen',
                          body: null,
                          created_at: 1734537605,
                          updated_at: 1734537605,
                          notified_at: 1734537605,
                          assigned_to: { type: 'admin', id: '991267715' },
                          author: {
                            id: '991267715',
                            type: 'admin',
                            name: 'Ciaran223 Lee',
                            email: 'admin223@email.com',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                        },
                      ],
                      total_count: 1,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              examples: {
                'Side conversation': {
                  value: {
                    type: 'error.list',
                    request_id: 'b5e90d26-7c14-4a83-8f3b-1d6a2c9e4b70',
                    errors: [
                      {
                        code: 'side_conversation',
                        message: 'action can not be performed on a side conversation',
                      },
                    ],
                  },
                },
                'Unsupported message type': {
                  value: {
                    type: 'error.list',
                    request_id: '4c7a1e85-2f90-4d63-a5b8-9e3d0c6f1a27',
                    errors: [{ code: 'parameter_invalid', message: 'Unsupported message type' }],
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
                    request_id: '623bbbb8-f6fb-45f3-a2e2-4106ff3a4349',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
                    request_id: 'a57737d0-63a7-42bd-aa65-8380ef828124',
                    errors: [
                      { code: 'api_plan_restricted', message: 'Active subscription needed.' },
                    ],
                  },
                },
                'Admin lacks permission': {
                  value: {
                    type: 'error.list',
                    request_id: 'd3a6f081-5b27-4e94-8c1d-7a0e9b2c4f68',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message:
                          "The admin doesn't have the permissions required to reply to this conversation",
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
          description: 'Not found',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'e056b3c3-fae3-4a3c-9bcf-836b84efa331',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '19e8b3c6-0a74-4f52-b6d1-3c9a5e7d2b04',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              examples: {
                'Snooze time not in the future': {
                  value: {
                    type: 'error.list',
                    request_id: '6d1a8f40-9c37-4e25-b0d8-2f7a4c5e8b93',
                    errors: [
                      { code: 'parameter_invalid', message: 'snoozed_until must be in the future' },
                    ],
                  },
                },
                'Already assigned': {
                  value: {
                    type: 'error.list',
                    request_id: 'a8f2c514-3e69-4b07-9d1a-5e0c7b3d6f82',
                    errors: [
                      {
                        code: 'conversation_already_assigned_to_assignee',
                        message: 'The conversation is already assigned to the specified assignee',
                      },
                    ],
                  },
                },
                'Message too long': {
                  value: {
                    type: 'error.list',
                    request_id: '7f2d5a98-1c46-4b03-9e7a-6b8c0d3f5a21',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Message is too long. Maximum length is 300000',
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
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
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
        Schema.Union([
          CloseConversationRequestSchema,
          SnoozeConversationRequestSchema,
          OpenConversationRequestSchema,
          AssignConversationRequestSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/customers',
    describeRoute({
      summary: 'Attach a contact to a conversation',
      tags: ['Conversations'],
      operationId: 'attachContactToConversation',
      description:
        'You can add participants who are contacts to a conversation, on behalf of either another contact or an admin.\n\n{% admonition type="warning" name="Contacts without an email" %}\nIf you add a contact via the email parameter and there is no user/lead found on that workspace with he given email, then we will create a new contact with `role` set to `lead`.\n{% /admonition %}\n\n',
      responses: {
        '200': {
          description: 'Attach a contact to a conversation',
          content: {
            'application/json': {
              examples: {
                'Attach a contact to a conversation': {
                  value: { customers: [{ type: 'user', id: '6762f19b1bb69f9f2193bbd4' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationParticipantsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Side conversation',
          content: {
            'application/json': {
              examples: {
                'Side conversation': {
                  value: {
                    type: 'error.list',
                    request_id: 'af2cd450-2764-402c-a0e0-cae08a72647b',
                    errors: [
                      {
                        code: 'side_conversation',
                        message: 'action can not be performed on a side conversation',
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
                    request_id: '9dc7c1a0-b818-472c-adf6-3e327f22f541',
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
                    request_id: '99f72599-ac98-4b1e-af96-808654b6383e',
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
          description: 'Not found',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: '86fd8b2e-7048-4fbd-9fb0-d73085d7210b',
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
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AttachContactToConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/customers/:contact_id',
    describeRoute({
      summary: 'Detach a contact from a group conversation',
      tags: ['Conversations'],
      operationId: 'detachContactFromConversation',
      description:
        'You can remove participants who are contacts from a group conversation, on behalf of an admin.\n\n{% admonition type="warning" name="Removing the last participant" %}\nYou cannot remove the last remaining contact from a conversation.\n{% /admonition %}\n\n',
      responses: {
        '200': {
          description: 'Detach a contact from a group conversation',
          content: {
            'application/json': {
              examples: {
                'Detach a contact from a group conversation': {
                  value: { customers: [{ type: 'user', id: '6762f1b41bb69f9f2193bbe0' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationParticipantsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Side conversation',
          content: {
            'application/json': {
              examples: {
                'Side conversation': {
                  value: {
                    type: 'error.list',
                    request_id: '83b5ee5b-1971-4594-a6fd-581ee7c56adb',
                    errors: [
                      {
                        code: 'side_conversation',
                        message: 'action can not be performed on a side conversation',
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
                    request_id: '89ef64b2-d1f9-40c3-89e9-d39175d3d647',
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
                    request_id: '6fe4106b-967a-46ba-b1c9-9996aff6e8c3',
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
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Conversation not found': {
                  value: {
                    type: 'error.list',
                    request_id: '89835b60-6756-4d2a-b148-26ca0cb49f9f',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'ab1b9371-3185-417f-a53a-dcae35892980',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Last customer',
          content: {
            'application/json': {
              examples: {
                'Last customer': {
                  value: {
                    type: 'error.list',
                    request_id: '8275e92f-66b7-40f9-82a8-9647ca8d7eb4',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Removing the last customer is not allowed',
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
        Schema.Struct({ conversation_id: Schema.String, contact_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DetachContactFromConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:id/handling_events',
    describeRoute({
      summary: 'List handling events',
      tags: ['Conversations'],
      operationId: 'listHandlingEvents',
      description:
        'List all pause/resume events for a conversation. These events track when teammates paused or resumed handling a conversation.\n\nRequires the `read_conversations` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HandlingEventListSchema)),
              examples: {
                'Successful response': {
                  value: {
                    handling_events: [
                      {
                        teammate: {
                          type: 'admin',
                          id: 123,
                          name: 'Jane Example',
                          email: 'jane@example.com',
                        },
                        type: 'paused',
                        timestamp: '2026-01-09T09:00:00Z',
                        reason: 'Paused',
                      },
                      {
                        teammate: {
                          type: 'admin',
                          id: 123,
                          name: 'Jane Example',
                          email: 'jane@example.com',
                        },
                        type: 'resumed',
                        timestamp: '2026-01-09T09:10:00Z',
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:id/hitl_events',
    describeRoute({
      summary: 'List HITL events',
      tags: ['Conversations'],
      operationId: 'listHitlEvents',
      description:
        'List the human-in-the-loop (HITL) events for a conversation. When Fin is unsure of an answer it can consult a teammate before replying, proposing a draft that the teammate approves, steers with free-text feedback, or takes over. Each consultation is returned as a series of events, oldest first, across every consultation on the conversation.\n\nRequires the `read_conversations` OAuth scope, and the caller must be able to access the conversation.\n\nEvents are only recorded once a consultation has ended, so a consultation still awaiting a teammate does not appear.\n\nWhich fields appear in `data` depends on `event_type`:\n\n| `event_type` | `data` fields |\n|---|---|\n| `fin_consultation_started` | `channel`, `rule_threshold_percent`, `confidence_percent`, `sharp_ask`, `ask_rationale`, `issue_summary`, `customer_question` |\n| `fin_draft_proposed` | `draft` |\n| `fin_teammate_input_received` | `round_index`, `teammate_input`, `reviewer_admin_id`, `regeneration_outcome` |\n| `fin_draft_revised` | `round_index`, `revised_draft`, `regeneration_outcome` |\n| `fin_consultation_finished` | `outcome`, `approved_draft_type`, `final_draft`, `sent_text`, `reviewer_admin_id`, `duration_seconds`, `rounds_count`, `payload_truncated` |\n\nA consultation always produces a `fin_consultation_started` and a `fin_consultation_finished` event. `fin_draft_proposed` appears when Fin proposed a draft. `fin_teammate_input_received` appears once per round of teammate feedback, and `fin_draft_revised` once per round where Fin produced a revised draft in response.\n\nNotes on interpreting the response:\n\n- `hitl_cycle_id` identifies the consultation, so it is the same on every event of one consultation. It is not unique per event. A conversation can hold several consultations — a consultation that replaces an outstanding one finishes with an `outcome` of `superseded`.\n- `conversation_part_id` links an event to a conversation part where one exists. It is `null` in ordinary cases: teammate feedback given through the inbox creates no conversation part, a revised draft has no part of its own, and a consultation that escalated or was superseded sent no reply.\n- `created_at` on `fin_draft_proposed` is approximate. It reports when the consultation started, which is when the draft was proposed.\n- `rule_id`, `rule_name` and `rule_threshold_percent` are recorded when the consultation begins and are not updated afterwards, so a rule that has since been renamed or retuned will not match its current settings. They are `null` for consultations not triggered by a rule.\n- `reviewer_admin_id` identifies the teammate involved in that event: on `fin_teammate_input_received` the teammate who gave the feedback, and on `fin_consultation_finished` the teammate who approved the draft or took over. On a consultation with several rounds these can be different teammates.\n- `rounds_count` counts every round of teammate feedback the consultation had. Only the ten most recent rounds are retained, so a heavily steered consultation returns fewer `fin_teammate_input_received` events than `rounds_count`.\n- Redacting a conversation removes this data. Depending on how it was redacted, the conversation either returns no events or returns events whose text fields are all `null`.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HitlEventListSchema)),
              examples: {
                'Successful response': {
                  value: {
                    type: 'list',
                    data: [
                      {
                        hitl_cycle_id: '3f2a91c4-8e77-4d61-9a2b-0c5d7e1f4a80',
                        event_type: 'fin_consultation_started',
                        conversation_part_id: '4471002',
                        rule_id: '88',
                        rule_name: 'Refunds over $100',
                        created_at: 1767225600,
                        data: {
                          channel: 'email',
                          rule_threshold_percent: 60,
                          confidence_percent: 42,
                          sharp_ask: 'How long do refunds take?',
                          ask_rationale: 'No article covers refund timelines.',
                          issue_summary: 'Customer chasing a refund.',
                          customer_question: 'Where is my refund?',
                        },
                      },
                      {
                        hitl_cycle_id: '3f2a91c4-8e77-4d61-9a2b-0c5d7e1f4a80',
                        event_type: 'fin_draft_proposed',
                        conversation_part_id: '4471008',
                        rule_id: '88',
                        rule_name: 'Refunds over $100',
                        created_at: 1767225600,
                        data: { draft: 'Refunds are processed within 30 days.' },
                      },
                      {
                        hitl_cycle_id: '3f2a91c4-8e77-4d61-9a2b-0c5d7e1f4a80',
                        event_type: 'fin_teammate_input_received',
                        conversation_part_id: null,
                        rule_id: '88',
                        rule_name: 'Refunds over $100',
                        created_at: 1767225701,
                        data: {
                          round_index: 1,
                          teammate_input: 'Tell them 5 business days.',
                          reviewer_admin_id: '4001',
                          regeneration_outcome: 'answer',
                        },
                      },
                      {
                        hitl_cycle_id: '3f2a91c4-8e77-4d61-9a2b-0c5d7e1f4a80',
                        event_type: 'fin_draft_revised',
                        conversation_part_id: null,
                        rule_id: '88',
                        rule_name: 'Refunds over $100',
                        created_at: 1767225760,
                        data: {
                          round_index: 1,
                          revised_draft: 'Refunds take 5 business days.',
                          regeneration_outcome: 'answer',
                        },
                      },
                      {
                        hitl_cycle_id: '3f2a91c4-8e77-4d61-9a2b-0c5d7e1f4a80',
                        event_type: 'fin_consultation_finished',
                        conversation_part_id: '4471029',
                        rule_id: '88',
                        rule_name: 'Refunds over $100',
                        created_at: 1767225780,
                        data: {
                          outcome: 'approved',
                          approved_draft_type: 'revised',
                          final_draft: 'Refunds take 5 business days.',
                          sent_text: 'Refunds take 5 business days.',
                          reviewer_admin_id: '4001',
                          duration_seconds: 180,
                          rounds_count: 1,
                          payload_truncated: false,
                        },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:id/side_conversations',
    describeRoute({
      summary: 'List side conversations',
      tags: ['Conversations'],
      operationId: 'listSideConversations',
      description:
        'List side conversations for a given conversation. Side conversations are internal threads created by teammates from within a conversation.\n\nEach side conversation includes its conversation parts (messages). Results are paginated.\n\nRequires the `read_conversations` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SideConversationListSchema)),
              examples: {
                'Successful response': {
                  value: {
                    type: 'side_conversation.list',
                    side_conversations: [
                      {
                        side_conversation_id: '456',
                        conversation_parts: [
                          {
                            type: 'conversation_part',
                            id: '789',
                            part_type: 'comment',
                            body: '<p>Internal note about this issue</p>',
                            author: {
                              type: 'admin',
                              id: '123',
                              name: 'Jane Example',
                              email: 'jane@example.com',
                            },
                            created_at: 1663597223,
                            updated_at: 1663597223,
                          },
                        ],
                        total_count: 1,
                      },
                    ],
                    total_count: 1,
                    pages: { type: 'pages', page: 1, per_page: 25, total_pages: 1 },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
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
    '/conversations/:conversation_id/rating',
    describeRoute({
      summary: 'Rate a conversation',
      tags: ['Conversations'],
      operationId: 'rateConversation',
      description:
        "Record a contact's CSAT rating, and an optional remark, on the latest rating request Intercom sent for a conversation. The rating counts in your CSAT reports for the teammate, Fin or workflow that was rated.\n\nOnly the contact the request was sent to can answer. Pass their Intercom ID as `intercom_user_id`.\n\nSending the same rating and remark again returns the current rating without changing it, so it is safe to retry. A different `rating` replaces the earlier one while the rating request still accepts answers. A `remark` can be added to a rating that has none. Once a remark is set, the rating and the remark can no longer be changed.\n\nRequires the `write_conversations` permission.\n",
      responses: {
        '200': {
          description: 'Rating recorded',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'conversation_rating',
                    conversation_id: '215471234567890',
                    rating: 4,
                    remark: 'Fast and friendly',
                    created_at: 1793664000,
                    updated_at: 1793664120,
                    customer: { type: 'user', id: '6541f0a2c3d4e5f607182930' },
                    teammate: { type: 'admin', id: '12345' },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(RatedConversationSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Resource not available': {
                  value: {
                    type: 'error.list',
                    request_id: '7a80b950-b392-499f-85db-ea7c6c424d37',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
                'Missing parameter': {
                  value: {
                    type: 'error.list',
                    request_id: '5f0c2a8e-3d71-4b96-a1e4-9c6b7d2f8e13',
                    errors: [
                      { code: 'parameter_not_found', message: 'rating parameter is required' },
                    ],
                  },
                },
                'Invalid parameter type': {
                  value: {
                    type: 'error.list',
                    request_id: '0e4b9d1c-6a85-4f32-b7d0-2c8e5a1f9b64',
                    errors: [{ code: 'parameter_invalid', message: 'rating must be a integer' }],
                  },
                },
                'Rating out of range': {
                  value: {
                    type: 'error.list',
                    request_id: 'c3a1e7f5-82d4-4b09-9e6a-1d5b0f7c2a48',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'rating must be an integer from 1 to 5',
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
                    request_id: '7d3e1f0a-5b2c-4a96-8c41-0e9f6b2d7a35',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'Different contact': {
                  value: {
                    type: 'error.list',
                    request_id: '9b1c2d3e-4f50-4a61-8b72-c3d4e5f60718',
                    errors: [
                      {
                        code: 'forbidden',
                        message:
                          'The rating request for this conversation was sent to a different contact',
                      },
                    ],
                  },
                },
                'Conversation access restricted': {
                  value: {
                    type: 'error.list',
                    request_id: '2c8a4e6b-9f1d-4b73-a5e0-6d1c3f8b9a47',
                    errors: [
                      {
                        code: 'token_unauthorized',
                        message: 'Not authorized to access this conversation',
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
          description:
            'The conversation was not found, or the endpoint is not enabled for the workspace',
          content: {
            'application/json': {
              examples: {
                'Conversation not found': {
                  value: {
                    type: 'error.list',
                    request_id: '4a5b6c7d-8e9f-4a0b-9c1d-2e3f4a5b6c7d',
                    errors: [{ code: 'conversation_not_found', message: 'Conversation not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Rating not accepted',
          content: {
            'application/json': {
              examples: {
                'No rating request': {
                  value: {
                    type: 'error.list',
                    request_id: '6e2f8a1b-0c47-4d93-8b5a-7f1e3c9d0a26',
                    errors: [
                      {
                        code: 'rating_request_not_found',
                        message: 'No rating request has been sent for this conversation',
                      },
                    ],
                  },
                },
                'Rating window closed': {
                  value: {
                    type: 'error.list',
                    request_id: '1d7c4b9a-5e30-4f68-a2b1-8c0e6d3f7a95',
                    errors: [
                      {
                        code: 'rating_window_closed',
                        message: 'The rating window for this conversation has closed',
                      },
                    ],
                  },
                },
                'Rating locked': {
                  value: {
                    type: 'error.list',
                    request_id: '8f3a6c2d-1b94-4e07-9d5c-0a7b2e4f1c63',
                    errors: [
                      {
                        code: 'rating_locked',
                        message:
                          'This rating can no longer be changed because a remark has already been submitted',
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
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RateConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/redact',
    describeRoute({
      summary: 'Redact a conversation part',
      tags: ['Conversations'],
      operationId: 'redactConversation',
      description:
        'You can redact a conversation part or the source message of a conversation (as seen in the source object).\n\n{% admonition type="info" name="Redacting parts and messages" %}\nIf you are redacting a conversation part, it must have a `body`. If you are redacting a source message, it must have been created by a contact. We will return a `conversation_part_not_redactable` error if these criteria are not met.\n{% /admonition %}\n\n',
      responses: {
        '200': {
          description: 'Redact a conversation part',
          content: {
            'application/json': {
              examples: {
                'Redact a conversation part': {
                  value: {
                    type: 'conversation',
                    id: '608',
                    created_at: 1734537721,
                    updated_at: 1734537724,
                    waiting_since: 1734537722,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918391',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267757',
                        name: 'Ciaran247 Lee',
                        email: 'admin247@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1f81bb69f9f2193bc09', external_id: '70' },
                      ],
                    },
                    first_contact_reply: {
                      created_at: 1734537722,
                      type: 'conversation',
                      url: null,
                    },
                    admin_assignee_id: 991267715,
                    team_assignee_id: 5017691,
                    open: true,
                    state: 'open',
                    read: true,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: {},
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '149',
                          part_type: 'open',
                          body: '<p><i>This message was deleted</i></p>',
                          created_at: 1734537722,
                          updated_at: 1734537724,
                          notified_at: 1734537722,
                          assigned_to: null,
                          author: {
                            id: '6762f1f81bb69f9f2193bc09',
                            type: 'user',
                            name: 'Joe Bloggs',
                            email: 'joe@bloggs.com',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: true,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                        },
                      ],
                      total_count: 1,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationSchema)),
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
                    request_id: '4814668f-5d31-4bf7-8f66-b426aac054db',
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
                    request_id: '5b7bb755-4031-4bfe-8897-54d0f1872bbc',
                    errors: [
                      {
                        code: 'conversation_part_or_message_not_found',
                        message: 'Conversation part or message not found',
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
    validator('json', Schema.toStandardSchemaV1(RedactConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:id/merge',
    describeRoute({
      summary: 'Merge a conversation',
      tags: ['Conversations'],
      operationId: 'mergeConversation',
      description:
        'Merge a secondary (source) conversation into a primary (target) conversation.\nThe secondary conversation is closed and linked to the primary, which\nbecomes the surviving thread. Returns the primary conversation on success.\n\nRequires `write_conversations` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Conversation merged',
          content: {
            'application/json': {
              examples: {
                'Conversation merged': {
                  value: {
                    type: 'conversation',
                    id: '456',
                    created_at: 1734537559,
                    updated_at: 1734537561,
                    waiting_since: 1734537561,
                    snoozed_until: null,
                    source: {
                      type: 'conversation',
                      id: '403918349',
                      delivered_as: 'admin_initiated',
                      subject: '',
                      body: '<p>this is the message body</p>',
                      author: {
                        type: 'admin',
                        id: '991267694',
                        name: 'Ciaran212 Lee',
                        email: 'admin212@email.com',
                      },
                      attachments: [],
                      url: null,
                      redacted: false,
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f1571bb69f9f2193bbbb', external_id: '70' },
                      ],
                    },
                    first_contact_reply: {
                      created_at: 1734537561,
                      type: 'conversation',
                      url: null,
                    },
                    admin_assignee_id: 0,
                    team_assignee_id: 0,
                    open: true,
                    state: 'open',
                    read: false,
                    tags: { type: 'tag.list', tags: [] },
                    priority: 'none',
                    sla_applied: null,
                    statistics: null,
                    conversation_rating: null,
                    teammates: null,
                    title: null,
                    custom_attributes: {},
                    topics: {},
                    ticket: null,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    ai_agent: null,
                    ai_agent_participated: false,
                    conversation_parts: {
                      type: 'conversation_part.list',
                      conversation_parts: [
                        {
                          type: 'conversation_part',
                          id: '133',
                          part_type: 'merged_primary_conversation',
                          body: null,
                          created_at: 1734537561,
                          updated_at: 1734537561,
                          notified_at: 1734537561,
                          assigned_to: null,
                          author: {
                            id: '991267694',
                            type: 'bot',
                            name: 'Operator',
                            email: 'operator@intercom.io',
                          },
                          attachments: [],
                          external_id: null,
                          redacted: false,
                          metadata: {},
                          email_message_metadata: null,
                          app_package_code: null,
                        },
                      ],
                      total_count: 1,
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
                'Bad request': {
                  value: {
                    type: 'error.list',
                    request_id: '450e0b22-ccc2-40dd-bf54-bc0faaa28f57',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'merge_into_conversation_id must be a valid integer conversation ID',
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
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                Forbidden: {
                  value: {
                    type: 'error.list',
                    request_id: 'b4f6c9d3-2345-6789-abcd-ef0123456789',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message:
                          "The admin doesn't have the permissions required to merge conversations",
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
          description: 'Merge failed',
          content: {
            'application/json': {
              examples: {
                'Primary not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'c5a7d0e4-3456-789a-bcde-f01234567890',
                    errors: [{ code: 'merge_failed', message: 'Primary conversation not found' }],
                  },
                },
                'Already merged': {
                  value: {
                    type: 'error.list',
                    request_id: 'd6b8e1f5-4567-890b-cdef-012345678901',
                    errors: [
                      {
                        code: 'merge_failed',
                        message: 'Secondary conversation has already been merged',
                      },
                    ],
                  },
                },
                'Self-merge': {
                  value: {
                    type: 'error.list',
                    request_id: 'e7c9f2a6-5678-901c-def0-123456789012',
                    errors: [
                      { code: 'merge_failed', message: 'Cannot merge a conversation into itself' },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MergeConversationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/convert',
    describeRoute({
      summary: 'Convert a conversation to a ticket',
      tags: ['Conversations'],
      description: 'You can convert a conversation to a ticket.',
      operationId: 'convertConversationToTicket',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'ticket',
                    id: '611',
                    ticket_id: '22',
                    ticket_attributes: {},
                    ticket_state: {
                      type: 'ticket_state',
                      id: '7493',
                      category: 'submitted',
                      internal_label: 'Submitted',
                      external_label: 'Submitted',
                    },
                    ticket_type: {
                      type: 'ticket_type',
                      id: '53',
                      name: 'my-ticket-type-1',
                      description: 'my ticket type description is awesome.',
                      icon: '🦁',
                      workspace_id: 'this_is_an_id442_that_should_be_at_least_',
                      archived: false,
                      created_at: 1734537737,
                      updated_at: 1734537737,
                      is_internal: false,
                      ticket_type_attributes: { type: 'list', data: [] },
                      category: 'Customer',
                    },
                    contacts: {
                      type: 'contact.list',
                      contacts: [
                        { type: 'contact', id: '6762f2041bb69f9f2193bc0c', external_id: '70' },
                      ],
                    },
                    admin_assignee_id: 0,
                    team_assignee_id: 0,
                    created_at: 1734537732,
                    updated_at: 1734537737,
                    ticket_parts: {
                      type: 'ticket_part.list',
                      ticket_parts: [
                        {
                          type: 'ticket_part',
                          id: '151',
                          part_type: 'comment',
                          body: '<p>Comment for message</p>',
                          created_at: 1734537732,
                          updated_at: 1734537732,
                          author: {
                            id: '6762f2041bb69f9f2193bc0c',
                            type: 'user',
                            name: 'Joe Bloggs',
                            email: 'joe@bloggs.com',
                          },
                          attachments: [],
                          redacted: false,
                          app_package_code: 'test-integration',
                        },
                        {
                          type: 'ticket_part',
                          id: '152',
                          part_type: 'ticket_state_updated_by_admin',
                          ticket_state: 'submitted',
                          previous_ticket_state: 'submitted',
                          created_at: 1734537737,
                          updated_at: 1734537737,
                          author: {
                            id: '991267767',
                            type: 'bot',
                            name: 'Fin',
                            email: 'operator+this_is_an_id442_that_should_be_at_least_@intercom.io',
                          },
                          attachments: [],
                          redacted: false,
                          app_package_code: 'test-integration',
                        },
                      ],
                      total_count: 2,
                    },
                    open: true,
                    linked_objects: { type: 'list', data: [], total_count: 0, has_more: false },
                    category: 'Customer',
                    is_shared: true,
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
                'Bad request': {
                  value: {
                    type: 'error.list',
                    request_id: '450e0b22-ccc2-40dd-bf54-bc0faaa28f57',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Ticket type is not a customer ticket type',
                      },
                    ],
                  },
                },
                'Side conversation': {
                  value: {
                    type: 'error.list',
                    request_id: '2c105a05-72f9-4b5d-a01b-4b0c84f6e466',
                    errors: [
                      {
                        code: 'side_conversation',
                        message: 'action can not be performed on a side conversation',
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
          conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    validator('json', Schema.toStandardSchemaV1(ConvertConversationToTicketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/deleted',
    describeRoute({
      summary: 'List all deleted conversation IDs',
      tags: ['Conversations'],
      operationId: 'listDeletedConversationIds',
      description:
        'List all deleted conversation IDs.\n\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `20` results per page. You can navigate to next pages using the `page` param.\n{% /admonition %}\n',
      responses: {
        '200': {
          description: 'View all deleted conversation IDs',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'conversations.list',
                    total_count: 4,
                    pages: {
                      type: 'pages',
                      next: 'https://api.intercom.io/conversations/deleted?per_page=2&order=desc&page=2',
                      page: 1,
                      per_page: 2,
                      total_pages: 2,
                    },
                    conversations: [
                      {
                        type: 'conversation',
                        id: '512',
                        metrics_retained: false,
                        deleted_at: 1734537460,
                      },
                      {
                        type: 'conversation',
                        id: '513',
                        metrics_retained: true,
                        deleted_at: 1734537400,
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DeletedConversationListSchema)),
            },
          },
        },
        '400': {
          description: 'Resource not available',
          content: {
            'application/json': {
              examples: {
                'Resource not available': {
                  value: {
                    type: 'error.list',
                    request_id: '7a80b950-b392-499f-85db-ea7c6c424d37',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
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
                    request_id: '310f55b0-2660-43e8-bed4-7e82b2f40920',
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
                    request_id: '58d2b7e4-1f93-4a60-9c05-4e8b3a6d0c17',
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(60))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          order: Schema.optionalKey(Schema.String),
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
    '/conversations/stream/token',
    describeRoute({
      summary: 'Create a conversation stream token',
      tags: ['Conversations'],
      operationId: 'createConversationStreamToken',
      description:
        "Realtime streaming of conversation events uses Server-Sent Events (SSE). It is an opt-in feature, enabled per workspace. Contact Intercom to turn it on.\n\nIssue a token that a contact's client uses to subscribe to a realtime stream of that contact's conversation events.\n\nTokens are short-lived, so call this endpoint again before `expires_at` to get a fresh one. Use the `revoke` link in the response to end every active token for the contact.\n\nRequires the `read_conversations` permission.\n",
      responses: {
        '200': {
          description: 'Token issued',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'conversation_stream_token',
                    expires_at: 1731241200,
                    stream: {
                      provider: 'ably',
                      url: 'main.realtime.ably.net',
                      channel: 'conversation_stream:abc123:6710a1b2c3d4e5f6a7b8c9d0',
                      token: '<stream token>',
                    },
                    links: {
                      self: {
                        href: 'https://api.intercom.io/conversations/stream/token',
                        method: 'POST',
                      },
                      revoke: {
                        href: 'https://api.intercom.io/conversations/stream/token?external_id=contact-1234',
                        method: 'DELETE',
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationStreamTokenSchema)),
            },
          },
        },
        '400': { description: '`external_id` is missing' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '7d3e1f0a-5b2c-4a96-8c41-0e9f6b2d7a35',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The access token is limited to the conversations of the teammate who installed the app',
        },
        '404': {
          description:
            'The contact was not found, or the conversation stream is not available for the workspace',
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateConversationStreamTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/stream/token',
    describeRoute({
      summary: 'Revoke conversation stream tokens',
      tags: ['Conversations'],
      operationId: 'revokeConversationStreamTokens',
      description:
        'Realtime streaming of conversation events uses Server-Sent Events (SSE). It is an opt-in feature, enabled per workspace. Contact Intercom to turn it on.\n\nRevoke every active conversation stream token for a contact. Call this when the contact signs out or you suspect a token has been exposed.\n\nRequires the `read_conversations` permission.\n',
      responses: {
        '204': { description: 'Tokens revoked' },
        '400': { description: '`external_id` is missing' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '2c8a4e6b-9f1d-4b73-a5e0-6d1c3f8b9a47',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The access token is limited to the conversations of the teammate who installed the app',
        },
        '404': {
          description:
            'The contact was not found, or the conversation stream is not available for the workspace',
        },
        '502': {
          description: 'The realtime provider did not confirm the revocation. Retry the request.',
        },
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/attributes',
    describeRoute({
      summary: 'List all conversation attributes',
      tags: ['Conversations Attributes'],
      operationId: 'listConversationAttributes',
      description: 'You can fetch a list of all conversation attributes for your workspace.',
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
                        type: 'conversation_attribute',
                        id: 3,
                        name: 'test 2',
                        description: '',
                        data_type: 'string',
                        required: false,
                        visible_to_team_ids: [],
                        archived: false,
                        created_at: 1777473061,
                        updated_at: 1777473061,
                        admin_id: '16',
                        multiline: false,
                      },
                      {
                        type: 'conversation_attribute',
                        id: 2,
                        name: 'test list',
                        description: '',
                        data_type: 'list',
                        required: false,
                        visible_to_team_ids: [],
                        archived: false,
                        created_at: 1777472538,
                        updated_at: 1777537799,
                        admin_id: '16',
                        options: [
                          {
                            id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                            label: '1',
                            archived: false,
                          },
                          {
                            id: 'b2c3d4e5-f6a7-8901-bcde-f01234567891',
                            label: '2',
                            archived: false,
                          },
                          {
                            id: 'c3d4e5f6-a7b8-9012-cdef-012345678912',
                            label: '3',
                            archived: false,
                          },
                        ],
                      },
                      {
                        type: 'conversation_attribute',
                        id: 6,
                        name: 'Ref to Test',
                        description: '',
                        data_type: 'relationship',
                        required: false,
                        visible_to_team_ids: [],
                        archived: false,
                        created_at: 1777547482,
                        updated_at: 1777547482,
                        admin_id: '16',
                        reference: { type: 'many', object_type_id: 'Test_Object' },
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationAttributeListSchema)),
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
                    request_id: '310f55b0-2660-43e8-bed4-7e82b2f40920',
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
          include_archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
    '/conversations/attributes',
    describeRoute({
      summary: 'Create a conversation attribute',
      tags: ['Conversations Attributes'],
      operationId: 'createConversationAttribute',
      description: 'Create a new conversation attribute.',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'conversation_attribute',
                    id: 8,
                    name: 'api_test_attr',
                    description: 'Created via API test',
                    data_type: 'string',
                    required: false,
                    visible_to_team_ids: [],
                    archived: false,
                    created_at: 1778239701,
                    updated_at: 1778239701,
                    admin_id: '16',
                    multiline: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationAttributeSchema)),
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
                    request_id: '310f55b0-2660-43e8-bed4-7e82b2f40920',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              examples: {
                'Invalid data_type': {
                  value: {
                    type: 'error.list',
                    request_id: '4be81317-ba5a-455a-a80d-862fe4ad888b',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          "data_type 'invalid_type' is not valid. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files",
                      },
                    ],
                  },
                },
                'List without options': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Data type is list but no list options were given',
                      },
                    ],
                  },
                },
                'List with too few options': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'options requires a minimum of 2 items for list type attributes',
                      },
                    ],
                  },
                },
                'Relationship without object_type_id': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2f311a-16ce-4192-a29e-c0ffeed62316',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'reference.object_type_id is required',
                      },
                    ],
                  },
                },
                'Name already exists': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'An attribute with that name already exists',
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
    validator('json', Schema.toStandardSchemaV1(CreateConversationAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/attributes/:id',
    describeRoute({
      summary: 'Get a conversation attribute',
      tags: ['Conversations Attributes'],
      operationId: 'getConversationAttribute',
      description: 'Retrieve a single conversation attribute by ID.',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'conversation_attribute',
                    id: 3,
                    name: 'test 2',
                    description: '',
                    data_type: 'string',
                    required: false,
                    visible_to_team_ids: [],
                    archived: false,
                    created_at: 1777473061,
                    updated_at: 1777473061,
                    admin_id: '16',
                    multiline: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationAttributeSchema)),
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
                    request_id: '310f55b0-2660-43e8-bed4-7e82b2f40920',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Conversation attribute not found',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'conversation_attribute_not_found',
                        message: 'Conversation attribute not found',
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
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/conversations/attributes/:id',
    describeRoute({
      summary: 'Update a conversation attribute',
      tags: ['Conversations Attributes'],
      operationId: 'updateConversationAttribute',
      description: 'Update an existing conversation attribute.',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'conversation_attribute',
                    id: 8,
                    name: 'api_test_renamed',
                    description: 'Updated via API',
                    data_type: 'string',
                    required: false,
                    visible_to_team_ids: [],
                    archived: false,
                    created_at: 1778239701,
                    updated_at: 1778239718,
                    admin_id: '16',
                    multiline: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationAttributeSchema)),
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
                    request_id: '310f55b0-2660-43e8-bed4-7e82b2f40920',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Conversation attribute not found',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'conversation_attribute_not_found',
                        message: 'Conversation attribute not found',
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
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              examples: {
                'Options not allowed on update': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2f6ef8-16e8-4198-a2a8-c0ffeed95548',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'options is not allowed on update. Use /conversations/attributes/:id/options to manage list options',
                      },
                    ],
                  },
                },
                'Name already exists': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'An attribute with that name already exists',
                      },
                    ],
                  },
                },
                'Name too long': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'name exceeds the maximum length of 191 characters',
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
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    validator('json', Schema.toStandardSchemaV1(UpdateConversationAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/attributes/:id',
    describeRoute({
      summary: 'Delete (archive) a conversation attribute',
      tags: ['Conversations Attributes'],
      operationId: 'deleteConversationAttribute',
      description:
        'Archive a conversation attribute (soft delete). The attribute is marked as archived but not permanently deleted.',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'conversation_attribute',
                    id: 8,
                    name: 'api_test_renamed',
                    description: 'Updated via API',
                    data_type: 'string',
                    required: false,
                    visible_to_team_ids: [],
                    archived: true,
                    created_at: 1778239701,
                    updated_at: 1778239721,
                    admin_id: '16',
                    multiline: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationAttributeSchema)),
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
                    request_id: '310f55b0-2660-43e8-bed4-7e82b2f40920',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Conversation attribute not found',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'conversation_attribute_not_found',
                        message: 'Conversation attribute not found',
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
          description: 'Attribute has dependent objects',
          content: {
            'application/json': {
              examples: {
                'Dependent objects': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'data_invalid',
                        message: 'The attribute you are trying to archive has dependent objects',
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
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/conversations/attributes/:id/options',
    describeRoute({
      summary: 'Add an option to a list conversation attribute',
      tags: ['Conversations Attributes'],
      operationId: 'createConversationAttributeOption',
      description:
        'Add a new option to a list-type conversation attribute. Returns the full attribute with the updated options array.',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'conversation_attribute',
                    id: 2,
                    name: 'test list',
                    description: '',
                    data_type: 'list',
                    required: false,
                    visible_to_team_ids: [],
                    archived: false,
                    created_at: 1777472538,
                    updated_at: 1778240000,
                    admin_id: '16',
                    options: [
                      { id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', label: '1', archived: false },
                      { id: 'b2c3d4e5-f6a7-8901-bcde-f01234567891', label: '2', archived: false },
                      { id: 'c3d4e5f6-a7b8-9012-cdef-012345678912', label: '3', archived: false },
                      {
                        id: 'd4e5f6a7-b8c9-0123-defa-123456789023',
                        label: 'High',
                        archived: false,
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationAttributeSchema)),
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
                    request_id: '310f55b0-2660-43e8-bed4-7e82b2f40920',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Conversation attribute not found',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'conversation_attribute_not_found',
                        message: 'Conversation attribute not found',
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
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              examples: {
                'Not a list type': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Options can only be managed on list attributes',
                      },
                    ],
                  },
                },
                'Label required': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: 'label is required' }],
                  },
                },
                'Label not a string': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: 'label must be a string' }],
                  },
                },
                'Unexpected key in body': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: "only 'label' is accepted" }],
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
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    validator('json', Schema.toStandardSchemaV1(CreateConversationAttributeOptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/attributes/:id/options/:option_id',
    describeRoute({
      summary: 'Update an option on a list conversation attribute',
      tags: ['Conversations Attributes'],
      operationId: 'updateConversationAttributeOption',
      description:
        'Update the label of a single option on a list-type conversation attribute. Returns the full attribute with the updated options array.',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'conversation_attribute',
                    id: 2,
                    name: 'test list',
                    description: '',
                    data_type: 'list',
                    required: false,
                    visible_to_team_ids: [],
                    archived: false,
                    created_at: 1777472538,
                    updated_at: 1778240001,
                    admin_id: '16',
                    options: [
                      {
                        id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                        label: 'Renamed',
                        archived: false,
                      },
                      { id: 'b2c3d4e5-f6a7-8901-bcde-f01234567891', label: '2', archived: false },
                      { id: 'c3d4e5f6-a7b8-9012-cdef-012345678912', label: '3', archived: false },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationAttributeSchema)),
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
                    request_id: '310f55b0-2660-43e8-bed4-7e82b2f40920',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Conversation attribute or option not found',
          content: {
            'application/json': {
              examples: {
                'Attribute not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'conversation_attribute_not_found',
                        message: 'Conversation attribute not found',
                      },
                    ],
                  },
                },
                'Option not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'conversation_attribute_not_found',
                        message: 'List option not found',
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
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              examples: {
                'Not a list type': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Options can only be managed on list attributes',
                      },
                    ],
                  },
                },
                'Label required': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: 'label is required' }],
                  },
                },
                'Label not a string': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: 'label must be a string' }],
                  },
                },
                'Unexpected key in body': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: "only 'label' is accepted" }],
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
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          option_id: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateConversationAttributeOptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/attributes/:id/options/:option_id',
    describeRoute({
      summary: 'Archive an option on a list conversation attribute',
      tags: ['Conversations Attributes'],
      operationId: 'deleteConversationAttributeOption',
      description:
        'Archive a single option on a list-type conversation attribute (soft delete). The option remains in the response with `archived: true`. Returns the full attribute with the updated options array.',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'conversation_attribute',
                    id: 2,
                    name: 'test list',
                    description: '',
                    data_type: 'list',
                    required: false,
                    visible_to_team_ids: [],
                    archived: false,
                    created_at: 1777472538,
                    updated_at: 1778240002,
                    admin_id: '16',
                    options: [
                      { id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', label: '1', archived: true },
                      { id: 'b2c3d4e5-f6a7-8901-bcde-f01234567891', label: '2', archived: false },
                      { id: 'c3d4e5f6-a7b8-9012-cdef-012345678912', label: '3', archived: false },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationAttributeSchema)),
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
                    request_id: '310f55b0-2660-43e8-bed4-7e82b2f40920',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Conversation attribute or option not found',
          content: {
            'application/json': {
              examples: {
                'Attribute not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'conversation_attribute_not_found',
                        message: 'Conversation attribute not found',
                      },
                    ],
                  },
                },
                'Option not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'conversation_attribute_not_found',
                        message: 'List option not found',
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
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              examples: {
                'Not a list type': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Options can only be managed on list attributes',
                      },
                    ],
                  },
                },
                'Minimum options': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'You must have at least 2 options on a list type data attribute',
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
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          option_id: Schema.String,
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
