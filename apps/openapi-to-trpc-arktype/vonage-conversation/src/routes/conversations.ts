import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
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
  LinksConversationSchema,
  LinksConversationsListSchema,
  MediaSchema,
  MemberActionSchema,
  MemberIdInvitingSchema,
  MemberIdSchema,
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
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversations: t.procedure
    .input(
      type({
        'date_start?': 'string',
        'date_end?': 'string',
        'page_size?': PageSizeSchema,
        'record_index?': RecordIndexSchema,
        'order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      }),
    )
    .output(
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
        count: type('number').describe('The total number of records returned by your request.'),
        page_size: PageSizeSchema,
        record_index: RecordIndexSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversations: t.procedure
    .input(
      type({
        'display_name?': DisplayNameSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameConversationSchema,
        'properties?': ConversationPropertiesSchema,
      }),
    )
    .output(type({ href: HrefConversationSchema, id: ConversationIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationId: t.procedure
    .input(type({ conversation_id: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationId: t.procedure
    .input(
      type({
        conversation_id: 'string',
        'display_name?': DisplayNameSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameConversationSchema,
        'properties?': ConversationPropertiesSchema,
      }),
    )
    .output(type({ href: HrefConversationSchema, id: ConversationIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationId: t.procedure
    .input(type({ conversation_id: 'string' }))
    .output(type({}).describe('Empty JSON payload'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdEvents: t.procedure
    .input(type({ conversation_id: 'string' }))
    .output(type(EventRetrievedSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdEvents: t.procedure
    .input(
      type({
        conversation_id: 'string',
        'body?': EventBodySchema,
        from: MemberIdSchema,
        'to?': MemberIdSchema,
        type: EventTypeSchema,
      }),
    )
    .output(
      type({
        'href?': HrefEventSchema,
        'id?': EventIdSchema,
        'timestamp?': TimestampResEventSchema,
      }).describe('Create New Event Response Payload Object'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdEventsEventId: t.procedure
    .input(type({ conversation_id: 'string', event_id: 'string' }))
    .output(EventRetrievedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdEventsEventId: t.procedure
    .input(type({ conversation_id: 'string', event_id: 'string' }))
    .output(type({}).describe('Empty JSON payload'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMembers: t.procedure
    .input(type({ conversation_id: 'string' }))
    .output(
      type(
        type({
          name: NameUserSchema,
          state: MemberStateSchema,
          user_id: UserIdSchema,
          user_name: NameUserSchema,
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdMembers: t.procedure
    .input(
      type({
        conversation_id: 'string',
        'action?': MemberActionSchema,
        channel: ChannelSchema,
        'knocking_id?': KnockerIdSchema,
        'media?': MediaSchema,
        'member_id?': MemberIdSchema,
        'member_id_inviting?': MemberIdInvitingSchema,
        user_id: UserIdSchema,
      }),
    )
    .output(
      type({
        'channel?': ChannelSchema,
        'href?': HrefMemberSchema,
        'id?': MemberIdSchema,
        'initiator?': InitiatorSchema,
        'state?': MemberStateSchema,
        'timestamp?': TimestampResMemberSchema,
        'user_id?': UserIdSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMembersMemberId: t.procedure
    .input(type({ conversation_id: 'string', member_id: 'string' }))
    .output(type({ 'href?': HrefMemberSchema, 'id?': MemberIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdMembersMemberId: t.procedure
    .input(
      type({
        conversation_id: 'string',
        member_id: 'string',
        'action?': MemberActionSchema,
        'channel?': ChannelSchema,
      }),
    )
    .output(type({ 'href?': HrefMemberSchema, 'id?': MemberIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdMembersMemberId: t.procedure
    .input(type({ conversation_id: 'string', member_id: 'string' }))
    .output(type({}).describe('Empty JSON payload'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdRecord: t.procedure
    .input(
      type({
        conversation_id: 'string',
        action: ActionSchema,
        'event_method?': EventMethodSchema,
        'event_url?': EventUrlSchema,
        'format?': FormatSchema,
        'split?': SplitSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
