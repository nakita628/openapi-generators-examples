import { Elysia, t } from 'elysia'
import {
  AutoForwardingSchema,
  BatchDeleteMessagesRequestSchema,
  BatchModifyMessagesRequestSchema,
  CseIdentitySchema,
  CseKeyPairSchema,
  CsePrivateKeyMetadataSchema,
  DelegateSchema,
  DraftSchema,
  FilterSchema,
  FilterActionSchema,
  FilterCriteriaSchema,
  ForwardingAddressSchema,
  HardwareKeyMetadataSchema,
  HistorySchema,
  HistoryLabelAddedSchema,
  HistoryLabelRemovedSchema,
  HistoryMessageAddedSchema,
  HistoryMessageDeletedSchema,
  ImapSettingsSchema,
  KaclsKeyMetadataSchema,
  LabelSchema,
  LabelColorSchema,
  LanguageSettingsSchema,
  ListCseIdentitiesResponseSchema,
  ListCseKeyPairsResponseSchema,
  ListDelegatesResponseSchema,
  ListDraftsResponseSchema,
  ListFiltersResponseSchema,
  ListForwardingAddressesResponseSchema,
  ListHistoryResponseSchema,
  ListLabelsResponseSchema,
  ListMessagesResponseSchema,
  ListSendAsResponseSchema,
  ListSmimeInfoResponseSchema,
  ListThreadsResponseSchema,
  MessageSchema,
  MessagePartSchema,
  MessagePartBodySchema,
  MessagePartHeaderSchema,
  ModifyMessageRequestSchema,
  ModifyThreadRequestSchema,
  PopSettingsSchema,
  ProfileSchema,
  SendAsSchema,
  SignAndEncryptKeyPairsSchema,
  SmimeInfoSchema,
  SmtpMsaSchema,
  ThreadSchema,
  VacationSettingsSchema,
  WatchRequestSchema,
  WatchResponseSchema,
} from '../../components/schemas'
import { GmailModel } from './model'

