import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChannelIntegrationParticipantSchema,
  CollectionResponseWithTotalPublicChannelAccountSchema,
  CollectionResponseWithTotalPublicChannelIntegrationChannelSchema,
  ContactAttachmentSchema,
  FileAttachmentSchema,
  LocationAttachmentSchema,
  MessageHeaderAttachmentSchema,
  PreResolvedContactsSchema,
  PublicChannelAccountSchema,
  PublicChannelAccountStagingTokenSchema,
  PublicChannelIntegrationChannelCreateSchema,
  PublicChannelIntegrationChannelSchema,
  PublicConversationsMessageSchema,
  PublicDeliveryIdentifierSchema,
  QuickRepliesAttachmentSchema,
  SocialMetadataIntegrationAttachmentSchema,
  UnsupportedContentAttachmentSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversationsCustomChannels202609: t.procedure
    .input(
      type({
        'after?': 'string',
        'defaultPageLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string[]',
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelIntegrationChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCustomChannels202609: t.procedure
    .input(PublicChannelIntegrationChannelCreateSchema)
    .output(PublicChannelIntegrationChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCustomChannels202609ChannelId: t.procedure
    .input(type({ channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(PublicChannelIntegrationChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsCustomChannels202609ChannelId: t.procedure
    .input(type({ channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelId: t.procedure
    .input(
      type({
        channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        capabilities: type({ '[string]': type({}) }).describe(
          'An object that defines the capabilities of the channel. This can include various properties that describe what the channel can do.',
        ),
        channelAccountConnectionRedirectUrl: type({}).describe(
          'An object representing the URL used to redirect for channel account connection.',
        ),
        channelDescription: type({}).describe(
          'An object containing the description of the channel.',
        ),
        channelLogoUrl: type({}).describe("An object representing the URL of the channel's logo."),
        name: type({}).describe('An object representing the name of the channel.'),
        webhookUrl: type({}).describe(
          'An object representing the URL for the webhook associated with the channel.',
        ),
      }),
    )
    .output(PublicChannelIntegrationChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountToken:
    t.procedure
      .input(
        type({
          accountToken: 'string',
          channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'accountName?': type('string').describe(
            'A string representing the name of the account associated with the staging token.',
          ),
          'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
        }),
      )
      .output(PublicChannelAccountStagingTokenSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getConversationsCustomChannels202609ChannelIdChannelAccounts: t.procedure
    .input(
      type({
        channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
        'archived?': 'boolean',
        'defaultPageLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deliveryIdentifierType?': type(
          "'HS_EMAIL_ADDRESS' | 'HS_PHONE_NUMBER' | 'HS_SHORT_CODE' | 'CHANNEL_SPECIFIC_OPAQUE_ID'",
        ).array(),
        'deliveryIdentifierValue?': 'string[]',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string[]',
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCustomChannels202609ChannelIdChannelAccounts: t.procedure
    .input(
      type({
        channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        authorized: type('boolean').describe(
          'A boolean indicating whether the channel account is authorized.',
        ),
        'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
        inboxId: type('string').describe(
          'The unique identifier for the inbox associated with this channel account. It is a string.',
        ),
        name: type('string').describe('The name of the channel account. It is a string.'),
      }),
    )
    .output(PublicChannelAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId: t.procedure
    .input(
      type({
        channelAccountId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'archived?': 'boolean',
      }),
    )
    .output(PublicChannelAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId: t.procedure
    .input(
      type({
        channelAccountId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'authorized?': type('boolean').describe(
          'A boolean indicating whether the channel account is authorized.',
        ),
        'name?': type('string').describe('A string representing the name of the channel account.'),
      }),
    )
    .output(PublicChannelAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCustomChannels202609ChannelIdMessages: t.procedure
    .input(
      type({
        channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'associateWithContactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the contact with which this message should be associated.'),
        attachments: type(
          type(
            type(
              type(
                type(
                  type(type(FileAttachmentSchema).or(LocationAttachmentSchema)).or(
                    ContactAttachmentSchema,
                  ),
                ).or(UnsupportedContentAttachmentSchema),
              ).or(MessageHeaderAttachmentSchema),
            ).or(QuickRepliesAttachmentSchema),
          ).or(SocialMetadataIntegrationAttachmentSchema),
        )
          .array()
          .describe(
            'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
          ),
        channelAccountId: type('string').describe(
          'The ID of the channel account through which the message is sent.',
        ),
        'inReplyToId?': type('string').describe(
          'The ID of the message this message is replying to.',
        ),
        'integrationIdempotencyId?': type('string').describe(
          'A unique identifier to ensure idempotency of the message within the integration.',
        ),
        'integrationThreadId?': type('string').describe(
          'A unique identifier for the thread within the integration.',
        ),
        messageDirection: type("'INCOMING' | 'OUTGOING'").describe(
          "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
        ),
        'preResolvedContacts?': PreResolvedContactsSchema,
        recipients: type(ChannelIntegrationParticipantSchema)
          .array()
          .describe('An array of participants representing the recipients of the message.'),
        'richText?': type('string').describe(
          'The rich text content of the message, allowing for formatting.',
        ),
        senders: type(ChannelIntegrationParticipantSchema)
          .array()
          .describe('An array of participants representing the senders of the message.'),
        text: type('string').describe('The plain text content of the message.'),
        timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the message was created, in ISO 8601 format.'),
      }),
    )
    .output(PublicConversationsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCustomChannels202609ChannelIdMessagesMessageId: t.procedure
    .input(
      type({
        channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        messageId: 'string',
      }),
    )
    .output(PublicConversationsMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdMessagesMessageId: t.procedure
    .input(
      type({
        channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        messageId: 'string',
        'errorMessage?': type('string').describe(
          'A string containing an error message, if applicable.',
        ),
        statusType: type("'FAILED' | 'READ' | 'SENT'").describe(
          'Valid status are SENT, FAILED, and READ',
        ),
      }),
    )
    .output(PublicConversationsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
