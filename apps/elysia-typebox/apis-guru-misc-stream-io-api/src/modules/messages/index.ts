import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  ActionSchema,
  ActionRequestSchema,
  AttachmentSchema,
  AttachmentRequestSchema,
  FieldSchema,
  FieldRequestSchema,
  GetReactionsResponseSchema,
  GetRepliesResponseSchema,
  ImageDataSchema,
  ImageDataRequestSchema,
  ImagesSchema,
  ImagesRequestSchema,
  MessageSchema,
  MessageActionRequestSchema,
  MessageRequestSchema,
  MessageResponseSchema,
  MessageWithPendingMetadataResponseSchema,
  PushNotificationSettingsSchema,
  PushNotificationSettingsRequestSchema,
  ReactionSchema,
  ReactionRemovalResponseSchema,
  ReactionRequestSchema,
  ReactionResponseSchema,
  SendReactionRequestSchema,
  TranslateMessageRequestSchema,
  UpdateMessagePartialRequestSchema,
  UpdateMessageRequestSchema,
  UserObjectSchema,
  UserObjectRequestSchema,
} from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({
    APIError: APIErrorSchema,
    Action: ActionSchema,
    ActionRequest: ActionRequestSchema,
    Attachment: AttachmentSchema,
    AttachmentRequest: AttachmentRequestSchema,
    Field: FieldSchema,
    FieldRequest: FieldRequestSchema,
    GetReactionsResponse: GetReactionsResponseSchema,
    GetRepliesResponse: GetRepliesResponseSchema,
    ImageData: ImageDataSchema,
    ImageDataRequest: ImageDataRequestSchema,
    Images: ImagesSchema,
    ImagesRequest: ImagesRequestSchema,
    Message: MessageSchema,
    MessageActionRequest: MessageActionRequestSchema,
    MessageRequest: MessageRequestSchema,
    MessageResponse: MessageResponseSchema,
    MessageWithPendingMetadataResponse: MessageWithPendingMetadataResponseSchema,
    PushNotificationSettings: PushNotificationSettingsSchema,
    PushNotificationSettingsRequest: PushNotificationSettingsRequestSchema,
    Reaction: ReactionSchema,
    ReactionRemovalResponse: ReactionRemovalResponseSchema,
    ReactionRequest: ReactionRequestSchema,
    ReactionResponse: ReactionResponseSchema,
    SendReactionRequest: SendReactionRequestSchema,
    TranslateMessageRequest: TranslateMessageRequestSchema,
    UpdateMessagePartialRequest: UpdateMessagePartialRequestSchema,
    UpdateMessageRequest: UpdateMessageRequestSchema,
    UserObject: UserObjectSchema,
    UserObjectRequest: UserObjectRequestSchema,
  })
  .get('/messages/:parent_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.GetMessageParams,
    response: { 200: 'MessageWithPendingMetadataResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Messages'],
      summary: 'Get message',
      description: 'Returns message by ID',
      operationId: 'GetMessage',
    },
  })
  .put('/messages/:parent_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.UpdateMessagePartialParams,
    body: 'UpdateMessagePartialRequest',
    response: { 201: 'MessageResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Messages'],
      summary: 'Partially message update',
      description: 'Updates certain fields of the message',
      operationId: 'UpdateMessagePartial',
    },
  })
  .post('/messages/:parent_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.UpdateMessageParams,
    body: 'UpdateMessageRequest',
    response: { 201: 'MessageResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Messages'],
      summary: 'Update message',
      description: 'Updates message with new data',
      operationId: 'UpdateMessage',
    },
  })
  .delete('/messages/:parent_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.DeleteMessageParams,
    query: MessagesModel.DeleteMessageQuery,
    response: { 200: 'MessageResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Messages'],
      summary: 'Delete message',
      description: 'Deletes message',
      operationId: 'DeleteMessage',
    },
  })
  .post('/messages/:parent_id/action', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.RunMessageActionParams,
    body: 'MessageActionRequest',
    response: { 201: 'MessageResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Messages'],
      summary: 'Run message command action',
      description: 'Executes message command action with given parameters',
      operationId: 'RunMessageAction',
    },
  })
  .post('/messages/:parent_id/commit', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.CommitMessageParams,
    response: { 201: 'MessageResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: [],
      summary: 'Commit message',
      description: 'Commits a pending message, which will make it visible in the channel',
      operationId: 'CommitMessage',
    },
  })
  .post('/messages/:parent_id/reaction', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.SendReactionParams,
    body: 'SendReactionRequest',
    response: { 201: 'ReactionResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Messages', 'Reactions'],
      summary: 'Send reaction',
      description: 'Sends reaction to specified message',
      operationId: 'SendReaction',
    },
  })
  .delete('/messages/:parent_id/reaction/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.DeleteReactionParams,
    query: MessagesModel.DeleteReactionQuery,
    response: { 200: 'ReactionRemovalResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Messages', 'Reactions'],
      summary: 'Delete reaction',
      description: 'Removes user reaction from the message',
      operationId: 'DeleteReaction',
    },
  })
  .get('/messages/:parent_id/reactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.GetReactionsParams,
    query: MessagesModel.GetReactionsQuery,
    response: { 200: 'GetReactionsResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Messages', 'Reactions'],
      summary: 'Get reactions',
      description: 'Returns list of reactions of specific message',
      operationId: 'GetReactions',
    },
  })
  .post('/messages/:parent_id/translate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.TranslateMessageParams,
    body: 'TranslateMessageRequest',
    response: { 201: 'MessageResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Messages'],
      summary: 'Translate message',
      description: 'Translates message to a given language using automated translation software',
      operationId: 'TranslateMessage',
    },
  })
  .get('/messages/:parent_id/replies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.GetRepliesParams,
    query: MessagesModel.GetRepliesQuery,
    response: { 200: 'GetRepliesResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Messages'],
      summary: 'Get replies',
      description: 'Returns replies (thread) of the message',
      operationId: 'GetReplies',
    },
  })
