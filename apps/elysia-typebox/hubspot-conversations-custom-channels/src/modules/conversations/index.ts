import { Elysia, t } from 'elysia'
import {
  ChannelIntegrationMessageEggSchema,
  ChannelIntegrationParticipantSchema,
  CollectionResponseWithTotalPublicChannelAccountSchema,
  CollectionResponseWithTotalPublicChannelIntegrationChannelSchema,
  ContactAddressSchema,
  ContactAttachmentSchema,
  ContactEmailSchema,
  ContactNameSchema,
  ContactOrgSchema,
  ContactPhoneSchema,
  ContactProfileSchema,
  ContactUrlSchema,
  FileAttachmentSchema,
  LocationAttachmentSchema,
  MessageHeaderAttachmentSchema,
  NextPageSchema,
  PagingSchema,
  PreResolvedContactSchema,
  PreResolvedContactsSchema,
  PreviousPageSchema,
  PublicChannelAccountSchema,
  PublicChannelAccountEggSchema,
  PublicChannelAccountStagingTokenSchema,
  PublicChannelAccountStagingTokenUpdateRequestSchema,
  PublicChannelAccountUpdateRequestSchema,
  PublicChannelIntegrationChannelSchema,
  PublicChannelIntegrationChannelCreateSchema,
  PublicChannelIntegrationChannelPatchSchema,
  PublicChannelIntegrationMessageUpdateRequestSchema,
  PublicClientSchema,
  PublicContactSchema,
  PublicConversationsMessageSchema,
  PublicDeliveryIdentifierSchema,
  PublicFileSchema,
  PublicLocationSchema,
  PublicMessageFailureDetailsSchema,
  PublicMessageHeaderSchema,
  PublicMessageStatusSchema,
  PublicQuickRepliesSchema,
  PublicRecipientSchema,
  PublicSenderSchema,
  PublicSocialMetadataAttachmentSchema,
  PublicUnsupportedContentSchema,
  PublicWhatsAppTemplateMetadataSchema,
  QuickRepliesAttachmentSchema,
  QuickReplySchema,
  SocialMetadataSchema,
  SocialMetadataIntegrationAttachmentSchema,
  UnsupportedContentAttachmentSchema,
} from '../../components/schemas'
import { ConversationsModel } from './model'

