import { Elysia } from 'elysia'
import {
  ApiPaginationSchema,
  ConversationSchema,
  EndpointGetConversationsIDSchema,
  EndpointGetConversationsIDMessagesSchema,
  EndpointGetConversationsIDStatusesSchema,
  EndpointGetConversationsStatusesSchema,
  EndpointPatchConversationsIDStatusesSchema,
  EndpointPostConversationsIDMessagesSchema,
  EndpointPostConversationsIDSchedulesSchema,
  EndpointPostConversationsIDSearchesSchema,
  EndpointPostConversationsSchedulesSchema,
  EndpointPostConversationsSearchesSchema,
  MemberSchema,
  MessageSchema,
  UserSchema,
} from '../../components/schemas'
import { ConversationsModel } from './model'

export const conversations = new Elysia()
  .model({
    ApiPagination: ApiPaginationSchema,
    Conversation: ConversationSchema,
    EndpointGetConversationsID: EndpointGetConversationsIDSchema,
    EndpointGetConversationsIDMessages: EndpointGetConversationsIDMessagesSchema,
    EndpointGetConversationsIDStatuses: EndpointGetConversationsIDStatusesSchema,
    EndpointGetConversationsStatuses: EndpointGetConversationsStatusesSchema,
    EndpointPatchConversationsIDStatuses: EndpointPatchConversationsIDStatusesSchema,
    EndpointPostConversationsIDMessages: EndpointPostConversationsIDMessagesSchema,
    EndpointPostConversationsIDSchedules: EndpointPostConversationsIDSchedulesSchema,
    EndpointPostConversationsIDSearches: EndpointPostConversationsIDSearchesSchema,
    EndpointPostConversationsSchedules: EndpointPostConversationsSchedulesSchema,
    EndpointPostConversationsSearches: EndpointPostConversationsSearchesSchema,
    Member: MemberSchema,
    Message: MessageSchema,
    User: UserSchema,
  })
  .post('/conversations/schedules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.postConversationsSchedulesBody,
    response: { 200: 'EndpointPostConversationsSchedules' },
    detail: {
      tags: ['conversations'],
      description:
        "Paginated report of information about messages contributed by conversation and date. Only conversations that exist within the current access token's bubble are considered in the calculations. Optionally roll up all conversations to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages.",
      operationId: 'postConversationsSchedules',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
  .post('/conversations/searches', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.postConversationsSearchesBody,
    response: { 200: 'EndpointPostConversationsSearches' },
    detail: {
      tags: ['conversations'],
      description:
        'Fetch messages authored from within the current bubble that match a query string passed in as a search parameter along with their relevancy score.',
      operationId: 'postConversationsSearches',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
  .get('/conversations/statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.getConversationsStatusesQuery,
    response: { 200: 'EndpointGetConversationsStatuses' },
    detail: {
      tags: ['conversations'],
      description:
        "Retrieve conversations that you are participating in with users who exists within the same bubble, along with your current relationship with the conversations. The user_a / user_b properties of the conversation are populated with as much data as is available if the user is not you. If the user is you, only the id field is populated. There is a separate status endpoint to retrieve relationship information for individual conversations. Optionally filter: 'new' to only show conversations with messages you haven't yet seen; 'introductions' to only show conversations where users have introduced themselves to you but nothing more; 'unreplied' to only show conversations where you have introduced yourself to other users but nothing more; 'notifications' to show all conversations where the other user was the last person to message. Optionally only show conversations engaging within the existing access token's bubble. This report is limited to your ~500-1000 most recently active conversations you've engaged in within current the access token's bubble.",
      operationId: 'getConversationsStatuses',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
  .get('/conversations/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getConversationsByIDParams,
    response: { 200: 'EndpointGetConversationsID' },
    detail: {
      tags: ['conversations'],
      description:
        "Fetch an array of conversations. You can only retrieve conversations with users who exist within the current access token's bubble.",
      operationId: 'getConversationsByID',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
  .get('/conversations/:ID/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getConversationsByIDMessagesParams,
    query: ConversationsModel.getConversationsByIDMessagesQuery,
    response: { 200: 'EndpointGetConversationsIDMessages' },
    detail: {
      tags: ['conversations'],
      description:
        "Retrieve the last {limit} messages in the conversation, provided the conversations exist within the current access token's bubble. If a timeout is 0 or greater, the batch is sorted oldest first. Otherwise, if timeout is a negative number, the transcript is paginated and sorted newest first. Specify a timeout for long polling (which delays the server sending back results for up to n seconds or until results are available, whichever comes first), or default to 0 for immediate results. Optionally record your status as online along with sharing the latest message you've seen with the other conversation participant. Optionally specify a gt_message_id to retrieve only messages with an ID greater than that specified (such as greater than the latest message ID received in the last poll). Optionally only poll for messages authored by the other person in the conversation, and echo messages authored by you when sending, for a perceived increase in performance. Optionally only retrieve messages that were posted from within the current access token's bubble. Optionally specify a date formatted as YYYY-MM-DD to retrieve a transcript of messages from a single day. When record_seen is set to true, the new message count for the conversation is reset to zero.",
      operationId: 'getConversationsByIDMessages',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
  .post('/conversations/:ID/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.postConversationsByIDMessagesParams,
    body: ConversationsModel.postConversationsByIDMessagesBody,
    response: { 200: 'EndpointPostConversationsIDMessages' },
    detail: {
      tags: ['conversations'],
      description:
        "Post a message to a conversation that is with a user who exists within the current access token's bubble. Optionally specify whether emoticons should be parsed into smiley images. Optionally specify whether the message should be bubbled within the app. Additionally, optionally attach a single metadata key/value pair to the message upon submission.",
      operationId: 'postConversationsByIDMessages',
      security: [
        { explicit_flow: ['conversations_read', 'conversations_write'] },
        { implicit_flow: ['conversations_read', 'conversations_write'] },
      ],
    },
  })
  .post('/conversations/:ID/schedules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.postConversationsByIDSchedulesParams,
    body: ConversationsModel.postConversationsByIDSchedulesBody,
    response: { 200: 'EndpointPostConversationsIDSchedules' },
    detail: {
      tags: ['conversations'],
      description:
        "Paginated report of information about messages contributed by conversation and date. Only conversations that exist within the current access token's bubble are considered in the calculations. Optionally roll up all conversations to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages within the conversation(s).",
      operationId: 'postConversationsByIDSchedules',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
  .post('/conversations/:ID/searches', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.postConversationsByIDSearchesParams,
    body: ConversationsModel.postConversationsByIDSearchesBody,
    response: { 200: 'EndpointPostConversationsIDSearches' },
    detail: {
      tags: ['conversations'],
      description:
        'Fetch messages authored from within specified conversations that match a query string passed in as a search parameter along with their relevancy score.',
      operationId: 'postConversationsByIDSearches',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
  .get('/conversations/:ID/statuses', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getConversationsByIDStatusesParams,
    response: { 200: 'EndpointGetConversationsIDStatuses' },
    detail: {
      tags: ['conversations'],
      description:
        "Status information about your current relationship with one or more conversations you participating in, provided the conversations exist within the current access token's bubble.",
      operationId: 'getConversationsByIDStatuses',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
  .patch('/conversations/:ID/statuses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.patchConversationsByIDStatusesParams,
    body: ConversationsModel.patchConversationsByIDStatusesBody,
    response: { 200: 'EndpointPatchConversationsIDStatuses' },
    detail: {
      tags: ['conversations'],
      description:
        'Archive or unarchive a conversation that is with a user who exists within the same bubble.',
      operationId: 'patchConversationsByIDStatuses',
      security: [
        { explicit_flow: ['conversations_read', 'conversations_write'] },
        { implicit_flow: ['conversations_read', 'conversations_write'] },
      ],
    },
  })
