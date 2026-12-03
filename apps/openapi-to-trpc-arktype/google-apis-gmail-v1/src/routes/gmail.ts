import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutoForwardingSchema,
  CseIdentitySchema,
  CseKeyPairSchema,
  CsePrivateKeyMetadataSchema,
  DelegateSchema,
  DraftSchema,
  FilterActionSchema,
  FilterCriteriaSchema,
  FilterSchema,
  ForwardingAddressSchema,
  ImapSettingsSchema,
  LabelColorSchema,
  LabelSchema,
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
  MessagePartBodySchema,
  MessageSchema,
  PopSettingsSchema,
  ProfileSchema,
  SendAsSchema,
  SignAndEncryptKeyPairsSchema,
  SmimeInfoSchema,
  SmtpMsaSchema,
  ThreadSchema,
  VacationSettingsSchema,
  WatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const gmailRouter = t.router({
  getGmailV1UsersUserIdDrafts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'includeSpamTrash?': 'boolean',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'q?': 'string',
      }),
    )
    .output(ListDraftsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdDrafts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(DraftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdDraftsSend: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdDraftsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
        'format?': "'minimal' | 'full' | 'raw' | 'metadata'",
      }),
    )
    .output(DraftSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGmailV1UsersUserIdDraftsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .output(DraftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGmailV1UsersUserIdDraftsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdHistory: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'historyTypes?': type(
          "'messageAdded' | 'messageDeleted' | 'labelAdded' | 'labelRemoved'",
        ).array(),
        'labelId?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'startHistoryId?': 'string',
      }),
    )
    .output(ListHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdLabels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(ListLabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdLabels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'color?': LabelColorSchema.describe(
          'The color to assign to the label. Color is only available for labels that have their `type` set to `user`.',
        ),
        'id?': type('string').describe('The immutable ID of the label.'),
        'labelListVisibility?': type("'labelShow' | 'labelShowIfUnread' | 'labelHide'").describe(
          'The visibility of the label in the label list in the Gmail web interface.',
        ),
        'messageListVisibility?': type("'show' | 'hide'").describe(
          'The visibility of messages with this label in the message list in the Gmail web interface.',
        ),
        'messagesTotal?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The total number of messages with the label.'),
        'messagesUnread?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of unread messages with the label.'),
        'name?': type('string').describe('The display name of the label.'),
        'threadsTotal?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The total number of threads with the label.'),
        'threadsUnread?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of unread threads with the label.'),
        'type?': type("'system' | 'user'").describe(
          'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
        ),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdLabelsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGmailV1UsersUserIdLabelsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
        'color?': LabelColorSchema.describe(
          'The color to assign to the label. Color is only available for labels that have their `type` set to `user`.',
        ),
        'labelListVisibility?': type("'labelShow' | 'labelShowIfUnread' | 'labelHide'").describe(
          'The visibility of the label in the label list in the Gmail web interface.',
        ),
        'messageListVisibility?': type("'show' | 'hide'").describe(
          'The visibility of messages with this label in the message list in the Gmail web interface.',
        ),
        'messagesTotal?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The total number of messages with the label.'),
        'messagesUnread?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of unread messages with the label.'),
        'name?': type('string').describe('The display name of the label.'),
        'threadsTotal?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The total number of threads with the label.'),
        'threadsUnread?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of unread threads with the label.'),
        'type?': type("'system' | 'user'").describe(
          'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
        ),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGmailV1UsersUserIdLabelsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGmailV1UsersUserIdLabelsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
        'color?': LabelColorSchema.describe(
          'The color to assign to the label. Color is only available for labels that have their `type` set to `user`.',
        ),
        'labelListVisibility?': type("'labelShow' | 'labelShowIfUnread' | 'labelHide'").describe(
          'The visibility of the label in the label list in the Gmail web interface.',
        ),
        'messageListVisibility?': type("'show' | 'hide'").describe(
          'The visibility of messages with this label in the message list in the Gmail web interface.',
        ),
        'messagesTotal?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The total number of messages with the label.'),
        'messagesUnread?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of unread messages with the label.'),
        'name?': type('string').describe('The display name of the label.'),
        'threadsTotal?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The total number of threads with the label.'),
        'threadsUnread?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of unread threads with the label.'),
        'type?': type("'system' | 'user'").describe(
          'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
        ),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdMessages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'includeSpamTrash?': 'boolean',
        'labelIds?': 'string[]',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'q?': 'string',
      }),
    )
    .output(ListMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdMessages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'deleted?': 'boolean',
        'internalDateSource?': "'receivedTime' | 'dateHeader'",
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdMessagesBatchDelete: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'ids?': type('string[]').describe('The IDs of the messages to delete.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdMessagesBatchModify: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'addLabelIds?': type('string[]').describe('A list of label IDs to add to messages.'),
        'ids?': type('string[]').describe(
          'The IDs of the messages to modify. There is a limit of 1000 ids per request.',
        ),
        'removeLabelIds?': type('string[]').describe(
          'A list of label IDs to remove from messages.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdMessagesImport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'deleted?': 'boolean',
        'internalDateSource?': "'receivedTime' | 'dateHeader'",
        'neverMarkSpam?': 'boolean',
        'processForCalendar?': 'boolean',
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdMessagesSend: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdMessagesId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
        'format?': "'minimal' | 'full' | 'raw' | 'metadata'",
        'metadataHeaders?': 'string[]',
      }),
    )
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGmailV1UsersUserIdMessagesId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdMessagesIdModify: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
        'addLabelIds?': type('string[]').describe(
          'A list of IDs of labels to add to this message. You can add up to 100 labels with each update.',
        ),
        'removeLabelIds?': type('string[]').describe(
          'A list IDs of labels to remove from this message. You can remove up to 100 labels with each update.',
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdMessagesIdTrash: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdMessagesIdUntrash: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdMessagesMessageIdAttachmentsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        messageId: 'string',
        id: 'string',
      }),
    )
    .output(MessagePartBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdProfile: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsAutoForwarding: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(AutoForwardingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGmailV1UsersUserIdSettingsAutoForwarding: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'disposition?': type(
          "'dispositionUnspecified' | 'leaveInInbox' | 'archive' | 'trash' | 'markRead'",
        ).describe('The state that a message should be left in after it has been forwarded.'),
        'emailAddress?': type('string').describe(
          'Email address to which all incoming messages are forwarded. This email address must be a verified member of the forwarding addresses.',
        ),
        'enabled?': type('boolean').describe(
          'Whether all incoming mail is automatically forwarded to another address.',
        ),
      }),
    )
    .output(AutoForwardingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsCseIdentities: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCseIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsCseIdentities: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'emailAddress?': type('string').describe(
          'The email address for the sending identity. The email address must be the primary email address of the authenticated user.',
        ),
        'primaryKeyPairId?': type('string').describe(
          'If a key pair is associated, the ID of the key pair, CseKeyPair.',
        ),
        'signAndEncryptKeyPairs?': SignAndEncryptKeyPairsSchema.describe(
          'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
        ),
      }),
    )
    .output(CseIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddress: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        cseEmailAddress: 'string',
      }),
    )
    .output(CseIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddress: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        cseEmailAddress: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddress: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        emailAddress: 'string',
        'primaryKeyPairId?': type('string').describe(
          'If a key pair is associated, the ID of the key pair, CseKeyPair.',
        ),
        'signAndEncryptKeyPairs?': SignAndEncryptKeyPairsSchema.describe(
          'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
        ),
      }),
    )
    .output(CseIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsCseKeypairs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCseKeyPairsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsCseKeypairs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'disableTime?': type('string').describe(
          "Output only. If a key pair is set to `DISABLED`, the time that the key pair's state changed from `ENABLED` to `DISABLED`. This field is present only when the key pair is in state `DISABLED`.",
        ),
        'enablementState?': type("'stateUnspecified' | 'enabled' | 'disabled'").describe(
          'Output only. The current state of the key pair.',
        ),
        'keyPairId?': type('string').describe(
          'Output only. The immutable ID for the client-side encryption S/MIME key pair.',
        ),
        'pem?': type('string').describe(
          'Output only. The public key and its certificate chain, in [PEM](https://en.wikipedia.org/wiki/Privacy-Enhanced_Mail) format.',
        ),
        'pkcs7?': type('string').describe(
          'Input only. The public key and its certificate chain. The chain must be in [PKCS#7](https://en.wikipedia.org/wiki/PKCS_7) format and use PEM encoding and ASCII armor.',
        ),
        'privateKeyMetadata?': type(CsePrivateKeyMetadataSchema)
          .array()
          .describe("Metadata for instances of this key pair's private key."),
        'subjectEmailAddresses?': type('string[]').describe(
          'Output only. The email address identities that are specified on the leaf certificate.',
        ),
      }),
    )
    .output(CseKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsCseKeypairsKeyPairId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        keyPairId: 'string',
      }),
    )
    .output(CseKeyPairSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdDisable: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        keyPairId: 'string',
      }),
    )
    .output(CseKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdEnable: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        keyPairId: 'string',
      }),
    )
    .output(CseKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdObliterate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        keyPairId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsDelegates: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(ListDelegatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsDelegates: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'delegateEmail?': type('string').describe('The email address of the delegate.'),
        'verificationStatus?': type(
          "'verificationStatusUnspecified' | 'accepted' | 'pending' | 'rejected' | 'expired'",
        ).describe(
          'Indicates whether this address has been verified and can act as a delegate for the account. Read-only.',
        ),
      }),
    )
    .output(DelegateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsDelegatesDelegateEmail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        delegateEmail: 'string',
      }),
    )
    .output(DelegateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGmailV1UsersUserIdSettingsDelegatesDelegateEmail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        delegateEmail: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsFilters: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(ListFiltersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsFilters: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'action?': FilterActionSchema.describe('Action that the filter performs.'),
        'criteria?': FilterCriteriaSchema.describe('Matching criteria for the filter.'),
        'id?': type('string').describe('The server assigned ID of the filter.'),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsFiltersId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGmailV1UsersUserIdSettingsFiltersId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsForwardingAddresses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(ListForwardingAddressesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsForwardingAddresses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'forwardingEmail?': type('string').describe(
          'An email address to which messages can be forwarded.',
        ),
        'verificationStatus?': type(
          "'verificationStatusUnspecified' | 'accepted' | 'pending'",
        ).describe(
          'Indicates whether this address has been verified and is usable for forwarding. Read-only.',
        ),
      }),
    )
    .output(ForwardingAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        forwardingEmail: 'string',
      }),
    )
    .output(ForwardingAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        forwardingEmail: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsImap: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(ImapSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGmailV1UsersUserIdSettingsImap: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'autoExpunge?': type('boolean').describe(
          'If this value is true, Gmail will immediately expunge a message when it is marked as deleted in IMAP. Otherwise, Gmail will wait for an update from the client before expunging messages marked as deleted.',
        ),
        'enabled?': type('boolean').describe('Whether IMAP is enabled for the account.'),
        'expungeBehavior?': type(
          "'expungeBehaviorUnspecified' | 'archive' | 'trash' | 'deleteForever'",
        ).describe(
          'The action that will be executed on a message when it is marked as deleted and expunged from the last visible IMAP folder.',
        ),
        'maxFolderSize?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'An optional limit on the number of messages that an IMAP folder may contain. Legal values are 0, 1000, 2000, 5000 or 10000. A value of zero is interpreted to mean that there is no limit.',
        ),
      }),
    )
    .output(ImapSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsLanguage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(LanguageSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGmailV1UsersUserIdSettingsLanguage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'displayLanguage?': type('string').describe(
          'The language to display Gmail in, formatted as an RFC 3066 Language Tag (for example `en-GB`, `fr` or `ja` for British English, French, or Japanese respectively). The set of languages supported by Gmail evolves over time, so please refer to the "Language" dropdown in the Gmail settings for all available options, as described in the language settings help article. A table of sample values is also provided in the Managing Language Settings guide Not all Gmail clients can display the same set of languages. In the case that a user\'s display language is not available for use on a particular client, said client automatically chooses to display in the closest supported variant (or a reasonable default).',
        ),
      }),
    )
    .output(LanguageSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsPop: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(PopSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGmailV1UsersUserIdSettingsPop: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'accessWindow?': type(
          "'accessWindowUnspecified' | 'disabled' | 'fromNowOn' | 'allMail'",
        ).describe('The range of messages which are accessible via POP.'),
        'disposition?': type(
          "'dispositionUnspecified' | 'leaveInInbox' | 'archive' | 'trash' | 'markRead'",
        ).describe(
          'The action that will be executed on a message after it has been fetched via POP.',
        ),
      }),
    )
    .output(PopSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsSendAs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(ListSendAsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsSendAs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'displayName?': type('string').describe(
          'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
        ),
        'isDefault?': type('boolean').describe(
          'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
        ),
        'isPrimary?': type('boolean').describe(
          'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
        ),
        'replyToAddress?': type('string').describe(
          'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
        ),
        'sendAsEmail?': type('string').describe(
          'The email address that appears in the "From:" header for mail sent using this alias. This is read-only for all operations except create.',
        ),
        'signature?': type('string').describe(
          'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
        ),
        'smtpMsa?': SmtpMsaSchema.describe(
          'An optional SMTP service that will be used as an outbound relay for mail sent using this alias. If this is empty, outbound mail will be sent directly from Gmail\'s servers to the destination SMTP service. This setting only applies to custom "from" aliases.',
        ),
        'treatAsAlias?': type('boolean').describe(
          'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
        ),
        'verificationStatus?': type(
          "'verificationStatusUnspecified' | 'accepted' | 'pending'",
        ).describe(
          'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
        ),
      }),
    )
    .output(SendAsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsSendAsSendAsEmail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        sendAsEmail: 'string',
      }),
    )
    .output(SendAsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGmailV1UsersUserIdSettingsSendAsSendAsEmail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        sendAsEmail: 'string',
        'displayName?': type('string').describe(
          'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
        ),
        'isDefault?': type('boolean').describe(
          'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
        ),
        'isPrimary?': type('boolean').describe(
          'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
        ),
        'replyToAddress?': type('string').describe(
          'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
        ),
        'signature?': type('string').describe(
          'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
        ),
        'smtpMsa?': SmtpMsaSchema.describe(
          'An optional SMTP service that will be used as an outbound relay for mail sent using this alias. If this is empty, outbound mail will be sent directly from Gmail\'s servers to the destination SMTP service. This setting only applies to custom "from" aliases.',
        ),
        'treatAsAlias?': type('boolean').describe(
          'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
        ),
        'verificationStatus?': type(
          "'verificationStatusUnspecified' | 'accepted' | 'pending'",
        ).describe(
          'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
        ),
      }),
    )
    .output(SendAsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGmailV1UsersUserIdSettingsSendAsSendAsEmail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        sendAsEmail: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGmailV1UsersUserIdSettingsSendAsSendAsEmail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        sendAsEmail: 'string',
        'displayName?': type('string').describe(
          'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
        ),
        'isDefault?': type('boolean').describe(
          'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
        ),
        'isPrimary?': type('boolean').describe(
          'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
        ),
        'replyToAddress?': type('string').describe(
          'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
        ),
        'signature?': type('string').describe(
          'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
        ),
        'smtpMsa?': SmtpMsaSchema.describe(
          'An optional SMTP service that will be used as an outbound relay for mail sent using this alias. If this is empty, outbound mail will be sent directly from Gmail\'s servers to the destination SMTP service. This setting only applies to custom "from" aliases.',
        ),
        'treatAsAlias?': type('boolean').describe(
          'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
        ),
        'verificationStatus?': type(
          "'verificationStatusUnspecified' | 'accepted' | 'pending'",
        ).describe(
          'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
        ),
      }),
    )
    .output(SendAsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfo: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        sendAsEmail: 'string',
      }),
    )
    .output(ListSmimeInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfo: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        sendAsEmail: 'string',
        'encryptedKeyPassword?': type('string').describe(
          'Encrypted key password, when key is encrypted.',
        ),
        'expiration?': type('string').describe(
          'When the certificate expires (in milliseconds since epoch).',
        ),
        'id?': type('string').describe('The immutable ID for the SmimeInfo.'),
        'isDefault?': type('boolean').describe(
          "Whether this SmimeInfo is the default one for this user's send-as address.",
        ),
        'issuerCn?': type('string').describe("The S/MIME certificate issuer's common name."),
        'pem?': type('string').describe(
          'PEM formatted X509 concatenated certificate string (standard base64 encoding). Format used for returning key, which includes public key as well as certificate chain (not private key).',
        ),
        'pkcs12?': type('string').describe(
          'PKCS#12 format containing a single private/public key pair and certificate chain. This format is only accepted from client for creating a new SmimeInfo and is never returned, because the private key is not intended to be exported. PKCS#12 may be encrypted, in which case encryptedKeyPassword should be set appropriately.',
        ),
      }),
    )
    .output(SmimeInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        sendAsEmail: 'string',
        id: 'string',
      }),
    )
    .output(SmimeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        sendAsEmail: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefault: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        sendAsEmail: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdSettingsSendAsSendAsEmailVerify: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        sendAsEmail: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdSettingsVacation: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(VacationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGmailV1UsersUserIdSettingsVacation: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'enableAutoReply?': type('boolean').describe(
          'Flag that controls whether Gmail automatically replies to messages.',
        ),
        'endTime?': type('string').describe(
          'An optional end time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives before the end time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
        ),
        'responseBodyHtml?': type('string').describe(
          'Response body in HTML format. Gmail will sanitize the HTML before storing it. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
        ),
        'responseBodyPlainText?': type('string').describe(
          'Response body in plain text format. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
        ),
        'responseSubject?': type('string').describe(
          'Optional text to prepend to the subject line in vacation responses. In order to enable auto-replies, either the response subject or the response body must be nonempty.',
        ),
        'restrictToContacts?': type('boolean').describe(
          "Flag that determines whether responses are sent to recipients who are not in the user's list of contacts.",
        ),
        'restrictToDomain?': type('boolean').describe(
          "Flag that determines whether responses are sent to recipients who are outside of the user's domain. This feature is only available for Google Workspace users.",
        ),
        'startTime?': type('string').describe(
          'An optional start time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives after the start time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
        ),
      }),
    )
    .output(VacationSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdStop: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdThreads: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'includeSpamTrash?': 'boolean',
        'labelIds?': 'string[]',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'q?': 'string',
      }),
    )
    .output(ListThreadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGmailV1UsersUserIdThreadsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
        'format?': "'full' | 'metadata' | 'minimal'",
        'metadataHeaders?': 'string[]',
      }),
    )
    .output(ThreadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGmailV1UsersUserIdThreadsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdThreadsIdModify: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
        'addLabelIds?': type('string[]').describe(
          'A list of IDs of labels to add to this thread. You can add up to 100 labels with each update.',
        ),
        'removeLabelIds?': type('string[]').describe(
          'A list of IDs of labels to remove from this thread. You can remove up to 100 labels with each update.',
        ),
      }),
    )
    .output(ThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdThreadsIdTrash: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .output(ThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdThreadsIdUntrash: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        id: 'string',
      }),
    )
    .output(ThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGmailV1UsersUserIdWatch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'labelFilterAction?': type("'include' | 'exclude'").describe(
          'Filtering behavior of `labelIds list` specified. This field is deprecated because it caused incorrect behavior in some cases; use `label_filter_behavior` instead.',
        ),
        'labelFilterBehavior?': type("'include' | 'exclude'").describe(
          'Filtering behavior of `labelIds list` specified. This field replaces `label_filter_action`; if set, `label_filter_action` is ignored.',
        ),
        'labelIds?': type('string[]').describe(
          'List of label_ids to restrict notifications about. By default, if unspecified, all changes are pushed out. If specified then dictates which labels are required for a push notification to be generated.',
        ),
        'topicName?': type('string').describe(
          'A fully qualified Google Cloud Pub/Sub API topic name to publish the events to. This topic name **must** already exist in Cloud Pub/Sub and you **must** have already granted gmail "publish" permission on it. For example, "projects/my-project-identifier/topics/my-topic-name" (using the Cloud Pub/Sub "v1" topic naming format). Note that the "my-project-identifier" portion must exactly match your Google developer project id (the one executing this watch request).',
        ),
      }),
    )
    .output(WatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
