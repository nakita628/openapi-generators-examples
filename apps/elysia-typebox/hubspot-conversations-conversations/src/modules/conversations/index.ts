import { Elysia, t } from 'elysia'
import {
  AgentActorSchema,
  BatchInputStringSchema,
  BatchResponsePublicActorSchema,
  BatchResponsePublicActorWithErrorsSchema,
  BotActorSchema,
  CollectionResponsePublicMessageForwardPagingSchema,
  CollectionResponsePublicThreadForwardPagingSchema,
  CollectionResponseWithTotalPublicChannelSchema,
  CollectionResponseWithTotalPublicChannelAccountSchema,
  CollectionResponseWithTotalPublicInboxSchema,
  ContactAddressSchema,
  ContactEmailSchema,
  ContactNameSchema,
  ContactOrgSchema,
  ContactPhoneSchema,
  ContactProfileSchema,
  ContactUrlSchema,
  EmailActorSchema,
  ErrorDetailSchema,
  ForwardPagingSchema,
  IntegratorActorSchema,
  LlmActorSchema,
  NextPageSchema,
  PagingSchema,
  PreviousPageSchema,
  PublicActorSchema,
  PublicAssignmentMessageSchema,
  PublicChannelSchema,
  PublicChannelAccountSchema,
  PublicClientSchema,
  PublicCommentSchema,
  PublicCommentEggSchema,
  PublicContactSchema,
  PublicConversationsMessageSchema,
  PublicConversationsMessageEggSchema,
  PublicDeliveryIdentifierSchema,
  PublicFileSchema,
  PublicFileEggSchema,
  PublicInboxSchema,
  PublicLocationSchema,
  PublicMessageSchema,
  PublicMessageContentSchema,
  PublicMessageEggSchema,
  PublicMessageFailureDetailsSchema,
  PublicMessageHeaderSchema,
  PublicMessageStatusSchema,
  PublicQuickRepliesSchema,
  PublicQuickRepliesEggSchema,
  PublicRecipientSchema,
  PublicRecipientEggSchema,
  PublicSenderSchema,
  PublicSocialMediaEggSchema,
  PublicSocialMetadataAttachmentSchema,
  PublicThreadSchema,
  PublicThreadAssignRequestSchema,
  PublicThreadAssociationsSchema,
  PublicThreadInboxChangeSchema,
  PublicThreadStatusChangeSchema,
  PublicThreadUpdateRequestSchema,
  PublicUnsupportedContentSchema,
  PublicWelcomeMessageSchema,
  PublicWhatsAppTemplateMetadataSchema,
  QuickReplySchema,
  SocialMetadataSchema,
  StandardErrorSchema,
  SystemActorSchema,
  VisitorActorSchema,
} from '../../components/schemas'
import { ConversationsModel } from './model'

