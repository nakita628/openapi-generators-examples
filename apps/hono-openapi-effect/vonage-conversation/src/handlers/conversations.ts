import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  LinksConversationSchema,
  LinksConversationsListSchema,
  ActionSchema,
  ChannelSchema,
  ConversationIdSchema,
  ConversationPropertiesSchema,
  DisplayNameSchema,
  EventBodySchema,
  EventIdSchema,
  EventMethodSchema,
  EventRetrievedSchema,
  EventTypeSchema,
  EventUrlSchema,
  FormatSchema,
  HrefConversationSchema,
  HrefEventSchema,
  HrefMemberSchema,
  ImageUrlSchema,
  InitiatorSchema,
  KnockerIdSchema,
  MediaSchema,
  MemberActionSchema,
  MemberIdSchema,
  MemberIdInvitingSchema,
  MemberStateSchema,
  NameConversationSchema,
  NameUserSchema,
  PageSizeSchema,
  RecordIndexSchema,
  SplitSchema,
  TimestampResConversationSchema,
  TimestampResEventSchema,
  TimestampResMemberSchema,
  UserIdSchema,
  ConversationLiteResponse,
  SuccessEmptyJSONResponse,
} from '../components'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    describeRoute({
      deprecated: true,
      description:
        'This endpoint is **DEPRECATED**. Please use [/v0.2/conversations](/api/conversation.v2#get-conversations).\n\nList all conversations associated with your application. This endpoint required an admin JWT. To find all conversations for the currently logged in user, see [GET /users/:id/conversations](#getuserConversations)',
      operationId: 'listConversations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _embedded: Schema.Struct({
                      conversations: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            _links: Schema.optionalKey(
                              Schema.Struct({
                                self: Schema.optionalKey(
                                  Schema.Struct({
                                    href: Schema.optionalKey(HrefConversationSchema),
                                  }),
                                ),
                              }),
                            ),
                            name: NameConversationSchema,
                            uuid: ConversationIdSchema,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) => ['href'].every((key) => key in input)),
                        ),
                      ),
                    }).annotate({
                      description:
                        'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
                    }),
                    _links: LinksConversationsListSchema,
                    count: Schema.Number.annotate({
                      description: 'The total number of records returned by your request.',
                      jsonSchemaExamples: ['100'],
                    }),
                    page_size: PageSizeSchema,
                    record_index: RecordIndexSchema,
                  }),
                ),
              ),
            },
          },
          description: 'List Conversations Response Payload Object.',
        },
      },
      summary: 'List conversations',
      tags: ['conversation'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_start: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-01-01 10:00:00'] }),
          ),
          date_end: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-01-01 12:00:00'] }),
          ),
          page_size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({
              description: 'The amount of records returned in this response',
              jsonSchemaExamples: [50],
            }),
          record_index: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({
              description:
                'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
              jsonSchemaExamples: [0],
            }),
          order: Schema.Literals(['asc', 'desc', 'ASC', 'DESC']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations',
    describeRoute({
      operationId: 'createConversation',
      responses: { '200': ConversationLiteResponse },
      summary: 'Create a conversation',
      tags: ['conversation'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(DisplayNameSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameConversationSchema),
          properties: Schema.optionalKey(ConversationPropertiesSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id',
    describeRoute({
      operationId: 'retrieveConversation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _links: Schema.optionalKey(LinksConversationSchema),
                    api_key: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The API key for your account' }),
                    ),
                    display_name: Schema.optionalKey(DisplayNameSchema),
                    members: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          channel: Schema.optionalKey(ChannelSchema),
                          initiator: Schema.optionalKey(InitiatorSchema),
                          member_id: Schema.optionalKey(MemberIdSchema),
                          name: Schema.optionalKey(NameUserSchema),
                          state: Schema.optionalKey(MemberStateSchema),
                          timestamp: Schema.optionalKey(TimestampResMemberSchema),
                          user_id: Schema.optionalKey(UserIdSchema),
                        }),
                      ).annotate({
                        description: 'Users associated to this conversation as members',
                      }),
                    ),
                    name: Schema.optionalKey(NameConversationSchema),
                    numbers: Schema.optionalKey(Schema.Struct({})),
                    properties: Schema.optionalKey(
                      Schema.Struct({
                        video: Schema.optionalKey(
                          Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                        ),
                      }),
                    ),
                    sequence_number: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
                        jsonSchemaExamples: ['1'],
                      }),
                    ),
                    timestamp: Schema.optionalKey(TimestampResConversationSchema),
                    uuid: ConversationIdSchema,
                  }).annotate({ description: 'Conversation Object' }),
                ),
              ),
            },
          },
          description: 'Retrieve a conversation',
        },
      },
      summary: 'Retrieve a conversation',
      tags: ['conversation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id',
    describeRoute({
      operationId: 'replaceConversation',
      responses: { '200': ConversationLiteResponse },
      summary: 'Update a conversation',
      tags: ['conversation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(DisplayNameSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameConversationSchema),
          properties: Schema.optionalKey(ConversationPropertiesSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id',
    describeRoute({
      operationId: 'deleteConversation',
      responses: { '200': SuccessEmptyJSONResponse },
      summary: 'Delete a conversation',
      tags: ['conversation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events',
    describeRoute({
      deprecated: true,
      description:
        'This endpoint is **DEPRECATED**. Please use [/v0.2/events](/api/conversation.v2#get-events).',
      operationId: 'getEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EventRetrievedSchema))),
            },
          },
          description: 'Retrieve Events Response Payload Object',
        },
      },
      summary: 'List events',
      tags: ['event'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/events',
    describeRoute({
      operationId: 'createEvent',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    href: Schema.optionalKey(HrefEventSchema),
                    id: Schema.optionalKey(EventIdSchema),
                    timestamp: Schema.optionalKey(TimestampResEventSchema),
                  }).annotate({ description: 'Create New Event Response Payload Object' }),
                ),
              ),
            },
          },
          description: 'Create New Event Response Payload Object',
        },
      },
      summary: 'Create an event',
      tags: ['event'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.optionalKey(EventBodySchema),
          from: MemberIdSchema,
          to: Schema.optionalKey(MemberIdSchema),
          type: EventTypeSchema,
        }).annotate({ description: 'Create New Event Request Payload Object' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events/:event_id',
    describeRoute({
      operationId: 'getEvent',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventRetrievedSchema)),
            },
          },
          description: 'Retrieve an event Content Payload',
        },
      },
      summary: 'Retrieve an event',
      tags: ['event'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, event_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/events/:event_id',
    describeRoute({
      operationId: 'deleteEvent',
      responses: { '200': SuccessEmptyJSONResponse },
      summary: 'Delete an event',
      tags: ['event'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, event_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members',
    describeRoute({
      deprecated: true,
      description:
        'This endpoint is **DEPRECATED**. Please use [/v0.2/members](/api/conversation.v2#get-members).',
      operationId: 'getMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      name: NameUserSchema,
                      state: MemberStateSchema,
                      user_id: UserIdSchema,
                      user_name: NameUserSchema,
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Members List Object',
        },
      },
      summary: 'List members',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/members',
    describeRoute({
      operationId: 'createMember',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    channel: Schema.optionalKey(ChannelSchema),
                    href: Schema.optionalKey(HrefMemberSchema),
                    id: Schema.optionalKey(MemberIdSchema),
                    initiator: Schema.optionalKey(InitiatorSchema),
                    state: Schema.optionalKey(MemberStateSchema),
                    timestamp: Schema.optionalKey(TimestampResMemberSchema),
                    user_id: Schema.optionalKey(UserIdSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Create or invite Member in invite state ',
        },
      },
      summary: 'Create a member',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(MemberActionSchema),
          channel: ChannelSchema,
          knocking_id: Schema.optionalKey(KnockerIdSchema),
          media: Schema.optionalKey(MediaSchema),
          member_id: Schema.optionalKey(MemberIdSchema),
          member_id_inviting: Schema.optionalKey(MemberIdInvitingSchema),
          user_id: UserIdSchema,
        }).annotate({ description: 'Create a Member in invite state ' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members/:member_id',
    describeRoute({
      operationId: 'getMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    href: Schema.optionalKey(HrefMemberSchema),
                    id: Schema.optionalKey(MemberIdSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Retrieve member payload',
        },
      },
      summary: 'Retrieve a member',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/members/:member_id',
    describeRoute({
      operationId: 'updateMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    href: Schema.optionalKey(HrefMemberSchema),
                    id: Schema.optionalKey(MemberIdSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Member retrieved',
        },
      },
      summary: 'Update a member',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, member_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(MemberActionSchema),
          channel: Schema.optionalKey(ChannelSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/members/:member_id',
    describeRoute({
      operationId: 'deleteMember',
      responses: { '200': SuccessEmptyJSONResponse },
      summary: 'Delete a member',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/record',
    describeRoute({
      operationId: 'recordConversation',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Record a conversation',
      tags: ['conversation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: ActionSchema,
          event_method: Schema.optionalKey(EventMethodSchema),
          event_url: Schema.optionalKey(EventUrlSchema),
          format: Schema.optionalKey(FormatSchema),
          split: Schema.optionalKey(SplitSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
