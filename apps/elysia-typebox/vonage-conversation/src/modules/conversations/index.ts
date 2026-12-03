import { Elysia, t } from 'elysia'
import {
  LinksConversationSchema,
  LinksConversationsListSchema,
  ActionSchema,
  ChannelSchema,
  ChannelTypeSchema,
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
  HrefConversationsListSchema,
  HrefEventSchema,
  HrefMemberSchema,
  ImageUrlSchema,
  InitiatorSchema,
  KnockerIdSchema,
  LegIdSchema,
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
  TimestampSchema,
  TimestampCreatedSchema,
  TimestampDestroyedSchema,
  TimestampResConversationSchema,
  TimestampResEventSchema,
  TimestampResMemberSchema,
  TimestampUpdatedSchema,
  UserIdSchema,
} from '../../components/schemas'
import { ConversationsModel } from './model'

export const conversations = new Elysia()
  .model({
    LinksConversation: LinksConversationSchema,
    LinksConversationsList: LinksConversationsListSchema,
    Action: ActionSchema,
    Channel: ChannelSchema,
    ChannelType: ChannelTypeSchema,
    ConversationId: ConversationIdSchema,
    ConversationProperties: ConversationPropertiesSchema,
    DisplayName: DisplayNameSchema,
    EventBody: EventBodySchema,
    EventId: EventIdSchema,
    EventMethod: EventMethodSchema,
    EventRetrieved: EventRetrievedSchema,
    EventType: EventTypeSchema,
    EventUrl: EventUrlSchema,
    Format: FormatSchema,
    HrefConversation: HrefConversationSchema,
    HrefConversationsList: HrefConversationsListSchema,
    HrefEvent: HrefEventSchema,
    HrefMember: HrefMemberSchema,
    ImageUrl: ImageUrlSchema,
    Initiator: InitiatorSchema,
    KnockerId: KnockerIdSchema,
    LegId: LegIdSchema,
    Media: MediaSchema,
    MemberAction: MemberActionSchema,
    MemberId: MemberIdSchema,
    MemberIdInviting: MemberIdInvitingSchema,
    MemberState: MemberStateSchema,
    NameConversation: NameConversationSchema,
    NameUser: NameUserSchema,
    PageSize: PageSizeSchema,
    RecordIndex: RecordIndexSchema,
    Split: SplitSchema,
    Timestamp: TimestampSchema,
    TimestampCreated: TimestampCreatedSchema,
    TimestampDestroyed: TimestampDestroyedSchema,
    TimestampResConversation: TimestampResConversationSchema,
    TimestampResEvent: TimestampResEventSchema,
    TimestampResMember: TimestampResMemberSchema,
    TimestampUpdated: TimestampUpdatedSchema,
    UserId: UserIdSchema,
  })
  .get('/conversations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.listConversationsQuery,
    response: { 200: ConversationsModel.listConversationsResponse200 },
    detail: {
      tags: ['conversation'],
      summary: 'List conversations',
      description:
        'This endpoint is **DEPRECATED**. Please use [/v0.2/conversations](/api/conversation.v2#get-conversations).\n\nList all conversations associated with your application. This endpoint required an admin JWT. To find all conversations for the currently logged in user, see [GET /users/:id/conversations](#getuserConversations)',
      operationId: 'listConversations',
    },
  })
  .post('/conversations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.createConversationBody,
    response: { 200: ConversationsModel.createConversationResponse200 },
    detail: {
      tags: ['conversation'],
      summary: 'Create a conversation',
      operationId: 'createConversation',
    },
  })
  .get('/conversations/:conversation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.retrieveConversationParams,
    response: { 200: ConversationsModel.retrieveConversationResponse200 },
    detail: {
      tags: ['conversation'],
      summary: 'Retrieve a conversation',
      operationId: 'retrieveConversation',
    },
  })
  .put('/conversations/:conversation_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.replaceConversationParams,
    body: ConversationsModel.replaceConversationBody,
    response: { 200: ConversationsModel.replaceConversationResponse200 },
    detail: {
      tags: ['conversation'],
      summary: 'Update a conversation',
      operationId: 'replaceConversation',
    },
  })
  .delete('/conversations/:conversation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.deleteConversationParams,
    response: { 200: ConversationsModel.deleteConversationResponse200 },
    detail: {
      tags: ['conversation'],
      summary: 'Delete a conversation',
      operationId: 'deleteConversation',
    },
  })
  .get('/conversations/:conversation_id/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getEventsParams,
    response: { 200: ConversationsModel.getEventsResponse200 },
    detail: {
      tags: ['event'],
      summary: 'List events',
      description:
        'This endpoint is **DEPRECATED**. Please use [/v0.2/events](/api/conversation.v2#get-events).',
      operationId: 'getEvents',
    },
  })
  .post('/conversations/:conversation_id/events', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.createEventParams,
    body: ConversationsModel.createEventBody,
    response: { 201: ConversationsModel.createEventResponse201 },
    detail: { tags: ['event'], summary: 'Create an event', operationId: 'createEvent' },
  })
  .get('/conversations/:conversation_id/events/:event_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getEventParams,
    response: { 200: 'EventRetrieved' },
    detail: { tags: ['event'], summary: 'Retrieve an event', operationId: 'getEvent' },
  })
  .delete('/conversations/:conversation_id/events/:event_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.deleteEventParams,
    response: { 200: ConversationsModel.deleteEventResponse200 },
    detail: { tags: ['event'], summary: 'Delete an event', operationId: 'deleteEvent' },
  })
  .get('/conversations/:conversation_id/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getMembersParams,
    response: { 200: ConversationsModel.getMembersResponse200 },
    detail: {
      tags: ['member'],
      summary: 'List members',
      description:
        'This endpoint is **DEPRECATED**. Please use [/v0.2/members](/api/conversation.v2#get-members).',
      operationId: 'getMembers',
    },
  })
  .post('/conversations/:conversation_id/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.createMemberParams,
    body: ConversationsModel.createMemberBody,
    response: { 201: ConversationsModel.createMemberResponse201 },
    detail: { tags: ['member'], summary: 'Create a member', operationId: 'createMember' },
  })
  .get('/conversations/:conversation_id/members/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getMemberParams,
    response: { 200: ConversationsModel.getMemberResponse200 },
    detail: { tags: ['member'], summary: 'Retrieve a member', operationId: 'getMember' },
  })
  .put('/conversations/:conversation_id/members/:member_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.updateMemberParams,
    body: ConversationsModel.updateMemberBody,
    response: { 200: ConversationsModel.updateMemberResponse200 },
    detail: { tags: ['member'], summary: 'Update a member', operationId: 'updateMember' },
  })
  .delete('/conversations/:conversation_id/members/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.deleteMemberParams,
    response: { 200: ConversationsModel.deleteMemberResponse200 },
    detail: { tags: ['member'], summary: 'Delete a member', operationId: 'deleteMember' },
  })
  .put('/conversations/:conversation_id/record', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.recordConversationParams,
    body: ConversationsModel.recordConversationBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['conversation'],
      summary: 'Record a conversation',
      operationId: 'recordConversation',
    },
  })
