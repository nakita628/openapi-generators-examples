import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphActionResultPartSchema,
  MicrosoftGraphChatCollectionResponseSchema,
  MicrosoftGraphChatMessageCollectionResponseSchema,
  MicrosoftGraphChatMessageHostedContentCollectionResponseSchema,
  MicrosoftGraphChatMessageHostedContentSchema,
  MicrosoftGraphChatMessageInfoSchema,
  MicrosoftGraphChatMessageSchema,
  MicrosoftGraphChatSchema,
  MicrosoftGraphConversationMemberCollectionResponseSchema,
  MicrosoftGraphConversationMemberSchema,
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphPinnedChatMessageInfoCollectionResponseSchema,
  MicrosoftGraphPinnedChatMessageInfoSchema,
  MicrosoftGraphTeamsAppDefinitionSchema,
  MicrosoftGraphTeamsAppInstallationCollectionResponseSchema,
  MicrosoftGraphTeamsAppInstallationSchema,
  MicrosoftGraphTeamsAppSchema,
  MicrosoftGraphTeamsTabCollectionResponseSchema,
  MicrosoftGraphTeamsTabSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
  MicrosoftGraphTeamworkUserIdentitySchema,
} from '../components'

const t = initTRPC.create()

export const chatsRouter = t.router({
  getChats: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'chatType',
            'chatType desc',
            'createdDateTime',
            'createdDateTime desc',
            'lastUpdatedDateTime',
            'lastUpdatedDateTime desc',
            'onlineMeetingInfo',
            'onlineMeetingInfo desc',
            'tenantId',
            'tenantId desc',
            'topic',
            'topic desc',
            'viewpoint',
            'viewpoint desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'chatType' | 'createdDateTime' | 'lastUpdatedDateTime' | 'onlineMeetingInfo' | 'tenantId' | 'topic' | 'viewpoint' | 'webUrl' | 'installedApps' | 'lastMessagePreview' | 'members' | 'messages' | 'pinnedMessages' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'installedApps' | 'lastMessagePreview' | 'members' | 'messages' | 'pinnedMessages' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChatCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChats: t.procedure
    .input(MicrosoftGraphChatSchema)
    .output(MicrosoftGraphChatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsMicrosoftGraphGetAllMessages: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'attachments',
            'body',
            'channelIdentity',
            'chatId',
            'createdDateTime',
            'deletedDateTime',
            'etag',
            'eventDetail',
            'from',
            'importance',
            'lastEditedDateTime',
            'lastModifiedDateTime',
            'locale',
            'mentions',
            'messageType',
            'policyViolation',
            'reactions',
            'replyToId',
            'subject',
            'summary',
            'webUrl',
            'hostedContents',
            'replies',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'attachments',
            'attachments desc',
            'body',
            'body desc',
            'channelIdentity',
            'channelIdentity desc',
            'chatId',
            'chatId desc',
            'createdDateTime',
            'createdDateTime desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'etag',
            'etag desc',
            'eventDetail',
            'eventDetail desc',
            'from',
            'from desc',
            'importance',
            'importance desc',
            'lastEditedDateTime',
            'lastEditedDateTime desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'locale',
            'locale desc',
            'mentions',
            'mentions desc',
            'messageType',
            'messageType desc',
            'policyViolation',
            'policyViolation desc',
            'reactions',
            'reactions desc',
            'replyToId',
            'replyToId desc',
            'subject',
            'subject desc',
            'summary',
            'summary desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphChatMessageSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        '$select?': type(
          "'id' | 'chatType' | 'createdDateTime' | 'lastUpdatedDateTime' | 'onlineMeetingInfo' | 'tenantId' | 'topic' | 'viewpoint' | 'webUrl' | 'installedApps' | 'lastMessagePreview' | 'members' | 'messages' | 'pinnedMessages' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'installedApps' | 'lastMessagePreview' | 'members' | 'messages' | 'pinnedMessages' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatId: t.procedure.input(type({ 'chat-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchChatsChatId: t.procedure
    .input(type({ 'chat-id': 'string', body: MicrosoftGraphChatSchema }))
    .output(MicrosoftGraphChatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledApps: t.procedure
    .input(
      type({
        'chat-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'teamsApp' | 'teamsAppDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'teamsApp' | 'teamsAppDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdInstalledApps: t.procedure
    .input(type({ 'chat-id': 'string', body: MicrosoftGraphTeamsAppInstallationSchema }))
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsCount: t.procedure
    .input(type({ 'chat-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'teamsAppInstallation-id': 'string',
        '$select?': type("'id' | 'teamsApp' | 'teamsAppDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'teamsApp' | 'teamsAppDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(type({ 'chat-id': 'string', 'teamsAppInstallation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'teamsAppInstallation-id': 'string',
        body: MicrosoftGraphTeamsAppInstallationSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade: t.procedure
    .input(type({ 'chat-id': 'string', 'teamsAppInstallation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsApp: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'teamsAppInstallation-id': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'distributionMethod' | 'externalId' | 'appDefinitions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appDefinitions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'teamsAppInstallation-id': 'string',
        '$select?': type(
          "'id' | 'createdBy' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'publishingState' | 'shortDescription' | 'teamsAppId' | 'version' | 'bot'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'bot'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdLastMessagePreview: t.procedure
    .input(
      type({
        'chat-id': 'string',
        '$select?': type(
          "'id' | 'body' | 'createdDateTime' | 'eventDetail' | 'from' | 'isDeleted' | 'messageType'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdLastMessagePreview: t.procedure
    .input(type({ 'chat-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdLastMessagePreview: t.procedure
    .input(type({ 'chat-id': 'string', body: MicrosoftGraphChatMessageInfoSchema }))
    .output(MicrosoftGraphChatMessageInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMembers: t.procedure
    .input(
      type({
        'chat-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'roles' | 'roles desc' | 'visibleHistoryStartDateTime' | 'visibleHistoryStartDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName' | 'roles' | 'visibleHistoryStartDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMembers: t.procedure
    .input(type({ 'chat-id': 'string', body: MicrosoftGraphConversationMemberSchema }))
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMembersCount: t.procedure
    .input(type({ 'chat-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'values?': type(
          type(MicrosoftGraphConversationMemberSchema).or(type(type({})).or('null')),
        ).array(),
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphActionResultPartSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMembersConversationMemberId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'conversationMember-id': 'string',
        '$select?': type("'id' | 'displayName' | 'roles' | 'visibleHistoryStartDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMembersConversationMemberId: t.procedure
    .input(type({ 'chat-id': 'string', 'conversationMember-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMembersConversationMemberId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'conversationMember-id': 'string',
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessages: t.procedure
    .input(
      type({
        'chat-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'attachments',
            'attachments desc',
            'body',
            'body desc',
            'channelIdentity',
            'channelIdentity desc',
            'chatId',
            'chatId desc',
            'createdDateTime',
            'createdDateTime desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'etag',
            'etag desc',
            'eventDetail',
            'eventDetail desc',
            'from',
            'from desc',
            'importance',
            'importance desc',
            'lastEditedDateTime',
            'lastEditedDateTime desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'locale',
            'locale desc',
            'mentions',
            'mentions desc',
            'messageType',
            'messageType desc',
            'policyViolation',
            'policyViolation desc',
            'reactions',
            'reactions desc',
            'replyToId',
            'replyToId desc',
            'subject',
            'subject desc',
            'summary',
            'summary desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'attachments',
            'body',
            'channelIdentity',
            'chatId',
            'createdDateTime',
            'deletedDateTime',
            'etag',
            'eventDetail',
            'from',
            'importance',
            'lastEditedDateTime',
            'lastModifiedDateTime',
            'locale',
            'mentions',
            'messageType',
            'policyViolation',
            'reactions',
            'replyToId',
            'subject',
            'summary',
            'webUrl',
            'hostedContents',
            'replies',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'hostedContents' | 'replies'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessages: t.procedure
    .input(type({ 'chat-id': 'string', body: MicrosoftGraphChatMessageSchema }))
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesCount: t.procedure
    .input(type({ 'chat-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'chat-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'attachments',
            'body',
            'channelIdentity',
            'chatId',
            'createdDateTime',
            'deletedDateTime',
            'etag',
            'eventDetail',
            'from',
            'importance',
            'lastEditedDateTime',
            'lastModifiedDateTime',
            'locale',
            'mentions',
            'messageType',
            'policyViolation',
            'reactions',
            'replyToId',
            'subject',
            'summary',
            'webUrl',
            'hostedContents',
            'replies',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'attachments',
            'attachments desc',
            'body',
            'body desc',
            'channelIdentity',
            'channelIdentity desc',
            'chatId',
            'chatId desc',
            'createdDateTime',
            'createdDateTime desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'etag',
            'etag desc',
            'eventDetail',
            'eventDetail desc',
            'from',
            'from desc',
            'importance',
            'importance desc',
            'lastEditedDateTime',
            'lastEditedDateTime desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'locale',
            'locale desc',
            'mentions',
            'mentions desc',
            'messageType',
            'messageType desc',
            'policyViolation',
            'policyViolation desc',
            'reactions',
            'reactions desc',
            'replyToId',
            'replyToId desc',
            'subject',
            'subject desc',
            'summary',
            'summary desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphChatMessageSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'attachments',
            'body',
            'channelIdentity',
            'chatId',
            'createdDateTime',
            'deletedDateTime',
            'etag',
            'eventDetail',
            'from',
            'importance',
            'lastEditedDateTime',
            'lastModifiedDateTime',
            'locale',
            'mentions',
            'messageType',
            'policyViolation',
            'reactions',
            'replyToId',
            'subject',
            'summary',
            'webUrl',
            'hostedContents',
            'replies',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'hostedContents' | 'replies'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMessagesChatMessageId: t.procedure
    .input(type({ 'chat-id': 'string', 'chatMessage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'contentBytes' | 'contentBytes desc' | 'contentType' | 'contentType desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'contentBytes' | 'contentType'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        'chatMessageHostedContent-id': 'string',
        '$select?': type("'id' | 'contentBytes' | 'contentType'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        'chatMessageHostedContent-id': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        'chatMessageHostedContent-id': 'string',
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(type({ 'chat-id': 'string', 'chatMessage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(type({ 'chat-id': 'string', 'chatMessage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdReplies: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'attachments',
            'attachments desc',
            'body',
            'body desc',
            'channelIdentity',
            'channelIdentity desc',
            'chatId',
            'chatId desc',
            'createdDateTime',
            'createdDateTime desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'etag',
            'etag desc',
            'eventDetail',
            'eventDetail desc',
            'from',
            'from desc',
            'importance',
            'importance desc',
            'lastEditedDateTime',
            'lastEditedDateTime desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'locale',
            'locale desc',
            'mentions',
            'mentions desc',
            'messageType',
            'messageType desc',
            'policyViolation',
            'policyViolation desc',
            'reactions',
            'reactions desc',
            'replyToId',
            'replyToId desc',
            'subject',
            'subject desc',
            'summary',
            'summary desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'attachments',
            'body',
            'channelIdentity',
            'chatId',
            'createdDateTime',
            'deletedDateTime',
            'etag',
            'eventDetail',
            'from',
            'importance',
            'lastEditedDateTime',
            'lastModifiedDateTime',
            'locale',
            'mentions',
            'messageType',
            'policyViolation',
            'reactions',
            'replyToId',
            'subject',
            'summary',
            'webUrl',
            'hostedContents',
            'replies',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'hostedContents' | 'replies'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdReplies: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'attachments',
            'body',
            'channelIdentity',
            'chatId',
            'createdDateTime',
            'deletedDateTime',
            'etag',
            'eventDetail',
            'from',
            'importance',
            'lastEditedDateTime',
            'lastModifiedDateTime',
            'locale',
            'mentions',
            'messageType',
            'policyViolation',
            'reactions',
            'replyToId',
            'subject',
            'summary',
            'webUrl',
            'hostedContents',
            'replies',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'attachments',
            'attachments desc',
            'body',
            'body desc',
            'channelIdentity',
            'channelIdentity desc',
            'chatId',
            'chatId desc',
            'createdDateTime',
            'createdDateTime desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'etag',
            'etag desc',
            'eventDetail',
            'eventDetail desc',
            'from',
            'from desc',
            'importance',
            'importance desc',
            'lastEditedDateTime',
            'lastEditedDateTime desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'locale',
            'locale desc',
            'mentions',
            'mentions desc',
            'messageType',
            'messageType desc',
            'policyViolation',
            'policyViolation desc',
            'reactions',
            'reactions desc',
            'replyToId',
            'replyToId desc',
            'subject',
            'subject desc',
            'summary',
            'summary desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphChatMessageSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        'chatMessage-id1': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'attachments',
            'body',
            'channelIdentity',
            'chatId',
            'createdDateTime',
            'deletedDateTime',
            'etag',
            'eventDetail',
            'from',
            'importance',
            'lastEditedDateTime',
            'lastModifiedDateTime',
            'locale',
            'mentions',
            'messageType',
            'policyViolation',
            'reactions',
            'replyToId',
            'subject',
            'summary',
            'webUrl',
            'hostedContents',
            'replies',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'hostedContents' | 'replies'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(type({ 'chat-id': 'string', 'chatMessage-id': 'string', 'chatMessage-id1': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        'chatMessage-id1': 'string',
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        'chatMessage-id1': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'contentBytes' | 'contentBytes desc' | 'contentType' | 'contentType desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'contentBytes' | 'contentType'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        'chatMessage-id1': 'string',
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'chatMessage-id': 'string',
        'chatMessage-id1': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'chat-id': 'string',
          'chatMessage-id': 'string',
          'chatMessage-id1': 'string',
          'chatMessageHostedContent-id': 'string',
          '$select?': type("'id' | 'contentBytes' | 'contentType'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'chat-id': 'string',
          'chatMessage-id': 'string',
          'chatMessage-id1': 'string',
          'chatMessageHostedContent-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'chat-id': 'string',
          'chatMessage-id': 'string',
          'chatMessage-id1': 'string',
          'chatMessageHostedContent-id': 'string',
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete: t.procedure
    .input(type({ 'chat-id': 'string', 'chatMessage-id': 'string', 'chatMessage-id1': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete: t.procedure
    .input(type({ 'chat-id': 'string', 'chatMessage-id': 'string', 'chatMessage-id1': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphHideForUser: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'user?': type(MicrosoftGraphTeamworkUserIdentitySchema).or(type(type({})).or('null')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphMarkChatReadForUser: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'user?': type(MicrosoftGraphTeamworkUserIdentitySchema).or(type(type({})).or('null')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphMarkChatUnreadForUser: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'lastMessageReadDateTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).and(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          ),
        ).or('null'),
        'user?': type(MicrosoftGraphTeamworkUserIdentitySchema).or(type(type({})).or('null')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphSendActivityNotification: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'activityType?': 'string | null',
        'chainId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'previewText?': type(MicrosoftGraphItemBodySchema).or(type(type({})).or('null')),
        'recipient?': type(MicrosoftGraphTeamworkNotificationRecipientSchema).or(
          type(type({})).or('null'),
        ),
        'templateParameters?': type(
          type(MicrosoftGraphKeyValuePairSchema).or(type(type({})).or('null')),
        ).array(),
        'topic?': type(MicrosoftGraphTeamworkActivityTopicSchema).or(type(type({})).or('null')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphUnhideForUser: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'user?': type(MicrosoftGraphTeamworkUserIdentitySchema).or(type(type({})).or('null')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessages: t.procedure
    .input(
      type({
        'chat-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'message'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'message'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPinnedChatMessageInfoCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdPinnedMessages: t.procedure
    .input(type({ 'chat-id': 'string', body: MicrosoftGraphPinnedChatMessageInfoSchema }))
    .output(MicrosoftGraphPinnedChatMessageInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesCount: t.procedure
    .input(type({ 'chat-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'pinnedChatMessageInfo-id': 'string',
        '$select?': type("'id' | 'message'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'message'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPinnedChatMessageInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(type({ 'chat-id': 'string', 'pinnedChatMessageInfo-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'pinnedChatMessageInfo-id': 'string',
        body: MicrosoftGraphPinnedChatMessageInfoSchema,
      }),
    )
    .output(MicrosoftGraphPinnedChatMessageInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesPinnedChatMessageInfoIdMessage: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'pinnedChatMessageInfo-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'attachments',
            'body',
            'channelIdentity',
            'chatId',
            'createdDateTime',
            'deletedDateTime',
            'etag',
            'eventDetail',
            'from',
            'importance',
            'lastEditedDateTime',
            'lastModifiedDateTime',
            'locale',
            'mentions',
            'messageType',
            'policyViolation',
            'reactions',
            'replyToId',
            'subject',
            'summary',
            'webUrl',
            'hostedContents',
            'replies',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'hostedContents' | 'replies'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabs: t.procedure
    .input(
      type({
        'chat-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'configuration' | 'configuration desc' | 'displayName' | 'displayName desc' | 'webUrl' | 'webUrl desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'configuration' | 'displayName' | 'webUrl' | 'teamsApp'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'teamsApp'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamsTabCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdTabs: t.procedure
    .input(type({ 'chat-id': 'string', body: MicrosoftGraphTeamsTabSchema }))
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsCount: t.procedure
    .input(type({ 'chat-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsTeamsTabId: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'teamsTab-id': 'string',
        '$select?': type("'id' | 'configuration' | 'displayName' | 'webUrl' | 'teamsApp'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'teamsApp'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdTabsTeamsTabId: t.procedure
    .input(type({ 'chat-id': 'string', 'teamsTab-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdTabsTeamsTabId: t.procedure
    .input(
      type({ 'chat-id': 'string', 'teamsTab-id': 'string', body: MicrosoftGraphTeamsTabSchema }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      type({
        'chat-id': 'string',
        'teamsTab-id': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'distributionMethod' | 'externalId' | 'appDefinitions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appDefinitions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
