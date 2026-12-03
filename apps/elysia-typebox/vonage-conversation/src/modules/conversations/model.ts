import { t, type UnwrapSchema } from 'elysia'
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
} from '../../components/schemas'

export const ConversationsModel = {
  listConversationsQuery: t.Object({
    date_start: t.Optional(t.String({ example: '2018-01-01 10:00:00' })),
    date_end: t.Optional(t.String({ example: '2018-01-01 12:00:00' })),
    page_size: t.Optional(
      t.Number({
        minimum: 1,
        maximum: 100,
        example: 50,
        description: 'The amount of records returned in this response',
        default: 10,
      }),
    ),
    record_index: t.Optional(
      t.Number({
        minimum: 0,
        example: 0,
        description:
          'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
        default: 0,
      }),
    ),
    order: t.Optional(t.UnionEnum(['asc', 'desc', 'ASC', 'DESC'], { default: 'asc' })),
  }),
  listConversationsResponse200: t.Object({
    _embedded: t.Object(
      {
        conversations: t.Array(
          t.Object({
            _links: t.Optional(
              t.Object({
                self: t.Optional(t.Object({ href: t.Optional(HrefConversationSchema) })),
              }),
            ),
            name: NameConversationSchema,
            uuid: ConversationIdSchema,
          }),
        ),
      },
      {
        description:
          'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
      },
    ),
    _links: LinksConversationsListSchema,
    count: t.Number({
      example: '100',
      description: 'The total number of records returned by your request.',
    }),
    page_size: PageSizeSchema,
    record_index: RecordIndexSchema,
  }),
  createConversationBody: t.Object({
    display_name: t.Optional(DisplayNameSchema),
    image_url: t.Optional(ImageUrlSchema),
    name: t.Optional(NameConversationSchema),
    properties: t.Optional(ConversationPropertiesSchema),
  }),
  createConversationResponse200: t.Object({
    href: HrefConversationSchema,
    id: ConversationIdSchema,
  }),
  retrieveConversationParams: t.Object({ conversation_id: t.String() }),
  retrieveConversationResponse200: t.Object(
    {
      _links: t.Optional(LinksConversationSchema),
      api_key: t.Optional(t.String({ description: 'The API key for your account' })),
      display_name: t.Optional(DisplayNameSchema),
      members: t.Optional(
        t.Array(
          t.Object({
            channel: t.Optional(ChannelSchema),
            initiator: t.Optional(InitiatorSchema),
            member_id: t.Optional(MemberIdSchema),
            name: t.Optional(NameUserSchema),
            state: t.Optional(MemberStateSchema),
            timestamp: t.Optional(TimestampResMemberSchema),
            user_id: t.Optional(UserIdSchema),
          }),
          { description: 'Users associated to this conversation as members' },
        ),
      ),
      name: t.Optional(NameConversationSchema),
      numbers: t.Optional(t.Object({})),
      properties: t.Optional(t.Object({ video: t.Optional(t.Boolean({ example: false })) })),
      sequence_number: t.Optional(
        t.String({
          example: '1',
          description:
            'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
        }),
      ),
      timestamp: t.Optional(TimestampResConversationSchema),
      uuid: ConversationIdSchema,
    },
    { description: 'Conversation Object' },
  ),
  replaceConversationParams: t.Object({ conversation_id: t.String() }),
  replaceConversationBody: t.Object({
    display_name: t.Optional(DisplayNameSchema),
    image_url: t.Optional(ImageUrlSchema),
    name: t.Optional(NameConversationSchema),
    properties: t.Optional(ConversationPropertiesSchema),
  }),
  replaceConversationResponse200: t.Object({
    href: HrefConversationSchema,
    id: ConversationIdSchema,
  }),
  deleteConversationParams: t.Object({ conversation_id: t.String() }),
  deleteConversationResponse200: t.Object({}, { example: {}, description: 'Empty JSON payload' }),
  getEventsParams: t.Object({ conversation_id: t.String() }),
  getEventsResponse200: t.Array(EventRetrievedSchema),
  createEventParams: t.Object({ conversation_id: t.String() }),
  createEventBody: t.Object(
    {
      body: t.Optional(EventBodySchema),
      from: MemberIdSchema,
      to: t.Optional(MemberIdSchema),
      type: EventTypeSchema,
    },
    { description: 'Create New Event Request Payload Object' },
  ),
  createEventResponse201: t.Object(
    {
      href: t.Optional(HrefEventSchema),
      id: t.Optional(EventIdSchema),
      timestamp: t.Optional(TimestampResEventSchema),
    },
    { description: 'Create New Event Response Payload Object' },
  ),
  getEventParams: t.Object({ conversation_id: t.String(), event_id: t.String() }),
  deleteEventParams: t.Object({ conversation_id: t.String(), event_id: t.String() }),
  deleteEventResponse200: t.Object({}, { example: {}, description: 'Empty JSON payload' }),
  getMembersParams: t.Object({ conversation_id: t.String() }),
  getMembersResponse200: t.Array(
    t.Object({
      name: NameUserSchema,
      state: MemberStateSchema,
      user_id: UserIdSchema,
      user_name: NameUserSchema,
    }),
  ),
  createMemberParams: t.Object({ conversation_id: t.String() }),
  createMemberBody: t.Object(
    {
      action: t.Optional(MemberActionSchema),
      channel: ChannelSchema,
      knocking_id: t.Optional(KnockerIdSchema),
      media: t.Optional(MediaSchema),
      member_id: t.Optional(MemberIdSchema),
      member_id_inviting: t.Optional(MemberIdInvitingSchema),
      user_id: UserIdSchema,
    },
    { description: 'Create a Member in invite state ' },
  ),
  createMemberResponse201: t.Object({
    channel: t.Optional(ChannelSchema),
    href: t.Optional(HrefMemberSchema),
    id: t.Optional(MemberIdSchema),
    initiator: t.Optional(InitiatorSchema),
    state: t.Optional(MemberStateSchema),
    timestamp: t.Optional(TimestampResMemberSchema),
    user_id: t.Optional(UserIdSchema),
  }),
  getMemberParams: t.Object({ conversation_id: t.String(), member_id: t.String() }),
  getMemberResponse200: t.Object({
    href: t.Optional(HrefMemberSchema),
    id: t.Optional(MemberIdSchema),
  }),
  updateMemberParams: t.Object({ conversation_id: t.String(), member_id: t.String() }),
  updateMemberBody: t.Object({
    action: t.Optional(MemberActionSchema),
    channel: t.Optional(ChannelSchema),
  }),
  updateMemberResponse200: t.Object({
    href: t.Optional(HrefMemberSchema),
    id: t.Optional(MemberIdSchema),
  }),
  deleteMemberParams: t.Object({ conversation_id: t.String(), member_id: t.String() }),
  deleteMemberResponse200: t.Object({}, { example: {}, description: 'Empty JSON payload' }),
  recordConversationParams: t.Object({ conversation_id: t.String() }),
  recordConversationBody: t.Object({
    action: ActionSchema,
    event_method: t.Optional(EventMethodSchema),
    event_url: t.Optional(EventUrlSchema),
    format: t.Optional(FormatSchema),
    split: t.Optional(SplitSchema),
  }),
} as const

export type ConversationsModel = {
  [k in keyof typeof ConversationsModel]: UnwrapSchema<(typeof ConversationsModel)[k]>
}
