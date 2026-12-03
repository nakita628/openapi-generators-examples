import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({
                    _embedded: Type.Object(
                      {
                        conversations: Type.Array(
                          Type.Object({
                            _links: Type.Optional(
                              Type.Object({
                                self: Type.Optional(
                                  Type.Object({ href: Type.Optional(HrefConversationSchema) }),
                                ),
                              }),
                            ),
                            name: NameConversationSchema,
                            uuid: ConversationIdSchema,
                            href: Type.Unknown(),
                          }),
                        ),
                      },
                      {
                        description:
                          'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
                      },
                    ),
                    _links: LinksConversationsListSchema,
                    count: Type.Number({
                      description: 'The total number of records returned by your request.',
                      examples: ['100'],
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
      toStandardSchemaV1(
        Type.Object({
          date_start: Type.Optional(Type.String({ examples: ['2018-01-01 10:00:00'] })),
          date_end: Type.Optional(Type.String({ examples: ['2018-01-01 12:00:00'] })),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '10',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          record_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '0',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union(
              [
                Type.Literal('asc'),
                Type.Literal('desc'),
                Type.Literal('ASC'),
                Type.Literal('DESC'),
              ],
              { default: 'asc' },
            ),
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
      toStandardSchemaV1(
        Type.Object({
          display_name: Type.Optional(DisplayNameSchema),
          image_url: Type.Optional(ImageUrlSchema),
          name: Type.Optional(NameConversationSchema),
          properties: Type.Optional(ConversationPropertiesSchema),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      _links: Type.Optional(LinksConversationSchema),
                      api_key: Type.Optional(
                        Type.String({ description: 'The API key for your account' }),
                      ),
                      display_name: Type.Optional(DisplayNameSchema),
                      members: Type.Optional(
                        Type.Array(
                          Type.Object({
                            channel: Type.Optional(ChannelSchema),
                            initiator: Type.Optional(InitiatorSchema),
                            member_id: Type.Optional(MemberIdSchema),
                            name: Type.Optional(NameUserSchema),
                            state: Type.Optional(MemberStateSchema),
                            timestamp: Type.Optional(TimestampResMemberSchema),
                            user_id: Type.Optional(UserIdSchema),
                          }),
                          { description: 'Users associated to this conversation as members' },
                        ),
                      ),
                      name: Type.Optional(NameConversationSchema),
                      numbers: Type.Optional(Type.Object({})),
                      properties: Type.Optional(
                        Type.Object({ video: Type.Optional(Type.Boolean({ examples: [false] })) }),
                      ),
                      sequence_number: Type.Optional(
                        Type.String({
                          description:
                            'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
                          examples: ['1'],
                        }),
                      ),
                      timestamp: Type.Optional(TimestampResConversationSchema),
                      uuid: ConversationIdSchema,
                    },
                    { description: 'Conversation Object' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          display_name: Type.Optional(DisplayNameSchema),
          image_url: Type.Optional(ImageUrlSchema),
          name: Type.Optional(NameConversationSchema),
          properties: Type.Optional(ConversationPropertiesSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(EventRetrievedSchema))),
            },
          },
          description: 'Retrieve Events Response Payload Object',
        },
      },
      summary: 'List events',
      tags: ['event'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      href: Type.Optional(HrefEventSchema),
                      id: Type.Optional(EventIdSchema),
                      timestamp: Type.Optional(TimestampResEventSchema),
                    },
                    { description: 'Create New Event Response Payload Object' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            body: Type.Optional(EventBodySchema),
            from: MemberIdSchema,
            to: Type.Optional(MemberIdSchema),
            type: EventTypeSchema,
          },
          { description: 'Create New Event Request Payload Object' },
        ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(EventRetrievedSchema)) },
          },
          description: 'Retrieve an event Content Payload',
        },
      },
      summary: 'Retrieve an event',
      tags: ['event'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ conversation_id: Type.String(), event_id: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ conversation_id: Type.String(), event_id: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(ChannelSchema),
                    href: Type.Optional(HrefMemberSchema),
                    id: Type.Optional(MemberIdSchema),
                    initiator: Type.Optional(InitiatorSchema),
                    state: Type.Optional(MemberStateSchema),
                    timestamp: Type.Optional(TimestampResMemberSchema),
                    user_id: Type.Optional(UserIdSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            action: Type.Optional(MemberActionSchema),
            channel: ChannelSchema,
            knocking_id: Type.Optional(KnockerIdSchema),
            media: Type.Optional(MediaSchema),
            member_id: Type.Optional(MemberIdSchema),
            member_id_inviting: Type.Optional(MemberIdInvitingSchema),
            user_id: UserIdSchema,
          },
          { description: 'Create a Member in invite state ' },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    href: Type.Optional(HrefMemberSchema),
                    id: Type.Optional(MemberIdSchema),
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
      toStandardSchemaV1(Type.Object({ conversation_id: Type.String(), member_id: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    href: Type.Optional(HrefMemberSchema),
                    id: Type.Optional(MemberIdSchema),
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
      toStandardSchemaV1(Type.Object({ conversation_id: Type.String(), member_id: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(MemberActionSchema),
          channel: Type.Optional(ChannelSchema),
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
      toStandardSchemaV1(Type.Object({ conversation_id: Type.String(), member_id: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          action: ActionSchema,
          event_method: Type.Optional(EventMethodSchema),
          event_url: Type.Optional(EventUrlSchema),
          format: Type.Optional(FormatSchema),
          split: Type.Optional(SplitSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
