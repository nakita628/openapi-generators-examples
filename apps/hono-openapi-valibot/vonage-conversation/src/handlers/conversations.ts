import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  _embedded: v.pipe(
                    v.object({
                      conversations: v.array(
                        v.pipe(
                          v.looseObject({
                            _links: v.optional(
                              v.partial(
                                v.object({
                                  self: v.partial(v.object({ href: HrefConversationSchema })),
                                }),
                              ),
                            ),
                            name: NameConversationSchema,
                            uuid: ConversationIdSchema,
                          }),
                          v.check((input) => ['href'].every((key) => key in input)),
                        ),
                      ),
                    }),
                    v.description(
                      'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
                    ),
                  ),
                  _links: LinksConversationsListSchema,
                  count: v.pipe(
                    v.number(),
                    v.description('The total number of records returned by your request.'),
                    v.metadata({ examples: ['100'] }),
                  ),
                  page_size: PageSizeSchema,
                  record_index: RecordIndexSchema,
                }),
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
      v.object({
        date_start: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-01-01 10:00:00'] })),
        ),
        date_end: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2018-01-01 12:00:00'] }))),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.description('The amount of records returned in this response'),
          v.metadata({ examples: [50], default: 10 }),
        ),
        record_index: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
            ),
            '0',
          ),
          v.description(
            'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
        order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC']), 'asc'),
      }),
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
      v.partial(
        v.object({
          display_name: DisplayNameSchema,
          image_url: ImageUrlSchema,
          name: NameConversationSchema,
          properties: ConversationPropertiesSchema,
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
                v.pipe(
                  v.object({
                    _links: v.optional(LinksConversationSchema),
                    api_key: v.optional(
                      v.pipe(v.string(), v.description('The API key for your account')),
                    ),
                    display_name: v.optional(DisplayNameSchema),
                    members: v.optional(
                      v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              channel: ChannelSchema,
                              initiator: InitiatorSchema,
                              member_id: MemberIdSchema,
                              name: NameUserSchema,
                              state: MemberStateSchema,
                              timestamp: TimestampResMemberSchema,
                              user_id: UserIdSchema,
                            }),
                          ),
                        ),
                        v.description('Users associated to this conversation as members'),
                      ),
                    ),
                    name: v.optional(NameConversationSchema),
                    numbers: v.optional(v.partial(v.object({}))),
                    properties: v.optional(
                      v.partial(
                        v.object({ video: v.pipe(v.boolean(), v.metadata({ examples: [false] })) }),
                      ),
                    ),
                    sequence_number: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
                        ),
                        v.metadata({ examples: ['1'] }),
                      ),
                    ),
                    timestamp: v.optional(TimestampResConversationSchema),
                    uuid: ConversationIdSchema,
                  }),
                  v.description('Conversation Object'),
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
    validator('param', v.object({ conversation_id: v.string() })),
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
    validator('param', v.object({ conversation_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          display_name: DisplayNameSchema,
          image_url: ImageUrlSchema,
          name: NameConversationSchema,
          properties: ConversationPropertiesSchema,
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
    validator('param', v.object({ conversation_id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(EventRetrievedSchema)) } },
          description: 'Retrieve Events Response Payload Object',
        },
      },
      summary: 'List events',
      tags: ['event'],
    }),
    validator('param', v.object({ conversation_id: v.string() })),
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
                v.pipe(
                  v.partial(
                    v.object({
                      href: HrefEventSchema,
                      id: EventIdSchema,
                      timestamp: TimestampResEventSchema,
                    }),
                  ),
                  v.description('Create New Event Response Payload Object'),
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
    validator('param', v.object({ conversation_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          body: v.optional(EventBodySchema),
          from: MemberIdSchema,
          to: v.optional(MemberIdSchema),
          type: EventTypeSchema,
        }),
        v.description('Create New Event Request Payload Object'),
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
          content: { 'application/json': { schema: resolver(EventRetrievedSchema) } },
          description: 'Retrieve an event Content Payload',
        },
      },
      summary: 'Retrieve an event',
      tags: ['event'],
    }),
    validator('param', v.object({ conversation_id: v.string(), event_id: v.string() })),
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
    validator('param', v.object({ conversation_id: v.string(), event_id: v.string() })),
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
                v.array(
                  v.object({
                    name: NameUserSchema,
                    state: MemberStateSchema,
                    user_id: UserIdSchema,
                    user_name: NameUserSchema,
                  }),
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
    validator('param', v.object({ conversation_id: v.string() })),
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
                v.partial(
                  v.object({
                    channel: ChannelSchema,
                    href: HrefMemberSchema,
                    id: MemberIdSchema,
                    initiator: InitiatorSchema,
                    state: MemberStateSchema,
                    timestamp: TimestampResMemberSchema,
                    user_id: UserIdSchema,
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
    validator('param', v.object({ conversation_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          action: v.optional(MemberActionSchema),
          channel: ChannelSchema,
          knocking_id: v.optional(KnockerIdSchema),
          media: v.optional(MediaSchema),
          member_id: v.optional(MemberIdSchema),
          member_id_inviting: v.optional(MemberIdInvitingSchema),
          user_id: UserIdSchema,
        }),
        v.description('Create a Member in invite state '),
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
              schema: resolver(v.partial(v.object({ href: HrefMemberSchema, id: MemberIdSchema }))),
            },
          },
          description: 'Retrieve member payload',
        },
      },
      summary: 'Retrieve a member',
      tags: ['member'],
    }),
    validator('param', v.object({ conversation_id: v.string(), member_id: v.string() })),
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
              schema: resolver(v.partial(v.object({ href: HrefMemberSchema, id: MemberIdSchema }))),
            },
          },
          description: 'Member retrieved',
        },
      },
      summary: 'Update a member',
      tags: ['member'],
    }),
    validator('param', v.object({ conversation_id: v.string(), member_id: v.string() })),
    validator('json', v.partial(v.object({ action: MemberActionSchema, channel: ChannelSchema }))),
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
    validator('param', v.object({ conversation_id: v.string(), member_id: v.string() })),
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
    validator('param', v.object({ conversation_id: v.string() })),
    validator(
      'json',
      v.object({
        action: ActionSchema,
        event_method: v.optional(EventMethodSchema),
        event_url: v.optional(EventUrlSchema),
        format: v.optional(FormatSchema),
        split: v.optional(SplitSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
