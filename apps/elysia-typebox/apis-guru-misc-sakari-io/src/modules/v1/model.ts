import { t, type UnwrapSchema } from 'elysia'
import { ContactUploadResponseSchema, ContactsResponseSchema } from '../../components/schemas'

export const V1Model = {
  campaignsFetchAllParams: t.Object({ accountId: t.String() }),
  campaignsFetchAllQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100 })),
    name: t.Optional(t.String()),
  }),
  campaignsCreateParams: t.Object({ accountId: t.String() }),
  campaignsFetchParams: t.Object({ accountId: t.String(), campaignId: t.String() }),
  campaignsUpdateParams: t.Object({ accountId: t.String(), campaignId: t.String() }),
  campaignsRemoveParams: t.Object({ accountId: t.String(), campaignId: t.String() }),
  campaignsRemoveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  contactsFetchAllParams: t.Object({ accountId: t.String() }),
  contactsFetchAllQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100 })),
    firstName: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    mobile: t.Optional(t.String()),
    email: t.Optional(t.String()),
    tags: t.Optional(t.String()),
  }),
  contactsCreateParams: t.Object({ accountId: t.String() }),
  contactsCreateQuery: t.Object({
    mergeStrategy: t.Optional(t.UnionEnum(['append', 'core', 'remove'], { default: undefined })),
  }),
  contactsCreateResponse201: t.Union([ContactsResponseSchema, ContactUploadResponseSchema]),
  contactsFetchParams: t.Object({ accountId: t.String(), contactId: t.String() }),
  contactsUpdateParams: t.Object({ accountId: t.String(), contactId: t.String() }),
  contactsRemoveParams: t.Object({ accountId: t.String(), contactId: t.String() }),
  contactsRemoveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  conversationsFetchAllParams: t.Object({ accountId: t.String() }),
  conversationsFetchAllQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100 })),
  }),
  conversationsFetchParams: t.Object({ accountId: t.String(), conversationId: t.String() }),
  conversationsCloseParams: t.Object({ accountId: t.String(), conversationId: t.String() }),
  messagesFetchAllParams: t.Object({ accountId: t.String() }),
  messagesFetchAllQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100 })),
    contactId: t.Optional(t.String()),
    conversationId: t.Optional(t.String()),
  }),
  messagesSendParams: t.Object({ accountId: t.String() }),
  messagesFetchParams: t.Object({ accountId: t.String(), messageId: t.String() }),
  templatesFetchAllParams: t.Object({ accountId: t.String() }),
  templatesFetchAllQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100 })),
    name: t.Optional(t.String()),
  }),
  templatesCreateParams: t.Object({ accountId: t.String() }),
  templatesFetchParams: t.Object({ accountId: t.String(), templateId: t.String() }),
  templatesUpdateParams: t.Object({ accountId: t.String(), templateId: t.String() }),
  templatesRemoveParams: t.Object({ accountId: t.String(), templateId: t.String() }),
  templatesRemoveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  webhooksFetchAllParams: t.Object({ accountId: t.String() }),
  webhooksSubscribeParams: t.Object({ accountId: t.String() }),
  webhooksSubscribeBody: t.Object({
    eventTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'contact-created',
            'contact-updated',
            'contact-removed',
            'message-received',
            'message-sent',
            'message-status',
            'conversation-started',
            'contact-opt-out',
            'contact-opt-in',
            'list-opt-out',
            'list-opt-in',
          ],
          { default: undefined },
        ),
      ),
    ),
    url: t.Optional(
      t.String({ format: 'uri', example: 'https://myserver.com/send/callback/here' }),
    ),
  }),
  webhooksUnsubscribeParams: t.Object({ accountId: t.String(), url: t.String() }),
  toolsShareFileBody: t.Form({ media: t.Optional(t.File()) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
