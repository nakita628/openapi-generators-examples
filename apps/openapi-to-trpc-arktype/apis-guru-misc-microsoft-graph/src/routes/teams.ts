import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphActionResultPartSchema,
  MicrosoftGraphChannelCollectionResponseSchema,
  MicrosoftGraphChannelSchema,
  MicrosoftGraphChatMessageCollectionResponseSchema,
  MicrosoftGraphChatMessageHostedContentCollectionResponseSchema,
  MicrosoftGraphChatMessageHostedContentSchema,
  MicrosoftGraphChatMessageSchema,
  MicrosoftGraphClonableTeamPartsSchema,
  MicrosoftGraphConversationMemberCollectionResponseSchema,
  MicrosoftGraphConversationMemberSchema,
  MicrosoftGraphDriveItemSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphOfferShiftRequestCollectionResponseSchema,
  MicrosoftGraphOfferShiftRequestSchema,
  MicrosoftGraphOpenShiftChangeRequestCollectionResponseSchema,
  MicrosoftGraphOpenShiftChangeRequestSchema,
  MicrosoftGraphOpenShiftCollectionResponseSchema,
  MicrosoftGraphOpenShiftSchema,
  MicrosoftGraphProfilePhotoSchema,
  MicrosoftGraphProvisionChannelEmailResultSchema,
  MicrosoftGraphScheduleSchema,
  MicrosoftGraphSchedulingGroupCollectionResponseSchema,
  MicrosoftGraphSchedulingGroupSchema,
  MicrosoftGraphSharedWithChannelTeamInfoCollectionResponseSchema,
  MicrosoftGraphSharedWithChannelTeamInfoSchema,
  MicrosoftGraphShiftCollectionResponseSchema,
  MicrosoftGraphShiftSchema,
  MicrosoftGraphSwapShiftsChangeRequestCollectionResponseSchema,
  MicrosoftGraphSwapShiftsChangeRequestSchema,
  MicrosoftGraphTeamCollectionResponseSchema,
  MicrosoftGraphTeamSchema,
  MicrosoftGraphTeamVisibilityTypeSchema,
  MicrosoftGraphTeamsAppDefinitionSchema,
  MicrosoftGraphTeamsAppInstallationCollectionResponseSchema,
  MicrosoftGraphTeamsAppInstallationSchema,
  MicrosoftGraphTeamsAppSchema,
  MicrosoftGraphTeamsAsyncOperationCollectionResponseSchema,
  MicrosoftGraphTeamsAsyncOperationSchema,
  MicrosoftGraphTeamsTabCollectionResponseSchema,
  MicrosoftGraphTeamsTabSchema,
  MicrosoftGraphTeamsTemplateSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
  MicrosoftGraphTeamworkTagCollectionResponseSchema,
  MicrosoftGraphTeamworkTagMemberCollectionResponseSchema,
  MicrosoftGraphTeamworkTagMemberSchema,
  MicrosoftGraphTeamworkTagSchema,
  MicrosoftGraphTimeOffCollectionResponseSchema,
  MicrosoftGraphTimeOffReasonCollectionResponseSchema,
  MicrosoftGraphTimeOffReasonSchema,
  MicrosoftGraphTimeOffRequestCollectionResponseSchema,
  MicrosoftGraphTimeOffRequestSchema,
  MicrosoftGraphTimeOffSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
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
            'classification',
            'classification desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'funSettings',
            'funSettings desc',
            'guestSettings',
            'guestSettings desc',
            'internalId',
            'internalId desc',
            'isArchived',
            'isArchived desc',
            'memberSettings',
            'memberSettings desc',
            'messagingSettings',
            'messagingSettings desc',
            'specialization',
            'specialization desc',
            'summary',
            'summary desc',
            'tenantId',
            'tenantId desc',
            'visibility',
            'visibility desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'classification',
            'createdDateTime',
            'description',
            'displayName',
            'funSettings',
            'guestSettings',
            'internalId',
            'isArchived',
            'memberSettings',
            'messagingSettings',
            'specialization',
            'summary',
            'tenantId',
            'visibility',
            'webUrl',
            'allChannels',
            'channels',
            'group',
            'incomingChannels',
            'installedApps',
            'members',
            'operations',
            'photo',
            'primaryChannel',
            'tags',
            'template',
            'schedule',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'allChannels' | 'channels' | 'group' | 'incomingChannels' | 'installedApps' | 'members' | 'operations' | 'photo' | 'primaryChannel' | 'tags' | 'template' | 'schedule'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(MicrosoftGraphTeamSchema)
    .output(MicrosoftGraphTeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsMicrosoftGraphGetAllMessages: t.procedure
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
  getTeamsTeamId: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'classification',
            'createdDateTime',
            'description',
            'displayName',
            'funSettings',
            'guestSettings',
            'internalId',
            'isArchived',
            'memberSettings',
            'messagingSettings',
            'specialization',
            'summary',
            'tenantId',
            'visibility',
            'webUrl',
            'allChannels',
            'channels',
            'group',
            'incomingChannels',
            'installedApps',
            'members',
            'operations',
            'photo',
            'primaryChannel',
            'tags',
            'template',
            'schedule',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'allChannels' | 'channels' | 'group' | 'incomingChannels' | 'installedApps' | 'members' | 'operations' | 'photo' | 'primaryChannel' | 'tags' | 'template' | 'schedule'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamId: t.procedure.input(type({ 'team-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTeamsTeamId: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphTeamSchema }))
    .output(MicrosoftGraphTeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannels: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'email',
            'email desc',
            'isFavoriteByDefault',
            'isFavoriteByDefault desc',
            'membershipType',
            'membershipType desc',
            'tenantId',
            'tenantId desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'email' | 'isFavoriteByDefault' | 'membershipType' | 'tenantId' | 'webUrl' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChannelCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannelsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannelsChannelId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'email' | 'isFavoriteByDefault' | 'membershipType' | 'tenantId' | 'webUrl' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannels: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'email',
            'email desc',
            'isFavoriteByDefault',
            'isFavoriteByDefault desc',
            'membershipType',
            'membershipType desc',
            'tenantId',
            'tenantId desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'email' | 'isFavoriteByDefault' | 'membershipType' | 'tenantId' | 'webUrl' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChannelCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannels: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphChannelSchema }))
    .output(MicrosoftGraphChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsMicrosoftGraphGetAllMessages: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  getTeamsTeamIdChannelsChannelId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'email' | 'isFavoriteByDefault' | 'membershipType' | 'tenantId' | 'webUrl' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelId: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelId: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string', body: MicrosoftGraphChannelSchema }))
    .output(MicrosoftGraphChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdFilesFolder: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'audio',
            'bundle',
            'content',
            'cTag',
            'deleted',
            'file',
            'fileSystemInfo',
            'folder',
            'image',
            'location',
            'malware',
            'package',
            'pendingOperations',
            'photo',
            'publication',
            'remoteItem',
            'root',
            'searchResult',
            'shared',
            'sharepointIds',
            'size',
            'specialFolder',
            'video',
            'webDavUrl',
            'createdByUser',
            'lastModifiedByUser',
            'workbook',
            'analytics',
            'children',
            'listItem',
            'permissions',
            'subscriptions',
            'thumbnails',
            'versions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'workbook' | 'analytics' | 'children' | 'listItem' | 'permissions' | 'subscriptions' | 'thumbnails' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdFilesFolderContent: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdChannelsChannelIdFilesFolderContent: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMembers: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  postTeamsTeamIdChannelsChannelIdMembers: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMembersCount: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  getTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  deleteTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string', 'conversationMember-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'conversationMember-id': 'string',
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessages: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  postTeamsTeamIdChannelsChannelIdMessages: t.procedure
    .input(
      type({ 'team-id': 'string', 'channel-id': 'string', body: MicrosoftGraphChatMessageSchema }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesCount: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string', 'chatMessage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'chatMessage-id': 'string',
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'chatMessage-id': 'string',
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'chatMessage-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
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
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
          'chatMessage-id': 'string',
          'chatMessageHostedContent-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
          'chatMessage-id': 'string',
          'chatMessageHostedContent-id': 'string',
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string', 'chatMessage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string', 'chatMessage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'chatMessage-id': 'string',
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'chatMessage-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'chatMessage-id': 'string',
        'chatMessage-id1': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'chatMessage-id': 'string',
        'chatMessage-id1': 'string',
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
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
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
          'chatMessage-id': 'string',
          'chatMessage-id1': 'string',
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
          'chatMessage-id': 'string',
          'chatMessage-id1': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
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
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
          'chatMessage-id': 'string',
          'chatMessage-id1': 'string',
          'chatMessageHostedContent-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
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
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
          'chatMessage-id': 'string',
          'chatMessage-id1': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
          'chatMessage-id': 'string',
          'chatMessage-id1': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphCompleteMigration: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
          'userId?': 'string | null',
          'tenantId?': 'string | null',
          'userPrincipalName?': 'string | null',
        }),
      )
      .output(type({ 'value?': 'boolean' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphProvisionEmail: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string' }))
    .output(type(MicrosoftGraphProvisionChannelEmailResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphRemoveEmail: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeams: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'tenantId' | 'tenantId desc' | 'isHostTeam' | 'isHostTeam desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'displayName' | 'tenantId' | 'isHostTeam' | 'team' | 'allowedMembers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'team' | 'allowedMembers'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdSharedWithTeams: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsCount: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'sharedWithChannelTeamInfo-id': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'tenantId' | 'isHostTeam' | 'team' | 'allowedMembers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'team' | 'allowedMembers'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'sharedWithChannelTeamInfo-id': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'sharedWithChannelTeamInfo-id': 'string',
        body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
          'sharedWithChannelTeamInfo-id': 'string',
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
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
          'sharedWithChannelTeamInfo-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'channel-id': 'string',
          'sharedWithChannelTeamInfo-id': 'string',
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
  getTeamsTeamIdChannelsChannelIdTabs: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  postTeamsTeamIdChannelsChannelIdTabs: t.procedure
    .input(
      type({ 'team-id': 'string', 'channel-id': 'string', body: MicrosoftGraphTeamsTabSchema }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsCount: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  deleteTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(type({ 'team-id': 'string', 'channel-id': 'string', 'teamsTab-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        'teamsTab-id': 'string',
        body: MicrosoftGraphTeamsTabSchema,
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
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
  getTeamsTeamIdGroup: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'assignedLabels',
            'assignedLicenses',
            'classification',
            'createdDateTime',
            'description',
            'displayName',
            'expirationDateTime',
            'groupTypes',
            'hasMembersWithLicenseErrors',
            'isAssignableToRole',
            'licenseProcessingState',
            'mail',
            'mailEnabled',
            'mailNickname',
            'membershipRule',
            'membershipRuleProcessingState',
            'onPremisesDomainName',
            'onPremisesLastSyncDateTime',
            'onPremisesNetBiosName',
            'onPremisesProvisioningErrors',
            'onPremisesSamAccountName',
            'onPremisesSecurityIdentifier',
            'onPremisesSyncEnabled',
            'preferredDataLocation',
            'preferredLanguage',
            'proxyAddresses',
            'renewedDateTime',
            'securityEnabled',
            'securityIdentifier',
            'theme',
            'visibility',
            'allowExternalSenders',
            'autoSubscribeNewMembers',
            'hideFromAddressLists',
            'hideFromOutlookClients',
            'isSubscribedByMail',
            'unseenCount',
            'isArchived',
            'appRoleAssignments',
            'createdOnBehalfOf',
            'memberOf',
            'members',
            'membersWithLicenseErrors',
            'owners',
            'permissionGrants',
            'settings',
            'transitiveMemberOf',
            'transitiveMembers',
            'acceptedSenders',
            'calendar',
            'calendarView',
            'conversations',
            'events',
            'rejectedSenders',
            'threads',
            'drive',
            'drives',
            'sites',
            'extensions',
            'groupLifecyclePolicies',
            'planner',
            'onenote',
            'photo',
            'photos',
            'team',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          type.enumerated(
            '*',
            'appRoleAssignments',
            'createdOnBehalfOf',
            'memberOf',
            'members',
            'membersWithLicenseErrors',
            'owners',
            'permissionGrants',
            'settings',
            'transitiveMemberOf',
            'transitiveMembers',
            'acceptedSenders',
            'calendar',
            'calendarView',
            'conversations',
            'events',
            'rejectedSenders',
            'threads',
            'drive',
            'drives',
            'sites',
            'extensions',
            'groupLifecyclePolicies',
            'planner',
            'onenote',
            'photo',
            'photos',
            'team',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannels: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'email',
            'email desc',
            'isFavoriteByDefault',
            'isFavoriteByDefault desc',
            'membershipType',
            'membershipType desc',
            'tenantId',
            'tenantId desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'email' | 'isFavoriteByDefault' | 'membershipType' | 'tenantId' | 'webUrl' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChannelCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannelsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannelsChannelId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'channel-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'email' | 'isFavoriteByDefault' | 'membershipType' | 'tenantId' | 'webUrl' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledApps: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  postTeamsTeamIdInstalledApps: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphTeamsAppInstallationSchema }))
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  deleteTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(type({ 'team-id': 'string', 'teamsAppInstallation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'teamsAppInstallation-id': 'string',
        body: MicrosoftGraphTeamsAppInstallationSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade: t.procedure
    .input(type({ 'team-id': 'string', 'teamsAppInstallation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsApp: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  getTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  getTeamsTeamIdMembers: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  postTeamsTeamIdMembers: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphConversationMemberSchema }))
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembersCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  getTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  deleteTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(type({ 'team-id': 'string', 'conversationMember-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'conversationMember-id': 'string',
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphArchive: t.procedure
    .input(type({ 'team-id': 'string', 'shouldSetSpoSiteReadOnlyForMembers?': 'boolean | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphClone: t.procedure
    .input(
      type({
        'team-id': 'string',
        'classification?': 'string | null',
        'description?': 'string | null',
        'displayName?': 'string | null',
        'mailNickname?': 'string | null',
        'partsToClone?': MicrosoftGraphClonableTeamPartsSchema,
        'visibility?': MicrosoftGraphTeamVisibilityTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphCompleteMigration: t.procedure
    .input(type({ 'team-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphSendActivityNotification: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  postTeamsTeamIdMicrosoftGraphUnarchive: t.procedure
    .input(type({ 'team-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperations: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'attemptsCount',
            'attemptsCount desc',
            'createdDateTime',
            'createdDateTime desc',
            'error',
            'error desc',
            'lastActionDateTime',
            'lastActionDateTime desc',
            'operationType',
            'operationType desc',
            'status',
            'status desc',
            'targetResourceId',
            'targetResourceId desc',
            'targetResourceLocation',
            'targetResourceLocation desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'attemptsCount' | 'createdDateTime' | 'error' | 'lastActionDateTime' | 'operationType' | 'status' | 'targetResourceId' | 'targetResourceLocation'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAsyncOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdOperations: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphTeamsAsyncOperationSchema }))
    .output(MicrosoftGraphTeamsAsyncOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperationsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'teamsAsyncOperation-id': 'string',
        '$select?': type(
          "'id' | 'attemptsCount' | 'createdDateTime' | 'error' | 'lastActionDateTime' | 'operationType' | 'status' | 'targetResourceId' | 'targetResourceLocation'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAsyncOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(type({ 'team-id': 'string', 'teamsAsyncOperation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'teamsAsyncOperation-id': 'string',
        body: MicrosoftGraphTeamsAsyncOperationSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAsyncOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPhoto: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$select?': type("'id' | 'height' | 'width'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphProfilePhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPhoto: t.procedure.input(type({ 'team-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTeamsTeamIdPhoto: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphProfilePhotoSchema }))
    .output(MicrosoftGraphProfilePhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPhotoValue: t.procedure.input(type({ 'team-id': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putTeamsTeamIdPhotoValue: t.procedure.input(type({ 'team-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamIdPrimaryChannel: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'email' | 'isFavoriteByDefault' | 'membershipType' | 'tenantId' | 'webUrl' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'filesFolder' | 'members' | 'messages' | 'sharedWithTeams' | 'tabs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannel: t.procedure.input(type({ 'team-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTeamsTeamIdPrimaryChannel: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphChannelSchema }))
    .output(MicrosoftGraphChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelFilesFolder: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'audio',
            'bundle',
            'content',
            'cTag',
            'deleted',
            'file',
            'fileSystemInfo',
            'folder',
            'image',
            'location',
            'malware',
            'package',
            'pendingOperations',
            'photo',
            'publication',
            'remoteItem',
            'root',
            'searchResult',
            'shared',
            'sharepointIds',
            'size',
            'specialFolder',
            'video',
            'webDavUrl',
            'createdByUser',
            'lastModifiedByUser',
            'workbook',
            'analytics',
            'children',
            'listItem',
            'permissions',
            'subscriptions',
            'thumbnails',
            'versions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'workbook' | 'analytics' | 'children' | 'listItem' | 'permissions' | 'subscriptions' | 'thumbnails' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelFilesFolderContent: t.procedure
    .input(type({ 'team-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdPrimaryChannelFilesFolderContent: t.procedure
    .input(type({ 'team-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMembers: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  postTeamsTeamIdPrimaryChannelMembers: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphConversationMemberSchema }))
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMembersCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMembersMicrosoftGraphAdd: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  getTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  deleteTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(type({ 'team-id': 'string', 'conversationMember-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'conversationMember-id': 'string',
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessages: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  postTeamsTeamIdPrimaryChannelMessages: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphChatMessageSchema }))
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  getTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(type({ 'team-id': 'string', 'chatMessage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'chatMessage-id': 'string',
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents: t.procedure
    .input(
      type({
        'team-id': 'string',
        'chatMessage-id': 'string',
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      type({
        'team-id': 'string',
        'chatMessage-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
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
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'chatMessage-id': 'string',
          'chatMessageHostedContent-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'chatMessage-id': 'string',
          'chatMessageHostedContent-id': 'string',
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(type({ 'team-id': 'string', 'chatMessage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(type({ 'team-id': 'string', 'chatMessage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies: t.procedure
    .input(
      type({
        'team-id': 'string',
        'chatMessage-id': 'string',
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      type({
        'team-id': 'string',
        'chatMessage-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(type({ 'team-id': 'string', 'chatMessage-id': 'string', 'chatMessage-id1': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      type({
        'team-id': 'string',
        'chatMessage-id': 'string',
        'chatMessage-id1': 'string',
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      type({
        'team-id': 'string',
        'chatMessage-id': 'string',
        'chatMessage-id1': 'string',
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'chatMessage-id': 'string',
          'chatMessage-id1': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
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
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'chatMessage-id': 'string',
          'chatMessage-id1': 'string',
          'chatMessageHostedContent-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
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
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete:
    t.procedure
      .input(type({ 'team-id': 'string', 'chatMessage-id': 'string', 'chatMessage-id1': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete:
    t.procedure
      .input(type({ 'team-id': 'string', 'chatMessage-id': 'string', 'chatMessage-id1': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphCompleteMigration: t.procedure
    .input(type({ 'team-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'userId?': 'string | null',
          'tenantId?': 'string | null',
          'userPrincipalName?': 'string | null',
        }),
      )
      .output(type({ 'value?': 'boolean' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphProvisionEmail: t.procedure
    .input(type({ 'team-id': 'string' }))
    .output(type(MicrosoftGraphProvisionChannelEmailResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphRemoveEmail: t.procedure
    .input(type({ 'team-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeams: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'tenantId' | 'tenantId desc' | 'isHostTeam' | 'isHostTeam desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'displayName' | 'tenantId' | 'isHostTeam' | 'team' | 'allowedMembers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'team' | 'allowedMembers'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelSharedWithTeams: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphSharedWithChannelTeamInfoSchema }))
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'sharedWithChannelTeamInfo-id': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'tenantId' | 'isHostTeam' | 'team' | 'allowedMembers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'team' | 'allowedMembers'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(type({ 'team-id': 'string', 'sharedWithChannelTeamInfo-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'sharedWithChannelTeamInfo-id': 'string',
        body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers: t.procedure
    .input(
      type({
        'team-id': 'string',
        'sharedWithChannelTeamInfo-id': 'string',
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
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'sharedWithChannelTeamInfo-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId:
    t.procedure
      .input(
        type({
          'team-id': 'string',
          'sharedWithChannelTeamInfo-id': 'string',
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
  getTeamsTeamIdPrimaryChannelTabs: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  postTeamsTeamIdPrimaryChannelTabs: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphTeamsTabSchema }))
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  deleteTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(type({ 'team-id': 'string', 'teamsTab-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(
      type({ 'team-id': 'string', 'teamsTab-id': 'string', body: MicrosoftGraphTeamsTabSchema }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      type({
        'team-id': 'string',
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
  getTeamsTeamIdSchedule: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'enabled',
            'offerShiftRequestsEnabled',
            'openShiftsEnabled',
            'provisionStatus',
            'provisionStatusCode',
            'swapShiftsRequestsEnabled',
            'timeClockEnabled',
            'timeOffRequestsEnabled',
            'timeZone',
            'workforceIntegrationIds',
            'offerShiftRequests',
            'openShiftChangeRequests',
            'openShifts',
            'schedulingGroups',
            'shifts',
            'swapShiftsChangeRequests',
            'timeOffReasons',
            'timeOffRequests',
            'timesOff',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'offerShiftRequests' | 'openShiftChangeRequests' | 'openShifts' | 'schedulingGroups' | 'shifts' | 'swapShiftsChangeRequests' | 'timeOffReasons' | 'timeOffRequests' | 'timesOff'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdSchedule: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphScheduleSchema }))
    .output(MicrosoftGraphScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdSchedule: t.procedure.input(type({ 'team-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTeamsTeamIdScheduleMicrosoftGraphShare: t.procedure
    .input(
      type({
        'team-id': 'string',
        'endDateTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).and(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          ),
        ).or('null'),
        'notifyTeam?': 'boolean | null',
        'startDateTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).and(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          ),
        ).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequests: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdDateTime',
            'createdDateTime desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'assignedTo',
            'assignedTo desc',
            'managerActionDateTime',
            'managerActionDateTime desc',
            'managerActionMessage',
            'managerActionMessage desc',
            'managerUserId',
            'managerUserId desc',
            'senderDateTime',
            'senderDateTime desc',
            'senderMessage',
            'senderMessage desc',
            'senderUserId',
            'senderUserId desc',
            'state',
            'state desc',
            'recipientActionDateTime',
            'recipientActionDateTime desc',
            'recipientActionMessage',
            'recipientActionMessage desc',
            'recipientUserId',
            'recipientUserId desc',
            'senderShiftId',
            'senderShiftId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'assignedTo' | 'managerActionDateTime' | 'managerActionMessage' | 'managerUserId' | 'senderDateTime' | 'senderMessage' | 'senderUserId' | 'state' | 'recipientActionDateTime' | 'recipientActionMessage' | 'recipientUserId' | 'senderShiftId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOfferShiftRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOfferShiftRequests: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphOfferShiftRequestSchema }))
    .output(MicrosoftGraphOfferShiftRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequestsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'offerShiftRequest-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'assignedTo' | 'managerActionDateTime' | 'managerActionMessage' | 'managerUserId' | 'senderDateTime' | 'senderMessage' | 'senderUserId' | 'state' | 'recipientActionDateTime' | 'recipientActionMessage' | 'recipientUserId' | 'senderShiftId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOfferShiftRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(type({ 'team-id': 'string', 'offerShiftRequest-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'offerShiftRequest-id': 'string',
        body: MicrosoftGraphOfferShiftRequestSchema,
      }),
    )
    .output(MicrosoftGraphOfferShiftRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequests: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdDateTime',
            'createdDateTime desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'assignedTo',
            'assignedTo desc',
            'managerActionDateTime',
            'managerActionDateTime desc',
            'managerActionMessage',
            'managerActionMessage desc',
            'managerUserId',
            'managerUserId desc',
            'senderDateTime',
            'senderDateTime desc',
            'senderMessage',
            'senderMessage desc',
            'senderUserId',
            'senderUserId desc',
            'state',
            'state desc',
            'openShiftId',
            'openShiftId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'assignedTo' | 'managerActionDateTime' | 'managerActionMessage' | 'managerUserId' | 'senderDateTime' | 'senderMessage' | 'senderUserId' | 'state' | 'openShiftId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOpenShiftChangeRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOpenShiftChangeRequests: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphOpenShiftChangeRequestSchema }))
    .output(MicrosoftGraphOpenShiftChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequestsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'openShiftChangeRequest-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'assignedTo' | 'managerActionDateTime' | 'managerActionMessage' | 'managerUserId' | 'senderDateTime' | 'senderMessage' | 'senderUserId' | 'state' | 'openShiftId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOpenShiftChangeRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(type({ 'team-id': 'string', 'openShiftChangeRequest-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'openShiftChangeRequest-id': 'string',
        body: MicrosoftGraphOpenShiftChangeRequestSchema,
      }),
    )
    .output(MicrosoftGraphOpenShiftChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShifts: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'draftOpenShift' | 'draftOpenShift desc' | 'schedulingGroupId' | 'schedulingGroupId desc' | 'sharedOpenShift' | 'sharedOpenShift desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'draftOpenShift' | 'schedulingGroupId' | 'sharedOpenShift'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOpenShiftCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOpenShifts: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphOpenShiftSchema }))
    .output(MicrosoftGraphOpenShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'openShift-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'draftOpenShift' | 'schedulingGroupId' | 'sharedOpenShift'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOpenShiftSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(type({ 'team-id': 'string', 'openShift-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(
      type({ 'team-id': 'string', 'openShift-id': 'string', body: MicrosoftGraphOpenShiftSchema }),
    )
    .output(MicrosoftGraphOpenShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroups: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'displayName' | 'displayName desc' | 'isActive' | 'isActive desc' | 'userIds' | 'userIds desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'displayName' | 'isActive' | 'userIds'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSchedulingGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleSchedulingGroups: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphSchedulingGroupSchema }))
    .output(MicrosoftGraphSchedulingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroupsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'schedulingGroup-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'displayName' | 'isActive' | 'userIds'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSchedulingGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(type({ 'team-id': 'string', 'schedulingGroup-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'schedulingGroup-id': 'string',
        body: MicrosoftGraphSchedulingGroupSchema,
      }),
    )
    .output(MicrosoftGraphSchedulingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShifts: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'draftShift' | 'draftShift desc' | 'schedulingGroupId' | 'schedulingGroupId desc' | 'sharedShift' | 'sharedShift desc' | 'userId' | 'userId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'draftShift' | 'schedulingGroupId' | 'sharedShift' | 'userId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphShiftCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleShifts: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphShiftSchema }))
    .output(MicrosoftGraphShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShiftsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'shift-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'draftShift' | 'schedulingGroupId' | 'sharedShift' | 'userId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphShiftSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(type({ 'team-id': 'string', 'shift-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(type({ 'team-id': 'string', 'shift-id': 'string', body: MicrosoftGraphShiftSchema }))
    .output(MicrosoftGraphShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequests: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdDateTime',
            'createdDateTime desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'assignedTo',
            'assignedTo desc',
            'managerActionDateTime',
            'managerActionDateTime desc',
            'managerActionMessage',
            'managerActionMessage desc',
            'managerUserId',
            'managerUserId desc',
            'senderDateTime',
            'senderDateTime desc',
            'senderMessage',
            'senderMessage desc',
            'senderUserId',
            'senderUserId desc',
            'state',
            'state desc',
            'recipientActionDateTime',
            'recipientActionDateTime desc',
            'recipientActionMessage',
            'recipientActionMessage desc',
            'recipientUserId',
            'recipientUserId desc',
            'senderShiftId',
            'senderShiftId desc',
            'recipientShiftId',
            'recipientShiftId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'createdDateTime',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'assignedTo',
            'managerActionDateTime',
            'managerActionMessage',
            'managerUserId',
            'senderDateTime',
            'senderMessage',
            'senderUserId',
            'state',
            'recipientActionDateTime',
            'recipientActionMessage',
            'recipientUserId',
            'senderShiftId',
            'recipientShiftId',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSwapShiftsChangeRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleSwapShiftsChangeRequests: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphSwapShiftsChangeRequestSchema }))
    .output(MicrosoftGraphSwapShiftsChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequestsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'swapShiftsChangeRequest-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdDateTime',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'assignedTo',
            'managerActionDateTime',
            'managerActionMessage',
            'managerUserId',
            'senderDateTime',
            'senderMessage',
            'senderUserId',
            'state',
            'recipientActionDateTime',
            'recipientActionMessage',
            'recipientUserId',
            'senderShiftId',
            'recipientShiftId',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSwapShiftsChangeRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(type({ 'team-id': 'string', 'swapShiftsChangeRequest-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'swapShiftsChangeRequest-id': 'string',
        body: MicrosoftGraphSwapShiftsChangeRequestSchema,
      }),
    )
    .output(MicrosoftGraphSwapShiftsChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasons: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'displayName' | 'displayName desc' | 'iconType' | 'iconType desc' | 'isActive' | 'isActive desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'displayName' | 'iconType' | 'isActive'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTimeOffReasonCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimeOffReasons: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphTimeOffReasonSchema }))
    .output(MicrosoftGraphTimeOffReasonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasonsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'timeOffReason-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'displayName' | 'iconType' | 'isActive'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTimeOffReasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(type({ 'team-id': 'string', 'timeOffReason-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'timeOffReason-id': 'string',
        body: MicrosoftGraphTimeOffReasonSchema,
      }),
    )
    .output(MicrosoftGraphTimeOffReasonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequests: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdDateTime',
            'createdDateTime desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'assignedTo',
            'assignedTo desc',
            'managerActionDateTime',
            'managerActionDateTime desc',
            'managerActionMessage',
            'managerActionMessage desc',
            'managerUserId',
            'managerUserId desc',
            'senderDateTime',
            'senderDateTime desc',
            'senderMessage',
            'senderMessage desc',
            'senderUserId',
            'senderUserId desc',
            'state',
            'state desc',
            'endDateTime',
            'endDateTime desc',
            'startDateTime',
            'startDateTime desc',
            'timeOffReasonId',
            'timeOffReasonId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'assignedTo' | 'managerActionDateTime' | 'managerActionMessage' | 'managerUserId' | 'senderDateTime' | 'senderMessage' | 'senderUserId' | 'state' | 'endDateTime' | 'startDateTime' | 'timeOffReasonId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTimeOffRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimeOffRequests: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphTimeOffRequestSchema }))
    .output(MicrosoftGraphTimeOffRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequestsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'timeOffRequest-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'assignedTo' | 'managerActionDateTime' | 'managerActionMessage' | 'managerUserId' | 'senderDateTime' | 'senderMessage' | 'senderUserId' | 'state' | 'endDateTime' | 'startDateTime' | 'timeOffReasonId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTimeOffRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(type({ 'team-id': 'string', 'timeOffRequest-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'timeOffRequest-id': 'string',
        body: MicrosoftGraphTimeOffRequestSchema,
      }),
    )
    .output(MicrosoftGraphTimeOffRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOff: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'draftTimeOff' | 'draftTimeOff desc' | 'sharedTimeOff' | 'sharedTimeOff desc' | 'userId' | 'userId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'draftTimeOff' | 'sharedTimeOff' | 'userId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTimeOffCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimesOff: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphTimeOffSchema }))
    .output(MicrosoftGraphTimeOffSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOffCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'timeOff-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'draftTimeOff' | 'sharedTimeOff' | 'userId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTimeOffSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(type({ 'team-id': 'string', 'timeOff-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(type({ 'team-id': 'string', 'timeOff-id': 'string', body: MicrosoftGraphTimeOffSchema }))
    .output(MicrosoftGraphTimeOffSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTags: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'memberCount' | 'memberCount desc' | 'tagType' | 'tagType desc' | 'teamId' | 'teamId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'memberCount' | 'tagType' | 'teamId' | 'members'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'members'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamworkTagCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdTags: t.procedure
    .input(type({ 'team-id': 'string', body: MicrosoftGraphTeamworkTagSchema }))
    .output(MicrosoftGraphTeamworkTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsCount: t.procedure
    .input(type({ 'team-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'teamworkTag-id': 'string',
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'memberCount' | 'tagType' | 'teamId' | 'members'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'members'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamworkTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(type({ 'team-id': 'string', 'teamworkTag-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'teamworkTag-id': 'string',
        body: MicrosoftGraphTeamworkTagSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembers: t.procedure
    .input(
      type({
        'team-id': 'string',
        'teamworkTag-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'tenantId' | 'tenantId desc' | 'userId' | 'userId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName' | 'tenantId' | 'userId'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdTagsTeamworkTagIdMembers: t.procedure
    .input(
      type({
        'team-id': 'string',
        'teamworkTag-id': 'string',
        body: MicrosoftGraphTeamworkTagMemberSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembersCount: t.procedure
    .input(
      type({
        'team-id': 'string',
        'teamworkTag-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'teamworkTag-id': 'string',
        'teamworkTagMember-id': 'string',
        '$select?': type("'id' | 'displayName' | 'tenantId' | 'userId'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      type({ 'team-id': 'string', 'teamworkTag-id': 'string', 'teamworkTagMember-id': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      type({
        'team-id': 'string',
        'teamworkTag-id': 'string',
        'teamworkTagMember-id': 'string',
        body: MicrosoftGraphTeamworkTagMemberSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTemplate: t.procedure
    .input(
      type({
        'team-id': 'string',
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphTeamsTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
