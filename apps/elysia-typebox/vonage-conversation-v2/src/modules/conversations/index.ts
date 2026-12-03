import { Elysia } from 'elysia'
import {
  AllEventsSchema,
  ConversationDisplayNameSchema,
  ConversationImageUrlSchema,
  ConversationListSchema,
  ConversationNameSchema,
  CustomEventSchema,
  EventSchema,
  MemberSchema,
  MemberInvitedEventSchema,
  MemberLeftEventSchema,
  MemberListSchema,
  TextEventSchema,
} from '../../components/schemas'
import { ConversationsModel } from './model'

export const conversations = new Elysia()
  .model({
    AllEvents: AllEventsSchema,
    ConversationDisplayName: ConversationDisplayNameSchema,
    ConversationImageUrl: ConversationImageUrlSchema,
    ConversationList: ConversationListSchema,
    ConversationName: ConversationNameSchema,
    CustomEvent: CustomEventSchema,
    Event: EventSchema,
    Member: MemberSchema,
    MemberInvitedEvent: MemberInvitedEventSchema,
    MemberLeftEvent: MemberLeftEventSchema,
    MemberList: MemberListSchema,
    TextEvent: TextEventSchema,
  })
  .get('/conversations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.getConversationsQuery,
    response: { 200: ConversationsModel.getConversationsResponse200 },
    detail: {
      tags: ['conversation'],
      summary: 'List Conversations',
      description:
        "Please note that not all data is available in the list endpoint. Once \nyou've identified the conversation you need to work with, use the \n[GET /conversations/:id](#get-conversation) endpoint to fetch all of the conversation details\n",
      operationId: 'get-conversations',
    },
  })
  .get('/conversations/:conversation_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getEventsParams,
    query: ConversationsModel.getEventsQuery,
    response: { 200: ConversationsModel.getEventsResponse200 },
    detail: { tags: ['event'], summary: 'List Events', operationId: 'get-events' },
  })
  .get('/conversations/:conversation_id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getMembersParams,
    query: ConversationsModel.getMembersQuery,
    response: { 200: ConversationsModel.getMembersResponse200 },
    detail: { tags: ['member'], summary: 'List Members', operationId: 'get-members' },
  })
