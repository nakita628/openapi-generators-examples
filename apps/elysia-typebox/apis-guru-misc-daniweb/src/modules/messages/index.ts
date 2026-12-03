import { Elysia } from 'elysia'
import {
  ApiPaginationSchema,
  AppSchema,
  ConversationSchema,
  EndpointGetMessagesIDSchema,
  EndpointGetMessagesIDMetadataSchema,
  EndpointGetMessagesIDMetadataCollectionsSchema,
  EndpointPostMessagesIDMetadataSchema,
  EndpointPostMessagesMetadataFiltersSchema,
  MemberSchema,
  MessageSchema,
  MessageDataSchema,
  UserSchema,
} from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({
    ApiPagination: ApiPaginationSchema,
    App: AppSchema,
    Conversation: ConversationSchema,
    EndpointGetMessagesID: EndpointGetMessagesIDSchema,
    EndpointGetMessagesIDMetadata: EndpointGetMessagesIDMetadataSchema,
    EndpointGetMessagesIDMetadataCollections: EndpointGetMessagesIDMetadataCollectionsSchema,
    EndpointPostMessagesIDMetadata: EndpointPostMessagesIDMetadataSchema,
    EndpointPostMessagesMetadataFilters: EndpointPostMessagesMetadataFiltersSchema,
    Member: MemberSchema,
    Message: MessageSchema,
    MessageData: MessageDataSchema,
    User: UserSchema,
  })
  .post('/messages/metadata/filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagesModel.postMessagesMetadataFiltersBody,
    response: { 200: 'EndpointPostMessagesMetadataFilters' },
    detail: {
      tags: ['messages'],
      description:
        'Paginated listing of messages filtered by arbitrary metadata criteria. Messages must match on all key/value pairs passed in. Messages may only match on one value of an array passed in. However, messages are sorted based on how many distinct values they match on (most matches first).',
      operationId: 'postMessagesMetadataFilters',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/messages/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.getMessagesByIDParams,
    response: { 200: 'EndpointGetMessagesID' },
    detail: {
      tags: ['messages'],
      description:
        "Fetch an array of messages. You can only retrieve messages authored by you or by users who exist within the current access token's bubble.",
      operationId: 'getMessagesByID',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
  .get('/messages/:ID/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.getMessagesByIDMetadataParams,
    query: MessagesModel.getMessagesByIDMetadataQuery,
    response: { 200: 'EndpointGetMessagesIDMetadata' },
    detail: {
      tags: ['messages'],
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who authored the message exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble.",
      operationId: 'getMessagesByIDMetadata',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
  .post('/messages/:ID/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.postMessagesByIDMetadataParams,
    body: MessagesModel.postMessagesByIDMetadataBody,
    response: { 200: 'EndpointPostMessagesIDMetadata' },
    detail: {
      tags: ['messages'],
      description:
        "Attach one-to-many key/value pairs of metadata to a message, so long as the user who authored the message exists within the current access token's bubble. A key is unique for each author/bubble combination. Attaching metadata with an existing key that was previously created by you, from within the same bubble, overwrites the key with the new value or set of values. The privacy setting allows you to specify who will have access to the metadata: Public metadata by you or the other user in the message's conversation, using an access token which grants you access to the user who authored the message, if it wasn't you; Bubbled metadata by you or the other user in the message's conversation, using an access token existing within the current bubble; User metadata by you, so long as you are using an access token which grants you access to the user who authored the message, if it wasn't you; Private metadata by you, so long as you are using an access token existing within the current bubble.",
      operationId: 'postMessagesByIDMetadata',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
  .get('/messages/:ID/metadata/collections', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.getMessagesByIDMetadataCollectionsParams,
    response: { 200: 'EndpointGetMessagesIDMetadataCollections' },
    detail: {
      tags: ['messages'],
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who authored the message exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. Metadata will be grouped by key.",
      operationId: 'getMessagesByIDMetadataCollections',
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
    },
  })
