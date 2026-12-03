import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(GetDeveloperAccountResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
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
              schema: resolver(Schema.toStandardSchemaV1(EnsureAccountResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EnsureAccountRequestSchema)),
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
                Schema.toStandardSchemaV1(GetAccountActivitySubscriptionCountResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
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
        { OAuth2UserToken: ['dm.read', 'tweet.read', 'dm.write', 'users.read'] },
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
                Schema.toStandardSchemaV1(ValidateAccountActivitySubscriptionResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: WebhookConfigIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read', 'dm.read'] },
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
              schema: resolver(
                Schema.toStandardSchemaV1(CreateAccountActivitySubscriptionResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: WebhookConfigIdSchema })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateAccountActivitySubscriptionRequestSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(GetAccountActivitySubscriptionsResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: WebhookConfigIdSchema })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteAccountActivitySubscriptionResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(ActivityStreamResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/activity/subscriptions',
    describeRoute({
      security: [
        { OAuth2UserToken: ['like.read', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetActivitySubscriptionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          user_id: Schema.optionalKey(UserIdSchema),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateActivitySubscriptionResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateActivitySubscriptionRequestSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteActivitySubscriptionsByIdsResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateActivitySubscriptionResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscription_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateActivitySubscriptionRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteActivitySubscriptionResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscription_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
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
              schema: resolver(Schema.toStandardSchemaV1(ArticleCreateDraftResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ArticleCreateDraftRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ArticlePublishResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ article_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBotsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateBotResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateBotRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateBotResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateBotRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteBotResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(RotateBotTokenResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RotateBotTokenRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(RevokeBotTokenResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListBroadcastsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/))).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(100),
                ),
              ),
            ),
          ),
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'broadcast.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'available_for_replay',
                    'broadcast_id',
                    'chat_option',
                    'created_at_ms',
                    'end_ms',
                    'height',
                    'id',
                    'image_url',
                    'image_url_medium',
                    'image_url_small',
                    'is_high_latency',
                    'language',
                    'live_category_id',
                    'media_key',
                    'scheduled_end_ms',
                    'scheduled_start_ms',
                    'share_url',
                    'source_id',
                    'start_ms',
                    'state',
                    'title',
                    'total_watched',
                    'total_watching',
                    'tweet_id',
                    'twitter_user_id',
                    'updated_at_ms',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Broadcast object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateBroadcastRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ListLiveCategoriesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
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
        { OAuth2UserToken: ['broadcast.read', 'tweet.read', 'users.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetChatModeratorsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/chat/moderators',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(AddChatModeratorResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AddChatModeratorRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(RemoveChatModeratorResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(GetChatMutedUsersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'broadcast_chat_mute.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('end_at_ms')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a BroadcastChatMute object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('user_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(MuteChatUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MuteChatUserRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(UnmuteChatUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListScheduledBroadcastsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          oldest_start_time: Schema.optionalKey(Schema.String),
          newest_start_time: Schema.optionalKey(Schema.String),
          pagination_token: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateScheduledBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateScheduledBroadcastRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetScheduledBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateScheduledBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateScheduledBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/scheduled/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Delete a Scheduled Broadcast',
      description: 'Deletes a scheduled broadcast by its alphanumeric broadcast id.',
      operationId: 'deleteScheduledBroadcast',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteScheduledBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roll_forward: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/scheduled/:id/live',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GoLiveScheduledBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(GetBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'broadcast.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'available_for_replay',
                    'broadcast_id',
                    'chat_option',
                    'created_at_ms',
                    'end_ms',
                    'height',
                    'id',
                    'image_url',
                    'image_url_medium',
                    'image_url_small',
                    'is_high_latency',
                    'language',
                    'live_category_id',
                    'media_key',
                    'scheduled_end_ms',
                    'scheduled_start_ms',
                    'share_url',
                    'source_id',
                    'start_ms',
                    'state',
                    'title',
                    'total_watched',
                    'total_watching',
                    'tweet_id',
                    'twitter_user_id',
                    'updated_at_ms',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Broadcast object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(GetBroadcastChatResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'broadcast_chat_message.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'author_name',
                    'author_username',
                    'broadcast_id',
                    'created_at_ms',
                    'id',
                    'relay_source',
                    'relay_user',
                    'reply_to',
                    'text',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a BroadcastChatMessage object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('author_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(SendBroadcastChatResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendBroadcastChatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat/mutes',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(MuteBroadcastChatUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MuteBroadcastChatUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/mutes/:user_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(UnmuteBroadcastChatUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/:message_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteBroadcastChatMessageResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          message_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateBroadcastStateResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateBroadcastStateRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateCallRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ListScheduledCallsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          'scheduled_call.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'calendar',
                    'call_id',
                    'description',
                    'end_time',
                    'id',
                    'join_url',
                    'occurrence_start_time',
                    'recurrence',
                    'start_time',
                    'status',
                    'time_zone',
                    'title',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ScheduledCall object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['call_id', 'invitees', 'organizer_id'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'call.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'created_at',
                    'id',
                    'join_policy',
                    'join_url',
                    'participant_count',
                    'title',
                    'viewer_may_join',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Call object.' }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(ScheduleCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ScheduleCallRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetScheduledCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'scheduled_call.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'calendar',
                    'call_id',
                    'description',
                    'end_time',
                    'id',
                    'join_url',
                    'occurrence_start_time',
                    'recurrence',
                    'start_time',
                    'status',
                    'time_zone',
                    'title',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ScheduledCall object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['call_id', 'invitees', 'organizer_id'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'call.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'created_at',
                    'id',
                    'join_policy',
                    'join_url',
                    'participant_count',
                    'title',
                    'viewer_may_join',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Call object.' }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateScheduledCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateScheduledCallRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(CancelScheduledCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(Schema.Literals(['all', 'this', 'this_and_following'])),
          occurrence_start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          notify_invitees: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
              schema: resolver(Schema.toStandardSchemaV1(RespondToScheduledCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RespondToScheduledCallRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'created_at',
                    'id',
                    'join_policy',
                    'join_url',
                    'participant_count',
                    'title',
                    'viewer_may_join',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Call object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('host_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JoinCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(JoinCallRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeaveCallResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetChatConversationsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
          pagination_token: Schema.optionalKey(Schema.String),
          unread_only: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          type: Schema.optionalKey(Schema.Literals(['direct', 'group'])),
          is_archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          is_muted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          participant_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(10),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          participant_query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'chat_conversation.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'admin_settings',
                    'created_at',
                    'group_avatar_url',
                    'group_description',
                    'group_description_key_version',
                    'group_name',
                    'id',
                    'invite',
                    'is_archived',
                    'is_muted',
                    'last_read_event_id',
                    'message_ttl_ms',
                    'newest_event_id',
                    'pending_member_ids',
                    'screen_capture_blocking_enabled',
                    'screen_capture_detection_enabled',
                    'type',
                    'unread',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatConversation object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['admin_ids', 'member_ids', 'participant_ids'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/group',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(CreateChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateChatConversationRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(InitializeChatGroupResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.read', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat_conversation.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'admin_settings',
                    'created_at',
                    'group_avatar_url',
                    'group_description',
                    'group_description_key_version',
                    'group_name',
                    'id',
                    'invite',
                    'is_archived',
                    'is_muted',
                    'last_read_event_id',
                    'message_ttl_ms',
                    'newest_event_id',
                    'pending_member_ids',
                    'screen_capture_blocking_enabled',
                    'screen_capture_detection_enabled',
                    'type',
                    'unread',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatConversation object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['admin_ids', 'member_ids', 'participant_ids'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateChatGroupResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateChatGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteChatConversationLegacyResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteChatConversationLegacyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/admin_requests',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read', 'users.read', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetChatGroupAdminRequestsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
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
              schema: resolver(
                Schema.toStandardSchemaV1(CreateChatGroupAdminRequestResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateChatGroupAdminRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/approve',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(
                Schema.toStandardSchemaV1(ApproveChatGroupAdminRequestResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApproveChatGroupAdminRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/reject',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'users.read', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(
                Schema.toStandardSchemaV1(RejectChatGroupAdminRequestResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RejectChatGroupAdminRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/admin_settings',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateChatGroupAdminSettingsResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateChatGroupAdminSettingsRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AddChatGroupAdminsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddChatGroupAdminsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admins/remove',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(RemoveChatGroupAdminsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RemoveChatGroupAdminsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/archive',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(ArchiveChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ArchiveChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id/archive',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(
                Schema.toStandardSchemaV1(UnarchiveChatConversationLegacyResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UnarchiveChatConversationLegacyRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/events',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetChatConversationEventsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          'chat_message_event.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'conversation_key_version',
                    'conversation_token',
                    'created_at',
                    'encoded_event',
                    'id',
                    'is_trusted',
                    'message_event_signature',
                    'previous_id',
                    'sender_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatMessageEvent object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(EnableChatGroupInviteResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EnableChatGroupInviteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite/disable',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'users.read', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(DisableChatGroupInviteResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DisableChatGroupInviteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/invites/:token',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetChatGroupInviteResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          token: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{10}$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat_group_invite.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'expires_at',
                    'group_avatar_url',
                    'group_name',
                    'invite_url',
                    'join_state',
                    'member_count',
                    'token',
                    'welcome_message',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatGroupInvite object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(CreateChatGroupJoinRequestResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateChatGroupJoinRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests/reject',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(
                Schema.toStandardSchemaV1(RejectChatGroupJoinRequestsResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RejectChatGroupJoinRequestsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/keys',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'users.read', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(AddConversationKeysResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddConversationKeysRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(AddChatGroupMembersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddChatGroupMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members/remove',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(RemoveChatGroupMembersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RemoveChatGroupMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/message_ttl',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'users.read', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateChatConversationMessageTtlResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateChatConversationMessageTtlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/message_ttl/remove',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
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
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteChatConversationMessageTtlResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteChatConversationMessageTtlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(SendChatMessageResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendChatMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages/delete',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteChatMessagesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteChatMessagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/mute',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(MuteChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MuteChatConversationRequestSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(GetChatConversationPinnedMessagesResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagination_token: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          ),
          'chat_pinned_message.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('encoded_event')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a ChatPinnedMessage object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/read',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(MarkChatConversationReadResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MarkChatConversationReadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/screen_capture',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.write'] }, { UserToken: [] }],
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
                Schema.toStandardSchemaV1(UpdateChatConversationScreenCaptureResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateChatConversationScreenCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/typing',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(SendChatTypingIndicatorResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unarchive',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(UnarchiveChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UnarchiveChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unmute',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(UnmuteChatConversationResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UnmuteChatConversationRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(MarkChatConversationUnreadResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(ChatMediaUploadInitializeResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ChatMediaUploadInitializeRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ChatMediaUploadAppendResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ChatMediaUploadAppendRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            conversation_id: Schema.String.annotate({
              description: 'The XChat conversation the upload belongs to.',
            }),
            media: Schema.Union([Schema.instanceOf(File), Schema.String]).annotate({
              description:
                'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
            }),
            media_hash_key: Schema.String.annotate({
              description: 'The media hash key returned by the initialize step.',
            }),
            segment_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(999),
              )
              .annotate({ description: 'The index of this segment in the upload sequence.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['conversation_id', 'media', 'media_hash_key', 'segment_index'].includes(key),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(ChatMediaUploadFinalizeResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChatMediaUploadFinalizeRequestSchema)),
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
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          media_hash_key: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,50}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.read', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetChatMessageRequestsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_type: Schema.Literals(['you_may_know', 'low_quality']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('you_may_know')),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,10}$/)),
          ),
          'chat_message_request.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'conversation_key_events',
                    'encoded_message_create_event',
                    'has_more_events',
                    'message_events',
                    'sender_id',
                    'sender_recently_modified_profile',
                    'social_proof_user_ids',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatMessageRequest object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.read', 'users.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetChatMessageRequestResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat_message_request_detail.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'conversation_key_events',
                    'has_more_events',
                    'message_events',
                    'message_request_state',
                    'participant_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({
              description: 'The fields available for a ChatMessageRequestDetail object.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/message_requests/:id/accept',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(AcceptChatMessageRequestResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/settings',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read', 'dm.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetChatSettingsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat_settings.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'allow_dms_from',
                    'always_allow_dms_from_subscribers',
                    'av_settings',
                    'dm_quality_filter',
                    'dm_receipt_settings',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatSettings object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/settings',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateChatSettingsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateChatSettingsRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SearchCommunitiesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'community.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'access',
                    'created_at',
                    'description',
                    'id',
                    'join_policy',
                    'member_count',
                    'name',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Community object.' }),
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
        { OAuth2UserToken: ['tweet.read', 'users.read', 'list.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetCommunitiesByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: CommunityIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'community.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'access',
                    'created_at',
                    'description',
                    'id',
                    'join_policy',
                    'member_count',
                    'name',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Community object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetComplianceJobsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['tweets', 'users']),
          status: Schema.optionalKey(
            Schema.Literals(['created', 'in_progress', 'failed', 'complete']),
          ),
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateComplianceJobsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateComplianceJobsRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetComplianceJobsByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteComplianceJobsByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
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
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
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
              schema: resolver(
                Schema.toStandardSchemaV1(UploadComplianceJobSubmissionResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetConnectionHistoryResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['active', 'inactive', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('active')),
          ),
          endpoints: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'filtered_stream',
                    'sample_stream',
                    'sample10_stream',
                    'firehose_stream',
                    'tweets_compliance_stream',
                    'users_compliance_stream',
                    'tweet_label_stream',
                    'firehose_stream_lang_en',
                    'firehose_stream_lang_ja',
                    'firehose_stream_lang_ko',
                    'firehose_stream_lang_pt',
                    'likes_firehose_stream',
                    'likes_sample10_stream',
                    'likes_compliance_stream',
                  ]),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          'connection.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'client_ip',
                    'connected_at',
                    'disconnect_reason',
                    'disconnected_at',
                    'endpoint_name',
                    'id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Connection object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteConnectionsByUuidsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteConnectionsByUuidsRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteAllConnectionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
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
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteConnectionsByEndpointResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.Literals([
            'filtered_stream',
            'sample_stream',
            'sample10_stream',
            'firehose_stream',
            'tweets_compliance_stream',
            'users_compliance_stream',
            'tweet_label_stream',
            'firehose_stream_lang_en',
            'firehose_stream_lang_ja',
            'firehose_stream_lang_ko',
            'firehose_stream_lang_pt',
            'likes_firehose_stream',
            'likes_sample10_stream',
            'likes_compliance_stream',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Direct Messages'],
      summary: 'Create DM Conversation',
      description: 'Initiates a new direct message conversation with specified participants.',
      operationId: 'createDirectMessagesConversation',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CreateDirectMessagesConversationResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDirectMessagesConversationRequestSchema)),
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
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dm_id: Schema.String,
          media_id: Schema.String,
          resource_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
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
                Schema.toStandardSchemaV1(GetDirectMessagesEventsByParticipantIdResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ participant_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          event_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
              ).check(Schema.isMinLength(1), Schema.isUnique()),
            ),
          ).pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
            ),
          ),
          'dm_event.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'entities',
                    'event_type',
                    'id',
                    'text',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_posts',
                    'sender_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/with/:participant_id/messages',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.write'] }, { UserToken: [] }],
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
                Schema.toStandardSchemaV1(CreateDirectMessagesByParticipantIdResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ participant_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateDirectMessagesByParticipantIdRequestSchema)),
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
                Schema.toStandardSchemaV1(CreateDirectMessagesByConversationIdResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ dm_conversation_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateDirectMessagesByConversationIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read', 'dm.read'] }, { UserToken: [] }],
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
                Schema.toStandardSchemaV1(GetDirectMessagesEventsByConversationIdResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          event_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
              ).check(Schema.isMinLength(1), Schema.isUnique()),
            ),
          ).pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
            ),
          ),
          'dm_event.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'entities',
                    'event_type',
                    'id',
                    'text',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_posts',
                    'sender_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read', 'users.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Direct Messages'],
      summary: 'Get DM Events',
      description: 'Retrieves a list of recent direct message events across all conversations.',
      operationId: 'getDirectMessagesEvents',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDirectMessagesEventsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          event_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
              ).check(Schema.isMinLength(1), Schema.isUnique()),
            ),
          ).pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
            ),
          ),
          'dm_event.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'entities',
                    'event_type',
                    'id',
                    'text',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_posts',
                    'sender_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events/:event_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Direct Messages'],
      summary: 'Get DM Event by ID',
      description: 'Retrieves details of a specific direct message event by its ID.',
      operationId: 'getDirectMessagesEventsById',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetDirectMessagesEventsByIdResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dm_event.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'entities',
                    'event_type',
                    'id',
                    'text',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_posts',
                    'sender_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/dm_events/:event_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.write', 'dm.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteDirectMessagesEventsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamLikesComplianceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamLikesFirehoseResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(20),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'like_with_tweet_author.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments_media_keys',
                    'created_at',
                    'id',
                    'liked_tweet_author_id',
                    'liked_tweet_id',
                    'timestamp_ms',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'liked_tweet_author_id',
                    'liked_tweet_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamLikesSample10ResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'like_with_tweet_author.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments_media_keys',
                    'created_at',
                    'id',
                    'liked_tweet_author_id',
                    'liked_tweet_id',
                    'timestamp_ms',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'liked_tweet_author_id',
                    'liked_tweet_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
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
        { OAuth2UserToken: ['users.read', 'list.write', 'tweet.read', 'list.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateListsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateListsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.read', 'users.read', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetListsByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'list.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'private',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('owner_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateListsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(UpdateListsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteListsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/followers',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'list.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetListsFollowersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
        { OAuth2UserToken: ['users.read', 'tweet.read', 'list.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetListsMembersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
        { OAuth2UserToken: ['users.read', 'list.write', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(AddListsMemberResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(AddListsMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read', 'list.write'] },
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
              schema: resolver(Schema.toStandardSchemaV1(RemoveListsMemberByUserIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema, user_id: UserIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/tweets',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'list.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetListsPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetMediaByMediaKeysResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          media_keys: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^([0-9]+)_([0-9]+)$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(AddPostToAmplifyProgramsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AddPostToAmplifyProgramsRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetAmplifyProgramsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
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
              schema: resolver(Schema.toStandardSchemaV1(GetAmplifyProgramResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          program_id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)),
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetAmplifyProgramPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          program_id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)),
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetMediaAnalyticsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          media_keys: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^([0-9]+)_([0-9]+)$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
          start_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          granularity: Schema.Literals(['hourly', 'daily', 'total']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('daily')),
          ),
          'media_analytics.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'cta_url_clicks',
                    'cta_watch_clicks',
                    'media_key',
                    'play_from_tap',
                    'playback25',
                    'playback50',
                    'playback75',
                    'playback_complete',
                    'playback_start',
                    'timestamp',
                    'timestamped_metrics',
                    'video_views',
                    'watch_time_ms',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a MediaAnalytics object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(AddMediaToLibraryResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AddMediaToLibraryRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetMediaLibraryCategoriesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/)),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateMediaInLibraryResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ media_key: Schema.String.check(Schema.isPattern(/^[0-9]+_[0-9]+$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateMediaInLibraryRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(RemoveMediaFromLibraryResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ media_key: Schema.String.check(Schema.isPattern(/^[0-9]+_[0-9]+$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RemoveMediaFromLibraryRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateMediaMetadataResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateMediaMetadataRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateMediaSubtitlesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateMediaSubtitlesRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteMediaSubtitlesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteMediaSubtitlesRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetMediaUploadStatusResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          media_id: MediaIdSchema,
          command: Schema.optionalKey(Schema.Literal('STATUS')),
        }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MediaUploadResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MediaUploadRequestSchema)),
    validator('form', Schema.toStandardSchemaV1(MediaUploadRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(InitializeMediaUploadResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(InitializeMediaUploadRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AppendMediaUploadResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AppendMediaUploadRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            media: Schema.Union([Schema.instanceOf(File), Schema.String]).annotate({
              description:
                'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
            }),
            segment_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9999),
              )
              .annotate({ description: "The segment's position in the file, counting from 0." }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['media', 'segment_index'].includes(key)),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(FinalizeMediaUploadResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(GetMediaByMediaKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ media_key: Schema.String.check(Schema.isPattern(/^([0-9]+)_([0-9]+)$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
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
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchNewsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          max_age_hours: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(720),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(168))),
          'news.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'category',
                    'cluster_posts_results',
                    'contexts',
                    'contexts',
                    'contexts',
                    'contexts',
                    'disclaimer',
                    'hook',
                    'id',
                    'keywords',
                    'name',
                    'summary',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a News object.' }),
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
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetNewsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'news.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'category',
                    'cluster_posts_results',
                    'contexts',
                    'contexts',
                    'contexts',
                    'contexts',
                    'disclaimer',
                    'hook',
                    'id',
                    'keywords',
                    'name',
                    'summary',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a News object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateCommunityNotesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateCommunityNotesRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(EvaluateCommunityNotesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EvaluateCommunityNotesRequestSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(SearchCommunityNotesWrittenResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_mode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          'note.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['id', 'info', 'scoring_status', 'status', 'test_result']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Note object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(SearchEligiblePostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_mode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          post_selection: Schema.optionalKey(Schema.String),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteCommunityNotesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: NoteIdSchema }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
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
        { OAuth2UserToken: ['users.read', 'tweet.write', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetPostDraftsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/posts/drafts',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'tweet.write', 'users.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(CreatePostDraftResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePostDraftRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/posts/drafts/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'tweet.write', 'users.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(DeletePostDraftResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetRegionResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSourcesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/sources',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(CreateSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateSourceRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/sources/:id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
      tags: ['Broadcasts'],
      summary: 'Delete a Stream Source',
      description: "Deletes one of the authenticated user's stream sources.",
      operationId: 'deleteSource',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/sources/:id/stream_key',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetSourceStreamKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces',
    describeRoute({
      security: [
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetSpacesByIdsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
          'space.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'ended_at',
                    'id',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'creator_id',
                    'host_ids',
                    'invited_user_ids',
                    'speaker_ids',
                    'topic_ids',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['description', 'id', 'name'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a Topic object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetSpacesByCreatorIdsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
          'space.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'ended_at',
                    'id',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'creator_id',
                    'host_ids',
                    'invited_user_ids',
                    'speaker_ids',
                    'topic_ids',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['description', 'id', 'name'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a Topic object.' }),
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
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(SearchSpacesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          state: Schema.Literals(['live', 'scheduled', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          'space.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'ended_at',
                    'id',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'creator_id',
                    'host_ids',
                    'invited_user_ids',
                    'speaker_ids',
                    'topic_ids',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['description', 'id', 'name'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a Topic object.' }),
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
        { OAuth2UserToken: ['tweet.read', 'users.read', 'space.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetSpacesByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'space.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'ended_at',
                    'id',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'creator_id',
                    'host_ids',
                    'invited_user_ids',
                    'speaker_ids',
                    'topic_ids',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['description', 'id', 'name'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a Topic object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/buyers',
    describeRoute({
      security: [{ OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetSpacesBuyersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
        { OAuth2UserToken: ['users.read', 'space.read', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetSpacesPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetTrendsByWoeidResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          woeid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_trends: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          'trend.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['trend_name', 'tweet_count'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a Trend object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetTrendsLocationsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trend_location.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'country',
                    'country_code',
                    'name',
                    'parent_id',
                    'place_type',
                    'woeid',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a TrendLocation object.' }),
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
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetPostsByIdsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(PostIdSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
        { OAuth2UserToken: ['tweet.write', 'users.read', 'tweet.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreatePostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePostsRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetPostsAnalyticsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(AnalyticsIdSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
            ),
          ),
          start_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          granularity: Schema.Literals(['hourly', 'weekly', 'daily', 'total']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('total')),
          ),
          'analytics.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'app_install_attempts',
                    'app_opens',
                    'bookmarks',
                    'detail_expands',
                    'email_tweet',
                    'engagements',
                    'follows',
                    'hashtag_clicks',
                    'id',
                    'impressions',
                    'likes',
                    'media_views',
                    'permalink_clicks',
                    'quote_tweets',
                    'replies',
                    'retweets',
                    'shares',
                    'timestamp',
                    'timestamped_metrics',
                    'unfollows',
                    'unlikes',
                    'url_clicks',
                    'user_profile_clicks',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Analytics object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamPostsComplianceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(GetPostsCountsAllResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          granularity: Schema.Literals(['minute', 'hour', 'day']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('hour')),
          ),
          'search_count.fields': Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(GetPostsCountsRecentResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          granularity: Schema.Literals(['minute', 'hour', 'day']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('hour')),
          ),
          'search_count.fields': Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamPostsFirehoseResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(20),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamPostsFirehoseEnResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(8),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamPostsFirehoseJaResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamPostsFirehoseKoResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamPostsFirehosePtResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamLabelsComplianceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamPostsSampleResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamPostsSample10ResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/all',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(SearchPostsAllResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          sort_order: Schema.optionalKey(Schema.Literals(['recency', 'relevancy'])),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(SearchPostsRecentResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          sort_order: Schema.optionalKey(Schema.Literals(['recency', 'relevancy'])),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StreamPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetRulesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
                  Schema.isMaxLength(1000),
                ),
              ),
            ),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 16, {
                expected: 'a string of 16 characters',
              }),
            ),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateRulesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry_run: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          delete_all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateRulesRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetRuleCountsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'rules_count.fields': Schema.optionalKey(Schema.String) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(GetWebhooksStreamLinksResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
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
              schema: resolver(Schema.toStandardSchemaV1(CreateWebhooksStreamLinkResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteWebhooksStreamLinkResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetPostsByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
        { OAuth2UserToken: ['users.read', 'tweet.read', 'tweet.write'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletePostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/liking_users',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'like.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Posts'],
      summary: 'Get Liking Users',
      description: 'Retrieves a list of Users who liked a specific Post by its ID.',
      operationId: 'getPostsLikingUsers',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPostsLikingUsersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetPostsQuotedPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          exclude: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['replies', 'retweets'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetPostsRepostedByResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetPostsRepostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(HidePostsReplyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tweet_id: PostIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(HidePostsReplyRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsageCreditsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUsageResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(90),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(7))),
          'usage.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'cap_reset_day',
                    'daily_client_app_usage',
                    'daily_project_usage',
                    'project_cap',
                    'project_id',
                    'project_usage',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Usage object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersByIdsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(UserIdSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersByUsernamesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usernames: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_]{1,15}$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersByUsernameResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_]{1,15}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(StreamUsersComplianceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUsersMeResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersMeFollowersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
        { OAuth2UserToken: ['tweet.read', 'users.read', 'follows.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersMeFollowingResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/personalized_trends',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Trends'],
      summary: 'Get Personalized Trends',
      description: 'Retrieves personalized trending topics for the authenticated user.',
      operationId: 'getTrendsPersonalizedTrends',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetTrendsPersonalizedTrendsResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'personalized_trend.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['category', 'post_count', 'trend_name', 'trending_since']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a PersonalizedTrend object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/public_keys',
    describeRoute({
      security: [{ OAuth2UserToken: ['dm.read', 'users.read', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersPublicKeysResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(PublicKeyIdSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
            ),
          ),
          'public_key.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'identity_public_key_signature',
                    'juicebox_config',
                    'public_key',
                    'public_key_version',
                    'signing_public_key',
                    'user_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a PublicKey object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/reposts_of_me',
    describeRoute({
      security: [{ OAuth2UserToken: ['timeline.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get Reposts of Me',
      description: 'Retrieves a list of Posts that repost content from the authenticated user.',
      operationId: 'getUsersRepostsOfMe',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUsersRepostsOfMeResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchUsersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.isPattern(/^[\p{L}\p{M}\p{N}\p{Zs}_'’.@&"-]+$/u),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersAffiliatesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
        { OAuth2UserToken: ['users.read', 'tweet.read', 'block.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersBlockingResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
        { OAuth2UserToken: ['users.read', 'tweet.read', 'block.write'] },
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
              schema: resolver(Schema.toStandardSchemaV1(UsersIdBlockResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(UsersIdBlockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.read', 'bookmark.read', 'users.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersBookmarksResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'bookmark.write', 'users.read'] }],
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
              schema: resolver(Schema.toStandardSchemaV1(CreateUsersBookmarkResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CreateUsersBookmarkRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersBookmarkFoldersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks/folders',
    describeRoute({
      security: [{ OAuth2UserToken: ['bookmark.write', 'users.read'] }],
      tags: ['Users'],
      summary: 'Create Bookmark Folder',
      description: 'Creates a new Bookmark folder for the authenticated user.',
      operationId: 'createUsersBookmarkFolder',
      responses: {
        '201': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateUsersBookmarkFolderResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CreateUsersBookmarkFolderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks/folders/:folder_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['bookmark.read', 'tweet.read', 'users.read'] },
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
              schema: resolver(
                Schema.toStandardSchemaV1(GetUsersBookmarksByFolderIdResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          folder_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'bookmark.write', 'users.read'] }],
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteUsersBookmarkResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, tweet_id: PostIdSchema })),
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
              schema: resolver(Schema.toStandardSchemaV1(ListUserBroadcastsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pagination_token: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/broadcasts',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(CreateUserBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CreateUserBroadcastRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetUserBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          broadcast_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/broadcasts/:broadcast_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteUserBroadcastResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          broadcast_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/broadcasts/:broadcast_id/state',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.read', 'broadcast.write'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateUserBroadcastStateResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          broadcast_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateUserBroadcastStateRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(BlockUsersDmsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/dm/unblock',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'dm.write', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(UnblockUsersDmsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersFollowedListsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'list.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'private',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('owner_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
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
        { OAuth2UserToken: ['users.read', 'list.write', 'tweet.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FollowListResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(FollowListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(UnfollowListResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, list_id: ListIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followers',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'follows.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersFollowersResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
        { OAuth2UserToken: ['follows.read', 'users.read', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersFollowingResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
        { OAuth2UserToken: ['users.read', 'follows.write', 'tweet.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FollowUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(FollowUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/liked_tweets',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'like.read', 'tweet.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get Liked Posts',
      description: 'Retrieves a list of Posts liked by a specific User by their ID.',
      operationId: 'getUsersLikedPosts',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUsersLikedPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(5),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LikePostResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(LikePostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['like.write', 'tweet.read', 'users.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnlikePostResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, tweet_id: PostIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/list_memberships',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'list.read', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersListMembershipsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'list.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'private',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('owner_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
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
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersMentionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(5),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/muting',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'mute.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get Muting',
      description: 'Retrieves a list of Users muted by the authenticated user.',
      operationId: 'getUsersMuting',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUsersMutingResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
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
        { OAuth2UserToken: ['tweet.read', 'mute.write', 'users.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MuteUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(MuteUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/owned_lists',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'list.read', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersOwnedListsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'list.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'private',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('owner_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/pinned_lists',
    describeRoute({
      security: [{ OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      tags: ['Users'],
      summary: 'Get Pinned Lists',
      description: 'Retrieves a list of Lists pinned by the authenticated user.',
      operationId: 'getUsersPinnedLists',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUsersPinnedListsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'list.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'private',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('owner_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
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
        { OAuth2UserToken: ['list.write', 'users.read', 'tweet.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinListResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(PinListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['list.write', 'users.read', 'tweet.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnpinListResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, list_id: ListIdSchema })),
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersPublicKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'public_key.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'identity_public_key_signature',
                    'juicebox_config',
                    'public_key',
                    'public_key_version',
                    'signing_public_key',
                    'user_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a PublicKey object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/public_keys',
    describeRoute({
      security: [{ OAuth2UserToken: ['tweet.read', 'dm.write', 'users.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(AddUserPublicKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(AddUserPublicKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/retweets',
    describeRoute({
      security: [
        { OAuth2UserToken: ['tweet.write', 'users.read', 'tweet.read'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepostPostResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(RepostPostRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(UnrepostPostResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_tweet_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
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
              schema: resolver(Schema.toStandardSchemaV1(ListUserSourcesResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateUserSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CreateUserSourceRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetUserSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/sources/:source_id',
    describeRoute({
      security: [{ OAuth2UserToken: ['broadcast.write', 'broadcast.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateUserSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateUserSourceRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteUserSourceResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    describeRoute({
      security: [{ OAuth2UserToken: ['users.read', 'tweet.read'] }, { UserToken: [] }],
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersTimelineResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          exclude: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['replies', 'retweets'])).check(Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
        { OAuth2UserToken: ['users.read', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(GetUsersPostsResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(5),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          exclude: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['replies', 'retweets'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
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
        { OAuth2UserToken: ['users.read', 'block.write', 'tweet.read'] },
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
              schema: resolver(Schema.toStandardSchemaV1(UsersIdUnblockResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/following/:target_user_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'follows.write'] },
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
              schema: resolver(Schema.toStandardSchemaV1(UnfollowUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/muting/:target_user_id',
    describeRoute({
      security: [
        { OAuth2UserToken: ['users.read', 'tweet.read', 'mute.write'] },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnmuteUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetWebhooksResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'webhook_config.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['created_at', 'id', 'url', 'valid'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a WebhookConfig object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateWebhooksResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateWebhooksRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateWebhookReplayJobResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateWebhookReplayJobRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ValidateWebhooksResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteWebhooksResponseSchema)),
            },
          },
        },
        default: {
          description: 'The request has failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
