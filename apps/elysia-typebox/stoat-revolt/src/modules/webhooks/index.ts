import { Elysia, t } from 'elysia'
import {
  BandcampTypeSchema,
  BotInformationSchema,
  DataEditMessageSchema,
  DataEditWebhookSchema,
  DataMessageSendSchema,
  EmbedSchema,
  ErrorSchema,
  FieldsWebhookSchema,
  FileSchema,
  ISO8601TimestampSchema,
  ImageSchema,
  ImageSizeSchema,
  InteractionsSchema,
  LightspeedTypeSchema,
  MasqueradeSchema,
  MemberSchema,
  MemberCompositeKeySchema,
  MessageSchema,
  MessageWebhookSchema,
  MetadataSchema,
  PresenceSchema,
  RelationshipSchema,
  RelationshipStatusSchema,
  ReplyIntentSchema,
  ResponseWebhookSchema,
  SendableEmbedSchema,
  SpecialSchema,
  SystemMessageSchema,
  TwitchTypeSchema,
  UserSchema,
  UserStatusSchema,
  VideoSchema,
  WebhookSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    BandcampType: BandcampTypeSchema,
    BotInformation: BotInformationSchema,
    DataEditMessage: DataEditMessageSchema,
    DataEditWebhook: DataEditWebhookSchema,
    DataMessageSend: DataMessageSendSchema,
    Embed: EmbedSchema,
    Error: ErrorSchema,
    FieldsWebhook: FieldsWebhookSchema,
    File: FileSchema,
    ISO8601Timestamp: ISO8601TimestampSchema,
    Image: ImageSchema,
    ImageSize: ImageSizeSchema,
    Interactions: InteractionsSchema,
    LightspeedType: LightspeedTypeSchema,
    Masquerade: MasqueradeSchema,
    Member: MemberSchema,
    MemberCompositeKey: MemberCompositeKeySchema,
    Message: MessageSchema,
    MessageWebhook: MessageWebhookSchema,
    Metadata: MetadataSchema,
    Presence: PresenceSchema,
    Relationship: RelationshipSchema,
    RelationshipStatus: RelationshipStatusSchema,
    ReplyIntent: ReplyIntentSchema,
    ResponseWebhook: ResponseWebhookSchema,
    SendableEmbed: SendableEmbedSchema,
    Special: SpecialSchema,
    SystemMessage: SystemMessageSchema,
    TwitchType: TwitchTypeSchema,
    User: UserSchema,
    UserStatus: UserStatusSchema,
    Video: VideoSchema,
    Webhook: WebhookSchema,
  })
  .delete('/webhooks/:webhook_id/:token/:message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhook_delete_message_webhook_delete_messageParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Deletes a webhook message',
      description: 'Deletes a message sent by a webhook',
      operationId: 'webhook_delete_message_webhook_delete_message',
    },
  })
  .patch('/webhooks/:webhook_id/:token/:message_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhook_edit_message_webhook_edit_messageParams,
    body: 'DataEditMessage',
    response: { 200: 'Message', default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Edits a webhook message',
      description: 'Edits a message sent by a webhook',
      operationId: 'webhook_edit_message_webhook_edit_message',
    },
  })
  .get('/webhooks/:webhook_id/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhook_fetch_token_webhook_fetch_tokenParams,
    response: { 200: 'Webhook', default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Gets a webhook',
      description: 'Gets a webhook with a token',
      operationId: 'webhook_fetch_token_webhook_fetch_token',
    },
  })
  .post('/webhooks/:webhook_id/:token', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhook_execute_webhook_executeParams,
    headers: WebhooksModel.webhook_execute_webhook_executeHeaders,
    body: 'DataMessageSend',
    response: { 200: 'Message', default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Executes a webhook',
      description: 'Executes a webhook and sends a message',
      operationId: 'webhook_execute_webhook_execute',
    },
  })
  .delete('/webhooks/:webhook_id/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhook_delete_token_webhook_delete_tokenParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Deletes a webhook',
      description: 'Deletes a webhook with a token',
      operationId: 'webhook_delete_token_webhook_delete_token',
    },
  })
  .patch('/webhooks/:webhook_id/:token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhook_edit_token_webhook_edit_tokenParams,
    body: 'DataEditWebhook',
    response: { 200: 'Webhook', default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Edits a webhook',
      description: 'Edits a webhook with a token',
      operationId: 'webhook_edit_token_webhook_edit_token',
    },
  })
  .get('/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhook_fetch_webhook_fetchParams,
    response: { 200: 'ResponseWebhook', default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Gets a webhook',
      description: 'Gets a webhook',
      operationId: 'webhook_fetch_webhook_fetch',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/webhooks/:webhook_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhook_delete_webhook_deleteParams,
    headers: WebhooksModel.webhook_delete_webhook_deleteHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Deletes a webhook',
      description: 'Deletes a webhook',
      operationId: 'webhook_delete_webhook_delete',
      security: [{ 'Session Token': [] }],
    },
  })
  .patch('/webhooks/:webhook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhook_edit_webhook_editParams,
    body: 'DataEditWebhook',
    response: { 200: 'Webhook', default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Edits a webhook',
      description: 'Edits a webhook',
      operationId: 'webhook_edit_webhook_edit',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/webhooks/:webhook_id/:token/github', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhook_execute_github_webhook_execute_githubParams,
    headers: WebhooksModel.webhook_execute_github_webhook_execute_githubHeaders,
    body: WebhooksModel.webhook_execute_github_webhook_execute_githubBody,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Executes a webhook specific to github',
      description:
        'Executes a webhook specific to github and sends a message containing the relevant info about the event',
      operationId: 'webhook_execute_github_webhook_execute_github',
    },
  })