export const gmail = new Elysia()
  .model({
    AutoForwarding: AutoForwardingSchema,
    BatchDeleteMessagesRequest: BatchDeleteMessagesRequestSchema,
    BatchModifyMessagesRequest: BatchModifyMessagesRequestSchema,
    CseIdentity: CseIdentitySchema,
    CseKeyPair: CseKeyPairSchema,
    CsePrivateKeyMetadata: CsePrivateKeyMetadataSchema,
    Delegate: DelegateSchema,
    Draft: DraftSchema,
    Filter: FilterSchema,
    FilterAction: FilterActionSchema,
    FilterCriteria: FilterCriteriaSchema,
    ForwardingAddress: ForwardingAddressSchema,
    HardwareKeyMetadata: HardwareKeyMetadataSchema,
    History: HistorySchema,
    HistoryLabelAdded: HistoryLabelAddedSchema,
    HistoryLabelRemoved: HistoryLabelRemovedSchema,
    HistoryMessageAdded: HistoryMessageAddedSchema,
    HistoryMessageDeleted: HistoryMessageDeletedSchema,
    ImapSettings: ImapSettingsSchema,
    KaclsKeyMetadata: KaclsKeyMetadataSchema,
    Label: LabelSchema,
    LabelColor: LabelColorSchema,
    LanguageSettings: LanguageSettingsSchema,
    ListCseIdentitiesResponse: ListCseIdentitiesResponseSchema,
    ListCseKeyPairsResponse: ListCseKeyPairsResponseSchema,
    ListDelegatesResponse: ListDelegatesResponseSchema,
    ListDraftsResponse: ListDraftsResponseSchema,
    ListFiltersResponse: ListFiltersResponseSchema,
    ListForwardingAddressesResponse: ListForwardingAddressesResponseSchema,
    ListHistoryResponse: ListHistoryResponseSchema,
    ListLabelsResponse: ListLabelsResponseSchema,
    ListMessagesResponse: ListMessagesResponseSchema,
    ListSendAsResponse: ListSendAsResponseSchema,
    ListSmimeInfoResponse: ListSmimeInfoResponseSchema,
    ListThreadsResponse: ListThreadsResponseSchema,
    Message: MessageSchema,
    MessagePart: MessagePartSchema,
    MessagePartBody: MessagePartBodySchema,
    MessagePartHeader: MessagePartHeaderSchema,
    ModifyMessageRequest: ModifyMessageRequestSchema,
    ModifyThreadRequest: ModifyThreadRequestSchema,
    PopSettings: PopSettingsSchema,
    Profile: ProfileSchema,
    SendAs: SendAsSchema,
    SignAndEncryptKeyPairs: SignAndEncryptKeyPairsSchema,
    SmimeInfo: SmimeInfoSchema,
    SmtpMsa: SmtpMsaSchema,
    Thread: ThreadSchema,
    VacationSettings: VacationSettingsSchema,
    WatchRequest: WatchRequestSchema,
    WatchResponse: WatchResponseSchema,
  })
  .get('/gmail/v1/users/:userId/drafts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersDraftsListParams,
    query: GmailModel.gmailUsersDraftsListQuery,
    response: { 200: 'ListDraftsResponse' },
    detail: {
      tags: ['users'],
      description: "Lists the drafts in the user's mailbox.",
      operationId: 'gmail.users.drafts.list',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/drafts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersDraftsCreateParams,
    query: GmailModel.gmailUsersDraftsCreateQuery,
    response: { 200: 'Draft' },
    detail: {
      tags: ['users'],
      description: 'Creates a new draft with the `DRAFT` label.',
      operationId: 'gmail.users.drafts.create',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/drafts/send', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersDraftsSendParams,
    query: GmailModel.gmailUsersDraftsSendQuery,
    response: { 200: 'Message' },
    detail: {
      tags: ['users'],
      description:
        'Sends the specified, existing draft to the recipients in the `To`, `Cc`, and `Bcc` headers.',
      operationId: 'gmail.users.drafts.send',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/drafts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersDraftsGetParams,
    query: GmailModel.gmailUsersDraftsGetQuery,
    response: { 200: 'Draft' },
    detail: {
      tags: ['users'],
      description: 'Gets the specified draft.',
      operationId: 'gmail.users.drafts.get',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .put('/gmail/v1/users/:userId/drafts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersDraftsUpdateParams,
    query: GmailModel.gmailUsersDraftsUpdateQuery,
    response: { 200: 'Draft' },
    detail: {
      tags: ['users'],
      description: "Replaces a draft's content.",
      operationId: 'gmail.users.drafts.update',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .delete('/gmail/v1/users/:userId/drafts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersDraftsDeleteParams,
    query: GmailModel.gmailUsersDraftsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description:
        'Immediately and permanently deletes the specified draft. Does not simply trash it.',
      operationId: 'gmail.users.drafts.delete',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersHistoryListParams,
    query: GmailModel.gmailUsersHistoryListQuery,
    response: { 200: 'ListHistoryResponse' },
    detail: {
      tags: ['users'],
      description:
        'Lists the history of all changes to the given mailbox. History results are returned in chronological order (increasing `historyId`).',
      operationId: 'gmail.users.history.list',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/labels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersLabelsListParams,
    query: GmailModel.gmailUsersLabelsListQuery,
    response: { 200: 'ListLabelsResponse' },
    detail: {
      tags: ['users'],
      description: "Lists all labels in the user's mailbox.",
      operationId: 'gmail.users.labels.list',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/labels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersLabelsCreateParams,
    query: GmailModel.gmailUsersLabelsCreateQuery,
    body: 'Label',
    response: { 200: 'Label' },
    detail: {
      tags: ['users'],
      description: 'Creates a new label.',
      operationId: 'gmail.users.labels.create',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/labels/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersLabelsGetParams,
    query: GmailModel.gmailUsersLabelsGetQuery,
    response: { 200: 'Label' },
    detail: {
      tags: ['users'],
      description: 'Gets the specified label.',
      operationId: 'gmail.users.labels.get',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .put('/gmail/v1/users/:userId/labels/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersLabelsUpdateParams,
    query: GmailModel.gmailUsersLabelsUpdateQuery,
    body: 'Label',
    response: { 200: 'Label' },
    detail: {
      tags: ['users'],
      description: 'Updates the specified label.',
      operationId: 'gmail.users.labels.update',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .delete('/gmail/v1/users/:userId/labels/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersLabelsDeleteParams,
    query: GmailModel.gmailUsersLabelsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description:
        'Immediately and permanently deletes the specified label and removes it from any messages and threads that it is applied to.',
      operationId: 'gmail.users.labels.delete',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .patch('/gmail/v1/users/:userId/labels/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersLabelsPatchParams,
    query: GmailModel.gmailUsersLabelsPatchQuery,
    body: 'Label',
    response: { 200: 'Label' },
    detail: {
      tags: ['users'],
      description: 'Patch the specified label.',
      operationId: 'gmail.users.labels.patch',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesListParams,
    query: GmailModel.gmailUsersMessagesListQuery,
    response: { 200: 'ListMessagesResponse' },
    detail: {
      tags: ['users'],
      description: "Lists the messages in the user's mailbox.",
      operationId: 'gmail.users.messages.list',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesInsertParams,
    query: GmailModel.gmailUsersMessagesInsertQuery,
    response: { 200: 'Message' },
    detail: {
      tags: ['users'],
      description:
        "Directly inserts a message into only this user's mailbox similar to `IMAP APPEND`, bypassing most scanning and classification. Does not send a message.",
      operationId: 'gmail.users.messages.insert',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.insert'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.insert'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/messages/batchDelete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesBatchDeleteParams,
    query: GmailModel.gmailUsersMessagesBatchDeleteQuery,
    body: 'BatchDeleteMessagesRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description:
        'Deletes many messages by message ID. Provides no guarantees that messages were not already deleted or even existed at all.',
      operationId: 'gmail.users.messages.batchDelete',
      security: [{ Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] }],
    },
  })
  .post('/gmail/v1/users/:userId/messages/batchModify', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesBatchModifyParams,
    query: GmailModel.gmailUsersMessagesBatchModifyQuery,
    body: 'BatchModifyMessagesRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Modifies the labels on the specified messages.',
      operationId: 'gmail.users.messages.batchModify',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/messages/import', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesImportParams,
    query: GmailModel.gmailUsersMessagesImportQuery,
    response: { 200: 'Message' },
    detail: {
      tags: ['users'],
      description:
        "Imports a message into only this user's mailbox, with standard email delivery scanning and classification similar to receiving via SMTP. This method doesn't perform SPF checks, so it might not work for some spam messages, such as those attempting to perform domain spoofing. This method does not send a message.",
      operationId: 'gmail.users.messages.import',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.insert'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.insert'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/messages/send', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesSendParams,
    query: GmailModel.gmailUsersMessagesSendQuery,
    response: { 200: 'Message' },
    detail: {
      tags: ['users'],
      description:
        'Sends the specified message to the recipients in the `To`, `Cc`, and `Bcc` headers. For example usage, see [Sending email](https://developers.google.com/gmail/api/guides/sending).',
      operationId: 'gmail.users.messages.send',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.send'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.send'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/messages/:messageId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesGetParams,
    query: GmailModel.gmailUsersMessagesGetQuery,
    response: { 200: 'Message' },
    detail: {
      tags: ['users'],
      description: 'Gets the specified message.',
      operationId: 'gmail.users.messages.get',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .delete('/gmail/v1/users/:userId/messages/:messageId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesDeleteParams,
    query: GmailModel.gmailUsersMessagesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description:
        'Immediately and permanently deletes the specified message. This operation cannot be undone. Prefer `messages.trash` instead.',
      operationId: 'gmail.users.messages.delete',
      security: [{ Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] }],
    },
  })
  .post('/gmail/v1/users/:userId/messages/:messageId/modify', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesModifyParams,
    query: GmailModel.gmailUsersMessagesModifyQuery,
    body: 'ModifyMessageRequest',
    response: { 200: 'Message' },
    detail: {
      tags: ['users'],
      description: 'Modifies the labels on the specified message.',
      operationId: 'gmail.users.messages.modify',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/messages/:messageId/trash', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesTrashParams,
    query: GmailModel.gmailUsersMessagesTrashQuery,
    response: { 200: 'Message' },
    detail: {
      tags: ['users'],
      description: 'Moves the specified message to the trash.',
      operationId: 'gmail.users.messages.trash',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/messages/:messageId/untrash', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesUntrashParams,
    query: GmailModel.gmailUsersMessagesUntrashQuery,
    response: { 200: 'Message' },
    detail: {
      tags: ['users'],
      description: 'Removes the specified message from the trash.',
      operationId: 'gmail.users.messages.untrash',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/messages/:messageId/attachments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersMessagesAttachmentsGetParams,
    query: GmailModel.gmailUsersMessagesAttachmentsGetQuery,
    response: { 200: 'MessagePartBody' },
    detail: {
      tags: ['users'],
      description: 'Gets the specified message attachment.',
      operationId: 'gmail.users.messages.attachments.get',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/profile', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersGetProfileParams,
    query: GmailModel.gmailUsersGetProfileQuery,
    response: { 200: 'Profile' },
    detail: {
      tags: ['users'],
      description: "Gets the current user's Gmail profile.",
      operationId: 'gmail.users.getProfile',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/autoForwarding', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsGetAutoForwardingParams,
    query: GmailModel.gmailUsersSettingsGetAutoForwardingQuery,
    response: { 200: 'AutoForwarding' },
    detail: {
      tags: ['users'],
      description: 'Gets the auto-forwarding setting for the specified account.',
      operationId: 'gmail.users.settings.getAutoForwarding',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .put('/gmail/v1/users/:userId/settings/autoForwarding', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsUpdateAutoForwardingParams,
    query: GmailModel.gmailUsersSettingsUpdateAutoForwardingQuery,
    body: 'AutoForwarding',
    response: { 200: 'AutoForwarding' },
    detail: {
      tags: ['users'],
      description:
        'Updates the auto-forwarding setting for the specified account. A verified forwarding address must be specified when auto-forwarding is enabled. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.updateAutoForwarding',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/cse/identities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsCseIdentitiesListParams,
    query: GmailModel.gmailUsersSettingsCseIdentitiesListQuery,
    response: { 200: 'ListCseIdentitiesResponse' },
    detail: {
      tags: ['users'],
      description: 'Lists the client-side encrypted identities for an authenticated user.',
      operationId: 'gmail.users.settings.cse.identities.list',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/settings/cse/identities', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsCseIdentitiesCreateParams,
    query: GmailModel.gmailUsersSettingsCseIdentitiesCreateQuery,
    body: 'CseIdentity',
    response: { 200: 'CseIdentity' },
    detail: {
      tags: ['users'],
      description:
        "Creates and configures a client-side encryption identity that's authorized to send mail from the user account. Google publishes the S/MIME certificate to a shared domain-wide directory so that people within a Google Workspace organization can encrypt and send mail to the identity.",
      operationId: 'gmail.users.settings.cse.identities.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .get(
    '/gmail/v1/users/:userId/settings/cse/identities/:cseEmailAddress',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GmailModel.gmailUsersSettingsCseIdentitiesGetParams,
      query: GmailModel.gmailUsersSettingsCseIdentitiesGetQuery,
      response: { 200: 'CseIdentity' },
      detail: {
        tags: ['users'],
        description: 'Retrieves a client-side encryption identity configuration.',
        operationId: 'gmail.users.settings.cse.identities.get',
        security: [
          { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          },
        ],
      },
    },
  )
  .delete(
    '/gmail/v1/users/:userId/settings/cse/identities/:cseEmailAddress',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GmailModel.gmailUsersSettingsCseIdentitiesDeleteParams,
      query: GmailModel.gmailUsersSettingsCseIdentitiesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['users'],
        description:
          'Deletes a client-side encryption identity. The authenticated user can no longer use the identity to send encrypted messages. You cannot restore the identity after you delete it. Instead, use the CreateCseIdentity method to create another identity with the same configuration.',
        operationId: 'gmail.users.settings.cse.identities.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          },
        ],
      },
    },
  )
  .patch(
    '/gmail/v1/users/:userId/settings/cse/identities/:cseEmailAddress',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: GmailModel.gmailUsersSettingsCseIdentitiesPatchParams,
      query: GmailModel.gmailUsersSettingsCseIdentitiesPatchQuery,
      body: 'CseIdentity',
      response: { 200: 'CseIdentity' },
      detail: {
        tags: ['users'],
        description:
          "Associates a different key pair with an existing client-side encryption identity. The updated key pair must validate against Google's [S/MIME certificate profiles](https://support.google.com/a/answer/7300887).",
        operationId: 'gmail.users.settings.cse.identities.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          },
        ],
      },
    },
  )
  .get('/gmail/v1/users/:userId/settings/cse/keypairs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsCseKeypairsListParams,
    query: GmailModel.gmailUsersSettingsCseKeypairsListQuery,
    response: { 200: 'ListCseKeyPairsResponse' },
    detail: {
      tags: ['users'],
      description: 'Lists client-side encryption key pairs for an authenticated user.',
      operationId: 'gmail.users.settings.cse.keypairs.list',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/settings/cse/keypairs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsCseKeypairsCreateParams,
    query: GmailModel.gmailUsersSettingsCseKeypairsCreateQuery,
    body: 'CseKeyPair',
    response: { 200: 'CseKeyPair' },
    detail: {
      tags: ['users'],
      description:
        'Creates and uploads a client-side encryption S/MIME public key certificate chain and private key metadata for the authenticated user.',
      operationId: 'gmail.users.settings.cse.keypairs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/cse/keypairs/:keyPairId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsCseKeypairsGetParams,
    query: GmailModel.gmailUsersSettingsCseKeypairsGetQuery,
    response: { 200: 'CseKeyPair' },
    detail: {
      tags: ['users'],
      description: 'Retrieves an existing client-side encryption key pair.',
      operationId: 'gmail.users.settings.cse.keypairs.get',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/delegates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsDelegatesListParams,
    query: GmailModel.gmailUsersSettingsDelegatesListQuery,
    response: { 200: 'ListDelegatesResponse' },
    detail: {
      tags: ['users'],
      description:
        'Lists the delegates for the specified account. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.delegates.list',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/settings/delegates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsDelegatesCreateParams,
    query: GmailModel.gmailUsersSettingsDelegatesCreateQuery,
    body: 'Delegate',
    response: { 200: 'Delegate' },
    detail: {
      tags: ['users'],
      description:
        'Adds a delegate with its verification status set directly to `accepted`, without sending any verification email. The delegate user must be a member of the same Google Workspace organization as the delegator user. Gmail imposes limitations on the number of delegates and delegators each user in a Google Workspace organization can have. These limits depend on your organization, but in general each user can have up to 25 delegates and up to 10 delegators. Note that a delegate user must be referred to by their primary email address, and not an email alias. Also note that when a new delegate is created, there may be up to a one minute delay before the new delegate is available for use. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.delegates.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/delegates/:delegateEmail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsDelegatesGetParams,
    query: GmailModel.gmailUsersSettingsDelegatesGetQuery,
    response: { 200: 'Delegate' },
    detail: {
      tags: ['users'],
      description:
        'Gets the specified delegate. Note that a delegate user must be referred to by their primary email address, and not an email alias. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.delegates.get',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .delete('/gmail/v1/users/:userId/settings/delegates/:delegateEmail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsDelegatesDeleteParams,
    query: GmailModel.gmailUsersSettingsDelegatesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description:
        'Removes the specified delegate (which can be of any verification status), and revokes any verification that may have been required for using it. Note that a delegate user must be referred to by their primary email address, and not an email alias. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.delegates.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/filters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsFiltersListParams,
    query: GmailModel.gmailUsersSettingsFiltersListQuery,
    response: { 200: 'ListFiltersResponse' },
    detail: {
      tags: ['users'],
      description: 'Lists the message filters of a Gmail user.',
      operationId: 'gmail.users.settings.filters.list',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/settings/filters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsFiltersCreateParams,
    query: GmailModel.gmailUsersSettingsFiltersCreateQuery,
    body: 'Filter',
    response: { 200: 'Filter' },
    detail: {
      tags: ['users'],
      description: 'Creates a filter. Note: you can only create a maximum of 1,000 filters.',
      operationId: 'gmail.users.settings.filters.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/filters/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsFiltersGetParams,
    query: GmailModel.gmailUsersSettingsFiltersGetQuery,
    response: { 200: 'Filter' },
    detail: {
      tags: ['users'],
      description: 'Gets a filter.',
      operationId: 'gmail.users.settings.filters.get',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .delete('/gmail/v1/users/:userId/settings/filters/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsFiltersDeleteParams,
    query: GmailModel.gmailUsersSettingsFiltersDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Immediately and permanently deletes the specified filter.',
      operationId: 'gmail.users.settings.filters.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/forwardingAddresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsForwardingAddressesListParams,
    query: GmailModel.gmailUsersSettingsForwardingAddressesListQuery,
    response: { 200: 'ListForwardingAddressesResponse' },
    detail: {
      tags: ['users'],
      description: 'Lists the forwarding addresses for the specified account.',
      operationId: 'gmail.users.settings.forwardingAddresses.list',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/settings/forwardingAddresses', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsForwardingAddressesCreateParams,
    query: GmailModel.gmailUsersSettingsForwardingAddressesCreateQuery,
    body: 'ForwardingAddress',
    response: { 200: 'ForwardingAddress' },
    detail: {
      tags: ['users'],
      description:
        "Creates a forwarding address. If ownership verification is required, a message will be sent to the recipient and the resource's verification status will be set to `pending`; otherwise, the resource will be created with verification status set to `accepted`. This method is only available to service account clients that have been delegated domain-wide authority.",
      operationId: 'gmail.users.settings.forwardingAddresses.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .get(
    '/gmail/v1/users/:userId/settings/forwardingAddresses/:forwardingEmail',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GmailModel.gmailUsersSettingsForwardingAddressesGetParams,
      query: GmailModel.gmailUsersSettingsForwardingAddressesGetQuery,
      response: { 200: 'ForwardingAddress' },
      detail: {
        tags: ['users'],
        description: 'Gets the specified forwarding address.',
        operationId: 'gmail.users.settings.forwardingAddresses.get',
        security: [
          { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          },
        ],
      },
    },
  )
  .delete(
    '/gmail/v1/users/:userId/settings/forwardingAddresses/:forwardingEmail',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GmailModel.gmailUsersSettingsForwardingAddressesDeleteParams,
      query: GmailModel.gmailUsersSettingsForwardingAddressesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['users'],
        description:
          'Deletes the specified forwarding address and revokes any verification that may have been required. This method is only available to service account clients that have been delegated domain-wide authority.',
        operationId: 'gmail.users.settings.forwardingAddresses.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          },
        ],
      },
    },
  )
  .get('/gmail/v1/users/:userId/settings/imap', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsGetImapParams,
    query: GmailModel.gmailUsersSettingsGetImapQuery,
    response: { 200: 'ImapSettings' },
    detail: {
      tags: ['users'],
      description: 'Gets IMAP settings.',
      operationId: 'gmail.users.settings.getImap',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .put('/gmail/v1/users/:userId/settings/imap', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsUpdateImapParams,
    query: GmailModel.gmailUsersSettingsUpdateImapQuery,
    body: 'ImapSettings',
    response: { 200: 'ImapSettings' },
    detail: {
      tags: ['users'],
      description: 'Updates IMAP settings.',
      operationId: 'gmail.users.settings.updateImap',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/language', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsGetLanguageParams,
    query: GmailModel.gmailUsersSettingsGetLanguageQuery,
    response: { 200: 'LanguageSettings' },
    detail: {
      tags: ['users'],
      description: 'Gets language settings.',
      operationId: 'gmail.users.settings.getLanguage',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .put('/gmail/v1/users/:userId/settings/language', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsUpdateLanguageParams,
    query: GmailModel.gmailUsersSettingsUpdateLanguageQuery,
    body: 'LanguageSettings',
    response: { 200: 'LanguageSettings' },
    detail: {
      tags: ['users'],
      description:
        'Updates language settings. If successful, the return object contains the `displayLanguage` that was saved for the user, which may differ from the value passed into the request. This is because the requested `displayLanguage` may not be directly supported by Gmail but have a close variant that is, and so the variant may be chosen and saved instead.',
      operationId: 'gmail.users.settings.updateLanguage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/pop', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsGetPopParams,
    query: GmailModel.gmailUsersSettingsGetPopQuery,
    response: { 200: 'PopSettings' },
    detail: {
      tags: ['users'],
      description: 'Gets POP settings.',
      operationId: 'gmail.users.settings.getPop',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .put('/gmail/v1/users/:userId/settings/pop', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsUpdatePopParams,
    query: GmailModel.gmailUsersSettingsUpdatePopQuery,
    body: 'PopSettings',
    response: { 200: 'PopSettings' },
    detail: {
      tags: ['users'],
      description: 'Updates POP settings.',
      operationId: 'gmail.users.settings.updatePop',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/sendAs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsSendAsListParams,
    query: GmailModel.gmailUsersSettingsSendAsListQuery,
    response: { 200: 'ListSendAsResponse' },
    detail: {
      tags: ['users'],
      description:
        'Lists the send-as aliases for the specified account. The result includes the primary send-as address associated with the account as well as any custom "from" aliases.',
      operationId: 'gmail.users.settings.sendAs.list',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/settings/sendAs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsSendAsCreateParams,
    query: GmailModel.gmailUsersSettingsSendAsCreateQuery,
    body: 'SendAs',
    response: { 200: 'SendAs' },
    detail: {
      tags: ['users'],
      description:
        'Creates a custom "from" send-as alias. If an SMTP MSA is specified, Gmail will attempt to connect to the SMTP service to validate the configuration before creating the alias. If ownership verification is required for the alias, a message will be sent to the email address and the resource\'s verification status will be set to `pending`; otherwise, the resource will be created with verification status set to `accepted`. If a signature is provided, Gmail will sanitize the HTML before saving it with the alias. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.sendAs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsSendAsGetParams,
    query: GmailModel.gmailUsersSettingsSendAsGetQuery,
    response: { 200: 'SendAs' },
    detail: {
      tags: ['users'],
      description:
        'Gets the specified send-as alias. Fails with an HTTP 404 error if the specified address is not a member of the collection.',
      operationId: 'gmail.users.settings.sendAs.get',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .put('/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsSendAsUpdateParams,
    query: GmailModel.gmailUsersSettingsSendAsUpdateQuery,
    body: 'SendAs',
    response: { 200: 'SendAs' },
    detail: {
      tags: ['users'],
      description:
        'Updates a send-as alias. If a signature is provided, Gmail will sanitize the HTML before saving it with the alias. Addresses other than the primary address for the account can only be updated by service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.sendAs.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .delete('/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsSendAsDeleteParams,
    query: GmailModel.gmailUsersSettingsSendAsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description:
        'Deletes the specified send-as alias. Revokes any verification that may have been required for using it. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.sendAs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .patch('/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsSendAsPatchParams,
    query: GmailModel.gmailUsersSettingsSendAsPatchQuery,
    body: 'SendAs',
    response: { 200: 'SendAs' },
    detail: {
      tags: ['users'],
      description: 'Patch the specified send-as alias.',
      operationId: 'gmail.users.settings.sendAs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .get(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GmailModel.gmailUsersSettingsSendAsSmimeInfoListParams,
      query: GmailModel.gmailUsersSettingsSendAsSmimeInfoListQuery,
      response: { 200: 'ListSmimeInfoResponse' },
      detail: {
        tags: ['users'],
        description: 'Lists S/MIME configs for the specified send-as alias.',
        operationId: 'gmail.users.settings.sendAs.smimeInfo.list',
        security: [
          { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          },
        ],
      },
    },
  )
  .post(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: GmailModel.gmailUsersSettingsSendAsSmimeInfoInsertParams,
      query: GmailModel.gmailUsersSettingsSendAsSmimeInfoInsertQuery,
      body: 'SmimeInfo',
      response: { 200: 'SmimeInfo' },
      detail: {
        tags: ['users'],
        description:
          'Insert (upload) the given S/MIME config for the specified send-as alias. Note that pkcs12 format is required for the key.',
        operationId: 'gmail.users.settings.sendAs.smimeInfo.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          },
        ],
      },
    },
  )
  .get(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GmailModel.gmailUsersSettingsSendAsSmimeInfoGetParams,
      query: GmailModel.gmailUsersSettingsSendAsSmimeInfoGetQuery,
      response: { 200: 'SmimeInfo' },
      detail: {
        tags: ['users'],
        description: 'Gets the specified S/MIME config for the specified send-as alias.',
        operationId: 'gmail.users.settings.sendAs.smimeInfo.get',
        security: [
          { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          },
        ],
      },
    },
  )
  .delete(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GmailModel.gmailUsersSettingsSendAsSmimeInfoDeleteParams,
      query: GmailModel.gmailUsersSettingsSendAsSmimeInfoDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['users'],
        description: 'Deletes the specified S/MIME config for the specified send-as alias.',
        operationId: 'gmail.users.settings.sendAs.smimeInfo.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          },
        ],
      },
    },
  )
  .post(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo/:id/setDefault',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GmailModel.gmailUsersSettingsSendAsSmimeInfoSetDefaultParams,
      query: GmailModel.gmailUsersSettingsSendAsSmimeInfoSetDefaultQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['users'],
        description: 'Sets the default S/MIME config for the specified send-as alias.',
        operationId: 'gmail.users.settings.sendAs.smimeInfo.setDefault',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
            Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          },
        ],
      },
    },
  )
  .post('/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/verify', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsSendAsVerifyParams,
    query: GmailModel.gmailUsersSettingsSendAsVerifyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description:
        'Sends a verification email to the specified send-as alias address. The verification status must be `pending`. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.sendAs.verify',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/settings/vacation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsGetVacationParams,
    query: GmailModel.gmailUsersSettingsGetVacationQuery,
    response: { 200: 'VacationSettings' },
    detail: {
      tags: ['users'],
      description: 'Gets vacation responder settings.',
      operationId: 'gmail.users.settings.getVacation',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .put('/gmail/v1/users/:userId/settings/vacation', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersSettingsUpdateVacationParams,
    query: GmailModel.gmailUsersSettingsUpdateVacationQuery,
    body: 'VacationSettings',
    response: { 200: 'VacationSettings' },
    detail: {
      tags: ['users'],
      description: 'Updates vacation responder settings.',
      operationId: 'gmail.users.settings.updateVacation',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/stop', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersStopParams,
    query: GmailModel.gmailUsersStopQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Stop receiving push notifications for the given user mailbox.',
      operationId: 'gmail.users.stop',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/threads', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersThreadsListParams,
    query: GmailModel.gmailUsersThreadsListQuery,
    response: { 200: 'ListThreadsResponse' },
    detail: {
      tags: ['users'],
      description: "Lists the threads in the user's mailbox.",
      operationId: 'gmail.users.threads.list',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .get('/gmail/v1/users/:userId/threads/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersThreadsGetParams,
    query: GmailModel.gmailUsersThreadsGetQuery,
    response: { 200: 'Thread' },
    detail: {
      tags: ['users'],
      description: 'Gets the specified thread.',
      operationId: 'gmail.users.threads.get',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
  .delete('/gmail/v1/users/:userId/threads/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersThreadsDeleteParams,
    query: GmailModel.gmailUsersThreadsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description:
        'Immediately and permanently deletes the specified thread. Any messages that belong to the thread are also deleted. This operation cannot be undone. Prefer `threads.trash` instead.',
      operationId: 'gmail.users.threads.delete',
      security: [{ Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] }],
    },
  })
  .post('/gmail/v1/users/:userId/threads/:id/modify', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersThreadsModifyParams,
    query: GmailModel.gmailUsersThreadsModifyQuery,
    body: 'ModifyThreadRequest',
    response: { 200: 'Thread' },
    detail: {
      tags: ['users'],
      description:
        'Modifies the labels applied to the thread. This applies to all messages in the thread.',
      operationId: 'gmail.users.threads.modify',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/threads/:id/trash', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersThreadsTrashParams,
    query: GmailModel.gmailUsersThreadsTrashQuery,
    response: { 200: 'Thread' },
    detail: {
      tags: ['users'],
      description:
        'Moves the specified thread to the trash. Any messages that belong to the thread are also moved to the trash.',
      operationId: 'gmail.users.threads.trash',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/threads/:id/untrash', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersThreadsUntrashParams,
    query: GmailModel.gmailUsersThreadsUntrashQuery,
    response: { 200: 'Thread' },
    detail: {
      tags: ['users'],
      description:
        'Removes the specified thread from the trash. Any messages that belong to the thread are also removed from the trash.',
      operationId: 'gmail.users.threads.untrash',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
    },
  })
  .post('/gmail/v1/users/:userId/watch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GmailModel.gmailUsersWatchParams,
    query: GmailModel.gmailUsersWatchQuery,
    body: 'WatchRequest',
    response: { 200: 'WatchResponse' },
    detail: {
      tags: ['users'],
      description: 'Set up or update a push notification watch on the given user mailbox.',
      operationId: 'gmail.users.watch',
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
    },
  })
