import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CampaignResponseSchema,
  CampaignsResponseSchema,
  ContactRequestSchema,
  ContactResponseSchema,
  ContactUploadResponseSchema,
  ContactsResponseSchema,
  ConversationResponseSchema,
  ConversationsResponseSchema,
  MessageResponseSchema,
  MessagesResponseSchema,
  SendMessagesResponseSchema,
  ShareFileResponseSchema,
  TemplateResponseSchema,
  TemplatesResponseSchema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AccountsAccountIdCampaigns: t.procedure
    .input(
      type({
        accountId: 'string',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'name?': 'string',
      }),
    )
    .output(CampaignsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdCampaigns: t.procedure
    .input(
      type({
        accountId: 'string',
        'filters?': type({
          'attributes?': 'string[]',
          'contacts?': 'string[]',
          'tags?': 'string[]',
        }),
        'template?': 'string',
        'trigger?': type({
          'code?': type("'M' | 'S' | 'FU'").describe(
            'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
          ),
        }),
      }),
    )
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(type({ accountId: 'string', campaignId: 'string' }))
    .output(CampaignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(type({ accountId: 'string', campaignId: 'string' }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(type({ accountId: 'string', campaignId: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdContacts: t.procedure
    .input(
      type({
        accountId: 'string',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'firstName?': 'string',
        'lastName?': 'string',
        'mobile?': 'string',
        'email?': 'string',
        'tags?': 'string',
      }),
    )
    .output(ContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdContacts: t.procedure
    .input(
      type({
        accountId: 'string',
        'mergeStrategy?': "'append' | 'core' | 'remove'",
        body: ContactRequestSchema,
      }),
    )
    .output(type(ContactsResponseSchema).or(ContactUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdContactsContactId: t.procedure
    .input(type({ accountId: 'string', contactId: 'string' }))
    .output(ContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdContactsContactId: t.procedure
    .input(type({ accountId: 'string', contactId: 'string' }))
    .output(ContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdContactsContactId: t.procedure
    .input(type({ accountId: 'string', contactId: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdConversations: t.procedure
    .input(
      type({
        accountId: 'string',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      }),
    )
    .output(ConversationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(type({ accountId: 'string', conversationId: 'string' }))
    .output(ConversationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdConversationsConversationIdClose: t.procedure
    .input(type({ accountId: 'string', conversationId: 'string' }))
    .output(ConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdMessages: t.procedure
    .input(
      type({
        accountId: 'string',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'contactId?': 'string',
        'conversationId?': 'string',
      }),
    )
    .output(MessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdMessages: t.procedure
    .input(
      type({
        accountId: 'string',
        'contacts?': type(ContactRequestSchema).array(),
        'conversationStrategy?': 'string',
        'conversations?': type('string[]').describe('List of conversation ids to send messages to'),
        'filters?': type({ 'attributes?': type(type({})).array(), 'tags?': 'string[]' }),
        'media?': type(type({ 'url?': 'string' }))
          .array()
          .describe('List of media objects to attach to message'),
        'phoneNumberFilter?': type({ 'group?': type({ 'id?': 'string' }) }),
        'template?': 'string',
        'type?': "'SMS' | 'MMS'",
      }),
    )
    .output(SendMessagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdMessagesMessageId: t.procedure
    .input(type({ accountId: 'string', messageId: 'string' }))
    .output(MessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTemplates: t.procedure
    .input(
      type({
        accountId: 'string',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'name?': 'string',
      }),
    )
    .output(TemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTemplates: t.procedure
    .input(
      type({
        accountId: 'string',
        'name?': 'string',
        'template?': 'string',
        'type?': "'SMS' | 'Web'",
      }),
    )
    .output(TemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(type({ accountId: 'string', templateId: 'string' }))
    .output(TemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(type({ accountId: 'string', templateId: 'string' }))
    .output(TemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(type({ accountId: 'string', templateId: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWebhooks: t.procedure
    .input(type({ accountId: 'string' }))
    .output(WebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWebhooks: t.procedure
    .input(
      type({
        accountId: 'string',
        'eventTypes?': type(
          "'contact-created' | 'contact-updated' | 'contact-removed' | 'message-received' | 'message-sent' | 'message-status' | 'conversation-started' | 'contact-opt-out' | 'contact-opt-in' | 'list-opt-out' | 'list-opt-in'",
        ).array(),
        'url?': 'string.url',
        callbackUrl: 'unknown',
      }),
    )
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdWebhooksUrl: t.procedure
    .input(type({ accountId: 'string', url: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ToolsSharefile: t.procedure.output(ShareFileResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