export const conversations = new Elysia()
  .model({
    ChannelIntegrationMessageEgg: ChannelIntegrationMessageEggSchema,
    ChannelIntegrationParticipant: ChannelIntegrationParticipantSchema,
    CollectionResponseWithTotalPublicChannelAccount:
      CollectionResponseWithTotalPublicChannelAccountSchema,
    CollectionResponseWithTotalPublicChannelIntegrationChannel:
      CollectionResponseWithTotalPublicChannelIntegrationChannelSchema,
    ContactAddress: ContactAddressSchema,
    ContactAttachment: ContactAttachmentSchema,
    ContactEmail: ContactEmailSchema,
    ContactName: ContactNameSchema,
    ContactOrg: ContactOrgSchema,
    ContactPhone: ContactPhoneSchema,
    ContactProfile: ContactProfileSchema,
    ContactUrl: ContactUrlSchema,
    FileAttachment: FileAttachmentSchema,
    LocationAttachment: LocationAttachmentSchema,
    MessageHeaderAttachment: MessageHeaderAttachmentSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    PreResolvedContact: PreResolvedContactSchema,
    PreResolvedContacts: PreResolvedContactsSchema,
    PreviousPage: PreviousPageSchema,
    PublicChannelAccount: PublicChannelAccountSchema,
    PublicChannelAccountEgg: PublicChannelAccountEggSchema,
    PublicChannelAccountStagingToken: PublicChannelAccountStagingTokenSchema,
    PublicChannelAccountStagingTokenUpdateRequest:
      PublicChannelAccountStagingTokenUpdateRequestSchema,
    PublicChannelAccountUpdateRequest: PublicChannelAccountUpdateRequestSchema,
    PublicChannelIntegrationChannel: PublicChannelIntegrationChannelSchema,
    PublicChannelIntegrationChannelCreate: PublicChannelIntegrationChannelCreateSchema,
    PublicChannelIntegrationChannelPatch: PublicChannelIntegrationChannelPatchSchema,
    PublicChannelIntegrationMessageUpdateRequest:
      PublicChannelIntegrationMessageUpdateRequestSchema,
    PublicClient: PublicClientSchema,
    PublicContact: PublicContactSchema,
    PublicConversationsMessage: PublicConversationsMessageSchema,
    PublicDeliveryIdentifier: PublicDeliveryIdentifierSchema,
    PublicFile: PublicFileSchema,
    PublicLocation: PublicLocationSchema,
    PublicMessageFailureDetails: PublicMessageFailureDetailsSchema,
    PublicMessageHeader: PublicMessageHeaderSchema,
    PublicMessageStatus: PublicMessageStatusSchema,
    PublicQuickReplies: PublicQuickRepliesSchema,
    PublicRecipient: PublicRecipientSchema,
    PublicSender: PublicSenderSchema,
    PublicSocialMetadataAttachment: PublicSocialMetadataAttachmentSchema,
    PublicUnsupportedContent: PublicUnsupportedContentSchema,
    PublicWhatsAppTemplateMetadata: PublicWhatsAppTemplateMetadataSchema,
    QuickRepliesAttachment: QuickRepliesAttachmentSchema,
    QuickReply: QuickReplySchema,
    SocialMetadata: SocialMetadataSchema,
    SocialMetadataIntegrationAttachment: SocialMetadataIntegrationAttachmentSchema,
    UnsupportedContentAttachment: UnsupportedContentAttachmentSchema,
  })
  .get('/conversations/custom-channels/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      ConversationsModel.getConversationsCustomChannels202609ConversationsCustomChannelsV3Query,
    response: {
      200: 'CollectionResponseWithTotalPublicChannelIntegrationChannel',
      default: t.Void(),
    },
    detail: {
      tags: ['Basic'],
      summary: 'List Channels',
      description:
        'Retrieve a list of custom conversation channels for the specified version. This endpoint allows you to paginate through the results and sort them according to your preferences.',
      operationId: 'get-/conversations/custom-channels/2026-09_/conversations/custom-channels/v3',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post('/conversations/custom-channels/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublicChannelIntegrationChannelCreate',
    response: { 201: 'PublicChannelIntegrationChannel', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create',
      description:
        'Create a new custom channel integration in your HubSpot account. This endpoint allows you to define the capabilities and properties of the custom channel, such as its name, description, and webhook URL. The request must include a JSON body with the necessary details for the new channel integration.',
      operationId: 'post-/conversations/custom-channels/2026-09_/conversations/custom-channels/v3',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get('/conversations/custom-channels/2026-09/:channelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getConversationsCustomChannels202609ChannelIdParams,
    response: { 200: 'PublicChannelIntegrationChannel', default: t.Void() },
    detail: {
      tags: ['Channels'],
      summary: 'Get a custom channel',
      description:
        "Retrieve the details about a custom channel. This API allows you to see a custom channel's current capabilties and other configuration metadata",
      operationId: 'get-/conversations/custom-channels/2026-09/{channelId}',
      security: [{ developer_hapikey: [] }],
    },
  })
  .delete('/conversations/custom-channels/2026-09/:channelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.deleteConversationsCustomChannels202609ChannelIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Channels'],
      summary: 'Archive a custom channel',
      description: 'Archive an existing registered custom channel',
      operationId: 'delete-/conversations/custom-channels/2026-09/{channelId}',
      security: [{ developer_hapikey: [] }],
    },
  })
  .patch('/conversations/custom-channels/2026-09/:channelId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.patchConversationsCustomChannels202609ChannelIdParams,
    body: 'PublicChannelIntegrationChannelPatch',
    response: { 200: 'PublicChannelIntegrationChannel', default: t.Void() },
    detail: {
      tags: ['Channels'],
      summary: 'Update a custom channel',
      description:
        "Update the capabilities for an existing. You can also use it to update the channel's webhookUri and its channelAccountConnectionRedirectUrl.",
      operationId: 'patch-/conversations/custom-channels/2026-09/{channelId}',
      security: [{ developer_hapikey: [] }],
    },
  })
  .patch(
    '/conversations/custom-channels/2026-09/:channelId/channel-account-staging-tokens/:accountToken',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenParams,
      body: 'PublicChannelAccountStagingTokenUpdateRequest',
      response: { 200: 'PublicChannelAccountStagingToken', default: t.Void() },
      detail: {
        tags: ['Channel accounts'],
        summary: 'Update a channel account staging token',
        description:
          "Update a channel account staging token's account name and delivery identifier. This information will be applied to the channel account created from this staging token. This is used for public apps.",
        operationId:
          'patch-/conversations/custom-channels/2026-09/{channelId}/channel-account-staging-tokens/{accountToken}',
        security: [
          { oauth2: ['conversations.custom_channels.read'] },
          { oauth2: ['conversations.custom_channels.write'] },
        ],
      },
    },
  )
  .get(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ConversationsModel.getConversationsCustomChannels202609ChannelIdChannelAccountsParams,
      query: ConversationsModel.getConversationsCustomChannels202609ChannelIdChannelAccountsQuery,
      response: { 200: 'CollectionResponseWithTotalPublicChannelAccount', default: t.Void() },
      detail: {
        tags: ['Channel accounts'],
        summary: 'Get accounts for a channel',
        description: 'Retrieve a list of accounts for a custom channel.',
        operationId: 'get-/conversations/custom-channels/2026-09/{channelId}/channel-accounts',
        security: [
          { oauth2: ['conversations.custom_channels.read'] },
          { oauth2: ['conversations.custom_channels.write'] },
        ],
      },
    },
  )
  .post(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.postConversationsCustomChannels202609ChannelIdChannelAccountsParams,
      body: 'PublicChannelAccountEgg',
      response: { 201: 'PublicChannelAccount', default: t.Void() },
      detail: {
        tags: ['Channel accounts'],
        summary: 'Create a channel account',
        description:
          'Create a new account for a channel. Multiple accounts can communicate over a single channel using different delivery identifiers.',
        operationId: 'post-/conversations/custom-channels/2026-09/{channelId}/channel-accounts',
        security: [
          { oauth2: ['conversations.custom_channels.read'] },
          { oauth2: ['conversations.custom_channels.write'] },
        ],
      },
    },
  )
  .get(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts/:channelAccountId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdParams,
      query:
        ConversationsModel.getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQuery,
      response: { 200: 'PublicChannelAccount', default: t.Void() },
      detail: {
        tags: ['Channels'],
        summary: 'Get a channel account by id',
        description:
          'Retrieve the details for a specific channel account. This contains all the metadata about your channel account, including its channel, associated inbox id, and delivery identifier information.',
        operationId:
          'get-/conversations/custom-channels/2026-09/{channelId}/channel-accounts/{channelAccountId}',
        security: [
          { oauth2: ['conversations.custom_channels.read'] },
          { oauth2: ['conversations.custom_channels.write'] },
        ],
      },
    },
  )
  .patch(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts/:channelAccountId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdParams,
      body: 'PublicChannelAccountUpdateRequest',
      response: { 200: 'PublicChannelAccount', default: t.Void() },
      detail: {
        tags: ['Channel accounts'],
        summary: 'Update a channel account',
        description:
          "This API is used to update the name of the channel account and it's isAuthorized status. Setting to isAuthorized flag to False disables the channel account.",
        operationId:
          'patch-/conversations/custom-channels/2026-09/{channelId}/channel-accounts/{channelAccountId}',
        security: [
          { oauth2: ['conversations.custom_channels.read'] },
          { oauth2: ['conversations.custom_channels.write'] },
        ],
      },
    },
  )
  .post('/conversations/custom-channels/2026-09/:channelId/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.postConversationsCustomChannels202609ChannelIdMessagesParams,
    body: 'ChannelIntegrationMessageEgg',
    response: { 201: 'PublicConversationsMessage', default: t.Void() },
    detail: {
      tags: ['Messages'],
      summary: 'Publish a message',
      description: 'Publish a message over your custom channel',
      operationId: 'post-/conversations/custom-channels/2026-09/{channelId}/messages',
      security: [{ oauth2: ['conversations.custom_channels.write'] }],
    },
  })
  .get(
    '/conversations/custom-channels/2026-09/:channelId/messages/:messageId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.getConversationsCustomChannels202609ChannelIdMessagesMessageIdParams,
      response: { 200: 'PublicConversationsMessage', default: t.Void() },
      detail: {
        tags: ['Messages'],
        summary: 'Get a message',
        description: 'Get the details for a specific message sent over a custom channel',
        operationId: 'get-/conversations/custom-channels/2026-09/{channelId}/messages/{messageId}',
        security: [{ oauth2: ['conversations.custom_channels.read'] }],
      },
    },
  )
  .patch(
    '/conversations/custom-channels/2026-09/:channelId/messages/:messageId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.patchConversationsCustomChannels202609ChannelIdMessagesMessageIdParams,
      body: 'PublicChannelIntegrationMessageUpdateRequest',
      response: { 200: 'PublicConversationsMessage', default: t.Void() },
      detail: {
        tags: ['Messages'],
        summary: 'Update a message ',
        description:
          "Update a message's status to indicate if it was successfully sent, failed to send, or was read. For failed messages, this can also include the error message for the failure.",
        operationId:
          'patch-/conversations/custom-channels/2026-09/{channelId}/messages/{messageId}',
        security: [{ oauth2: ['conversations.custom_channels.write'] }],
      },
    },
  )
