import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  _embedded: z
                    .object({
                      conversations: z.array(
                        z
                          .looseObject({
                            _links: z
                              .object({
                                self: z
                                  .object({ href: HrefConversationSchema.exactOptional() })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            name: NameConversationSchema,
                            uuid: ConversationIdSchema,
                          })
                          .refine((val) => ['href'].every((key) => key in val)),
                      ),
                    })
                    .meta({
                      description:
                        'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
                    }),
                  _links: LinksConversationsListSchema,
                  count: z
                    .number()
                    .meta({
                      description: 'The total number of records returned by your request.',
                      examples: ['100'],
                    }),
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
      z.object({
        date_start: z
          .string()
          .meta({ examples: ['2018-01-01 10:00:00'] })
          .exactOptional(),
        date_end: z
          .string()
          .meta({ examples: ['2018-01-01 12:00:00'] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'The amount of records returned in this response', examples: [50] })
          .exactOptional(),
        record_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .default(0)
          .meta({
            description:
              'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
            examples: [0],
          })
          .exactOptional(),
        order: z.enum(['asc', 'desc', 'ASC', 'DESC']).default('asc').exactOptional(),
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
      z.object({
        display_name: DisplayNameSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameConversationSchema.exactOptional(),
        properties: ConversationPropertiesSchema.exactOptional(),
      }),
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
                z
                  .object({
                    _links: LinksConversationSchema.exactOptional(),
                    api_key: z
                      .string()
                      .meta({ description: 'The API key for your account' })
                      .exactOptional(),
                    display_name: DisplayNameSchema.exactOptional(),
                    members: z
                      .array(
                        z.object({
                          channel: ChannelSchema.exactOptional(),
                          initiator: InitiatorSchema.exactOptional(),
                          member_id: MemberIdSchema.exactOptional(),
                          name: NameUserSchema.exactOptional(),
                          state: MemberStateSchema.exactOptional(),
                          timestamp: TimestampResMemberSchema.exactOptional(),
                          user_id: UserIdSchema.exactOptional(),
                        }),
                      )
                      .meta({ description: 'Users associated to this conversation as members' })
                      .exactOptional(),
                    name: NameConversationSchema.exactOptional(),
                    numbers: z.object({}).exactOptional(),
                    properties: z
                      .object({
                        video: z
                          .boolean()
                          .meta({ examples: [false] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    sequence_number: z
                      .string()
                      .meta({
                        description:
                          'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
                        examples: ['1'],
                      })
                      .exactOptional(),
                    timestamp: TimestampResConversationSchema.exactOptional(),
                    uuid: ConversationIdSchema,
                  })
                  .meta({ description: 'Conversation Object' }),
              ),
            },
          },
          description: 'Retrieve a conversation',
        },
      },
      summary: 'Retrieve a conversation',
      tags: ['conversation'],
    }),
    validator('param', z.object({ conversation_id: z.string() })),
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
    validator('param', z.object({ conversation_id: z.string() })),
    validator(
      'json',
      z.object({
        display_name: DisplayNameSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameConversationSchema.exactOptional(),
        properties: ConversationPropertiesSchema.exactOptional(),
      }),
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
    validator('param', z.object({ conversation_id: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(EventRetrievedSchema)) } },
          description: 'Retrieve Events Response Payload Object',
        },
      },
      summary: 'List events',
      tags: ['event'],
    }),
    validator('param', z.object({ conversation_id: z.string() })),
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
                z
                  .object({
                    href: HrefEventSchema.exactOptional(),
                    id: EventIdSchema.exactOptional(),
                    timestamp: TimestampResEventSchema.exactOptional(),
                  })
                  .meta({ description: 'Create New Event Response Payload Object' }),
              ),
            },
          },
          description: 'Create New Event Response Payload Object',
        },
      },
      summary: 'Create an event',
      tags: ['event'],
    }),
    validator('param', z.object({ conversation_id: z.string() })),
    validator(
      'json',
      z
        .object({
          body: EventBodySchema.exactOptional(),
          from: MemberIdSchema,
          to: MemberIdSchema.exactOptional(),
          type: EventTypeSchema,
        })
        .meta({ description: 'Create New Event Request Payload Object' }),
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
    validator('param', z.object({ conversation_id: z.string(), event_id: z.string() })),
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
    validator('param', z.object({ conversation_id: z.string(), event_id: z.string() })),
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
                z.array(
                  z.object({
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
    validator('param', z.object({ conversation_id: z.string() })),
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
                z.object({
                  channel: ChannelSchema.exactOptional(),
                  href: HrefMemberSchema.exactOptional(),
                  id: MemberIdSchema.exactOptional(),
                  initiator: InitiatorSchema.exactOptional(),
                  state: MemberStateSchema.exactOptional(),
                  timestamp: TimestampResMemberSchema.exactOptional(),
                  user_id: UserIdSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Create or invite Member in invite state ',
        },
      },
      summary: 'Create a member',
      tags: ['member'],
    }),
    validator('param', z.object({ conversation_id: z.string() })),
    validator(
      'json',
      z
        .object({
          action: MemberActionSchema.exactOptional(),
          channel: ChannelSchema,
          knocking_id: KnockerIdSchema.exactOptional(),
          media: MediaSchema.exactOptional(),
          member_id: MemberIdSchema.exactOptional(),
          member_id_inviting: MemberIdInvitingSchema.exactOptional(),
          user_id: UserIdSchema,
        })
        .meta({ description: 'Create a Member in invite state ' }),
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
                z.object({
                  href: HrefMemberSchema.exactOptional(),
                  id: MemberIdSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Retrieve member payload',
        },
      },
      summary: 'Retrieve a member',
      tags: ['member'],
    }),
    validator('param', z.object({ conversation_id: z.string(), member_id: z.string() })),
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
                z.object({
                  href: HrefMemberSchema.exactOptional(),
                  id: MemberIdSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Member retrieved',
        },
      },
      summary: 'Update a member',
      tags: ['member'],
    }),
    validator('param', z.object({ conversation_id: z.string(), member_id: z.string() })),
    validator(
      'json',
      z.object({
        action: MemberActionSchema.exactOptional(),
        channel: ChannelSchema.exactOptional(),
      }),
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
    validator('param', z.object({ conversation_id: z.string(), member_id: z.string() })),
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
    validator('param', z.object({ conversation_id: z.string() })),
    validator(
      'json',
      z.object({
        action: ActionSchema,
        event_method: EventMethodSchema.exactOptional(),
        event_url: EventUrlSchema.exactOptional(),
        format: FormatSchema.exactOptional(),
        split: SplitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
