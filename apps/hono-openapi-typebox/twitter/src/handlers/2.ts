import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AcceptChatMessageRequestResponseSchema,
  ActivityStreamResponseSchema,
  AddChatGroupAdminsRequestSchema,
  AddChatGroupAdminsResponseSchema,
  AddChatGroupMembersRequestSchema,
  AddChatGroupMembersResponseSchema,
  AddChatModeratorRequestSchema,
  AddChatModeratorResponseSchema,
  AddConversationKeysRequestSchema,
  AddConversationKeysResponseSchema,
  AddListsMemberRequestSchema,
  AddListsMemberResponseSchema,
  AddMediaToLibraryRequestSchema,
  AddMediaToLibraryResponseSchema,
  AddPostToAmplifyProgramsRequestSchema,
  AddPostToAmplifyProgramsResponseSchema,
  AddUserPublicKeyRequestSchema,
  AddUserPublicKeyResponseSchema,
  AnalyticsIdSchema,
  AppendMediaUploadRequestSchema,
  AppendMediaUploadResponseSchema,
  ApproveChatGroupAdminRequestRequestSchema,
  ApproveChatGroupAdminRequestResponseSchema,
  ArchiveChatConversationRequestSchema,
  ArchiveChatConversationResponseSchema,
  ArticleCreateDraftRequestSchema,
  ArticleCreateDraftResponseSchema,
  ArticlePublishResponseSchema,
  BlockUsersDmsResponseSchema,
  CancelScheduledCallResponseSchema,
  ChatMediaUploadAppendRequestSchema,
  ChatMediaUploadAppendResponseSchema,
  ChatMediaUploadFinalizeRequestSchema,
  ChatMediaUploadFinalizeResponseSchema,
  ChatMediaUploadInitializeRequestSchema,
  ChatMediaUploadInitializeResponseSchema,
  CommunityIdSchema,
  CreateAccountActivitySubscriptionRequestSchema,
  CreateAccountActivitySubscriptionResponseSchema,
  CreateActivitySubscriptionRequestSchema,
  CreateActivitySubscriptionResponseSchema,
  CreateBotRequestSchema,
  CreateBotResponseSchema,
  CreateBroadcastRequestSchema,
  CreateBroadcastResponseSchema,
  CreateCallRequestSchema,
  CreateCallResponseSchema,
  CreateChatConversationRequestSchema,
  CreateChatConversationResponseSchema,
  CreateChatGroupAdminRequestRequestSchema,
  CreateChatGroupAdminRequestResponseSchema,
  CreateChatGroupJoinRequestRequestSchema,
  CreateChatGroupJoinRequestResponseSchema,
  CreateCommunityNotesRequestSchema,
  CreateCommunityNotesResponseSchema,
  CreateComplianceJobsRequestSchema,
  CreateComplianceJobsResponseSchema,
  CreateDirectMessagesByConversationIdRequestSchema,
  CreateDirectMessagesByConversationIdResponseSchema,
  CreateDirectMessagesByParticipantIdRequestSchema,
  CreateDirectMessagesByParticipantIdResponseSchema,
  CreateDirectMessagesConversationRequestSchema,
  CreateDirectMessagesConversationResponseSchema,
  CreateListsRequestSchema,
  CreateListsResponseSchema,
  CreateMediaMetadataRequestSchema,
  CreateMediaMetadataResponseSchema,
  CreateMediaSubtitlesRequestSchema,
  CreateMediaSubtitlesResponseSchema,
  CreatePostDraftRequestSchema,
  CreatePostDraftResponseSchema,
  CreatePostsRequestSchema,
  CreatePostsResponseSchema,
  CreateScheduledBroadcastRequestSchema,
  CreateScheduledBroadcastResponseSchema,
  CreateSourceRequestSchema,
  CreateSourceResponseSchema,
  CreateUserBroadcastRequestSchema,
  CreateUserBroadcastResponseSchema,
  CreateUserSourceRequestSchema,
  CreateUserSourceResponseSchema,
  CreateUsersBookmarkFolderRequestSchema,
  CreateUsersBookmarkFolderResponseSchema,
  CreateUsersBookmarkRequestSchema,
  CreateUsersBookmarkResponseSchema,
  CreateWebhookReplayJobRequestSchema,
  CreateWebhookReplayJobResponseSchema,
  CreateWebhooksRequestSchema,
  CreateWebhooksResponseSchema,
  CreateWebhooksStreamLinkResponseSchema,
  DeleteAccountActivitySubscriptionResponseSchema,
  DeleteActivitySubscriptionResponseSchema,
  DeleteActivitySubscriptionsByIdsResponseSchema,
  DeleteAllConnectionsResponseSchema,
  DeleteBotResponseSchema,
  DeleteBroadcastChatMessageResponseSchema,
  DeleteBroadcastResponseSchema,
  DeleteChatConversationLegacyRequestSchema,
  DeleteChatConversationLegacyResponseSchema,
  DeleteChatConversationMessageTtlRequestSchema,
  DeleteChatConversationMessageTtlResponseSchema,
  DeleteChatConversationRequestSchema,
  DeleteChatConversationResponseSchema,
  DeleteChatMessagesRequestSchema,
  DeleteChatMessagesResponseSchema,
  DeleteCommunityNotesResponseSchema,
  DeleteComplianceJobsByIdResponseSchema,
  DeleteConnectionsByEndpointResponseSchema,
  DeleteConnectionsByUuidsRequestSchema,
  DeleteConnectionsByUuidsResponseSchema,
  DeleteDirectMessagesEventsResponseSchema,
  DeleteListsResponseSchema,
  DeleteMediaSubtitlesRequestSchema,
  DeleteMediaSubtitlesResponseSchema,
  DeletePostDraftResponseSchema,
  DeletePostsResponseSchema,
  DeleteScheduledBroadcastResponseSchema,
  DeleteSourceResponseSchema,
  DeleteUserBroadcastResponseSchema,
  DeleteUserSourceResponseSchema,
  DeleteUsersBookmarkResponseSchema,
  DeleteWebhooksResponseSchema,
  DeleteWebhooksStreamLinkResponseSchema,
  DisableChatGroupInviteRequestSchema,
  DisableChatGroupInviteResponseSchema,
  EnableChatGroupInviteRequestSchema,
  EnableChatGroupInviteResponseSchema,
  EnsureAccountRequestSchema,
  EnsureAccountResponseSchema,
  ErrorSchema,
  EvaluateCommunityNotesRequestSchema,
  EvaluateCommunityNotesResponseSchema,
  FinalizeMediaUploadResponseSchema,
  FollowListRequestSchema,
  FollowListResponseSchema,
  FollowUserRequestSchema,
  FollowUserResponseSchema,
  GetAccountActivitySubscriptionCountResponseSchema,
  GetAccountActivitySubscriptionsResponseSchema,
  GetActivitySubscriptionsResponseSchema,
  GetAmplifyProgramPostsResponseSchema,
  GetAmplifyProgramResponseSchema,
  GetAmplifyProgramsResponseSchema,
  GetBotsResponseSchema,
  GetBroadcastChatResponseSchema,
  GetBroadcastResponseSchema,
  GetCallResponseSchema,
  GetChatConversationEventsResponseSchema,
  GetChatConversationPinnedMessagesResponseSchema,
  GetChatConversationResponseSchema,
  GetChatConversationsResponseSchema,
  GetChatGroupAdminRequestsResponseSchema,
  GetChatGroupInviteResponseSchema,
  GetChatMessageRequestResponseSchema,
  GetChatMessageRequestsResponseSchema,
  GetChatModeratorsResponseSchema,
  GetChatMutedUsersResponseSchema,
  GetChatSettingsResponseSchema,
  GetCommunitiesByIdResponseSchema,
  GetComplianceJobsByIdResponseSchema,
  GetComplianceJobsResponseSchema,
  GetConnectionHistoryResponseSchema,
  GetDeveloperAccountResponseSchema,
  GetDirectMessagesEventsByConversationIdResponseSchema,
  GetDirectMessagesEventsByIdResponseSchema,
  GetDirectMessagesEventsByParticipantIdResponseSchema,
  GetDirectMessagesEventsResponseSchema,
  GetListsByIdResponseSchema,
  GetListsFollowersResponseSchema,
  GetListsMembersResponseSchema,
  GetListsPostsResponseSchema,
  GetMediaAnalyticsResponseSchema,
  GetMediaByMediaKeyResponseSchema,
  GetMediaByMediaKeysResponseSchema,
  GetMediaLibraryCategoriesResponseSchema,
  GetMediaUploadStatusResponseSchema,
  GetNewsResponseSchema,
  GetPostDraftsResponseSchema,
  GetPostsAnalyticsResponseSchema,
  GetPostsByIdResponseSchema,
  GetPostsByIdsResponseSchema,
  GetPostsCountsAllResponseSchema,
  GetPostsCountsRecentResponseSchema,
  GetPostsLikingUsersResponseSchema,
  GetPostsQuotedPostsResponseSchema,
  GetPostsRepostedByResponseSchema,
  GetPostsRepostsResponseSchema,
  GetRegionResponseSchema,
  GetRuleCountsResponseSchema,
  GetRulesResponseSchema,
  GetScheduledBroadcastResponseSchema,
  GetScheduledCallResponseSchema,
  GetSourceResponseSchema,
  GetSourceStreamKeyResponseSchema,
  GetSpacesBuyersResponseSchema,
  GetSpacesByCreatorIdsResponseSchema,
  GetSpacesByIdResponseSchema,
  GetSpacesByIdsResponseSchema,
  GetSpacesPostsResponseSchema,
  GetTrendsByWoeidResponseSchema,
  GetTrendsLocationsResponseSchema,
  GetTrendsPersonalizedTrendsResponseSchema,
  GetUsageCreditsResponseSchema,
  GetUsageResponseSchema,
  GetUserBroadcastResponseSchema,
  GetUserSourceResponseSchema,
  GetUsersAffiliatesResponseSchema,
  GetUsersBlockingResponseSchema,
  GetUsersBookmarkFoldersResponseSchema,
  GetUsersBookmarksByFolderIdResponseSchema,
  GetUsersBookmarksResponseSchema,
  GetUsersByIdResponseSchema,
  GetUsersByIdsResponseSchema,
  GetUsersByUsernameResponseSchema,
  GetUsersByUsernamesResponseSchema,
  GetUsersFollowedListsResponseSchema,
  GetUsersFollowersResponseSchema,
  GetUsersFollowingResponseSchema,
  GetUsersLikedPostsResponseSchema,
  GetUsersListMembershipsResponseSchema,
  GetUsersMeFollowersResponseSchema,
  GetUsersMeFollowingResponseSchema,
  GetUsersMeResponseSchema,
  GetUsersMentionsResponseSchema,
  GetUsersMutingResponseSchema,
  GetUsersOwnedListsResponseSchema,
  GetUsersPinnedListsResponseSchema,
  GetUsersPostsResponseSchema,
  GetUsersPublicKeyResponseSchema,
  GetUsersPublicKeysResponseSchema,
  GetUsersRepostsOfMeResponseSchema,
  GetUsersTimelineResponseSchema,
  GetWebhooksResponseSchema,
  GetWebhooksStreamLinksResponseSchema,
  GoLiveScheduledBroadcastResponseSchema,
  HidePostsReplyRequestSchema,
  HidePostsReplyResponseSchema,
  InitializeChatGroupResponseSchema,
  InitializeMediaUploadRequestSchema,
  InitializeMediaUploadResponseSchema,
  JoinCallRequestSchema,
  JoinCallResponseSchema,
  LeaveCallResponseSchema,
  LikePostRequestSchema,
  LikePostResponseSchema,
  ListBroadcastsResponseSchema,
  ListIdSchema,
  ListLiveCategoriesResponseSchema,
  ListScheduledBroadcastsResponseSchema,
  ListScheduledCallsResponseSchema,
  ListSourcesResponseSchema,
  ListUserBroadcastsResponseSchema,
  ListUserSourcesResponseSchema,
  MarkChatConversationReadRequestSchema,
  MarkChatConversationReadResponseSchema,
  MarkChatConversationUnreadResponseSchema,
  MediaIdSchema,
  MediaUploadRequestSchema,
  MediaUploadResponseSchema,
  MuteBroadcastChatUserRequestSchema,
  MuteBroadcastChatUserResponseSchema,
  MuteChatConversationRequestSchema,
  MuteChatConversationResponseSchema,
  MuteChatUserRequestSchema,
  MuteChatUserResponseSchema,
  MuteUserRequestSchema,
  MuteUserResponseSchema,
  NoteIdSchema,
  PinListRequestSchema,
  PinListResponseSchema,
  PostIdSchema,
  ProblemSchema,
  PublicKeyIdSchema,
  RejectChatGroupAdminRequestRequestSchema,
  RejectChatGroupAdminRequestResponseSchema,
  RejectChatGroupJoinRequestsRequestSchema,
  RejectChatGroupJoinRequestsResponseSchema,
  RemoveChatGroupAdminsRequestSchema,
  RemoveChatGroupAdminsResponseSchema,
  RemoveChatGroupMembersRequestSchema,
  RemoveChatGroupMembersResponseSchema,
  RemoveChatModeratorResponseSchema,
  RemoveListsMemberByUserIdResponseSchema,
  RemoveMediaFromLibraryRequestSchema,
  RemoveMediaFromLibraryResponseSchema,
  RepostPostRequestSchema,
  RepostPostResponseSchema,
  RespondToScheduledCallRequestSchema,
  RespondToScheduledCallResponseSchema,
  RevokeBotTokenResponseSchema,
  RotateBotTokenRequestSchema,
  RotateBotTokenResponseSchema,
  ScheduleCallRequestSchema,
  ScheduleCallResponseSchema,
  SearchCommunitiesResponseSchema,
  SearchCommunityNotesWrittenResponseSchema,
  SearchEligiblePostsResponseSchema,
  SearchNewsResponseSchema,
  SearchPostsAllResponseSchema,
  SearchPostsRecentResponseSchema,
  SearchSpacesResponseSchema,
  SearchUsersResponseSchema,
  SendBroadcastChatRequestSchema,
  SendBroadcastChatResponseSchema,
  SendChatMessageRequestSchema,
  SendChatMessageResponseSchema,
  SendChatTypingIndicatorResponseSchema,
  StreamLabelsComplianceResponseSchema,
  StreamLikesComplianceResponseSchema,
  StreamLikesFirehoseResponseSchema,
  StreamLikesSample10ResponseSchema,
  StreamPostsComplianceResponseSchema,
  StreamPostsFirehoseEnResponseSchema,
  StreamPostsFirehoseJaResponseSchema,
  StreamPostsFirehoseKoResponseSchema,
  StreamPostsFirehosePtResponseSchema,
  StreamPostsFirehoseResponseSchema,
  StreamPostsResponseSchema,
  StreamPostsSample10ResponseSchema,
  StreamPostsSampleResponseSchema,
  StreamUsersComplianceResponseSchema,
  UnarchiveChatConversationLegacyRequestSchema,
  UnarchiveChatConversationLegacyResponseSchema,
  UnarchiveChatConversationRequestSchema,
  UnarchiveChatConversationResponseSchema,
  UnblockUsersDmsResponseSchema,
  UnfollowListResponseSchema,
  UnfollowUserResponseSchema,
  UnlikePostResponseSchema,
  UnmuteBroadcastChatUserResponseSchema,
  UnmuteChatConversationRequestSchema,
  UnmuteChatConversationResponseSchema,
  UnmuteChatUserResponseSchema,
  UnmuteUserResponseSchema,
  UnpinListResponseSchema,
  UnrepostPostResponseSchema,
  UpdateActivitySubscriptionRequestSchema,
  UpdateActivitySubscriptionResponseSchema,
  UpdateBotRequestSchema,
  UpdateBotResponseSchema,
  UpdateBroadcastRequestSchema,
  UpdateBroadcastResponseSchema,
  UpdateBroadcastStateRequestSchema,
  UpdateBroadcastStateResponseSchema,
  UpdateChatConversationMessageTtlRequestSchema,
  UpdateChatConversationMessageTtlResponseSchema,
  UpdateChatConversationScreenCaptureRequestSchema,
  UpdateChatConversationScreenCaptureResponseSchema,
  UpdateChatGroupAdminSettingsRequestSchema,
  UpdateChatGroupAdminSettingsResponseSchema,
  UpdateChatGroupRequestSchema,
  UpdateChatGroupResponseSchema,
  UpdateChatSettingsRequestSchema,
  UpdateChatSettingsResponseSchema,
  UpdateListsRequestSchema,
  UpdateListsResponseSchema,
  UpdateMediaInLibraryRequestSchema,
  UpdateMediaInLibraryResponseSchema,
  UpdateRulesRequestSchema,
  UpdateRulesResponseSchema,
  UpdateScheduledBroadcastRequestSchema,
  UpdateScheduledBroadcastResponseSchema,
  UpdateScheduledCallRequestSchema,
  UpdateScheduledCallResponseSchema,
  UpdateSourceRequestSchema,
  UpdateSourceResponseSchema,
  UpdateUserBroadcastStateRequestSchema,
  UpdateUserBroadcastStateResponseSchema,
  UpdateUserSourceRequestSchema,
  UpdateUserSourceResponseSchema,
  UploadComplianceJobSubmissionResponseSchema,
  UserIdSchema,
  UsersIdBlockRequestSchema,
  UsersIdBlockResponseSchema,
  UsersIdUnblockResponseSchema,
  ValidateAccountActivitySubscriptionResponseSchema,
  ValidateWebhooksResponseSchema,
  WebhookConfigIdSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const _2Handler = new Hono()
  .get(
    '/2/account',
    describeRoute({
      security: [{ OAuth2UserToken: ['developer.read'] }],
      tags: ['Account'],
      summary: 'Get Developer Account',
      description:
        "Returns the X Developer Platform account that is billed for the authenticated user's API access. A user with no such account gets a resource-not-found error entry.",
      operationId: 'getDeveloperAccount',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDeveloperAccountResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/account',
    describeRoute({
      security: [{ OAuth2UserToken: ['developer.write'] }],
      tags: ['Account'],
      summary: 'Ensure Developer Account',
      description:
        'Creates an X Developer Platform account for the authenticated user if they do not already have one, and returns it. Idempotent: when the user already has an account it is returned unchanged with `created` false.',
      operationId: 'ensureAccount',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnsureAccountResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(EnsureAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/account_activity/subscriptions/count',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Account Activity'],
      summary: 'Get Subscription Count',
      description: 'Retrieves a count of currently active Account Activity subscriptions.',
      operationId: 'getAccountActivitySubscriptionCount',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(GetAccountActivitySubscriptionCountResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    describeRoute({
      security: [
        { OAuth2UserToken: ['dm.read', 'dm.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Account Activity'],
      summary: 'Validate Subscription',
      description: "Checks a user's Account Activity subscription for a given webhook.",
      operationId: 'validateAccountActivitySubscription',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ValidateAccountActivitySubscriptionResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: WebhookConfigIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    describeRoute({
      security: [
        { OAuth2UserToken: ['dm.read', 'users.read', 'tweet.read', 'dm.write'] },
        { UserToken: [] },
      ],
      tags: ['Account Activity'],
      summary: 'Create Subscription',
      description: 'Creates an Account Activity subscription for the user and the given webhook.',
      externalDocs: { url: 'https://docs.x.com/x-api/account-activity/introduction' },
      operationId: 'createAccountActivitySubscription',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAccountActivitySubscriptionResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: WebhookConfigIdSchema }))),
    validator('json', toStandardSchemaV1(CreateAccountActivitySubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all/list',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Account Activity'],
      summary: 'Get Subscriptions',
      description: 'Retrieves a list of all active subscriptions for a given webhook.',
      operationId: 'getAccountActivitySubscriptions',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAccountActivitySubscriptionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: WebhookConfigIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/:user_id/all',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Account Activity'],
      summary: 'Delete Subscription',
      description: 'Deletes an Account Activity subscription for the given webhook and user ID.',
      externalDocs: { url: 'https://docs.x.com/x-api/account-activity/introduction' },
      operationId: 'deleteAccountActivitySubscription',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteAccountActivitySubscriptionResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/activity/stream',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Activity Stream',
      description: 'Stream of X Activities',
      externalDocs: { url: 'https://docs.x.com/x-api/activity/activity-stream' },
      operationId: 'activityStream',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ActivityStreamResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/activity/subscriptions',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'like.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Activity'],
      summary: 'Get X Activity Subscriptions',
      description:
        'Get a list of active subscriptions for XAA. Optional user_id narrows the list to subscriptions whose filter.user_id matches; with a user-context token it must identify the authenticated user.',
      externalDocs: { url: 'https://docs.x.com/x-api/activity/get-x-activity-subscriptions' },
      operationId: 'getActivitySubscriptions',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetActivitySubscriptionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16 })),
          user_id: Type.Optional(UserIdSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/activity/subscriptions',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { UserToken: [] }, { BearerToken: [] }],
      tags: ['Activity'],
      summary: 'Create X Activity Subscription',
      description:
        'Creates a subscription for an X activity event. OAuth2 user-context tokens must hold the scope matching the requested event_type: dm.read for chat.* and dm.* events, like.read for like.* events, mute.read for mute.* events, block.read for block.* events, follows.read for subscriptions.* events, and tweet.read for all other event types. Mute and block subscriptions are actor-only: filter.user_id must identify the authenticated user and direction is not supported. subscriptions.* events require a user-context token and filter.user_id must identify the authenticated user. Optional filter.qualifiers further narrow supported chat, follow, unfollow, like, subscriptions, and trends events.',
      externalDocs: { url: 'https://docs.x.com/x-api/activity/create-x-activity-subscription' },
      operationId: 'createActivitySubscription',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateActivitySubscriptionResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateActivitySubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/activity/subscriptions',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Activity'],
      summary: 'Delete X Activity Subscriptions by IDs',
      description: 'Deletes multiple subscriptions for X activity events by their IDs',
      externalDocs: {
        url: 'https://docs.x.com/x-api/activity/delete-x-activity-subscriptions-by-ids',
      },
      operationId: 'deleteActivitySubscriptionsByIds',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteActivitySubscriptionsByIdsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
            minItems: 1,
            maxItems: 100,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/activity/subscriptions/:subscription_id',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { UserToken: [] }, { BearerToken: [] }],
      tags: ['Activity'],
      summary: 'Update X Activity Subscription',
      description: 'Updates a subscription for an X activity event',
      externalDocs: { url: 'https://docs.x.com/x-api/activity/update-x-activity-subscription' },
      operationId: 'updateActivitySubscription',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateActivitySubscriptionResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subscription_id: Type.String({ pattern: '^[0-9]{1,19}$' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateActivitySubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/activity/subscriptions/:subscription_id',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { UserToken: [] }, { BearerToken: [] }],
      tags: ['Activity'],
      summary: 'Delete X Activity Subscription',
      description: 'Deletes a subscription for an X activity event',
      externalDocs: { url: 'https://docs.x.com/x-api/activity/deletes-x-activity-subscription' },
      operationId: 'deleteActivitySubscription',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteActivitySubscriptionResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subscription_id: Type.String({ pattern: '^[0-9]{1,19}$' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/articles/draft',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { UserToken: [] }],
      tags: ['Articles'],
      summary: 'Create Draft Article',
      description: 'Creates a new Article draft that can later be published.',
      operationId: 'articleCreateDraft',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ArticleCreateDraftResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ArticleCreateDraftRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/articles/:article_id/publish',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.write'] }, { UserToken: [] }],
      tags: ['Articles'],
      summary: 'Publish Article',
      description: 'Publishes a draft Article, making it publicly visible.',
      operationId: 'articlePublish',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ArticlePublishResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ article_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/bots',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Bots'],
      summary: 'Get Bots',
      description:
        "Retrieves the bot accounts in the calling app's project. meta.max_bots is the most bots the project can have.",
      operationId: 'getBots',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetBotsResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/bots',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { BearerToken: [] }],
      tags: ['Bots'],
      summary: 'Create a Bot',
      description:
        "Creates a bot account in the calling app's project and returns its bearer token. Idempotent on handle: repeating the request for a handle that already names one of the project's bots returns that bot with a freshly minted token, revoking the previous one — safe to retry when a response was lost, since the replaced token was never seen. With an OAuth 2.0 user token, the user must be an admin of the project's developer account. On API Connect, where the request bills the user's own account, the bot is created in the user's project instead; its token is still minted for the calling app.",
      operationId: 'createBot',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateBotResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateBotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/bots/:id',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Bots'],
      summary: 'Update Bot',
      description: "Updates a bot's handle, display name, or who may send it Direct Messages.",
      operationId: 'updateBot',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateBotResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateBotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/bots/:id',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { BearerToken: [] }],
      tags: ['Bots'],
      summary: 'Delete Bot',
      description:
        "Deletes a bot account from the calling app's project. With an OAuth 2.0 user token, the user must be an admin of the project's developer account. On API Connect, where the request bills the user's own account, the bot is deleted from the user's project instead.",
      operationId: 'deleteBot',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteBotResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/bots/:id/token',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { BearerToken: [] }],
      tags: ['Bots'],
      summary: 'Rotate Bot Token',
      description:
        'Mints a new bearer token for a bot and invalidates every token previously issued for it. The new token is returned only once.',
      operationId: 'rotateBotToken',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RotateBotTokenResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(RotateBotTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/bots/:id/token',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Bots'],
      summary: 'Revoke Bot Token',
      description:
        "Revokes a bot's bearer token. The bot account is kept, and rotating its token mints a new one.",
      operationId: 'revokeBotToken',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RevokeBotTokenResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'List Broadcasts',
      description:
        "Returns the authenticated user's live-video broadcasts, or selected owned broadcasts when ids are provided.\n\nAt most one of `ids`, `max_results` may be provided. At most one of `ids`, `pagination_token` may be provided.",
      operationId: 'listBroadcasts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListBroadcastsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Optional(
            Type.Array(Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }), {
              minItems: 1,
              maxItems: 100,
            }),
          ),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          'broadcast.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('available_for_replay'),
                Type.Literal('broadcast_id'),
                Type.Literal('chat_option'),
                Type.Literal('created_at_ms'),
                Type.Literal('end_ms'),
                Type.Literal('height'),
                Type.Literal('id'),
                Type.Literal('image_url'),
                Type.Literal('image_url_medium'),
                Type.Literal('image_url_small'),
                Type.Literal('is_high_latency'),
                Type.Literal('language'),
                Type.Literal('live_category_id'),
                Type.Literal('media_key'),
                Type.Literal('scheduled_end_ms'),
                Type.Literal('scheduled_start_ms'),
                Type.Literal('share_url'),
                Type.Literal('source_id'),
                Type.Literal('start_ms'),
                Type.Literal('state'),
                Type.Literal('title'),
                Type.Literal('total_watched'),
                Type.Literal('total_watching'),
                Type.Literal('tweet_id'),
                Type.Literal('twitter_user_id'),
                Type.Literal('updated_at_ms'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Broadcast object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Go Live on a Source',
      description:
        "Takes one or more of the authenticated user's sources live and returns 201 with the new broadcast. Several sources (`source_id` plus `additional_source_ids`, one per video format) go live together as one broadcast; they must all be RTMP sources in one region, and when one of them is already live its broadcast is returned only if it holds every listed source. The broadcast goes live immediately (state `RUNNING`), even before the encoder sends video, and is ended (`TIMED_OUT`) if no video arrives within 5 minutes. It is announced in a Post unless `should_not_tweet` is true. When the source already has a live broadcast, returns 200 with that broadcast unchanged and ignores the request's `title`, `locale`, `chat_option` and `should_not_tweet`. A missing `tweet_id` means the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created; read it later with GET /2/broadcasts/:id. A 409 `conflict` means the source can't go live right now: either it can't take video before the encoder connects (external HLS sources, or regions where this isn't available), so retry once video is flowing, or another broadcast is live on it, so END that broadcast first. The `detail` says which, and names the live broadcast when known.",
      operationId: 'createBroadcast',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/categories',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }, { BearerToken: [] }],
      tags: ['Broadcasts'],
      summary: 'List Live Categories',
      description:
        "Returns the live categories a host can pick when going live, in display order. Pass a category's `id` as `live_category_id` on POST /2/broadcasts. Ids are permanent; names can change, so store the id and show the current name. The whole list is returned in one response, without paging.",
      operationId: 'listLiveCategories',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListLiveCategoriesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/chat/moderators',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read', 'broadcast.read'] },
        { UserToken: [] },
      ],
      tags: ['Broadcasts'],
      summary: 'Get Chat Moderators',
      description:
        "Returns the authenticated broadcaster's persistent moderators as User resources. The list applies to all of their current and future broadcast chats.",
      operationId: 'getChatModerators',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChatModeratorsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/chat/moderators',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Add a Chat Moderator',
      description:
        "Adds a moderator to the authenticated broadcaster's persistent list and returns the updated moderator user IDs. The list applies to all current and future broadcast chats.",
      operationId: 'addChatModerator',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddChatModeratorResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AddChatModeratorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/chat/moderators/:user_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Remove a Chat Moderator',
      description:
        "Removes a moderator from the authenticated broadcaster's persistent list and returns the updated moderator user IDs.",
      operationId: 'removeChatModerator',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoveChatModeratorResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ user_id: Type.String({ pattern: '^[1-9][0-9]{0,18}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/chat/mutes',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Get Muted Chat Users',
      description:
        "Returns the users muted in the authenticated broadcaster's chat, with the expiry time of timed mutes. Mutes apply to all of their broadcasts. Expired timed mutes are omitted. Use `expansions=user_id` to include the muted users.",
      operationId: 'getChatMutedUsers',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChatMutedUsersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          'broadcast_chat_mute.fields': Type.Optional(
            Type.Array(Type.Literal('end_at_ms'), {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a BroadcastChatMute object.',
            }),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('user_id'), { minItems: 1, uniqueItems: true }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/chat/mutes',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Mute or Time Out a User in Chat',
      description:
        "Prevents a user from posting messages in all of a broadcaster's chats. Without `broadcast_id`, the user is muted in the authenticated user's own chats. Moderators pass `broadcast_id` to mute the user in that broadcast host's chats. When `end_at_ms` is provided, the mute expires at that time.",
      operationId: 'muteChatUser',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MuteChatUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(MuteChatUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/chat/mutes/:user_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Unmute a User in Chat',
      description:
        "Allows a muted user to post messages in a broadcaster's chats again. Without `broadcast_id`, the user is unmuted in the authenticated user's own chats. Moderators pass `broadcast_id` to unmute the user in that broadcast host's chats.",
      operationId: 'unmuteChatUser',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnmuteChatUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ user_id: Type.String({ pattern: '^[1-9][0-9]{0,18}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcast_id: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/scheduled',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'List Scheduled Broadcasts',
      description: 'Returns scheduled broadcasts owned by the authenticated user.',
      operationId: 'listScheduledBroadcasts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListScheduledBroadcastsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          oldest_start_time: Type.Optional(Type.String()),
          newest_start_time: Type.Optional(Type.String()),
          pagination_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/scheduled',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Create a Scheduled Broadcast',
      description:
        "Schedules a broadcast for the authenticated user on one of their sources: `source_id` is required. Passing a stream key as `source_id` is deprecated and stops working when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027; pass the source's `id` from GET /2/sources instead.",
      operationId: 'createScheduledBroadcast',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateScheduledBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateScheduledBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/scheduled/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Get a Scheduled Broadcast',
      description: 'Returns a single scheduled broadcast by its alphanumeric broadcast id.',
      operationId: 'getScheduledBroadcast',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetScheduledBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/scheduled/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Update a Scheduled Broadcast',
      description:
        "Updates a scheduled broadcast. Path `:id` is the broadcast id; the body must include `scheduled_broadcast_id`. Re-send every field that should be kept. Passing a stream key as `source_id` is deprecated and stops working when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027; pass the source's `id` from GET /2/sources instead.",
      operationId: 'updateScheduledBroadcast',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateScheduledBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateScheduledBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/scheduled/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Delete a Scheduled Broadcast',
      description: 'Deletes a scheduled broadcast by its alphanumeric broadcast id.',
      operationId: 'deleteScheduledBroadcast',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteScheduledBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roll_forward: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/scheduled/:id/live',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Go Live on a Scheduled Broadcast',
      description:
        'Publishes a schedule that was created or updated with `manual_publish: true`. Without that flag the coordinator auto-publishes at start and this call is rejected.',
      operationId: 'goLiveScheduledBroadcast',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GoLiveScheduledBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Get a Broadcast',
      description: 'Returns a broadcast owned by the authenticated user.',
      operationId: 'getBroadcast',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'broadcast.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('available_for_replay'),
                Type.Literal('broadcast_id'),
                Type.Literal('chat_option'),
                Type.Literal('created_at_ms'),
                Type.Literal('end_ms'),
                Type.Literal('height'),
                Type.Literal('id'),
                Type.Literal('image_url'),
                Type.Literal('image_url_medium'),
                Type.Literal('image_url_small'),
                Type.Literal('is_high_latency'),
                Type.Literal('language'),
                Type.Literal('live_category_id'),
                Type.Literal('media_key'),
                Type.Literal('scheduled_end_ms'),
                Type.Literal('scheduled_start_ms'),
                Type.Literal('share_url'),
                Type.Literal('source_id'),
                Type.Literal('start_ms'),
                Type.Literal('state'),
                Type.Literal('title'),
                Type.Literal('total_watched'),
                Type.Literal('total_watching'),
                Type.Literal('tweet_id'),
                Type.Literal('twitter_user_id'),
                Type.Literal('updated_at_ms'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Broadcast object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Update a Broadcast',
      description:
        "Changes the title, chat option or live category of one of the authenticated user's broadcasts and returns the broadcast. Send at least one of `title`, `chat_option` and `live_category_id`; fields left out keep their values. A broadcast can be updated before it starts, while it is live and after it has ended. A 409 `conflict` means the broadcast can't be edited, for example because it was deleted or moderated.",
      operationId: 'updateBroadcast',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Delete a Broadcast',
      description:
        "Deletes one of the authenticated user's broadcasts, scheduled or ended, including its replay. A running broadcast must be ended first.",
      operationId: 'deleteBroadcast',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/:id/chat',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Get Broadcast Chat History',
      description:
        'Returns newest-first chat messages for a broadcast owned by the authenticated user.',
      operationId: 'getBroadcastChat',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetBroadcastChatResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'broadcast_chat_message.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('author_name'),
                Type.Literal('author_username'),
                Type.Literal('broadcast_id'),
                Type.Literal('created_at_ms'),
                Type.Literal('id'),
                Type.Literal('relay_source'),
                Type.Literal('relay_user'),
                Type.Literal('reply_to'),
                Type.Literal('text'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a BroadcastChatMessage object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('author_id'), { minItems: 1, uniqueItems: true }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Send a Chat Message to a Live Broadcast',
      description:
        'Posts a chat message to a running broadcast, attributed to the authenticated user.',
      operationId: 'sendBroadcastChat',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendBroadcastChatResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    validator('json', toStandardSchemaV1(SendBroadcastChatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat/mutes',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Mute or Time Out a User in a Broadcast Chat',
      description:
        'Prevents a user from posting further messages in a running broadcast chat. When `end_at_ms` is provided, the mute expires at that time. The authenticated user must be the broadcast host or a moderator.',
      operationId: 'muteBroadcastChatUser',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MuteBroadcastChatUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    validator('json', toStandardSchemaV1(MuteBroadcastChatUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/mutes/:user_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Unmute a User in a Broadcast Chat',
      description:
        'Allows a muted user to post messages in a running broadcast chat again. The authenticated user must be the broadcast host or a moderator.',
      operationId: 'unmuteBroadcastChatUser',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnmuteBroadcastChatUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }),
          user_id: Type.String({ pattern: '^[1-9][0-9]{0,18}$' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/:message_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Remove a Chat Message from a Live Broadcast',
      description:
        'Removes a specific chat message from a running broadcast where the authenticated user is the host or a moderator.',
      operationId: 'deleteBroadcastChatMessage',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteBroadcastChatMessageResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }),
          message_id: Type.String({ pattern: '^[0-9]{1,19}$' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/:id/state',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'End a Broadcast',
      description:
        "Ends one of the authenticated user's broadcasts. Only `state: END` is supported.",
      operationId: 'updateBroadcastState',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateBroadcastStateResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateBroadcastStateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls',
    describeRoute({
      security: [{ OAuth2UserToken: ['calls.write'] }, { UserToken: [] }],
      tags: ['Calls'],
      summary: 'Create a Call',
      description:
        'Starts an X call hosted by the authenticated user (typically a bot). Pass an XChat conversation_id to start the call in that conversation, or omit it for a standalone call anyone can join with the returned join_url (subject to join_policy). The call starts empty: put an agent in it with POST /2/calls/:id/join. When the host joins a conversation call, the other members are rung.',
      operationId: 'createCall',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateCallResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/calls/scheduled',
    describeRoute({
      security: [{ OAuth2UserToken: ['calls.read'] }, { UserToken: [] }],
      tags: ['Calls'],
      summary: 'List Scheduled Calls',
      description:
        "Returns the X calls on the authenticated user's calendar, earliest first: events on their X Calls calendar, and events on the Microsoft Outlook calendars they linked to X whose conference is an X call. Calls still running at start_time are included. The window defaults to the next 24 hours and may span at most 7 days. Use scheduled_call.fields to select which fields are returned.\n\nWhen both are provided, `start_time` must be earlier than `end_time`.",
      operationId: 'listScheduledCalls',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListScheduledCallsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'scheduled_call.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('calendar'),
                Type.Literal('call_id'),
                Type.Literal('description'),
                Type.Literal('end_time'),
                Type.Literal('id'),
                Type.Literal('join_url'),
                Type.Literal('occurrence_start_time'),
                Type.Literal('recurrence'),
                Type.Literal('start_time'),
                Type.Literal('status'),
                Type.Literal('time_zone'),
                Type.Literal('title'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ScheduledCall object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('call_id'),
                Type.Literal('invitees'),
                Type.Literal('organizer_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'call.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('id'),
                Type.Literal('join_policy'),
                Type.Literal('join_url'),
                Type.Literal('participant_count'),
                Type.Literal('title'),
                Type.Literal('viewer_may_join'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Call object.',
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/scheduled',
    describeRoute({
      security: [{ OAuth2UserToken: ['calls.write'] }, { UserToken: [] }],
      tags: ['Calls'],
      summary: 'Schedule a Call',
      description:
        "Puts an X call on the authenticated user's X Calls calendar, with them as its organizer, and invites people to it. The call exists right away: share its join_url, or put an agent in it at start time with POST /2/calls/:id/join. A recurrence (an RFC 5545 RRULE) repeats it. Invitees get an email unless notify_invitees is false.",
      operationId: 'scheduleCall',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ScheduleCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/calls/scheduled/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['calls.read'] }, { UserToken: [] }],
      tags: ['Calls'],
      summary: 'Get a Scheduled Call',
      description:
        'Returns a scheduled call the authenticated user organizes or is invited to, at its occurrence running now or its next one within a year: its time, call, recurrence and who is invited and how they answered. Changes can take a few seconds to show here. Use scheduled_call.fields to select which fields are returned.',
      operationId: 'getScheduledCall',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetScheduledCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'scheduled_call.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('calendar'),
                Type.Literal('call_id'),
                Type.Literal('description'),
                Type.Literal('end_time'),
                Type.Literal('id'),
                Type.Literal('join_url'),
                Type.Literal('occurrence_start_time'),
                Type.Literal('recurrence'),
                Type.Literal('start_time'),
                Type.Literal('status'),
                Type.Literal('time_zone'),
                Type.Literal('title'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ScheduledCall object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('call_id'),
                Type.Literal('invitees'),
                Type.Literal('organizer_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'call.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('id'),
                Type.Literal('join_policy'),
                Type.Literal('join_url'),
                Type.Literal('participant_count'),
                Type.Literal('title'),
                Type.Literal('viewer_may_join'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Call object.',
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/calls/scheduled/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['calls.write'] }, { UserToken: [] }],
      tags: ['Calls'],
      summary: 'Update a Scheduled Call',
      description:
        'Moves, renames or re-invites a scheduled call the authenticated user organizes. Only the fields sent change. For a recurring call, scope and occurrence_start_time pick the occurrences: all of them (the default), one, or one and every one after it.',
      operationId: 'updateScheduledCall',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateScheduledCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateScheduledCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/calls/scheduled/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['calls.write'] }, { UserToken: [] }],
      tags: ['Calls'],
      summary: 'Cancel a Scheduled Call',
      description:
        "Cancels a scheduled call the authenticated user organizes, and takes it off invitees' calendars. For a recurring call, scope and occurrence_start_time pick the occurrences: all of them (the default), one, or one and every one after it. Cancelling what is already cancelled succeeds.",
      operationId: 'cancelScheduledCall',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CancelScheduledCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope: Type.Optional(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('this'),
              Type.Literal('this_and_following'),
            ]),
          ),
          occurrence_start_time: Type.Optional(Type.String({ format: 'date-time' })),
          notify_invitees: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/scheduled/:id/rsvp',
    describeRoute({
      security: [{ OAuth2UserToken: ['calls.write'] }, { UserToken: [] }],
      tags: ['Calls'],
      summary: 'Respond to a Scheduled Call',
      description:
        'Accepts, declines or tentatively accepts an invitation to a scheduled call for the authenticated user. For a recurring call, scope and occurrence_start_time pick the occurrences the answer is for: all of them (the default), one, or one and every one after it.',
      operationId: 'respondToScheduledCall',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RespondToScheduledCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(RespondToScheduledCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/calls/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['calls.read'] }, { UserToken: [] }],
      tags: ['Calls'],
      summary: 'Get a Call',
      description:
        "Returns a call's title, join policy, host and participant count, and whether the authenticated user may join it without asking the host.",
      operationId: 'getCall',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetCallResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'call.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('id'),
                Type.Literal('join_policy'),
                Type.Literal('join_url'),
                Type.Literal('participant_count'),
                Type.Literal('title'),
                Type.Literal('viewer_may_join'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Call object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('host_id'), { minItems: 1, uniqueItems: true }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/:id/join',
    describeRoute({
      security: [{ OAuth2UserToken: ['calls.join'] }],
      tags: ['Calls'],
      summary: 'Join a Call',
      description:
        'Starts a media session that takes part in the call as the authenticated user. The response carries a media_url and a short-lived media_token: open a WebSocket to media_url with the token as a Bearer credential to exchange PCM16 audio and events with the call; the user enters the call when the WebSocket connects. On a closed or trusted call the session asks the host first (admission: requires_approval).',
      operationId: 'joinCall',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JoinCallResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }) })),
    ),
    validator('json', toStandardSchemaV1(JoinCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/:id/leave',
    describeRoute({
      security: [{ OAuth2UserToken: ['calls.join'] }],
      tags: ['Calls'],
      summary: 'Leave a Call',
      description:
        "Ends the authenticated user's media session in the call (its WebSocket receives session.ended with reason left) and removes the user from the call.",
      operationId: 'leaveCall',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LeaveCallResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Get Chat Conversations',
      description:
        "Retrieves a list of Chat conversations for the authenticated user's inbox, newest first: the most recently active conversation comes first. To find the chat with a particular person, start with participant_query set to their @username or name; with expansions=participant_ids, user.fields=receives_your_chat says how you can message each match. The unread, last_read_event_id and newest_event_id fields give your read state, computed from your latest read receipt and each conversation's latest notifying message. Request them with chat_conversation.fields=unread,last_read_event_id,newest_event_id.\n\nThe filters unread_only, type, is_archived, is_muted, participant_ids, participant_query, start_time and end_time are optional, and all filters must match (AND). participant_query keeps conversations where another participant's username, or a word of their display name, starts with the query, ignoring case and accents; with a leading @ it matches usernames only. It considers the 100 people who best match the query, uses only public profile information, and never matches group names, nicknames or messages. start_time and end_time apply to the time of each conversation's latest message.\n\nEach page covers max_results conversations and returns those that match, so a page can hold fewer than max_results, or none, while meta.next_token is set and has_more is true: keep paging, passing meta.next_token as pagination_token. Once a page reaches a conversation whose latest message is older than start_time, has_more is false. A pagination_token only works with the same filters as the request that returned it; with other filters, the request fails with a 400.\n\nWhen both are provided, `start_time` must be earlier than `end_time`.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'getChatConversations',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChatConversationsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          unread_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          type: Type.Optional(Type.Union([Type.Literal('direct'), Type.Literal('group')])),
          is_archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_muted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          participant_ids: Type.Optional(
            Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
              minItems: 1,
              maxItems: 10,
              uniqueItems: true,
            }),
          ),
          participant_query: Type.Optional(Type.String({ minLength: 1, maxLength: 50 })),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          'chat_conversation.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('admin_settings'),
                Type.Literal('created_at'),
                Type.Literal('group_avatar_url'),
                Type.Literal('group_description'),
                Type.Literal('group_description_key_version'),
                Type.Literal('group_name'),
                Type.Literal('id'),
                Type.Literal('invite'),
                Type.Literal('is_archived'),
                Type.Literal('is_muted'),
                Type.Literal('last_read_event_id'),
                Type.Literal('message_ttl_ms'),
                Type.Literal('newest_event_id'),
                Type.Literal('pending_member_ids'),
                Type.Literal('screen_capture_blocking_enabled'),
                Type.Literal('screen_capture_detection_enabled'),
                Type.Literal('type'),
                Type.Literal('unread'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ChatConversation object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('admin_ids'),
                Type.Literal('member_ids'),
                Type.Literal('participant_ids'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/group',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Create Chat Group Conversation',
      description:
        'Creates a new encrypted Chat group conversation on behalf of the authenticated user.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'createChatConversation',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/group/initialize',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Initialize Chat Group',
      description:
        'Initializes a new Chat group conversation and returns a unique conversation ID. Use the returned conversation_id in a subsequent POST /chat/conversations/group call to fully create and configure the group.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'initializeChatGroup',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InitializeChatGroupResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Get Chat Conversation',
      description:
        "Returns metadata for a Chat conversation including type, muted status, group details, and your unread state. For the unread state, request chat_conversation.fields=unread,last_read_event_id,newest_event_id: those fields give your read state, computed from your latest read receipt and the conversation's latest notifying message. Use chat_conversation.fields to select which fields are returned. Use expansions to hydrate member, admin, or participant user objects. Use user.fields to control which profile fields are returned for expanded users; in a 1:1 chat, user.fields=receives_your_chat on the participant says how you can message them: encrypted, unencrypted, or none.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'getChatConversation',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'chat_conversation.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('admin_settings'),
                Type.Literal('created_at'),
                Type.Literal('group_avatar_url'),
                Type.Literal('group_description'),
                Type.Literal('group_description_key_version'),
                Type.Literal('group_name'),
                Type.Literal('id'),
                Type.Literal('invite'),
                Type.Literal('is_archived'),
                Type.Literal('is_muted'),
                Type.Literal('last_read_event_id'),
                Type.Literal('message_ttl_ms'),
                Type.Literal('newest_event_id'),
                Type.Literal('pending_member_ids'),
                Type.Literal('screen_capture_blocking_enabled'),
                Type.Literal('screen_capture_detection_enabled'),
                Type.Literal('type'),
                Type.Literal('unread'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ChatConversation object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('admin_ids'),
                Type.Literal('member_ids'),
                Type.Literal('participant_ids'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Update a Chat Group Conversation',
      description:
        'Renames an encrypted Chat group conversation, changes its avatar, or sets its description. The client encrypts each value with the conversation key and lists the values it changed in modified_fields.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'updateChatGroup',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateChatGroupResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateChatGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Delete a Chat Conversation Using the Legacy Route',
      description:
        "Deletes a Chat conversation for the authenticated user only; other participants keep it. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient. Deleting a pending message request's conversation deletes the request, like Delete in the X app. Legacy route: prefer `POST /2/chat/conversations/{id}/delete`, which takes the same request and returns the same response.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'deleteChatConversationLegacy',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteChatConversationLegacyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeleteChatConversationLegacyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/admin_requests',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Get Pending Admin Requests for a Chat Group Conversation',
      description:
        'Returns the users who have asked to become admins of an encrypted Chat group conversation. Only a group admin can list admin requests. Use user.fields to select which profile fields are returned.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'getChatGroupAdminRequests',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChatGroupAdminRequestsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pagination_token: Type.Optional(Type.String()),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Request Admin Permissions in a Chat Group Conversation',
      description:
        'Asks the admins of an encrypted Chat group conversation to make the authenticated user an admin. An admin approves or rejects the request.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'createChatGroupAdminRequest',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateChatGroupAdminRequestResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateChatGroupAdminRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/approve',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Approve an Admin Request in a Chat Group Conversation',
      description:
        'Makes the user who requested admin permissions an admin of an encrypted Chat group conversation. Only a group admin can approve.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'approveChatGroupAdminRequest',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApproveChatGroupAdminRequestResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^g[0-9]{1,19}$' }),
          user_id: Type.String({ pattern: '^[0-9]{1,19}$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApproveChatGroupAdminRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/reject',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Reject an Admin Request in a Chat Group Conversation',
      description:
        "Declines a user's pending request for admin permissions in an encrypted Chat group conversation. Only a group admin can reject.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'rejectChatGroupAdminRequest',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RejectChatGroupAdminRequestResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^g[0-9]{1,19}$' }),
          user_id: Type.String({ pattern: '^[0-9]{1,19}$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RejectChatGroupAdminRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/admin_settings',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'users.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Update the Admin-Only Settings of a Chat Group Conversation',
      description:
        "Sets which actions only admins can perform in an existing encrypted Chat group conversation. A setting set to true restricts that action to admins, and false opens it to all members. Setting `send_message` to true makes the group announcement-only. Omitted settings keep their stored value. When sending `action_signatures`, sign over the full merged settings: the stored values with this request's changes applied, not only the settings in the request.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'updateChatGroupAdminSettings',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateChatGroupAdminSettingsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateChatGroupAdminSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admins',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Add Admins to a Chat Group Conversation',
      description:
        'Grants admin rights to one or more members of an existing encrypted Chat group conversation.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'addChatGroupAdmins',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddChatGroupAdminsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(AddChatGroupAdminsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admins/remove',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Remove Admins from a Chat Group Conversation',
      description:
        'Revokes admin rights from one or more admins of an existing encrypted Chat group conversation. They stay members of the group.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'removeChatGroupAdmins',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoveChatGroupAdminsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(RemoveChatGroupAdminsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/archive',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Archive a Chat Conversation',
      description:
        "Archives a Chat conversation for the authenticated user only. Archiving an archived conversation changes nothing. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'archiveChatConversation',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ArchiveChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ArchiveChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id/archive',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Unarchive a Chat Conversation Using the Legacy Route',
      description:
        "Unarchives a Chat conversation for the authenticated user only. Unarchiving a conversation that is not archived changes nothing. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient. Legacy route: prefer `POST /2/chat/conversations/{id}/unarchive`, which takes the same request and returns the same response.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'unarchiveChatConversationLegacy',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnarchiveChatConversationLegacyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UnarchiveChatConversationLegacyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/delete',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Delete a Chat Conversation',
      description:
        "Deletes a Chat conversation for the authenticated user only; other participants keep it. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient. Deleting a pending message request's conversation deletes the request, like Delete in the X app.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'deleteChatConversation',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeleteChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/events',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Get Chat Conversation Events',
      description:
        "Retrieves the events of a specific Chat conversation, newest first, with pagination support: messages, key changes, group changes, and read receipts. Events with an id above the conversation's last_read_event_id are unread: they come after the point you read up to. To collect them, page until an event's id is at or below it. Only `id` and `encoded_event` are always present. Events are either end-to-end encrypted or unencrypted, such as messages sent before the conversation was encrypted. Encrypted events carry `conversation_key_version`, and usually `conversation_token` and `message_event_signature`; treat an encrypted event without `message_event_signature` as unverified. An event without `conversation_key_version` is unencrypted. Decode each `encoded_event` client-side, and decrypt it with the conversation key named by `conversation_key_version` when that is present. A page holds up to `max_results` events and can hold fewer while `has_more` is true. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'getChatConversationEvents',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChatConversationEventsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'chat_message_event.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('conversation_id'),
                Type.Literal('conversation_key_version'),
                Type.Literal('conversation_token'),
                Type.Literal('created_at'),
                Type.Literal('encoded_event'),
                Type.Literal('id'),
                Type.Literal('is_trusted'),
                Type.Literal('message_event_signature'),
                Type.Literal('previous_id'),
                Type.Literal('sender_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ChatMessageEvent object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'users.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Enable a Chat Group Invite Link',
      description:
        "Turns on the invite link for an encrypted Chat group conversation and returns the link details. The client builds the link and sends it as invite_url, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. invite_url is required when action_signatures is sent. To make the link expire, send validity_duration_msec or validity_expiry_timestamp_msec. With action_signatures, send validity_expiry_timestamp_msec, because the signed payload carries the expiry. The group name and avatar sent here are stored unencrypted and shown to anyone who opens the link.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'enableChatGroupInvite',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnableChatGroupInviteResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(EnableChatGroupInviteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite/disable',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Disable a Chat Group Invite Link',
      description:
        'Turns off the invite link for an encrypted Chat group conversation. The existing link stops working.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'disableChatGroupInvite',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisableChatGroupInviteResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(DisableChatGroupInviteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/invites/:token',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Get a Chat Group Invite Link',
      description:
        "Returns the preview of an encrypted Chat group conversation from its invite link: group name, avatar, member count, and the authenticated user's join state. The conversation ID and the token both come from the invite link.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'getChatGroupInvite',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChatGroupInviteResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^g[0-9]{1,19}$' }),
          token: Type.String({ pattern: '^[A-Za-z0-9_-]{10}$' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'chat_group_invite.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('conversation_id'),
                Type.Literal('expires_at'),
                Type.Literal('group_avatar_url'),
                Type.Literal('group_name'),
                Type.Literal('invite_url'),
                Type.Literal('join_state'),
                Type.Literal('member_count'),
                Type.Literal('token'),
                Type.Literal('welcome_message'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ChatGroupInvite object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Request to Join a Chat Group',
      description:
        'Asks to join an encrypted Chat group conversation through its invite link. The request stays pending until a group admin adds the user to the group.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'createChatGroupJoinRequest',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateChatGroupJoinRequestResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateChatGroupJoinRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests/reject',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Reject Join Requests for a Chat Group Conversation',
      description:
        'Rejects pending requests to join an encrypted Chat group conversation. Only group admins can reject requests. To approve a request instead, add the requesting users with addChatGroupMembers; adding a user clears their pending request.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'rejectChatGroupJoinRequests',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RejectChatGroupJoinRequestsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(RejectChatGroupJoinRequestsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/keys',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Add Conversation Keys',
      description:
        "Adds (initializes or rotates) the encryption keys for a Chat conversation. Call this before sending messages in a new 1:1 conversation, and again with a newer key version to rotate the conversation key. For 1:1 conversations, provide the recipient's user ID as the conversation id; the server constructs the canonical conversation ID from the authenticated user and recipient. The request body must contain the conversation key version and participant keys (the conversation key encrypted for each participant using their public key).",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'addConversationKeys',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddConversationKeysResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddConversationKeysRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'users.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Add Members to a Chat Group Conversation',
      description:
        'Adds one or more members to an existing encrypted Chat group conversation, rotating the conversation key. Adding a user who has a pending join request approves that request; approval needs the same key-rotation body as adding any member.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'addChatGroupMembers',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddChatGroupMembersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddChatGroupMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members/remove',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'users.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Remove Members from a Chat Group Conversation',
      description:
        'Removes one or more members from an existing encrypted Chat group conversation. To leave a group, pass your own user ID. Leaving does not delete the conversation for the caller. When the removal rotates the conversation key, send group_key_rotation_data and the action signatures for the removal and the key change, in that order.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'removeChatGroupMembers',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoveChatGroupMembersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RemoveChatGroupMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/message_ttl',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Turn On Disappearing Messages in a Chat Conversation',
      description:
        "Sets how long new messages in a 1:1 or group Chat conversation last before they disappear, for every participant. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'updateChatConversationMessageTtl',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateChatConversationMessageTtlResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateChatConversationMessageTtlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/message_ttl/remove',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Turn Off Disappearing Messages in a Chat Conversation',
      description:
        "Stops new messages in a 1:1 or group Chat conversation from disappearing, for every participant. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'deleteChatConversationMessageTtl',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteChatConversationMessageTtlResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeleteChatConversationMessageTtlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Send Chat Message',
      description:
        "Sends a message or reaction to a Chat conversation, which you can find with `participant_query` on Get Chat Conversations. Send it end-to-end encrypted by default: `encoded_message_create_event`, built with the Chat XDK. Plaintext `content` is only a fallback for a 1:1 chat that X Chat can't encrypt: use it only when the recipient's `receives_your_chat` user field (`user.fields=receives_your_chat`) is `unencrypted`. When `content` is refused, nothing is sent and the problem's `detail` says why; HTTP 400 https://api.x.com/2/problems/encryption-required means the chat can be encrypted or is a group, so send it encrypted instead. A recipient you can't message (closed inbox, system account, or a block) returns HTTP 403 https://api.x.com/2/problems/recipient-not-messageable.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'sendChatMessage',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendChatMessageResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SendChatMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages/delete',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Delete Chat Messages',
      description:
        "Deletes one or more messages from a Chat conversation. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient. Delete for all removes a message you sent (or, in groups you administer, any message) for every participant; delete for self removes any message only from your own view.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'deleteChatMessages',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteChatMessagesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeleteChatMessagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/mute',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Mute a Chat Conversation',
      description:
        "Mutes notifications for a Chat conversation for the authenticated user only. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'muteChatConversation',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MuteChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MuteChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/pinned_messages',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Get Chat Conversation Pinned Messages',
      description:
        "Retrieves the pinned message events of a Chat conversation with pagination support. Each event is a Base64-encoded Thrift pin event whose contents are end-to-end encrypted; decode and decrypt it client-side. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'getChatConversationPinnedMessages',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChatConversationPinnedMessagesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pagination_token: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          'chat_pinned_message.fields': Type.Optional(
            Type.Array(Type.Literal('encoded_event'), {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ChatPinnedMessage object.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/read',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Mark Conversation as Read',
      description:
        "Marks a specific Chat conversation as read on behalf of the authenticated user. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient. Without action_signatures the conversation is marked read up to its newest event and the read receipt is unsigned. With one action signature over a MarkConversationReadEvent, the server sends that signed read receipt, marking the conversation read up to the event it names.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'markChatConversationRead',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarkChatConversationReadResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MarkChatConversationReadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/screen_capture',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Update Screen Capture Settings for a Chat Conversation',
      description:
        "Turns screenshot blocking or screenshot detection on or off in a Chat conversation, for every participant. In a group conversation, only admins can change these settings. Each request changes one setting: send either blocking or detection. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'updateChatConversationScreenCapture',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(UpdateChatConversationScreenCaptureResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateChatConversationScreenCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/typing',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Send Typing Indicator',
      description:
        "Sends a typing indicator to a specific Chat conversation on behalf of the authenticated user. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'sendChatTypingIndicator',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendChatTypingIndicatorResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unarchive',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Unarchive a Chat Conversation',
      description:
        "Unarchives a Chat conversation for the authenticated user only. Unarchiving a conversation that is not archived changes nothing. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'unarchiveChatConversation',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnarchiveChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UnarchiveChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unmute',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Unmute a Chat Conversation',
      description:
        "Unmutes notifications for a Chat conversation for the authenticated user only. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'unmuteChatConversation',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnmuteChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UnmuteChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unread',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Mark Conversation as Unread',
      description:
        "Marks a specific Chat conversation as unread on behalf of the authenticated user. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'markChatConversationUnread',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarkChatConversationUnreadResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/initialize',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Initialize Chat Media Upload',
      description: 'Initializes an XChat media upload session.',
      externalDocs: { url: 'https://docs.x.com/x-api/media/media-upload' },
      operationId: 'chatMediaUploadInitialize',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChatMediaUploadInitializeResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ChatMediaUploadInitializeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/:id/append',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Append Chat Media Upload',
      description: 'Appends media data to an XChat upload session.',
      externalDocs: { url: 'https://docs.x.com/x-api/media/media-upload' },
      operationId: 'chatMediaUploadAppend',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChatMediaUploadAppendResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ChatMediaUploadAppendRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            conversation_id: Type.String({
              description: 'The XChat conversation the upload belongs to.',
            }),
            media: Type.Union([Type.String(), Type.String()], {
              description:
                'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
            }),
            media_hash_key: Type.String({
              description: 'The media hash key returned by the initialize step.',
            }),
            segment_index: Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/:id/finalize',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Finalize Chat Media Upload',
      description: 'Finalizes an XChat media upload session.',
      externalDocs: { url: 'https://docs.x.com/x-api/media/media-upload' },
      operationId: 'chatMediaUploadFinalize',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChatMediaUploadFinalizeResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(ChatMediaUploadFinalizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/media/:id/:media_hash_key',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Download Chat Media',
      description:
        'Downloads encrypted media bytes from an XChat conversation. The response body contains raw binary bytes. A media item too large to return in one response fails with a 413 problem of type `https://api.x.com/2/problems/response-too-large`, and a retry fails the same way.',
      operationId: 'chatMediaDownload',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
          media_hash_key: Type.String({ pattern: '^[a-zA-Z0-9]{1,50}$' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Get Chat Message Requests',
      description:
        "Retrieves the authenticated user's pending Chat message requests from one inbox. Message contents are end-to-end encrypted unless the conversation is unencrypted. Accepting or deleting requests between pages can skip or repeat requests, and a page can be empty while `next_token` is set.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'getChatMessageRequests',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChatMessageRequestsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          inbox_type: Type.Optional(
            Type.Union([Type.Literal('you_may_know'), Type.Literal('low_quality')], {
              default: 'you_may_know',
            }),
          ),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ pattern: '^[0-9]{1,10}$' })),
          'chat_message_request.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('conversation_id'),
                Type.Literal('conversation_key_events'),
                Type.Literal('encoded_message_create_event'),
                Type.Literal('has_more_events'),
                Type.Literal('message_events'),
                Type.Literal('sender_id'),
                Type.Literal('sender_recently_modified_profile'),
                Type.Literal('social_proof_user_ids'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ChatMessageRequest object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read', 'users.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Get Chat Message Request',
      description:
        'Retrieves the message request state of a 1:1 Chat conversation and its newest message events. Like opening the request in an X app, reading it marks the returned messages as delivered and updates the unread badge.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'getChatMessageRequest',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChatMessageRequestResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'chat_message_request_detail.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('conversation_id'),
                Type.Literal('conversation_key_events'),
                Type.Literal('has_more_events'),
                Type.Literal('message_events'),
                Type.Literal('message_request_state'),
                Type.Literal('participant_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ChatMessageRequestDetail object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/message_requests/:id/accept',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Accept a Chat Message Request',
      description:
        "Accepts the other user's pending message request in a 1:1 Chat conversation, which moves to the authenticated user's inbox. Without a pending request, including after a successful accept, the response is 404. Replying to a request does not accept it.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'acceptChatMessageRequest',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AcceptChatMessageRequestResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/settings',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Get Chat Settings',
      description:
        "Returns the authenticated user's Chat privacy settings: who can message them, read receipts, the message quality filter, and audio/video call permissions.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'getChatSettings',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChatSettingsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'chat_settings.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('allow_dms_from'),
                Type.Literal('always_allow_dms_from_subscribers'),
                Type.Literal('av_settings'),
                Type.Literal('dm_quality_filter'),
                Type.Literal('dm_receipt_settings'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ChatSettings object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/settings',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Update Chat Settings',
      description:
        "Updates the authenticated user's Chat privacy settings: who can message them, read receipts, the message quality filter, and audio/video call permissions. allow_dms_from, dm_receipt_settings, and dm_quality_filter accept only their listed values, matched exactly and case-sensitively; anything else is a 400. av_settings must set at least one of its settings. Whether settings omitted from a partial av_settings keep their values or are reset is not yet confirmed; send every av_settings field you want to keep.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'updateChatSettings',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateChatSettingsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(UpdateChatSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/communities/search',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Communities'],
      summary: 'Search Communities',
      description: 'Retrieves a list of Communities matching the specified search query.',
      operationId: 'searchCommunities',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchCommunitiesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({ minLength: 1, maxLength: 4096 }),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_token: Type.Optional(Type.String({ minLength: 1 })),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          'community.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('access'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('id'),
                Type.Literal('join_policy'),
                Type.Literal('member_count'),
                Type.Literal('name'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Community object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/communities/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'list.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Communities'],
      summary: 'Get Community by ID',
      description: 'Retrieves details of a specific Community by its ID.',
      operationId: 'getCommunitiesById',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetCommunitiesByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: CommunityIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'community.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('access'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('id'),
                Type.Literal('join_policy'),
                Type.Literal('member_count'),
                Type.Literal('name'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Community object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Compliance'],
      summary: 'Get Compliance Jobs',
      description: 'Retrieves a list of Compliance Jobs filtered by job type and optional status.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/compliance/batch-compliance/api-reference/get-compliance-jobs',
      },
      operationId: 'getComplianceJobs',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetComplianceJobsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([Type.Literal('tweets'), Type.Literal('users')]),
          status: Type.Optional(
            Type.Union([
              Type.Literal('created'),
              Type.Literal('in_progress'),
              Type.Literal('failed'),
              Type.Literal('complete'),
            ]),
          ),
          'compliance_job.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('download_expires_at'),
                Type.Literal('download_url'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('resumable'),
                Type.Literal('status'),
                Type.Literal('type'),
                Type.Literal('upload_expires_at'),
                Type.Literal('upload_url'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ComplianceJob object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/compliance/jobs',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Compliance'],
      summary: 'Create Compliance Job',
      description: 'Creates a new Compliance Job for the specified job type.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/compliance/batch-compliance/api-reference/post-compliance-jobs',
      },
      operationId: 'createComplianceJobs',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateComplianceJobsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'compliance_job.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('download_expires_at'),
                Type.Literal('download_url'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('resumable'),
                Type.Literal('status'),
                Type.Literal('type'),
                Type.Literal('upload_expires_at'),
                Type.Literal('upload_url'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ComplianceJob object.',
              },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateComplianceJobsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs/:id',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Compliance'],
      summary: 'Get Compliance Job by ID',
      description: 'Retrieves details of a specific Compliance Job by its ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/compliance/batch-compliance/api-reference/get-compliance-jobs-id',
      },
      operationId: 'getComplianceJobsById',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetComplianceJobsByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'compliance_job.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('download_expires_at'),
                Type.Literal('download_url'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('resumable'),
                Type.Literal('status'),
                Type.Literal('type'),
                Type.Literal('upload_expires_at'),
                Type.Literal('upload_url'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ComplianceJob object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/compliance/jobs/:id',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Compliance'],
      summary: 'Cancel Compliance Job',
      description:
        'Cancels a Compliance Job that has not finished processing; its status becomes failed and a new job of the same type can be created.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/compliance/batch-compliance/introduction',
      },
      operationId: 'deleteComplianceJobsById',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteComplianceJobsByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'compliance_job.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('download_expires_at'),
                Type.Literal('download_url'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('resumable'),
                Type.Literal('status'),
                Type.Literal('type'),
                Type.Literal('upload_expires_at'),
                Type.Literal('upload_url'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ComplianceJob object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs/:id/download',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Compliance'],
      summary: 'Download Compliance Job Results',
      description:
        'Downloads the results file of a completed Compliance Job using the signed URL returned at job creation.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/compliance/batch-compliance/introduction',
      },
      operationId: 'downloadComplianceJobResults',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          'compliance_job.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('download_expires_at'),
                Type.Literal('download_url'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('resumable'),
                Type.Literal('status'),
                Type.Literal('type'),
                Type.Literal('upload_expires_at'),
                Type.Literal('upload_url'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ComplianceJob object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/compliance/jobs/:id/upload',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Compliance'],
      summary: 'Upload Compliance Job Submission',
      description:
        'Uploads the newline-delimited ID file for a Compliance Job using the signed URL returned at job creation.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/compliance/batch-compliance/introduction',
      },
      operationId: 'uploadComplianceJobSubmission',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UploadComplianceJobSubmissionResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          'compliance_job.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('download_expires_at'),
                Type.Literal('download_url'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('resumable'),
                Type.Literal('status'),
                Type.Literal('type'),
                Type.Literal('upload_expires_at'),
                Type.Literal('upload_url'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ComplianceJob object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/connections',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Connections'],
      summary: 'Get Connection History',
      description:
        'Returns active and historical streaming connections with disconnect reasons for the authenticated application.',
      operationId: 'getConnectionHistory',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetConnectionHistoryResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('all')], {
              default: 'active',
            }),
          ),
          endpoints: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('filtered_stream'),
                Type.Literal('sample_stream'),
                Type.Literal('sample10_stream'),
                Type.Literal('firehose_stream'),
                Type.Literal('tweets_compliance_stream'),
                Type.Literal('users_compliance_stream'),
                Type.Literal('tweet_label_stream'),
                Type.Literal('firehose_stream_lang_en'),
                Type.Literal('firehose_stream_lang_ja'),
                Type.Literal('firehose_stream_lang_ko'),
                Type.Literal('firehose_stream_lang_pt'),
                Type.Literal('likes_firehose_stream'),
                Type.Literal('likes_sample10_stream'),
                Type.Literal('likes_compliance_stream'),
              ]),
              { uniqueItems: true },
            ),
          ),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'connection.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('client_ip'),
                Type.Literal('connected_at'),
                Type.Literal('disconnect_reason'),
                Type.Literal('disconnected_at'),
                Type.Literal('endpoint_name'),
                Type.Literal('id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Connection object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/connections',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Connections'],
      summary: 'Terminate Multiple Connections',
      description:
        'Terminates multiple streaming connections by their UUIDs for the authenticated application.',
      operationId: 'deleteConnectionsByUuids',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteConnectionsByUuidsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(DeleteConnectionsByUuidsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/connections/all',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Connections'],
      summary: 'Terminate All Connections',
      description: 'Terminates all active streaming connections for the authenticated application.',
      externalDocs: { url: 'https://docs.x.com/x-api/connections/terminate-all-connections' },
      operationId: 'deleteAllConnections',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteAllConnectionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/connections/:endpoint_id',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Connections'],
      summary: 'Terminate Connections by Endpoint',
      description:
        'Terminates all streaming connections for a specific endpoint ID for the authenticated application.',
      operationId: 'deleteConnectionsByEndpoint',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteConnectionsByEndpointResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.Union([
            Type.Literal('filtered_stream'),
            Type.Literal('sample_stream'),
            Type.Literal('sample10_stream'),
            Type.Literal('firehose_stream'),
            Type.Literal('tweets_compliance_stream'),
            Type.Literal('users_compliance_stream'),
            Type.Literal('tweet_label_stream'),
            Type.Literal('firehose_stream_lang_en'),
            Type.Literal('firehose_stream_lang_ja'),
            Type.Literal('firehose_stream_lang_ko'),
            Type.Literal('firehose_stream_lang_pt'),
            Type.Literal('likes_firehose_stream'),
            Type.Literal('likes_sample10_stream'),
            Type.Literal('likes_compliance_stream'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
      tags: ['Direct Messages'],
      summary: 'Create DM Conversation',
      description: 'Initiates a new direct message conversation with specified participants.',
      operationId: 'createDirectMessagesConversation',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDirectMessagesConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateDirectMessagesConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/media/:dm_id/:media_id/:resource_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read'] }],
      tags: ['Direct Messages'],
      summary: 'Download DM Media',
      description:
        'Downloads media attached to a legacy Direct Message. The requesting user must be a participant in the conversation containing the specified DM event. The response body contains raw binary bytes.',
      operationId: 'dmConversationsMediaDownload',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dm_id: Type.String(), media_id: Type.String(), resource_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Direct Messages'],
      summary: 'Get DM Events by Participant ID',
      description:
        'Retrieves direct message events for the one-to-one conversation between the authenticated user and a specific participant.',
      operationId: 'getDirectMessagesEventsByParticipantId',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(GetDirectMessagesEventsByParticipantIdResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ participant_id: Type.String({ pattern: '^[0-9]{1,19}$' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16 })),
          event_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('MessageCreate'),
                Type.Literal('ParticipantsJoin'),
                Type.Literal('ParticipantsLeave'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                default: ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
              },
            ),
          ),
          'dm_event.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('created_at'),
                Type.Literal('dm_conversation_id'),
                Type.Literal('entities'),
                Type.Literal('event_type'),
                Type.Literal('id'),
                Type.Literal('text'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a DmEvent object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('participant_ids'),
                Type.Literal('referenced_posts'),
                Type.Literal('sender_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/with/:participant_id/messages',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'users.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Direct Messages'],
      summary: 'Create DM Message by Participant ID',
      description: 'Sends a new direct message to a specific participant by their ID.',
      operationId: 'createDirectMessagesByParticipantId',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CreateDirectMessagesByParticipantIdResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ participant_id: Type.String({ pattern: '^[0-9]{1,19}$' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateDirectMessagesByParticipantIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Direct Messages'],
      summary: 'Create DM Message by Conversation ID',
      description: 'Sends a new direct message to a specific conversation by its ID.',
      operationId: 'createDirectMessagesByConversationId',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CreateDirectMessagesByConversationIdResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dm_conversation_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateDirectMessagesByConversationIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Direct Messages'],
      summary: 'Get DM Events by Conversation ID',
      description: 'Retrieves direct message events for a specific conversation by its ID.',
      operationId: 'getDirectMessagesEventsByConversationId',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(GetDirectMessagesEventsByConversationIdResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16 })),
          event_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('MessageCreate'),
                Type.Literal('ParticipantsJoin'),
                Type.Literal('ParticipantsLeave'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                default: ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
              },
            ),
          ),
          'dm_event.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('created_at'),
                Type.Literal('dm_conversation_id'),
                Type.Literal('entities'),
                Type.Literal('event_type'),
                Type.Literal('id'),
                Type.Literal('text'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a DmEvent object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('participant_ids'),
                Type.Literal('referenced_posts'),
                Type.Literal('sender_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Direct Messages'],
      summary: 'Get DM Events',
      description: 'Retrieves a list of recent direct message events across all conversations.',
      operationId: 'getDirectMessagesEvents',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDirectMessagesEventsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16 })),
          event_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('MessageCreate'),
                Type.Literal('ParticipantsJoin'),
                Type.Literal('ParticipantsLeave'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                default: ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
              },
            ),
          ),
          'dm_event.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('created_at'),
                Type.Literal('dm_conversation_id'),
                Type.Literal('entities'),
                Type.Literal('event_type'),
                Type.Literal('id'),
                Type.Literal('text'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a DmEvent object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('participant_ids'),
                Type.Literal('referenced_posts'),
                Type.Literal('sender_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events/:event_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read', 'users.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Direct Messages'],
      summary: 'Get DM Event by ID',
      description: 'Retrieves details of a specific direct message event by its ID.',
      operationId: 'getDirectMessagesEventsById',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDirectMessagesEventsByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ event_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'dm_event.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('created_at'),
                Type.Literal('dm_conversation_id'),
                Type.Literal('entities'),
                Type.Literal('event_type'),
                Type.Literal('id'),
                Type.Literal('text'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a DmEvent object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('participant_ids'),
                Type.Literal('referenced_posts'),
                Type.Literal('sender_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/dm_events/:event_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read', 'dm.write'] }, { UserToken: [] }],
      tags: ['Direct Messages'],
      summary: 'Delete DM Event',
      description:
        'Deletes a specific direct message event by its ID, if owned by the authenticated user.',
      operationId: 'deleteDirectMessagesEvents',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteDirectMessagesEventsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ event_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/compliance/stream',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream Likes Compliance Data',
      description: 'Streams all compliance data related to Likes for Users.',
      operationId: 'streamLikesCompliance',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamLikesComplianceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/firehose/stream',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream All Likes',
      description: 'Streams all public Likes in real-time.',
      operationId: 'streamLikesFirehose',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamLikesFirehoseResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          'like_with_tweet_author.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments_media_keys'),
                Type.Literal('created_at'),
                Type.Literal('id'),
                Type.Literal('liked_tweet_author_id'),
                Type.Literal('liked_tweet_id'),
                Type.Literal('timestamp_ms'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('liked_tweet_author_id'),
                Type.Literal('liked_tweet_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('most_recent_tweet_id'),
                Type.Literal('name'),
                Type.Literal('parody'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('note_tweet'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/sample10/stream',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream Sampled Likes',
      description: 'Streams a 10% sample of public Likes in real-time.',
      operationId: 'streamLikesSample10',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamLikesSample10ResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2,
              () => 'must be <= 2',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          'like_with_tweet_author.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments_media_keys'),
                Type.Literal('created_at'),
                Type.Literal('id'),
                Type.Literal('liked_tweet_author_id'),
                Type.Literal('liked_tweet_id'),
                Type.Literal('timestamp_ms'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('liked_tweet_author_id'),
                Type.Literal('liked_tweet_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('most_recent_tweet_id'),
                Type.Literal('name'),
                Type.Literal('parody'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('note_tweet'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/lists',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'list.read', 'list.write', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Lists'],
      summary: 'Create List',
      description: 'Creates a new List for the authenticated user.',
      operationId: 'createLists',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateListsResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateListsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Lists'],
      summary: 'Get List by ID',
      description: 'Retrieves details of a specific List by its ID.',
      operationId: 'getListsById',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetListsByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'list.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('follower_count'),
                Type.Literal('id'),
                Type.Literal('member_count'),
                Type.Literal('name'),
                Type.Literal('private'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a List object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('owner_id'), { minItems: 1, uniqueItems: true }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/lists/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'list.write', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Lists'],
      summary: 'Update List',
      description:
        'Updates the details of a specific List owned by the authenticated user by its ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/manage-lists/api-reference/put-lists-id',
      },
      operationId: 'updateLists',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateListsResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator('json', toStandardSchemaV1(UpdateListsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.write', 'users.read', 'tweet.read'] },
        { UserToken: [] },
      ],
      tags: ['Lists'],
      summary: 'Delete List',
      description: 'Deletes a specific List owned by the authenticated user by its ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/manage-lists/api-reference/delete-lists-id',
      },
      operationId: 'deleteLists',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteListsResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/followers',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Lists'],
      summary: 'Get List Followers',
      description: 'Retrieves a list of Users who follow a specific List by its ID.',
      operationId: 'getListsFollowers',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetListsFollowersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/members',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Lists'],
      summary: 'Get List Members',
      description: 'Retrieves a list of Users who are members of a specific List by its ID.',
      operationId: 'getListsMembers',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetListsMembersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/lists/:id/members',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Lists'],
      summary: 'Add List Member',
      description: 'Adds a User to a specific List by its ID.',
      operationId: 'addListsMember',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddListsMemberResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator('json', toStandardSchemaV1(AddListsMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Lists'],
      summary: 'Remove List Member',
      description: 'Removes a User from a List by their ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-members/api-reference/delete-lists-id-members-user_id',
      },
      operationId: 'removeListsMemberByUserId',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoveListsMemberByUserIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: ListIdSchema, user_id: UserIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/tweets',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'list.read', 'tweet.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Lists'],
      summary: 'Get List Posts',
      description: 'Retrieves a list of Posts associated with a specific List by its ID.',
      operationId: 'getListsPosts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetListsPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read'] }, { UserToken: [] }, { BearerToken: [] }],
      tags: ['Media'],
      summary: 'Get Media by Media Keys',
      description: 'Retrieves details of Media files by their media keys.',
      operationId: 'getMediaByMediaKeys',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetMediaByMediaKeysResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          media_keys: Type.Array(Type.String({ pattern: '^([0-9]+)_([0-9]+)$' }), {
            minItems: 1,
            maxItems: 100,
          }),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/amplify/posts',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.library.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Add Post to Amplify Programs',
      description:
        "Publishes one of the authenticated user's video posts into one or more active Amplify pre-roll programs the user is enrolled in as a publisher.",
      operationId: 'addPostToAmplifyPrograms',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddPostToAmplifyProgramsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AddPostToAmplifyProgramsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/amplify/programs',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.library.read'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Get Amplify Programs',
      description:
        'Returns the Amplify pre-roll programs the authenticated user is enrolled in as a publisher.',
      operationId: 'getAmplifyPrograms',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAmplifyProgramsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/amplify/programs/:program_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.library.read'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Get Amplify Program',
      description:
        'Returns one Amplify pre-roll program the authenticated user is enrolled in as a publisher. A program the user is not enrolled in is reported as not found.',
      operationId: 'getAmplifyProgram',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAmplifyProgramResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ program_id: Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/amplify/programs/:program_id/posts',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.library.read'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Get Amplify Program Posts',
      description:
        'Returns the posts published into an Amplify pre-roll program the authenticated user is enrolled in as a publisher.',
      operationId: 'getAmplifyProgramPosts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAmplifyProgramPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ program_id: Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/analytics',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Get Media Analytics',
      description: 'Retrieves analytics data for media.',
      operationId: 'getMediaAnalytics',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetMediaAnalyticsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          media_keys: Type.Array(Type.String({ pattern: '^([0-9]+)_([0-9]+)$' }), {
            minItems: 1,
            maxItems: 100,
          }),
          start_time: Type.String({ format: 'date-time' }),
          end_time: Type.String({ format: 'date-time' }),
          granularity: Type.Optional(
            Type.Union([Type.Literal('hourly'), Type.Literal('daily'), Type.Literal('total')], {
              default: 'daily',
            }),
          ),
          'media_analytics.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('cta_url_clicks'),
                Type.Literal('cta_watch_clicks'),
                Type.Literal('media_key'),
                Type.Literal('play_from_tap'),
                Type.Literal('playback25'),
                Type.Literal('playback50'),
                Type.Literal('playback75'),
                Type.Literal('playback_complete'),
                Type.Literal('playback_start'),
                Type.Literal('timestamp'),
                Type.Literal('timestamped_metrics'),
                Type.Literal('video_views'),
                Type.Literal('watch_time_ms'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a MediaAnalytics object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/library',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.library.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Add Media to Library',
      description:
        "Adds previously uploaded media to the authenticated user's Media Library with its library metadata. The user must own the media. Geo restrictions, content expiry, the preview image and the audience policy are set with the Media metadata endpoint.",
      operationId: 'addMediaToLibrary',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddMediaToLibraryResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AddMediaToLibraryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/library/categories',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.library.read'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Get Media Library Categories',
      description:
        'Returns the video categories a publisher can assign to a media library item and the advertiser categories whose ads can be blocked from running against it.',
      operationId: 'getMediaLibraryCategories',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetMediaLibraryCategoriesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lang: Type.Optional(Type.String({ pattern: '^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/media/library/:media_key',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.library.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Update Media Library Item',
      description:
        "Updates the library metadata of an item in the authenticated user's Media Library. Only the fields sent are changed; the others keep their values. Geo restrictions, content expiry, the preview image and the audience policy are set with the Media metadata endpoint.",
      operationId: 'updateMediaInLibrary',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateMediaInLibraryResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ media_key: Type.String({ pattern: '^[0-9]+_[0-9]+$' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateMediaInLibraryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/media/library/:media_key',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.library.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Remove Media Library Item',
      description:
        "Removes an item from the authenticated user's Media Library. Posts scheduled through the API that have not yet been published and still use the media are cancelled. Published posts and the underlying media are not affected.",
      operationId: 'removeMediaFromLibrary',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoveMediaFromLibraryResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ media_key: Type.String({ pattern: '^[0-9]+_[0-9]+$' }) })),
    ),
    validator('json', toStandardSchemaV1(RemoveMediaFromLibraryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/metadata',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Create Media Metadata',
      description: 'Creates metadata for a Media file.',
      externalDocs: { url: 'https://docs.x.com/x-api/media/media-metadata-create#metadata-create' },
      operationId: 'createMediaMetadata',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateMediaMetadataResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateMediaMetadataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/subtitles',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Create Media Subtitles',
      description: 'Creates subtitles for a specific Media file.',
      externalDocs: { url: 'https://docs.x.com/x-api/media/media-subtitles-create' },
      operationId: 'createMediaSubtitles',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateMediaSubtitlesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateMediaSubtitlesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/media/subtitles',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Delete Media Subtitles',
      description: 'Deletes subtitles for a specific Media file.',
      externalDocs: { url: 'https://docs.x.com/x-api/media/media-subtitles-delete' },
      operationId: 'deleteMediaSubtitles',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteMediaSubtitlesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(DeleteMediaSubtitlesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/upload',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Get Media Upload Status',
      description:
        "Returns how far X has processed an uploaded media file, in processing_info.state: pending, in_progress, succeeded or failed. Call it after Finalize Media Upload returns processing_info, waiting check_after_secs between calls, until the state is succeeded. A failed state means the media can't be used.",
      externalDocs: {
        url: 'https://docs.x.com/x-api/media/media-upload-status#media-upload-status',
      },
      operationId: 'getMediaUploadStatus',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetMediaUploadStatusResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ media_id: MediaIdSchema, command: Type.Optional(Type.Literal('STATUS')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Upload Media',
      description:
        'Uploads a media file in one request and returns its id. Send the file base64-encoded in media (raw bytes in multipart bodies). For a Post, set media_category to tweet_image (JPG, PNG, GIF or WEBP, up to 5 MB) or tweet_gif, then pass the returned id in media.media_ids on Create or Edit Post. DM media uses dm_image or dm_gif. For video, use Initialize Media Upload.',
      externalDocs: { url: 'https://docs.x.com/x-api/media/media-upload' },
      operationId: 'mediaUpload',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MediaUploadResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(MediaUploadRequestSchema)),
    validator('form', toStandardSchemaV1(MediaUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/initialize',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Initialize Media Upload',
      description:
        "Starts a chunked media upload and returns its id. Use it for video and for other files too large for one request. For a video on a Post, set media_category to tweet_video, media_type to the file's type (for example video/mp4) and total_bytes to the file's size. Send the file with Append Media Upload, call Finalize Media Upload, then pass the id in media.media_ids on Create or Edit Post.",
      externalDocs: { url: 'https://docs.x.com/x-api/media/media-upload' },
      operationId: 'initializeMediaUpload',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InitializeMediaUploadResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(InitializeMediaUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/:id/append',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Append Media Upload',
      description:
        'Appends one segment of the file to a chunked upload. Send the segment base64-encoded in media (raw bytes in multipart bodies) and its position in the file in segment_index, counting from 0. A segment can be up to 8 MB; in a JSON body keep it to 4 MB or less, because base64 adds a third. After the last segment, call Finalize Media Upload.',
      operationId: 'appendMediaUpload',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppendMediaUploadResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator('json', toStandardSchemaV1(AppendMediaUploadRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            media: Type.Union([Type.String(), Type.String()], {
              description:
                'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
            }),
            segment_index: Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9999,
                () => 'must be <= 9999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/:id/finalize',
    describeRoute({
      security: [{ OAuth2UserToken: ['media.write'] }, { UserToken: [] }],
      tags: ['Media'],
      summary: 'Finalize Media Upload',
      description:
        'Completes a chunked upload once every segment is appended. For video the result carries processing_info: the media can go on a Post only when its state is succeeded, so call Get Media Upload Status until it is. A result without processing_info is ready to use.',
      externalDocs: { url: 'https://docs.x.com/x-api/media/media-upload' },
      operationId: 'finalizeMediaUpload',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FinalizeMediaUploadResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/:media_key',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read'] }, { UserToken: [] }, { BearerToken: [] }],
      tags: ['Media'],
      summary: 'Get Media by Media Key',
      description: 'Retrieves details of a specific Media file by its media key.',
      operationId: 'getMediaByMediaKey',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetMediaByMediaKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ media_key: Type.String({ pattern: '^([0-9]+)_([0-9]+)$' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/news/search',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['News'],
      summary: 'Search News',
      description: 'Retrieves a list of News stories matching the specified search query.',
      operationId: 'searchNews',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchNewsResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({ minLength: 1, maxLength: 2048 }),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_age_hours: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '168' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 720,
                () => 'must be <= 720',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'news.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('category'),
                Type.Literal('cluster_posts_results'),
                Type.Literal('contexts'),
                Type.Literal('contexts'),
                Type.Literal('contexts'),
                Type.Literal('contexts'),
                Type.Literal('disclaimer'),
                Type.Literal('hook'),
                Type.Literal('id'),
                Type.Literal('keywords'),
                Type.Literal('name'),
                Type.Literal('summary'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a News object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/news/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['News'],
      summary: 'Get News Stories by ID',
      description: 'Retrieves news story by its ID.',
      externalDocs: { url: 'https://docs.x.com/x-api/news/introduction' },
      operationId: 'getNews',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetNewsResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'news.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('category'),
                Type.Literal('cluster_posts_results'),
                Type.Literal('contexts'),
                Type.Literal('contexts'),
                Type.Literal('contexts'),
                Type.Literal('contexts'),
                Type.Literal('disclaimer'),
                Type.Literal('hook'),
                Type.Literal('id'),
                Type.Literal('keywords'),
                Type.Literal('name'),
                Type.Literal('summary'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a News object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/notes',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.write'] }, { UserToken: [] }],
      tags: ['Community Notes'],
      summary: 'Create a Community Note',
      description:
        'Creates a Community Note on a Post. With test_mode set to true, the note is only for testing and is not publicly visible.',
      operationId: 'createCommunityNotes',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateCommunityNotesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateCommunityNotesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/notes/evaluate',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.write'] }, { UserToken: [] }],
      tags: ['Community Notes'],
      summary: 'Evaluate a Community Note',
      description:
        'Evaluates the text of a proposed Community Note on a Post and returns its claim-opinion score.',
      operationId: 'evaluateCommunityNotes',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EvaluateCommunityNotesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(EvaluateCommunityNotesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/notes/search/notes_written',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read'] }, { UserToken: [] }],
      tags: ['Community Notes'],
      summary: 'Search for Community Notes Written',
      description: 'Retrieves the Community Notes written by the authenticated user.',
      operationId: 'searchCommunityNotesWritten',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchCommunityNotesWrittenResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          test_mode: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'note.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('id'),
                Type.Literal('info'),
                Type.Literal('scoring_status'),
                Type.Literal('status'),
                Type.Literal('test_result'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Note object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/notes/search/posts_eligible_for_notes',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read'] }, { UserToken: [] }],
      tags: ['Community Notes'],
      summary: 'Search for Posts Eligible for Community Notes',
      description: 'Retrieves Posts that are eligible for Community Notes.',
      operationId: 'searchEligiblePosts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchEligiblePostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          test_mode: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          post_selection: Type.Optional(Type.String()),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/notes/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.write'] }, { UserToken: [] }],
      tags: ['Community Notes'],
      summary: 'Delete a Community Note',
      description: 'Deletes a community note.',
      externalDocs: { url: 'https://communitynotes.x.com/guide/api/overview' },
      operationId: 'deleteCommunityNotes',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteCommunityNotesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: NoteIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/openapi.json',
    describeRoute({
      tags: ['General'],
      summary: 'Get OpenAPI Spec',
      description:
        'Retrieves the full OpenAPI Specification in JSON format. (See https://github.com/OAI/OpenAPI-Specification/blob/master/README.md)',
      operationId: 'getOpenApiSpec',
      responses: {
        '200': {
          description: 'The request was successful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/posts/drafts',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.write', 'users.read', 'tweet.read'] },
        { UserToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Get Post Drafts',
      description:
        "Returns the authenticated user's Post drafts, newest first, in the fields of the Create or Edit Post body. thread holds the Posts after the first. A draft with unsupported_content is not listed in full: do not publish it from this list or delete it unless the user asks. Needs the tweet.write scope.",
      operationId: 'getPostDrafts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPostDraftsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/posts/drafts',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Create Post Draft',
      description:
        "Saves a Post draft to the authenticated user's X account without publishing it. Takes the body of Create or Edit Post, of which a draft stores text, media with tagged users, a reply and the AI and paid partnership disclosures. Any other field that is set is a 400 that names it.",
      operationId: 'createPostDraft',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreatePostDraftResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreatePostDraftRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/posts/drafts/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'tweet.write'] },
        { UserToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Delete Post Draft',
      description:
        "Deletes one of the authenticated user's Post drafts by its ID. The whole draft is deleted, including any part Get Post Drafts does not list, and cannot be restored. An ID that is not one of the user's drafts also returns deleted: true.",
      operationId: 'deletePostDraft',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeletePostDraftResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/region',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Get the Ingest Region',
      description:
        'Returns the ingest region nearest the server handling the request. Pass it as `region` when creating a stream source to ingest there.',
      operationId: 'getRegion',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetRegionResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/sources',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'List Stream Sources',
      description:
        "Returns the authenticated user's RTMP/RTMPS stream sources. A source's `id` is the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Stream keys are not included; read one with GET /2/sources/:id/stream_key.",
      operationId: 'listSources',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListSourcesResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/sources',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Create a Stream Source',
      description:
        'Creates a persistent RTMP/RTMPS ingest point for the authenticated user. Push an encoder to `rtmps_url` with the returned `stream_key`. This is the only response that includes the stream key; read it later with GET /2/sources/:id/stream_key.',
      operationId: 'createSource',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/sources/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Get a Stream Source',
      description:
        "Returns one of the authenticated user's stream sources. Poll it after starting an encoder and wait for `is_stream_active` before going live. The stream key is not included; read it with GET /2/sources/:id/stream_key.",
      operationId: 'getSource',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetSourceResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/sources/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Rename a Stream Source',
      description: "Renames one of the authenticated user's stream sources.",
      operationId: 'updateSource',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/sources/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Delete a Stream Source',
      description: "Deletes one of the authenticated user's stream sources.",
      operationId: 'deleteSource',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/sources/:id/stream_key',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: "Get a Stream Source's Stream Key",
      description:
        "Returns the stream key of one of the authenticated user's stream sources. The stream key is a credential: anyone with it can stream to the source, so keep it out of logs, URLs and client-side code.",
      operationId: 'getSourceStreamKey',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSourceStreamKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'space.read'] },
        { BearerToken: [] },
      ],
      tags: ['Spaces'],
      summary: 'Get Spaces by IDs',
      description: 'Retrieves details of multiple Spaces by their IDs.',
      operationId: 'getSpacesByIds',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSpacesByIdsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }), {
            minItems: 1,
            maxItems: 100,
          }),
          'space.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('ended_at'),
                Type.Literal('id'),
                Type.Literal('is_ticketed'),
                Type.Literal('lang'),
                Type.Literal('participant_count'),
                Type.Literal('scheduled_start'),
                Type.Literal('started_at'),
                Type.Literal('state'),
                Type.Literal('subscriber_count'),
                Type.Literal('title'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Space object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('creator_id'),
                Type.Literal('host_ids'),
                Type.Literal('invited_user_ids'),
                Type.Literal('speaker_ids'),
                Type.Literal('topic_ids'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'topic.fields': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Topic object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/by/creator_ids',
    describeRoute({
      security: [
        { OAuth2UserToken: ['space.read', 'users.read', 'tweet.read'] },
        { BearerToken: [] },
      ],
      tags: ['Spaces'],
      summary: 'Get Spaces by Creator IDs',
      description: 'Retrieves details of Spaces created by specified User IDs.',
      operationId: 'getSpacesByCreatorIds',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSpacesByCreatorIdsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          user_ids: Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
            minItems: 1,
            maxItems: 100,
          }),
          'space.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('ended_at'),
                Type.Literal('id'),
                Type.Literal('is_ticketed'),
                Type.Literal('lang'),
                Type.Literal('participant_count'),
                Type.Literal('scheduled_start'),
                Type.Literal('started_at'),
                Type.Literal('state'),
                Type.Literal('subscriber_count'),
                Type.Literal('title'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Space object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('creator_id'),
                Type.Literal('host_ids'),
                Type.Literal('invited_user_ids'),
                Type.Literal('speaker_ids'),
                Type.Literal('topic_ids'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'topic.fields': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Topic object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/search',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'space.read'] },
        { BearerToken: [] },
      ],
      tags: ['Spaces'],
      summary: 'Search Spaces',
      description: 'Retrieves a list of Spaces matching the specified search query.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/spaces/search/api-reference/get-spaces-search',
      },
      operationId: 'searchSpaces',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchSpacesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({ minLength: 1, maxLength: 2048 }),
          state: Type.Optional(
            Type.Union([Type.Literal('live'), Type.Literal('scheduled'), Type.Literal('all')], {
              default: 'all',
            }),
          ),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'space.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('ended_at'),
                Type.Literal('id'),
                Type.Literal('is_ticketed'),
                Type.Literal('lang'),
                Type.Literal('participant_count'),
                Type.Literal('scheduled_start'),
                Type.Literal('started_at'),
                Type.Literal('state'),
                Type.Literal('subscriber_count'),
                Type.Literal('title'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Space object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('creator_id'),
                Type.Literal('host_ids'),
                Type.Literal('invited_user_ids'),
                Type.Literal('speaker_ids'),
                Type.Literal('topic_ids'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'topic.fields': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Topic object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'space.read', 'users.read'] },
        { BearerToken: [] },
      ],
      tags: ['Spaces'],
      summary: 'Get Space by ID',
      description: 'Retrieves details of a specific Space by its ID.',
      operationId: 'getSpacesById',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSpacesByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'space.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('ended_at'),
                Type.Literal('id'),
                Type.Literal('is_ticketed'),
                Type.Literal('lang'),
                Type.Literal('participant_count'),
                Type.Literal('scheduled_start'),
                Type.Literal('started_at'),
                Type.Literal('state'),
                Type.Literal('subscriber_count'),
                Type.Literal('title'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Space object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('creator_id'),
                Type.Literal('host_ids'),
                Type.Literal('invited_user_ids'),
                Type.Literal('speaker_ids'),
                Type.Literal('topic_ids'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'topic.fields': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Topic object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/buyers',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'space.read'] }],
      tags: ['Spaces'],
      summary: 'Get Space Ticket Buyers',
      description: 'Retrieves a list of Users who purchased tickets to a specific Space by its ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/spaces/lookup/api-reference/get-spaces-id-buyers',
      },
      operationId: 'getSpacesBuyers',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSpacesBuyersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16 })),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/tweets',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'space.read', 'users.read'] },
        { BearerToken: [] },
      ],
      tags: ['Spaces'],
      summary: 'Get Space Posts',
      description: 'Retrieves a list of Posts shared in a specific Space by its ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/spaces/lookup/api-reference/get-spaces-id-tweets',
      },
      operationId: 'getSpacesPosts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSpacesPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/trends/by/woeid/:woeid',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { BearerToken: [] }],
      tags: ['Trends'],
      summary: 'Get Trends by WOEID',
      description:
        'Retrieves trending topics for a specific location identified by its WOEID. `meta.location` describes that location: its `woeid` and `name`, and when they are known its `country`, `country_code`, `place_type` (`town`, `country` or `supername`) and `parent_id`, the WOEID of the place that contains it.',
      operationId: 'getTrendsByWoeid',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTrendsByWoeidResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          woeid: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_trends: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'trend.fields': Type.Optional(
            Type.Array(Type.Union([Type.Literal('trend_name'), Type.Literal('tweet_count')]), {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Trend object.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/trends/locations',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { BearerToken: [] }],
      tags: ['Trends'],
      summary: 'Get Trend Locations',
      description:
        'Retrieves every location that has trends. Each location has a WOEID to pass to `GET /2/trends/by/woeid/{woeid}`. The list is short and is returned whole, so the route takes no paging parameters.',
      operationId: 'getTrendsLocations',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTrendsLocationsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'trend_location.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('name'),
                Type.Literal('parent_id'),
                Type.Literal('place_type'),
                Type.Literal('woeid'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a TrendLocation object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Get Posts by IDs',
      description: 'Retrieves details of multiple Posts by their IDs.',
      operationId: 'getPostsByIds',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPostsByIdsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(PostIdSchema, { minItems: 1, maxItems: 100 }),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'tweet.write'] },
        { UserToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Create or Edit Post',
      description:
        "Creates a new Post for the authenticated user, or edits an existing Post when edit_options are provided. Media in media.media_ids is attached in the order given; get the ids by uploading each image with Upload Media, or a video with Initialize Media Upload. Supports paid partnership disclosure via the paid_partnership field. To share a clip of another Post's video, set clip to that Post's id and a range of 5 to 60 seconds.",
      operationId: 'createPosts',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreatePostsResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreatePostsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/analytics',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Posts'],
      summary: 'Get Post Analytics',
      description: 'Retrieves analytics data for specified Posts within a defined time range.',
      operationId: 'getPostsAnalytics',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPostsAnalyticsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(AnalyticsIdSchema, { minItems: 1, maxItems: 100 }),
          start_time: Type.String({ format: 'date-time' }),
          end_time: Type.String({ format: 'date-time' }),
          granularity: Type.Optional(
            Type.Union(
              [
                Type.Literal('hourly'),
                Type.Literal('weekly'),
                Type.Literal('daily'),
                Type.Literal('total'),
              ],
              { default: 'total' },
            ),
          ),
          'analytics.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('app_install_attempts'),
                Type.Literal('app_opens'),
                Type.Literal('bookmarks'),
                Type.Literal('detail_expands'),
                Type.Literal('email_tweet'),
                Type.Literal('engagements'),
                Type.Literal('follows'),
                Type.Literal('hashtag_clicks'),
                Type.Literal('id'),
                Type.Literal('impressions'),
                Type.Literal('likes'),
                Type.Literal('media_views'),
                Type.Literal('permalink_clicks'),
                Type.Literal('quote_tweets'),
                Type.Literal('replies'),
                Type.Literal('retweets'),
                Type.Literal('shares'),
                Type.Literal('timestamp'),
                Type.Literal('timestamped_metrics'),
                Type.Literal('unfollows'),
                Type.Literal('unlikes'),
                Type.Literal('url_clicks'),
                Type.Literal('user_profile_clicks'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Analytics object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/compliance/stream',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream Posts Compliance Data',
      description: 'Streams all compliance data related to Posts.',
      operationId: 'streamPostsCompliance',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamPostsComplianceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/all',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Posts'],
      summary: 'Get Count of All Posts',
      description:
        'Retrieves the count of Posts matching a search query from the full archive.\n\nAt most one of `pagination_token`, `next_token` may be provided.',
      operationId: 'getPostsCountsAll',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPostsCountsAllResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({ minLength: 1, maxLength: 4096 }),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          next_token: Type.Optional(Type.String({ minLength: 1 })),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          granularity: Type.Optional(
            Type.Union([Type.Literal('minute'), Type.Literal('hour'), Type.Literal('day')], {
              default: 'hour',
            }),
          ),
          'search_count.fields': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/recent',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { BearerToken: [] }],
      tags: ['Posts'],
      summary: 'Get Count of Recent Posts',
      description:
        'Retrieves the count of Posts from the last 7 days matching a search query.\n\nAt most one of `pagination_token`, `next_token` may be provided.',
      operationId: 'getPostsCountsRecent',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPostsCountsRecentResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({ minLength: 1, maxLength: 4096 }),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          next_token: Type.Optional(Type.String({ minLength: 1 })),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          granularity: Type.Optional(
            Type.Union([Type.Literal('minute'), Type.Literal('hour'), Type.Literal('day')], {
              default: 'hour',
            }),
          ),
          'search_count.fields': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream All Posts',
      description: 'Streams all public Posts in real-time.',
      operationId: 'streamPostsFirehose',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamPostsFirehoseResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('note_tweet'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('entities.note.mentions.username'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.attachments.media_keys'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('most_recent_tweet_id'),
                Type.Literal('name'),
                Type.Literal('parody'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          partition: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/en',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream English Posts',
      description: 'Streams all public English-language Posts in real-time.',
      operationId: 'streamPostsFirehoseEn',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamPostsFirehoseEnResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('note_tweet'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('entities.note.mentions.username'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.attachments.media_keys'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('most_recent_tweet_id'),
                Type.Literal('name'),
                Type.Literal('parody'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          partition: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 8,
              () => 'must be <= 8',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/ja',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream Japanese Posts',
      description: 'Streams all public Japanese-language Posts in real-time.',
      operationId: 'streamPostsFirehoseJa',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamPostsFirehoseJaResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('note_tweet'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('entities.note.mentions.username'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.attachments.media_keys'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('most_recent_tweet_id'),
                Type.Literal('name'),
                Type.Literal('parody'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          partition: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2,
              () => 'must be <= 2',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/ko',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream Korean Posts',
      description: 'Streams all public Korean-language Posts in real-time.',
      operationId: 'streamPostsFirehoseKo',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamPostsFirehoseKoResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('note_tweet'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('entities.note.mentions.username'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.attachments.media_keys'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('most_recent_tweet_id'),
                Type.Literal('name'),
                Type.Literal('parody'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          partition: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2,
              () => 'must be <= 2',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/pt',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream Portuguese Posts',
      description: 'Streams all public Portuguese-language Posts in real-time.',
      operationId: 'streamPostsFirehosePt',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamPostsFirehosePtResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('note_tweet'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('entities.note.mentions.username'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.attachments.media_keys'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('most_recent_tweet_id'),
                Type.Literal('name'),
                Type.Literal('parody'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          partition: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2,
              () => 'must be <= 2',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/label/stream',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream Post Labels',
      description: 'Streams all labeling events applied to Posts.',
      operationId: 'streamLabelsCompliance',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamLabelsComplianceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample/stream',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream Sampled Posts',
      description: 'Streams a 1% sample of public Posts in real-time.',
      externalDocs: { url: 'https://docs.x.com/x-api/posts/volume-streams/introduction' },
      operationId: 'streamPostsSample',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamPostsSampleResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('note_tweet'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('entities.note.mentions.username'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.attachments.media_keys'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('most_recent_tweet_id'),
                Type.Literal('name'),
                Type.Literal('parody'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample10/stream',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream 10% Sampled Posts',
      description: 'Streams a 10% sample of public Posts in real-time.',
      operationId: 'streamPostsSample10',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamPostsSample10ResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('note_tweet'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('entities.note.mentions.username'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.attachments.media_keys'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('most_recent_tweet_id'),
                Type.Literal('name'),
                Type.Literal('parody'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          partition: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2,
              () => 'must be <= 2',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/all',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Search All Posts',
      description:
        'Retrieves Posts from the full archive matching a search query.\n\nAt most one of `start_time`, `since_id` may be provided. At most one of `end_time`, `until_id` may be provided. At most one of `pagination_token`, `next_token` may be provided.',
      operationId: 'searchPostsAll',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchPostsAllResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({ minLength: 1, maxLength: 4096 }),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_token: Type.Optional(Type.String({ minLength: 1 })),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('recency'), Type.Literal('relevancy')]),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/recent',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Search Recent Posts',
      description:
        'Retrieves Posts from the last 7 days matching a search query.\n\nAt most one of `start_time`, `since_id` may be provided. At most one of `end_time`, `until_id` may be provided. At most one of `pagination_token`, `next_token` may be provided.',
      operationId: 'searchPostsRecent',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchPostsRecentResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({ minLength: 1, maxLength: 4096 }),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_token: Type.Optional(Type.String({ minLength: 1 })),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('recency'), Type.Literal('relevancy')]),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream Filtered Posts',
      description: 'Streams Posts in real-time matching the active rule set.',
      externalDocs: { url: 'https://docs.x.com/x-api/posts/filtered-stream/introduction' },
      operationId: 'streamPosts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StreamPostsResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('note_tweet'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('entities.note.mentions.username'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.attachments.media_keys'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('most_recent_tweet_id'),
                Type.Literal('name'),
                Type.Literal('parody'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Get Stream Rules',
      description:
        'Returns the active filtered-stream rules for the authenticated app. Provide `ids` to fetch specific rules; omit it to list all rules.',
      externalDocs: { url: 'https://docs.x.com/x-api/posts/rules-lookup' },
      operationId: 'getRules',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetRulesResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Optional(
            Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), { maxItems: 1000 }),
          ),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16, maxLength: 16 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets/search/stream/rules',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Update Stream Rules',
      description:
        'Adds or deletes rules from the active rule set for the filtered stream. Exactly one of `add`, `delete`, or `?delete_all=true` must be specified. Use `?dry_run=true` to validate without committing.',
      externalDocs: {
        url: 'https://docs.x.com/x-api/posts/filtered-stream/integrate/add-or-delete-rules',
      },
      operationId: 'updateRules',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateRulesResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dry_run: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          delete_all: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateRulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules/counts',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Get Stream Rule Counts',
      description: 'Retrieves the count of rules in the active rule set for the filtered stream.',
      operationId: 'getRuleCounts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetRuleCountsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ 'rules_count.fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/webhooks',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Webhooks'],
      summary: 'Get Stream Links',
      description: 'Get a list of webhook links associated with a filtered stream ruleset.',
      externalDocs: { url: 'https://docs.x.com/x-api/webhooks/introduction' },
      operationId: 'getWebhooksStreamLinks',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetWebhooksStreamLinksResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets/search/webhooks/:webhook_id',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Webhooks'],
      summary: 'Create Stream Link',
      description: 'Creates a link to deliver FilteredStream events to the given webhook.',
      externalDocs: { url: 'https://docs.x.com/x-api/webhooks/introduction' },
      operationId: 'createWebhooksStreamLink',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateWebhooksStreamLinkResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhook_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/tweets/search/webhooks/:webhook_id',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Webhooks'],
      summary: 'Delete Stream Link',
      description: 'Deletes the link delivering FilteredStream events to the given webhook.',
      externalDocs: { url: 'https://docs.x.com/x-api/webhooks/introduction' },
      operationId: 'deleteWebhooksStreamLink',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteWebhooksStreamLinkResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhook_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Get Post by ID',
      description: 'Retrieves details of a specific Post by its ID.',
      operationId: 'getPostsById',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPostsByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: PostIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/tweets/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read', 'tweet.write'] },
        { UserToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Delete Post',
      description: 'Deletes a specific Post by its ID, if owned by the authenticated user.',
      operationId: 'deletePosts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeletePostsResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: PostIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/liking_users',
    describeRoute({
      security: [{ OAuth2UserToken: ['like.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Posts'],
      summary: 'Get Liking Users',
      description: 'Retrieves a list of Users who liked a specific Post by its ID.',
      operationId: 'getPostsLikingUsers',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPostsLikingUsersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: PostIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/quote_tweets',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Get Quoted Posts',
      description: 'Retrieves a list of Posts that quote a specific Post by its ID.',
      operationId: 'getPostsQuotedPosts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPostsQuotedPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: PostIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          exclude: Type.Optional(
            Type.Array(Type.Union([Type.Literal('replies'), Type.Literal('retweets')]), {
              minItems: 1,
              uniqueItems: true,
            }),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweeted_by',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Get Reposted By',
      description: 'Retrieves a list of Users who reposted a specific Post by its ID.',
      operationId: 'getPostsRepostedBy',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPostsRepostedByResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: PostIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweets',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Get Reposts',
      description: 'Retrieves a list of Posts that repost a specific Post by its ID.',
      operationId: 'getPostsReposts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPostsRepostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: PostIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/tweets/:tweet_id/hidden',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read', 'tweet.moderate.write'] },
        { UserToken: [] },
      ],
      tags: ['Posts'],
      summary: 'Hide Reply',
      description: 'Hides or unhides a reply to a conversation owned by the authenticated user.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/hide-replies/api-reference/put-tweets-id-hidden',
      },
      operationId: 'hidePostsReply',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HidePostsReplyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tweet_id: PostIdSchema }))),
    validator('json', toStandardSchemaV1(HidePostsReplyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/usage/credits',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { BearerToken: [] }],
      tags: ['Usage'],
      summary: 'Get Usage Credits',
      description:
        "Returns the payer's developer-platform credit balance in USD. total_balance is max(0, prepaid_balance + free_balance); prepaid_balance may be negative.",
      operationId: 'getUsageCredits',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsageCreditsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/usage/tweets',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Usage'],
      summary: 'Get Usage',
      description: 'Retrieves usage statistics for Posts over a specified number of days.',
      operationId: 'getUsage',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetUsageResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          days: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '7' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 90,
                () => 'must be <= 90',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'usage.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('cap_reset_day'),
                Type.Literal('daily_client_app_usage'),
                Type.Literal('daily_project_usage'),
                Type.Literal('project_cap'),
                Type.Literal('project_id'),
                Type.Literal('project_usage'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Usage object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Users by IDs',
      description: 'Retrieves details of multiple Users by their IDs.',
      operationId: 'getUsersByIds',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersByIdsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(UserIdSchema, { minItems: 1, maxItems: 100 }),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Users by Usernames',
      description: 'Retrieves details of multiple Users by their usernames.',
      operationId: 'getUsersByUsernames',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersByUsernamesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          usernames: Type.Array(Type.String({ pattern: '^[A-Za-z0-9_]{1,15}$' }), {
            minItems: 1,
            maxItems: 100,
          }),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by/username/:username',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get User by Username',
      description: 'Retrieves details of a specific User by their username.',
      operationId: 'getUsersByUsername',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersByUsernameResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ username: Type.String({ pattern: '^[A-Za-z0-9_]{1,15}$' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/compliance/stream',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Stream'],
      summary: 'Stream Users Compliance Data',
      description: 'Streams all compliance data related to Users.',
      operationId: 'streamUsersCompliance',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamUsersComplianceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get My User',
      description: 'Retrieves details of the authenticated user.',
      operationId: 'getUsersMe',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetUsersMeResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me/followers',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'follows.read', 'tweet.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: "Get the Authenticated User's Followers",
      description:
        'Returns the Users who follow the authenticated user. Same results as `GET /2/users/{id}/followers` with your own user ID, without looking it up.',
      operationId: 'getUsersMeFollowers',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersMeFollowersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16 })),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me/following',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'follows.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get the Users the Authenticated User Follows',
      description:
        'Returns the Users the authenticated user follows. Same results as `GET /2/users/{id}/following` with your own user ID, without looking it up.',
      operationId: 'getUsersMeFollowing',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersMeFollowingResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16 })),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/personalized_trends',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Trends'],
      summary: 'Get Personalized Trends',
      description: 'Retrieves personalized trending topics for the authenticated user.',
      operationId: 'getTrendsPersonalizedTrends',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTrendsPersonalizedTrendsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'personalized_trend.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('category'),
                Type.Literal('post_count'),
                Type.Literal('trend_name'),
                Type.Literal('trending_since'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a PersonalizedTrend object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/public_keys',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get Public Keys for Multiple Users',
      description:
        'Returns the public keys that up to 100 users registered for X Chat encryption, looked up by numeric user ID. Each key carries the user_id of the user it belongs to.\n\nEvery key field is returned by default, so public_key.fields can be left out. It takes public_key, signing_public_key, identity_public_key_signature, public_key_version, juicebox_config and user_id.',
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'getUsersPublicKeys',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersPublicKeysResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(PublicKeyIdSchema, { minItems: 1, maxItems: 100 }),
          'public_key.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('identity_public_key_signature'),
                Type.Literal('juicebox_config'),
                Type.Literal('public_key'),
                Type.Literal('public_key_version'),
                Type.Literal('signing_public_key'),
                Type.Literal('user_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a PublicKey object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/reposts_of_me',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'timeline.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get Reposts of Me',
      description: 'Retrieves a list of Posts that repost content from the authenticated user.',
      operationId: 'getUsersRepostsOfMe',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersRepostsOfMeResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/search',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Search Users',
      description: 'Retrieves a list of Users matching a search query.',
      operationId: 'searchUsers',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchUsersResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({ pattern: '^[\\p{L}\\p{M}\\p{N}\\p{Zs}_\'’.@&"-]+$', maxLength: 50 }),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_token: Type.Optional(Type.String({ minLength: 1 })),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get User by ID',
      description: 'Retrieves details of a specific User by their ID.',
      operationId: 'getUsersById',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/affiliates',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Affiliates',
      description:
        'Retrieves a list of Users who are affiliated with a specific organization User by their ID.',
      operationId: 'getUsersAffiliates',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersAffiliatesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/blocking',
    describeRoute({
      security: [
        { OAuth2UserToken: ['block.read', 'users.read', 'tweet.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Blocked Users',
      description: 'Returns the Users that the given User is blocking.',
      operationId: 'getUsersBlocking',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersBlockingResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16 })),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/blocking',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'block.write', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Block User',
      description:
        'Causes the source User to block the target User. A block also removes any follow between the two Users, in both directions, and unblocking does not restore it. Each call blocks one account: block only accounts the authenticated User named or approved, because finding or reviewing accounts is not approval to block them.',
      operationId: 'usersIdBlock',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsersIdBlockResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(UsersIdBlockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks',
    describeRoute({
      security: [
        { OAuth2UserToken: ['bookmark.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Bookmarks',
      description: 'Retrieves a list of Posts bookmarked by the authenticated user.',
      operationId: 'getUsersBookmarks',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersBookmarksResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks',
    describeRoute({
      security: [{ OAuth2UserToken: ['bookmark.write', 'users.read', 'tweet.read'] }],
      tags: ['Users'],
      summary: 'Create Bookmark',
      description:
        "Adds one or more Posts to the authenticated user's Bookmarks. Supply `tweet_id` for a single Post, or `tweet_ids` (at most 25) to bookmark several in one request. Optional `folder_id` applies to every Post in the request. Billing and rate limits still apply per HTTP request.",
      operationId: 'createUsersBookmark',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateUsersBookmarkResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(CreateUsersBookmarkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks/folders',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'bookmark.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get Bookmark Folders',
      description: 'Retrieves a list of Bookmark folders created by the authenticated user.',
      operationId: 'getUsersBookmarkFolders',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersBookmarkFoldersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks/folders',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'bookmark.write'] }],
      tags: ['Users'],
      summary: 'Create Bookmark Folder',
      description: 'Creates a new Bookmark folder for the authenticated user.',
      operationId: 'createUsersBookmarkFolder',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateUsersBookmarkFolderResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(CreateUsersBookmarkFolderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks/folders/:folder_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['bookmark.read', 'users.read', 'tweet.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Bookmarks by Folder ID',
      description:
        'Retrieves Posts in a specific Bookmark folder by its ID for the authenticated user.',
      operationId: 'getUsersBookmarksByFolderId',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersBookmarksByFolderIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: UserIdSchema, folder_id: Type.String({ pattern: '^[0-9]{1,19}$' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'bookmark.write'] }],
      tags: ['Users'],
      summary: 'Delete Bookmark',
      description: "Removes a Post from the authenticated user's Bookmarks by its ID.",
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/bookmarks/api-reference/delete-users-id-bookmarks-tweet_id',
      },
      operationId: 'deleteUsersBookmark',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteUsersBookmarkResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdSchema, tweet_id: PostIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/broadcasts',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: "List a User's Broadcasts",
      description:
        "Returns the authenticated user's broadcasts, 100 per page. `id` must be the authenticated user. Deprecated: use GET /2/broadcasts.",
      operationId: 'listUserBroadcasts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListUserBroadcastsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ pagination_token: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/broadcasts',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: "Create a Broadcast on a User's Source",
      description:
        "Creates a broadcast on one of the authenticated user's sources. `id` must be the authenticated user. The broadcast is `NOT_STARTED` and posts nothing until it is published with PUT /2/users/:id/broadcasts/:broadcast_id/state; one that is never published is deleted after 7 days. When the source already has a running broadcast, that broadcast is returned.",
      operationId: 'createUserBroadcast',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateUserBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(CreateUserBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/broadcasts/:broadcast_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: "Get a User's Broadcast",
      description:
        "Returns one of the authenticated user's broadcasts. `id` must be the authenticated user. Deprecated: use GET /2/broadcasts/:id.",
      operationId: 'getUserBroadcast',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUserBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: UserIdSchema,
          broadcast_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/broadcasts/:broadcast_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: "Delete a User's Broadcast",
      description:
        "Deletes one of the authenticated user's broadcasts. `id` must be the authenticated user. Deprecated: use DELETE /2/broadcasts/:id.",
      operationId: 'deleteUserBroadcast',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteUserBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: UserIdSchema,
          broadcast_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/broadcasts/:broadcast_id/state',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: "Publish or End a User's Broadcast",
      description:
        "Publishes or ends one of the authenticated user's broadcasts. `id` must be the authenticated user. `PUBLISH` takes a broadcast created with POST /2/users/:id/broadcasts live once its source is receiving video, and posts it unless `should_not_tweet` is true. `END` ends the broadcast. Deprecated: use PUT /2/broadcasts/:id/state to end a broadcast.",
      operationId: 'updateUserBroadcastState',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateUserBroadcastStateResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: UserIdSchema,
          broadcast_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateUserBroadcastStateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/dm/block',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Block DMs',
      description:
        'Blocks direct messages to or from a specific User by their ID for the authenticated user.',
      operationId: 'blockUsersDms',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlockUsersDmsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/dm/unblock',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Unblock DMs',
      description:
        'Unblocks direct messages to or from a specific User by their ID for the authenticated user.',
      operationId: 'unblockUsersDms',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnblockUsersDmsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followed_lists',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read', 'list.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Followed Lists',
      description: 'Retrieves a list of Lists followed by a specific User by their ID.',
      operationId: 'getUsersFollowedLists',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersFollowedListsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'list.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('follower_count'),
                Type.Literal('id'),
                Type.Literal('member_count'),
                Type.Literal('name'),
                Type.Literal('private'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a List object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('owner_id'), { minItems: 1, uniqueItems: true }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/followed_lists',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Follow List',
      description: 'Causes the authenticated user to follow a specific List by its ID.',
      operationId: 'followList',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FollowListResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(FollowListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'list.write', 'tweet.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Unfollow List',
      description: 'Causes the authenticated user to unfollow a List by its ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-follows/api-reference/delete-users-id-followed-lists-list_id',
      },
      operationId: 'unfollowList',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnfollowListResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdSchema, list_id: ListIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followers',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'follows.read', 'tweet.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Followers',
      description: 'Retrieves a list of Users who follow a specific User by their ID.',
      operationId: 'getUsersFollowers',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersFollowersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16 })),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/following',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'follows.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Following',
      description: 'Retrieves a list of Users followed by a specific User by their ID.',
      operationId: 'getUsersFollowing',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersFollowingResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16 })),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/following',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read', 'follows.write'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Follow User',
      description: 'Causes the authenticated user to follow a specific User by their ID.',
      operationId: 'followUser',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FollowUserResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(FollowUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/liked_tweets',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'like.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get Liked Posts',
      description: 'Retrieves a list of Posts liked by a specific User by their ID.',
      operationId: 'getUsersLikedPosts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersLikedPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 5,
                  () => 'must be >= 5',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/likes',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'like.write', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Like Post',
      description: 'Causes the authenticated user to like a specific Post by its ID.',
      operationId: 'likePost',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LikePostResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(LikePostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['like.write', 'users.read', 'tweet.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Unlike Post',
      description: 'Causes the authenticated user to unlike a specific Post by its ID.',
      operationId: 'unlikePost',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnlikePostResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdSchema, tweet_id: PostIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/list_memberships',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read', 'list.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get List Memberships',
      description: 'Retrieves a list of Lists that a specific User is a member of by their ID.',
      operationId: 'getUsersListMemberships',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersListMembershipsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'list.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('follower_count'),
                Type.Literal('id'),
                Type.Literal('member_count'),
                Type.Literal('name'),
                Type.Literal('private'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a List object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('owner_id'), { minItems: 1, uniqueItems: true }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/mentions',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Mentions',
      description:
        'Retrieves a list of Posts that mention a specific User by their ID.\n\nWhen both are provided, `start_time` must be earlier than `end_time`. When both are provided, `since_id` must be less than `until_id`.',
      operationId: 'getUsersMentions',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersMentionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 5,
                  () => 'must be >= 5',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/muting',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'mute.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get Muting',
      description: 'Retrieves a list of Users muted by the authenticated user.',
      operationId: 'getUsersMuting',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersMutingResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('affiliation'),
                Type.Literal('most_recent_post_id'),
                Type.Literal('pinned_post_id'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/muting',
    describeRoute({
      security: [
        { OAuth2UserToken: ['mute.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Mute User',
      description: 'Causes the authenticated user to mute a specific User by their ID.',
      operationId: 'muteUser',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MuteUserResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(MuteUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/owned_lists',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.read', 'users.read', 'tweet.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Owned Lists',
      description: 'Retrieves a list of Lists owned by a specific User by their ID.',
      operationId: 'getUsersOwnedLists',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersOwnedListsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String()),
          'list.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('follower_count'),
                Type.Literal('id'),
                Type.Literal('member_count'),
                Type.Literal('name'),
                Type.Literal('private'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a List object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('owner_id'), { minItems: 1, uniqueItems: true }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/pinned_lists',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'list.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get Pinned Lists',
      description: 'Retrieves a list of Lists pinned by the authenticated user.',
      operationId: 'getUsersPinnedLists',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersPinnedListsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'list.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('follower_count'),
                Type.Literal('id'),
                Type.Literal('member_count'),
                Type.Literal('name'),
                Type.Literal('private'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a List object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('owner_id'), { minItems: 1, uniqueItems: true }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/pinned_lists',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Pin List',
      description: 'Causes the authenticated user to pin a specific List by its ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/pinned-lists/api-reference/post-users-id-pinned-lists',
      },
      operationId: 'pinList',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinListResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(PinListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read', 'list.write'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Unpin List',
      description: 'Causes the authenticated user to unpin a List by its ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/pinned-lists/api-reference/delete-users-id-pinned-lists-list_id',
      },
      operationId: 'unpinList',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnpinListResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdSchema, list_id: ListIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/public_keys',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get User Public Keys',
      description:
        "Returns a user's registered public keys for X Chat encryption.\n\nEvery key field is returned by default, so public_key.fields can be left out. It takes public_key, signing_public_key, identity_public_key_signature, public_key_version and juicebox_config.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'getUsersPublicKey',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersPublicKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'public_key.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('identity_public_key_signature'),
                Type.Literal('juicebox_config'),
                Type.Literal('public_key'),
                Type.Literal('public_key_version'),
                Type.Literal('signing_public_key'),
                Type.Literal('user_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a PublicKey object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/public_keys',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Chat'],
      summary: 'Add Public Key',
      description: "Registers a user's public key for X Chat encryption.",
      externalDocs: { url: 'https://developer.x.com/' },
      operationId: 'addUserPublicKey',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddUserPublicKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(AddUserPublicKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/retweets',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'tweet.write'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Repost Post',
      description: 'Causes the authenticated user to repost a specific Post by its ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/retweets/api-reference/post-users-id-retweets',
      },
      operationId: 'repostPost',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RepostPostResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(RepostPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/retweets/:source_tweet_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.write', 'users.read', 'tweet.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Unrepost Post',
      description: 'Causes the authenticated user to unrepost a specific Post by its ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/retweets/api-reference/delete-users-id-retweets-tweet_id',
      },
      operationId: 'unrepostPost',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnrepostPostResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: UserIdSchema,
          source_tweet_id: Type.String({ pattern: '^[0-9]{1,19}$' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/sources',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: "List a User's Stream Sources",
      description:
        "Returns the authenticated user's RTMP/RTMPS stream sources (empty array if none). `id` must be the authenticated user.",
      operationId: 'listUserSources',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListUserSourcesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/sources',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Create a Stream Source for a User',
      description:
        'Creates a persistent RTMP/RTMPS ingest point for the authenticated user. `id` must be the authenticated user.',
      operationId: 'createUserSource',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateUserSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(CreateUserSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/sources/:source_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: "Get a User's Stream Source",
      description:
        "Returns one of the authenticated user's stream sources. `id` must be the authenticated user.",
      operationId: 'getUserSource',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUserSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: UserIdSchema,
          source_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,32}$' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/sources/:source_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: "Rename a User's Stream Source",
      description:
        "Renames one of the authenticated user's stream sources. `id` must be the authenticated user.",
      operationId: 'updateUserSource',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateUserSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: UserIdSchema,
          source_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,32}$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateUserSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/sources/:source_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: "Delete a User's Stream Source",
      description:
        "Deletes one of the authenticated user's stream sources. `id` must be the authenticated user. Success is an empty object.",
      operationId: 'deleteUserSource',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteUserSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: UserIdSchema,
          source_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,32}$' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get Timeline',
      description:
        "Retrieves a reverse chronological list of Posts in the authenticated user's Timeline.\n\nWhen both are provided, `start_time` must be earlier than `end_time`. When both are provided, `since_id` must be less than `until_id`.",
      operationId: 'getUsersTimeline',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersTimelineResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          exclude: Type.Optional(
            Type.Array(Type.Union([Type.Literal('replies'), Type.Literal('retweets')]), {
              uniqueItems: true,
            }),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/tweets',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
        { BearerToken: [] },
      ],
      tags: ['Users'],
      summary: 'Get Posts',
      description:
        'Retrieves a list of Posts authored by a specific User by their ID.\n\nWhen both are provided, `start_time` must be earlier than `end_time`. When both are provided, `since_id` must be less than `until_id`.',
      operationId: 'getUsersPosts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 5,
                  () => 'must be >= 5',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 1 })),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
          exclude: Type.Optional(
            Type.Array(Type.Union([Type.Literal('replies'), Type.Literal('retweets')]), {
              minItems: 1,
              uniqueItems: true,
            }),
          ),
          'post.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article'),
                Type.Literal('article_title'),
                Type.Literal('attachments'),
                Type.Literal('card_uri'),
                Type.Literal('community_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('display_text_range'),
                Type.Literal('edit_controls'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('lang'),
                Type.Literal('matched_media_notes'),
                Type.Literal('media_metadata'),
                Type.Literal('non_public_metrics'),
                Type.Literal('note_post'),
                Type.Literal('note_request_suggestions'),
                Type.Literal('organic_metrics'),
                Type.Literal('paid_partnership'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('reply_settings'),
                Type.Literal('scopes'),
                Type.Literal('source'),
                Type.Literal('suggested_source_links'),
                Type.Literal('suggested_source_links_with_counts'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Post object.',
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('article.cover_media'),
                Type.Literal('article.media_entities'),
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.media_source_tweet'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_post_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_posts'),
                Type.Literal('username'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active_follower_count'),
                Type.Literal('confirmed_email'),
                Type.Literal('connection_status'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('is_identity_verified'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('org_only'),
                Type.Literal('parody'),
                Type.Literal('profile_banner_url'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('receives_your_chat'),
                Type.Literal('receives_your_dm'),
                Type.Literal('subscriber_count'),
                Type.Literal('subscribes_to_you'),
                Type.Literal('subscription'),
                Type.Literal('subscription_type'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_followers_count'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('revenue'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/blocking/:target_user_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['block.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Unblock User',
      description:
        'Causes the source User to unblock the target User. Unblocking does not restore any follow the block removed, so blocking and then unblocking a follower removes them as a follower: do that only for followers the authenticated User approved removing.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/blocks/api-reference/delete-users-user_id-blocking',
      },
      operationId: 'usersIdUnblock',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsersIdUnblockResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/following/:target_user_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read', 'follows.write'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Unfollow User',
      description: 'Causes the authenticated user to unfollow a specific user by their ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/follows/api-reference/delete-users-source_id-following',
      },
      operationId: 'unfollowUser',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnfollowUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/muting/:target_user_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'mute.write', 'users.read'] },
        { UserToken: [] },
      ],
      tags: ['Users'],
      summary: 'Unmute User',
      description: 'Causes the authenticated user to unmute the target user.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/mutes/api-reference/delete-users-user_id-muting',
      },
      operationId: 'unmuteUser',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnmuteUserResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/webhooks',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { UserToken: [] }, { BearerToken: [] }],
      tags: ['Webhooks'],
      summary: 'Get Webhook',
      description: 'Get a list of webhook configs associated with a client app.',
      externalDocs: { url: 'https://docs.x.com/x-api/webhooks/introduction' },
      operationId: 'getWebhooks',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetWebhooksResponseSchema)) },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'webhook_config.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('id'),
                Type.Literal('url'),
                Type.Literal('valid'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a WebhookConfig object.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/webhooks',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { UserToken: [] }, { BearerToken: [] }],
      tags: ['Webhooks'],
      summary: 'Create Webhook',
      description: 'Creates a new webhook configuration.',
      externalDocs: { url: 'https://docs.x.com/x-api/webhooks/introduction' },
      operationId: 'createWebhooks',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateWebhooksResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateWebhooksRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/webhooks/replay',
    describeRoute({
      security: [{ BearerToken: [] }],
      tags: ['Webhooks'],
      summary: 'Create Replay Job for Webhook',
      description:
        'Creates a replay job to retrieve events from up to the past 24 hours for all events delivered or attempted to be delivered to the webhook.',
      externalDocs: { url: 'https://docs.x.com/x-api/webhooks/introduction' },
      operationId: 'createWebhookReplayJob',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateWebhookReplayJobResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateWebhookReplayJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/webhooks/:webhook_id',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { UserToken: [] }, { BearerToken: [] }],
      tags: ['Webhooks'],
      summary: 'Validate Webhook',
      description: 'Triggers a CRC check for a given webhook.',
      externalDocs: { url: 'https://docs.x.com/x-api/webhooks/introduction' },
      operationId: 'validateWebhooks',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ValidateWebhooksResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhook_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/webhooks/:webhook_id',
    describeRoute({
      security: [{ OAuth2UserToken: [] }, { UserToken: [] }, { BearerToken: [] }],
      tags: ['Webhooks'],
      summary: 'Delete Webhook',
      description: 'Deletes an existing webhook configuration.',
      externalDocs: { url: 'https://docs.x.com/x-api/webhooks/introduction' },
      operationId: 'deleteWebhooks',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteWebhooksResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhook_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