export const conversations = new Elysia()
  .model({
    AgentActor: AgentActorSchema,
    BatchInputString: BatchInputStringSchema,
    BatchResponsePublicActor: BatchResponsePublicActorSchema,
    BatchResponsePublicActorWithErrors: BatchResponsePublicActorWithErrorsSchema,
    BotActor: BotActorSchema,
    CollectionResponsePublicMessageForwardPaging:
      CollectionResponsePublicMessageForwardPagingSchema,
    CollectionResponsePublicThreadForwardPaging: CollectionResponsePublicThreadForwardPagingSchema,
    CollectionResponseWithTotalPublicChannel: CollectionResponseWithTotalPublicChannelSchema,
    CollectionResponseWithTotalPublicChannelAccount:
      CollectionResponseWithTotalPublicChannelAccountSchema,
    CollectionResponseWithTotalPublicInbox: CollectionResponseWithTotalPublicInboxSchema,
    ContactAddress: ContactAddressSchema,
    ContactEmail: ContactEmailSchema,
    ContactName: ContactNameSchema,
    ContactOrg: ContactOrgSchema,
    ContactPhone: ContactPhoneSchema,
    ContactProfile: ContactProfileSchema,
    ContactUrl: ContactUrlSchema,
    EmailActor: EmailActorSchema,
    ErrorDetail: ErrorDetailSchema,
    ForwardPaging: ForwardPagingSchema,
    IntegratorActor: IntegratorActorSchema,
    LlmActor: LlmActorSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
    PublicActor: PublicActorSchema,
    PublicAssignmentMessage: PublicAssignmentMessageSchema,
    PublicChannel: PublicChannelSchema,
    PublicChannelAccount: PublicChannelAccountSchema,
    PublicClient: PublicClientSchema,
    PublicComment: PublicCommentSchema,
    PublicCommentEgg: PublicCommentEggSchema,
    PublicContact: PublicContactSchema,
    PublicConversationsMessage: PublicConversationsMessageSchema,
    PublicConversationsMessageEgg: PublicConversationsMessageEggSchema,
    PublicDeliveryIdentifier: PublicDeliveryIdentifierSchema,
    PublicFile: PublicFileSchema,
    PublicFileEgg: PublicFileEggSchema,
    PublicInbox: PublicInboxSchema,
    PublicLocation: PublicLocationSchema,
    PublicMessage: PublicMessageSchema,
    PublicMessageContent: PublicMessageContentSchema,
    PublicMessageEgg: PublicMessageEggSchema,
    PublicMessageFailureDetails: PublicMessageFailureDetailsSchema,
    PublicMessageHeader: PublicMessageHeaderSchema,
    PublicMessageStatus: PublicMessageStatusSchema,
    PublicQuickReplies: PublicQuickRepliesSchema,
    PublicQuickRepliesEgg: PublicQuickRepliesEggSchema,
    PublicRecipient: PublicRecipientSchema,
    PublicRecipientEgg: PublicRecipientEggSchema,
    PublicSender: PublicSenderSchema,
    PublicSocialMediaEgg: PublicSocialMediaEggSchema,
    PublicSocialMetadataAttachment: PublicSocialMetadataAttachmentSchema,
    PublicThread: PublicThreadSchema,
    PublicThreadAssignRequest: PublicThreadAssignRequestSchema,
    PublicThreadAssociations: PublicThreadAssociationsSchema,
    PublicThreadInboxChange: PublicThreadInboxChangeSchema,
    PublicThreadStatusChange: PublicThreadStatusChangeSchema,
    PublicThreadUpdateRequest: PublicThreadUpdateRequestSchema,
    PublicUnsupportedContent: PublicUnsupportedContentSchema,
    PublicWelcomeMessage: PublicWelcomeMessageSchema,
    PublicWhatsAppTemplateMetadata: PublicWhatsAppTemplateMetadataSchema,
    QuickReply: QuickReplySchema,
    SocialMetadata: SocialMetadataSchema,
    StandardError: StandardErrorSchema,
    SystemActor: SystemActorSchema,
    VisitorActor: VisitorActorSchema,
  })
  .post('/conversations/conversations/2026-09/actors/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query:
      ConversationsModel.postConversationsConversations202609ActorsBatchReadConversationsConversations202609BetaActorsBatchReadQuery,
    body: 'BatchInputString',
    response: {
      200: 'BatchResponsePublicActor',
      207: 'BatchResponsePublicActorWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Actors'],
      summary: 'Batch read actors',
      description:
        'Retrieve information about multiple actors in a batch operation. This endpoint is useful for obtaining details on various actors in a single request, streamlining data retrieval processes.',
      operationId:
        'post-/conversations/conversations/2026-09/actors/batch/read_/conversations/conversations/2026-09-beta/actors/batch/read',
      security: [{ oauth2: ['conversations.read'] }],
    },
  })
  .get('/conversations/conversations/2026-09/actors/:actorId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      ConversationsModel.getConversationsConversations202609ActorsActorIdConversationsConversations202609BetaActorsActorIdParams,
    query:
      ConversationsModel.getConversationsConversations202609ActorsActorIdConversationsConversations202609BetaActorsActorIdQuery,
    response: { 200: 'PublicActor', default: t.Void() },
    detail: {
      tags: ['Actors'],
      summary: 'Retrieve actor',
      description:
        'Retrieve information about a specific actor in the conversations system using their unique actor ID. This endpoint is useful for obtaining details about a particular actor, which could be an agent, bot, or other entity involved in conversations.',
      operationId:
        'get-/conversations/conversations/2026-09/actors/{actorId}_/conversations/conversations/2026-09-beta/actors/{actorId}',
      security: [{ oauth2: ['conversations.read'] }],
    },
  })
  .get('/conversations/conversations/2026-09/channel-accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      ConversationsModel.getConversationsConversations202609ChannelAccountsConversationsConversations202609BetaChannelAccountsQuery,
    response: { 200: 'CollectionResponseWithTotalPublicChannelAccount', default: t.Void() },
    detail: {
      tags: ['Channel accounts'],
      summary: 'List channel accounts',
      description:
        "Retrieve a list of channel accounts associated with your HubSpot account. This endpoint allows you to filter results by channel ID, inbox ID, and other criteria. It's useful for managing and reviewing the channel accounts linked to your conversations.",
      operationId:
        'get-/conversations/conversations/2026-09/channel-accounts_/conversations/conversations/2026-09-beta/channel-accounts',
      security: [{ oauth2: ['conversations.read'] }],
    },
  })
  .get(
    '/conversations/conversations/2026-09/channel-accounts/:channelAccountId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.getConversationsConversations202609ChannelAccountsChannelAccountIdConversationsConversations202609BetaChannelAccountsChannelAccountIdParams,
      query:
        ConversationsModel.getConversationsConversations202609ChannelAccountsChannelAccountIdConversationsConversations202609BetaChannelAccountsChannelAccountIdQuery,
      response: { 200: 'PublicChannelAccount', default: t.Void() },
      detail: {
        tags: ['Channel accounts'],
        summary: 'Retrieve Channel Account',
        description:
          'Retrieve details of a specific channel account in your HubSpot account using the unique channelAccountId. This endpoint is useful for accessing information about a particular channel account, including its archived status.',
        operationId:
          'get-/conversations/conversations/2026-09/channel-accounts/{channelAccountId}_/conversations/conversations/2026-09-beta/channel-accounts/{channelAccountId}',
        security: [{ oauth2: ['conversations.read'] }],
      },
    },
  )
  .get('/conversations/conversations/2026-09/channels', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      ConversationsModel.getConversationsConversations202609ChannelsConversationsConversations202609BetaChannelsQuery,
    response: { 200: 'CollectionResponseWithTotalPublicChannel', default: t.Void() },
    detail: {
      tags: ['Channels'],
      summary: 'List channels',
      description:
        'Retrieve a list of channels in your HubSpot account. This endpoint supports pagination and sorting, allowing you to manage large sets of data effectively. Use this endpoint to get an overview of all available channels.',
      operationId:
        'get-/conversations/conversations/2026-09/channels_/conversations/conversations/2026-09-beta/channels',
      security: [{ oauth2: ['conversations.read'] }],
    },
  })
  .get('/conversations/conversations/2026-09/channels/:channelId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      ConversationsModel.getConversationsConversations202609ChannelsChannelIdConversationsConversations202609BetaChannelsChannelIdParams,
    response: { 200: 'PublicChannel', default: t.Void() },
    detail: {
      tags: ['Channels'],
      summary: 'Retrieve channel',
      description:
        "Retrieve details of a specific channel in your HubSpot account using the channel's unique identifier. This endpoint is useful for accessing channel-specific information, which can be used for managing or analyzing communication channels.",
      operationId:
        'get-/conversations/conversations/2026-09/channels/{channelId}_/conversations/conversations/2026-09-beta/channels/{channelId}',
      security: [{ oauth2: ['conversations.read'] }],
    },
  })
  .get('/conversations/conversations/2026-09/inboxes', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      ConversationsModel.getConversationsConversations202609InboxesConversationsConversations202609BetaInboxesQuery,
    response: { 200: 'CollectionResponseWithTotalPublicInbox', default: t.Void() },
    detail: {
      tags: ['Inboxes'],
      summary: 'List Inboxes',
      description:
        'Retrieve a list of inboxes in your HubSpot account. This endpoint allows you to paginate through results and sort them as needed. It can also filter to include only archived inboxes.',
      operationId:
        'get-/conversations/conversations/2026-09/inboxes_/conversations/conversations/2026-09-beta/inboxes',
      security: [{ oauth2: ['conversations.read'] }],
    },
  })
  .get('/conversations/conversations/2026-09/inboxes/:inboxId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      ConversationsModel.getConversationsConversations202609InboxesInboxIdConversationsConversations202609BetaInboxesInboxIdParams,
    query:
      ConversationsModel.getConversationsConversations202609InboxesInboxIdConversationsConversations202609BetaInboxesInboxIdQuery,
    response: { 200: 'PublicInbox', default: t.Void() },
    detail: {
      tags: ['Inboxes'],
      summary: 'Retrieve inbox',
      description:
        'Retrieve details of a specific inbox within your HubSpot account using its unique identifier. This endpoint allows you to access information about the inbox, including whether it is archived. It is useful for managing and organizing conversations within different inboxes.',
      operationId:
        'get-/conversations/conversations/2026-09/inboxes/{inboxId}_/conversations/conversations/2026-09-beta/inboxes/{inboxId}',
      security: [{ oauth2: ['conversations.read'] }],
    },
  })
  .get('/conversations/conversations/2026-09/threads', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      ConversationsModel.getConversationsConversations202609ThreadsConversationsConversations202609BetaThreadsQuery,
    response: { 200: 'CollectionResponsePublicThreadForwardPaging', default: t.Void() },
    detail: {
      tags: ['Threads'],
      summary: 'List threads',
      description:
        'Retrieve a list of conversation threads from the specified inboxes. This endpoint allows filtering by associated contact or ticket, thread status, and other parameters. It supports pagination and sorting to help manage large sets of data effectively.',
      operationId:
        'get-/conversations/conversations/2026-09/threads_/conversations/conversations/2026-09-beta/threads',
      security: [{ oauth2: ['conversations.read'] }],
    },
  })
  .get('/conversations/conversations/2026-09/threads/:threadId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      ConversationsModel.getConversationsConversations202609ThreadsThreadIdConversationsConversations202609BetaThreadsThreadIdParams,
    query:
      ConversationsModel.getConversationsConversations202609ThreadsThreadIdConversationsConversations202609BetaThreadsThreadIdQuery,
    response: { 200: 'PublicThread', default: t.Void() },
    detail: {
      tags: ['Threads'],
      summary: 'Retrieve thread',
      description:
        'Retrieve details of a specific conversation thread using its unique identifier. This endpoint allows you to access information about the thread, including its properties and associations. It is useful for fetching thread details for further processing or display.',
      operationId:
        'get-/conversations/conversations/2026-09/threads/{threadId}_/conversations/conversations/2026-09-beta/threads/{threadId}',
      security: [{ oauth2: ['conversations.read'] }],
    },
  })
  .delete('/conversations/conversations/2026-09/threads/:threadId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      ConversationsModel.deleteConversationsConversations202609ThreadsThreadIdConversationsConversations202609BetaThreadsThreadIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Threads'],
      summary: 'Delete thread',
      description:
        'Delete a specific conversation thread in your HubSpot account. This operation removes the thread identified by the threadId from the system. Use this endpoint to manage and clean up conversation threads that are no longer needed.',
      operationId:
        'delete-/conversations/conversations/2026-09/threads/{threadId}_/conversations/conversations/2026-09-beta/threads/{threadId}',
      security: [{ oauth2: ['conversations.write'] }],
    },
  })
  .patch(
    '/conversations/conversations/2026-09/threads/:threadId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.patchConversationsConversations202609ThreadsThreadIdConversationsConversations202609BetaThreadsThreadIdParams,
      query:
        ConversationsModel.patchConversationsConversations202609ThreadsThreadIdConversationsConversations202609BetaThreadsThreadIdQuery,
      body: 'PublicThreadUpdateRequest',
      response: { 200: 'PublicThread', default: t.Void() },
      detail: {
        tags: ['Threads'],
        summary: 'Update thread',
        description:
          'Update the details of a specific conversation thread in your HubSpot account. This endpoint allows you to modify the status or other attributes of the thread identified by the threadId. It is useful for managing the state of conversation threads, such as marking them as open or closed.',
        operationId:
          'patch-/conversations/conversations/2026-09/threads/{threadId}_/conversations/conversations/2026-09-beta/threads/{threadId}',
        security: [{ oauth2: ['conversations.write'] }],
      },
    },
  )
  .put(
    '/conversations/conversations/2026-09/threads/:threadId/assignee',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.putConversationsConversations202609ThreadsThreadIdAssigneeConversationsConversations202609BetaThreadsThreadIdAssigneeParams,
      body: 'PublicThreadAssignRequest',
      response: { 200: 'PublicThread', default: t.Void() },
      detail: {
        tags: ['Threads'],
        summary: 'Update assignee',
        description:
          'Assign a specific actor to a conversation thread in your HubSpot account. This endpoint allows you to update the assignee for a given thread, which can be useful for managing workload distribution among team members.',
        operationId:
          'put-/conversations/conversations/2026-09/threads/{threadId}/assignee_/conversations/conversations/2026-09-beta/threads/{threadId}/assignee',
        security: [{ oauth2: ['conversations.write'] }],
      },
    },
  )
  .delete('/conversations/conversations/2026-09/threads/:threadId/assignee', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      ConversationsModel.deleteConversationsConversations202609ThreadsThreadIdAssigneeConversationsConversations202609BetaThreadsThreadIdAssigneeParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Threads'],
      summary: 'Delete assignee',
      description:
        'Remove the assignee from a specific conversation thread in your HubSpot account. This operation is useful when you want to unassign a thread from a user, making it available for reassignment or indicating that it no longer requires a specific assignee.',
      operationId:
        'delete-/conversations/conversations/2026-09/threads/{threadId}/assignee_/conversations/conversations/2026-09-beta/threads/{threadId}/assignee',
      security: [{ oauth2: ['conversations.write'] }],
    },
  })
  .get(
    '/conversations/conversations/2026-09/threads/:threadId/messages',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.getConversationsConversations202609ThreadsThreadIdMessagesConversationsConversations202609BetaThreadsThreadIdMessagesParams,
      query:
        ConversationsModel.getConversationsConversations202609ThreadsThreadIdMessagesConversationsConversations202609BetaThreadsThreadIdMessagesQuery,
      response: { 200: 'CollectionResponsePublicMessageForwardPaging', default: t.Void() },
      detail: {
        tags: ['Messages'],
        summary: 'Retrieve messages',
        description:
          'Retrieve messages from a specific conversation thread in your HubSpot account. This endpoint allows you to access all messages associated with a given thread, which can be useful for reviewing conversation history or analyzing communication patterns.',
        operationId:
          'get-/conversations/conversations/2026-09/threads/{threadId}/messages_/conversations/conversations/2026-09-beta/threads/{threadId}/messages',
        security: [{ oauth2: ['conversations.read'] }],
      },
    },
  )
  .post(
    '/conversations/conversations/2026-09/threads/:threadId/messages',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.postConversationsConversations202609ThreadsThreadIdMessagesConversationsConversations202609BetaThreadsThreadIdMessagesParams,
      body: 'PublicMessageEgg',
      response: { 201: 'PublicMessage', default: t.Void() },
      detail: {
        tags: ['Messages'],
        summary: 'Create message',
        description:
          'Create a new message within a specific thread in your HubSpot account. This endpoint allows you to add messages to existing conversation threads, which can be useful for continuing discussions or providing additional information. Ensure that the threadId is correctly specified to target the appropriate thread.',
        operationId:
          'post-/conversations/conversations/2026-09/threads/{threadId}/messages_/conversations/conversations/2026-09-beta/threads/{threadId}/messages',
        security: [{ oauth2: ['conversations.write'] }],
      },
    },
  )
  .get(
    '/conversations/conversations/2026-09/threads/:threadId/messages/:messageId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.getConversationsConversations202609ThreadsThreadIdMessagesMessageIdConversationsConversations202609BetaThreadsThreadIdMessagesMessageIdParams,
      query:
        ConversationsModel.getConversationsConversations202609ThreadsThreadIdMessagesMessageIdConversationsConversations202609BetaThreadsThreadIdMessagesMessageIdQuery,
      response: { 200: 'PublicMessage', default: t.Void() },
      detail: {
        tags: ['Messages'],
        summary: 'Retrieve message',
        description:
          'Retrieve a specific message from a conversation thread in your HubSpot account. This endpoint allows you to access the details of a message identified by its messageId within a thread identified by threadId. You can specify certain properties to include in the response.',
        operationId:
          'get-/conversations/conversations/2026-09/threads/{threadId}/messages/{messageId}_/conversations/conversations/2026-09-beta/threads/{threadId}/messages/{messageId}',
        security: [{ oauth2: ['conversations.read'] }],
      },
    },
  )
  .get(
    '/conversations/conversations/2026-09/threads/:threadId/messages/:messageId/original-content',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ConversationsModel.getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentConversationsConversations202609BetaThreadsThreadIdMessagesMessageIdOriginalContentParams,
      query:
        ConversationsModel.getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentConversationsConversations202609BetaThreadsThreadIdMessagesMessageIdOriginalContentQuery,
      response: { 200: 'PublicMessageContent', default: t.Void() },
      detail: {
        tags: ['Messages'],
        summary: 'Retrieve original content',
        description:
          'Retrieve the original content of a specific message within a thread. This endpoint is useful for accessing the unaltered text or rich text content of a message, which can be important for auditing or reviewing the initial communication in a conversation.',
        operationId:
          'get-/conversations/conversations/2026-09/threads/{threadId}/messages/{messageId}/original-content_/conversations/conversations/2026-09-beta/threads/{threadId}/messages/{messageId}/original-content',
        security: [{ oauth2: ['conversations.read'] }],
      },
    },
  )
