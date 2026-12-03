import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  _embedded: type({
                    conversations: type(
                      type({
                        '_links?': type({ 'self?': type({ 'href?': HrefConversationSchema }) }),
                        name: NameConversationSchema,
                        uuid: ConversationIdSchema,
                        href: 'unknown',
                      }),
                    ).array(),
                  }).describe(
                    'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
                  ),
                  _links: LinksConversationsListSchema,
                  count: type('number').describe(
                    'The total number of records returned by your request.',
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
      type({
        'date_start?': 'string',
        'date_end?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 100')
          .describe('The amount of records returned in this response'),
        'record_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0')
          .describe(
            'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
          ),
        'order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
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
      type({
        'display_name?': DisplayNameSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameConversationSchema,
        'properties?': ConversationPropertiesSchema,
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
                type({
                  '_links?': LinksConversationSchema,
                  'api_key?': type('string').describe('The API key for your account'),
                  'display_name?': DisplayNameSchema,
                  'members?': type(
                    type({
                      'channel?': ChannelSchema,
                      'initiator?': InitiatorSchema,
                      'member_id?': MemberIdSchema,
                      'name?': NameUserSchema,
                      'state?': MemberStateSchema,
                      'timestamp?': TimestampResMemberSchema,
                      'user_id?': UserIdSchema,
                    }),
                  )
                    .array()
                    .describe('Users associated to this conversation as members'),
                  'name?': NameConversationSchema,
                  'numbers?': type({}),
                  'properties?': type({ 'video?': 'boolean' }),
                  'sequence_number?': type('string').describe(
                    'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
                  ),
                  'timestamp?': TimestampResConversationSchema,
                  uuid: ConversationIdSchema,
                }).describe('Conversation Object'),
              ),
            },
          },
          description: 'Retrieve a conversation',
        },
      },
      summary: 'Retrieve a conversation',
      tags: ['conversation'],
    }),
    validator('param', type({ conversation_id: 'string' })),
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
    validator('param', type({ conversation_id: 'string' })),
    validator(
      'json',
      type({
        'display_name?': DisplayNameSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameConversationSchema,
        'properties?': ConversationPropertiesSchema,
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
    validator('param', type({ conversation_id: 'string' })),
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
          content: { 'application/json': { schema: resolver(type(EventRetrievedSchema).array()) } },
          description: 'Retrieve Events Response Payload Object',
        },
      },
      summary: 'List events',
      tags: ['event'],
    }),
    validator('param', type({ conversation_id: 'string' })),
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
                type({
                  'href?': HrefEventSchema,
                  'id?': EventIdSchema,
                  'timestamp?': TimestampResEventSchema,
                }).describe('Create New Event Response Payload Object'),
              ),
            },
          },
          description: 'Create New Event Response Payload Object',
        },
      },
      summary: 'Create an event',
      tags: ['event'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    validator(
      'json',
      type({
        'body?': EventBodySchema,
        from: MemberIdSchema,
        'to?': MemberIdSchema,
        type: EventTypeSchema,
      }).describe('Create New Event Request Payload Object'),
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
    validator('param', type({ conversation_id: 'string', event_id: 'string' })),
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
    validator('param', type({ conversation_id: 'string', event_id: 'string' })),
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
                type(
                  type({
                    name: NameUserSchema,
                    state: MemberStateSchema,
                    user_id: UserIdSchema,
                    user_name: NameUserSchema,
                  }),
                ).array(),
              ),
            },
          },
          description: 'Members List Object',
        },
      },
      summary: 'List members',
      tags: ['member'],
    }),
    validator('param', type({ conversation_id: 'string' })),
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
                type({
                  'channel?': ChannelSchema,
                  'href?': HrefMemberSchema,
                  'id?': MemberIdSchema,
                  'initiator?': InitiatorSchema,
                  'state?': MemberStateSchema,
                  'timestamp?': TimestampResMemberSchema,
                  'user_id?': UserIdSchema,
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
    validator('param', type({ conversation_id: 'string' })),
    validator(
      'json',
      type({
        'action?': MemberActionSchema,
        channel: ChannelSchema,
        'knocking_id?': KnockerIdSchema,
        'media?': MediaSchema,
        'member_id?': MemberIdSchema,
        'member_id_inviting?': MemberIdInvitingSchema,
        user_id: UserIdSchema,
      }).describe('Create a Member in invite state '),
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
              schema: resolver(type({ 'href?': HrefMemberSchema, 'id?': MemberIdSchema })),
            },
          },
          description: 'Retrieve member payload',
        },
      },
      summary: 'Retrieve a member',
      tags: ['member'],
    }),
    validator('param', type({ conversation_id: 'string', member_id: 'string' })),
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
              schema: resolver(type({ 'href?': HrefMemberSchema, 'id?': MemberIdSchema })),
            },
          },
          description: 'Member retrieved',
        },
      },
      summary: 'Update a member',
      tags: ['member'],
    }),
    validator('param', type({ conversation_id: 'string', member_id: 'string' })),
    validator('json', type({ 'action?': MemberActionSchema, 'channel?': ChannelSchema })),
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
    validator('param', type({ conversation_id: 'string', member_id: 'string' })),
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
    validator('param', type({ conversation_id: 'string' })),
    validator(
      'json',
      type({
        action: ActionSchema,
        'event_method?': EventMethodSchema,
        'event_url?': EventUrlSchema,
        'format?': FormatSchema,
        'split?': SplitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
