import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  ActivitySchema,
  AdminAccountSchema,
  AdminReportSchema,
  AnnouncementSchema,
  ApplicationSchema,
  AttachmentSchema,
  CardSchema,
  ContextSchema,
  ConversationSchema,
  EmojiSchema,
  ErrorSchema,
  FeaturedTagSchema,
  FieldSchema,
  FilterSchema,
  HistorySchema,
  IdentityProofSchema,
  InstanceSchema,
  ListSchema,
  MentionSchema,
  NotificationSchema,
  PollSchema,
  PreferencesSchema,
  PushSubscriptionSchema,
  RelationshipSchema,
  ReportSchema,
  ScheduledStatusSchema,
  SourceSchema,
  StatusSchema,
  StatusParamsSchema,
  TagSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Account: AccountSchema,
    Activity: ActivitySchema,
    AdminAccount: AdminAccountSchema,
    AdminReport: AdminReportSchema,
    Announcement: AnnouncementSchema,
    Application: ApplicationSchema,
    Attachment: AttachmentSchema,
    Card: CardSchema,
    Context: ContextSchema,
    Conversation: ConversationSchema,
    Emoji: EmojiSchema,
    Error: ErrorSchema,
    FeaturedTag: FeaturedTagSchema,
    Field: FieldSchema,
    Filter: FilterSchema,
    History: HistorySchema,
    IdentityProof: IdentityProofSchema,
    Instance: InstanceSchema,
    List: ListSchema,
    Mention: MentionSchema,
    Notification: NotificationSchema,
    Poll: PollSchema,
    Preferences: PreferencesSchema,
    PushSubscription: PushSubscriptionSchema,
    Relationship: RelationshipSchema,
    Report: ReportSchema,
    ScheduledStatus: ScheduledStatusSchema,
    Source: SourceSchema,
    Status: StatusSchema,
    StatusParams: StatusParamsSchema,
    Tag: TagSchema,
  })
  .get('/api/oembed', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiOembedQuery,
    response: { 200: 'Card', 404: 'Error' },
    detail: { tags: [], description: 'OEmbed as JSON', operationId: 'getApiOembed' },
  })
  .get('/api/proofs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiProofsQuery,
    response: { 200: 'IdentityProof', 404: 'Error' },
    detail: { tags: [], description: 'View identity proof', operationId: 'getApiProofs' },
  })
  .post('/api/v1/accounts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['TODOSecurity', 'accounts'],
      description:
        'Creates a user and account records. Returns an account access token for the app that initiated the request. The app should save this token for later, and should wait for the user to confirm their account by clicking a link in their email inbox.',
      operationId: 'postApiV1Accounts',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/accounts/relationships', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1AccountsRelationshipsQuery,
    response: {
      200: ApiModel.getApiV1AccountsRelationshipsResponse200,
      401: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['accounts'],
      description: 'Sets a private note on a user.',
      operationId: 'getApiV1AccountsRelationships',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/accounts/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1AccountsSearchQuery,
    response: { 200: ApiModel.getApiV1AccountsSearchResponse200, 503: 'Error' },
    detail: {
      tags: ['accounts'],
      description: 'Search for matching accounts by username or display name.',
      operationId: 'getApiV1AccountsSearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/api/v1/accounts/update_credentials', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Account', 401: 'Error' },
    detail: {
      tags: ['accounts'],
      description: "Update the user's display and preferences.",
      operationId: 'patchApiV1AccountsUpdate_credentials',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/accounts/verify_credentials', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Account', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['accounts'],
      description: 'Test to make sure that the user token works.',
      operationId: 'getApiV1AccountsVerify_credentials',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AccountsByIdParams,
    response: { 200: 'Account', 401: 'Error', 404: 'Error', 410: t.Void() },
    detail: {
      tags: ['accounts'],
      operationId: 'getApiV1AccountsById',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/accounts/:id/block', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AccountsByIdBlockParams,
    response: { 200: 'Relationship', 401: 'Error' },
    detail: {
      tags: ['accounts'],
      description:
        'Block the given account. Clients should filter statuses from this account if received (e.g. due to a boost in the Home timeline).',
      operationId: 'postApiV1AccountsByIdBlock',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/accounts/:id/featured_tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AccountsByIdFeatured_tagsParams,
    response: { 200: ApiModel.getApiV1AccountsByIdFeatured_tagsResponse200, 401: 'Error' },
    detail: {
      tags: ['accounts'],
      description: 'Tags featured by this account.',
      operationId: 'getApiV1AccountsByIdFeatured_tags',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/accounts/:id/follow', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AccountsByIdFollowParams,
    response: { 200: 'Relationship', 403: 'Error' },
    detail: {
      tags: ['accounts'],
      description:
        'Follow the given account. Can also be used to update whether to show reblogs or enable notifications.',
      operationId: 'postApiV1AccountsByIdFollow',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/accounts/:id/followers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AccountsByIdFollowersParams,
    query: ApiModel.getApiV1AccountsByIdFollowersQuery,
    response: {
      200: ApiModel.getApiV1AccountsByIdFollowersResponse200,
      401: 'Error',
      404: 'Error',
      410: t.Void(),
    },
    detail: {
      tags: ['accounts'],
      description:
        'Accounts which follow the given account, if network is not hidden by the account owner.',
      operationId: 'getApiV1AccountsByIdFollowers',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/accounts/:id/following', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AccountsByIdFollowingParams,
    query: ApiModel.getApiV1AccountsByIdFollowingQuery,
    response: {
      200: ApiModel.getApiV1AccountsByIdFollowingResponse200,
      401: 'Error',
      404: 'Error',
      410: t.Void(),
    },
    detail: {
      tags: ['accounts'],
      description:
        'Accounts which the given account is following, if network is not hidden by the account owner.',
      operationId: 'getApiV1AccountsByIdFollowing',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/accounts/:id/identity_proofs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AccountsByIdIdentity_proofsParams,
    response: {
      200: ApiModel.getApiV1AccountsByIdIdentity_proofsResponse200,
      404: 'Error',
      410: t.Void(),
      422: 'Error',
    },
    detail: {
      tags: ['accounts'],
      description: 'Array of IdentityProof',
      operationId: 'getApiV1AccountsByIdIdentity_proofs',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/accounts/:id/lists', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AccountsByIdListsParams,
    response: {
      200: ApiModel.getApiV1AccountsByIdListsResponse200,
      401: 'Error',
      404: 'Error',
      410: t.Void(),
    },
    detail: {
      tags: ['accounts'],
      description: 'User lists that you have added this account to.',
      operationId: 'getApiV1AccountsByIdLists',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/accounts/:id/mute', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AccountsByIdMuteParams,
    response: { 200: 'Relationship', 401: 'Error' },
    detail: {
      tags: ['accounts'],
      description:
        'Mute the given account. Clients should filter statuses and notifications from this account, if received (e.g. due to a boost in the Home timeline).',
      operationId: 'postApiV1AccountsByIdMute',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/accounts/:id/note', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AccountsByIdNoteParams,
    response: { 200: 'Relationship', 401: 'Error', 422: t.Void() },
    detail: {
      tags: ['accounts'],
      description: 'Sets a private note on a user.',
      operationId: 'postApiV1AccountsByIdNote',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/accounts/:id/pin', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AccountsByIdPinParams,
    response: { 200: 'Relationship', 401: 'Error', 403: 'Error', 422: 'Error', 500: 'Error' },
    detail: {
      tags: ['accounts'],
      description:
        "Add the given account to the user's featured profiles. (Featured profiles are currently shown on the user's own public profile.)",
      operationId: 'postApiV1AccountsByIdPin',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/accounts/:id/statuses', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AccountsByIdStatusesParams,
    response: {
      200: ApiModel.getApiV1AccountsByIdStatusesResponse200,
      401: 'Error',
      404: 'Error',
      410: t.Void(),
    },
    detail: {
      tags: ['accounts'],
      description: 'Statuses posted to the given account.',
      operationId: 'getApiV1AccountsByIdStatuses',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/accounts/:id/unblock', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AccountsByIdUnblockParams,
    response: { 200: 'Relationship', 401: 'Error' },
    detail: {
      tags: ['accounts'],
      description:
        'Block the given account. Clients should filter statuses from this account if received (e.g. due to a boost in the Home timeline).',
      operationId: 'postApiV1AccountsByIdUnblock',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/accounts/:id/unfollow', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AccountsByIdUnfollowParams,
    response: { 200: 'Relationship', 401: 'Error' },
    detail: {
      tags: ['accounts'],
      description: 'Unfollow the given account.',
      operationId: 'postApiV1AccountsByIdUnfollow',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/accounts/:id/unmute', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AccountsByIdUnmuteParams,
    response: { 200: 'Relationship', 401: 'Error' },
    detail: {
      tags: ['accounts'],
      description: 'Unmute the given account.',
      operationId: 'postApiV1AccountsByIdUnmute',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/accounts/:id/unpin', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AccountsByIdUnpinParams,
    response: { 200: 'Relationship', 401: 'Error', 422: t.Void() },
    detail: {
      tags: ['accounts'],
      description: "Remove the given account from the user's featured profiles.",
      operationId: 'postApiV1AccountsByIdUnpin',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/admin/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1AdminAccountsQuery,
    response: { 200: ApiModel.getApiV1AdminAccountsResponse200 },
    detail: {
      tags: [],
      description:
        'View accounts matching certain criteria for filtering, up to 100 at a time. Pagination may be done with the HTTP Link header in the response.',
      operationId: 'getApiV1AdminAccounts',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/admin/accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AdminAccountsByIdParams,
    response: { 200: 'AdminAccount' },
    detail: {
      tags: [],
      description: 'View admin-level information about the given account.',
      operationId: 'getApiV1AdminAccountsById',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/admin/accounts/:id/action', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AdminAccountsByIdActionParams,
    body: ApiModel.postApiV1AdminAccountsByIdActionBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Perform an action against an account and log this action in the moderation history.',
      operationId: 'postApiV1AdminAccountsByIdAction',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/admin/accounts/:id/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AdminAccountsByIdApproveParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Approve the given local account if it is currently pending approval.',
      operationId: 'postApiV1AdminAccountsByIdApprove',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/admin/accounts/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AdminAccountsByIdEnableParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Re-enable a local account whose login is currently disabled.',
      operationId: 'postApiV1AdminAccountsByIdEnable',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/admin/accounts/:id/reject', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AdminAccountsByIdRejectParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Reject the given local account if it is currently pending approval.',
      operationId: 'postApiV1AdminAccountsByIdReject',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/admin/accounts/:id/unsilence', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AdminAccountsByIdUnsilenceParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Unsilence a currently silenced account.',
      operationId: 'postApiV1AdminAccountsByIdUnsilence',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/admin/accounts/:id/unsuspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AdminAccountsByIdUnsuspendParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Unsuspend a currently suspended account.',
      operationId: 'postApiV1AdminAccountsByIdUnsuspend',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/admin/reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1AdminReportsQuery,
    response: { 200: ApiModel.getApiV1AdminReportsResponse200 },
    detail: {
      tags: [],
      description:
        'View all reports. Pagination may be done with HTTP Link header in the response.',
      operationId: 'getApiV1AdminReports',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/admin/reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AdminReportsByIdParams,
    response: { 200: 'AdminReport' },
    detail: {
      tags: [],
      description: 'View information about the report with the given ID.',
      operationId: 'getApiV1AdminReportsById',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/admin/reports/:id/assign_to_self', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AdminReportsByIdAssign_to_selfParams,
    response: { 200: 'AdminReport' },
    detail: {
      tags: [],
      description: 'Claim the handling of this report to yourself.',
      operationId: 'postApiV1AdminReportsByIdAssign_to_self',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/admin/reports/:id/reopen', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AdminReportsByIdReopenParams,
    response: { 200: 'AdminReport' },
    detail: {
      tags: [],
      description: 'Mark a report as resolved with no further action taken.',
      operationId: 'postApiV1AdminReportsByIdReopen',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/admin/reports/:id/resolve', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AdminReportsByIdResolveParams,
    response: { 200: 'AdminReport' },
    detail: {
      tags: [],
      description: 'Mark a report as resolved with no further action taken.',
      operationId: 'postApiV1AdminReportsByIdResolve',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/admin/reports/:id/unassign', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AdminReportsByIdUnassignParams,
    response: { 200: 'AdminReport' },
    detail: {
      tags: [],
      description: 'Unassign a report so that someone else can claim it.',
      operationId: 'postApiV1AdminReportsByIdUnassign',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/announcements', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1AnnouncementsQuery,
    response: { 200: ApiModel.getApiV1AnnouncementsResponse200 },
    detail: {
      tags: [],
      description: 'See all currently active announcements set by admins.',
      operationId: 'getApiV1Announcements',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/announcements/:id/dismiss', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AnnouncementsByIdDismissParams,
    response: { 200: ApiModel.postApiV1AnnouncementsByIdDismissResponse200 },
    detail: {
      tags: [],
      description: 'Allows a user to mark the announcement as read.',
      operationId: 'postApiV1AnnouncementsByIdDismiss',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/api/v1/announcements/:id/reactions/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1AnnouncementsByIdReactionsByNameParams,
    response: { 200: ApiModel.putApiV1AnnouncementsByIdReactionsByNameResponse200, 422: 'Error' },
    detail: {
      tags: [],
      description: 'Allows a user to mark the announcement as read.',
      operationId: 'putApiV1AnnouncementsByIdReactionsByName',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/api/v1/announcements/:id/reactions/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1AnnouncementsByIdReactionsByNameParams,
    response: {
      200: ApiModel.deleteApiV1AnnouncementsByIdReactionsByNameResponse200,
      422: 'Error',
    },
    detail: {
      tags: [],
      description: 'Undo a react emoji to an announcement.',
      operationId: 'deleteApiV1AnnouncementsByIdReactionsByName',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/apps', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.postApiV1AppsResponse200, 422: 'Error' },
    detail: {
      tags: ['apps'],
      description: 'Create a new application to obtain OAuth2 credentials.',
      operationId: 'postApiV1Apps',
    },
  })
  .get('/api/v1/apps/verify_credentials', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Application', 401: 'Error' },
    detail: {
      tags: ['apps'],
      description: "Confirm that the app's OAuth2 credentials work.",
      operationId: 'getApiV1AppsVerify_credentials',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/blocks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1BlocksQuery,
    response: { 200: ApiModel.getApiV1BlocksResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Get blocked users.',
      operationId: 'getApiV1Blocks',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/bookmarks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1BookmarksQuery,
    response: { 200: ApiModel.getApiV1BookmarksResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Statuses the user has bookmarked.',
      operationId: 'getApiV1Bookmarks',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/conversations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ConversationsQuery,
    response: { 200: ApiModel.getApiV1ConversationsResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Show conversation.',
      operationId: 'getApiV1Conversations',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/api/v1/conversations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ConversationsByIdParams,
    response: { 200: ApiModel.deleteApiV1ConversationsByIdResponse200, 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Remove converstation',
      operationId: 'deleteApiV1ConversationsById',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/conversations/:id/read', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1ConversationsByIdReadParams,
    response: { 200: 'Conversation', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Remove converstation',
      operationId: 'postApiV1ConversationsByIdRead',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/custom_emojis', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1Custom_emojisResponse200 },
    detail: {
      tags: [],
      description: 'Returns custom emojis that are available on the server.',
      operationId: 'getApiV1Custom_emojis',
    },
  })
  .get('/api/v1/directory', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DirectoryQuery,
    response: { 200: ApiModel.getApiV1DirectoryResponse200 },
    detail: {
      tags: [],
      description: 'List accounts visible in the directory.',
      operationId: 'getApiV1Directory',
    },
  })
  .get('/api/v1/domain_blocks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Domain_blocksQuery,
    response: { 200: ApiModel.getApiV1Domain_blocksResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'View domains the user has blocked.',
      operationId: 'getApiV1Domain_blocks',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/domain_blocks', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.postApiV1Domain_blocksResponse200, 401: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      description:
        '"Block a domain to:\n- hide all public posts from it\n- hide all notifications from it\n- remove all followers from it\n- prevent following new users from it (but does not remove existing follows)"\n',
      operationId: 'postApiV1Domain_blocks',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/api/v1/domain_blocks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1Domain_blocksQuery,
    response: { 200: ApiModel.deleteApiV1Domain_blocksResponse200, 401: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      description: "Remove a domain block, if it exists in the user's array of blocked domains.",
      operationId: 'deleteApiV1Domain_blocks',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/endorsements', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EndorsementsQuery,
    response: { 200: ApiModel.getApiV1EndorsementsResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Accounts that the user is currently featuring on their profile.',
      operationId: 'getApiV1Endorsements',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/favourites', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1FavouritesQuery,
    response: { 200: ApiModel.getApiV1FavouritesResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Statuses the user has favourited.',
      operationId: 'getApiV1Favourites',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/featured_tags', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1Featured_tagsResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'View your featured tags.',
      operationId: 'getApiV1Featured_tags',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/featured_tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1Featured_tagsBody,
    response: { 200: 'FeaturedTag', 422: 'Error' },
    detail: {
      tags: [],
      description: 'Create a feature a tag.',
      operationId: 'postApiV1Featured_tags',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/featured_tags/suggestions', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1Featured_tagsSuggestionsResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Shows your 10 most-used tags, with usage history for the past week.',
      operationId: 'getApiV1Featured_tagsSuggestions',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/api/v1/featured_tags/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1Featured_tagsByIdParams,
    response: { 200: ApiModel.deleteApiV1Featured_tagsByIdResponse200, 404: 'Error' },
    detail: {
      tags: [],
      description: 'Unfeature a tag',
      operationId: 'deleteApiV1Featured_tagsById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/filters', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1FiltersResponse200, 401: 'Error' },
    detail: { tags: [], operationId: 'getApiV1Filters', security: [{ bearerAuth: [] }] },
  })
  .post('/api/v1/filters', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Filter', 401: 'Error', 422: 'Error' },
    detail: { tags: [], operationId: 'postApiV1Filters', security: [{ bearerAuth: [] }] },
  })
  .get('/api/v1/filters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1FiltersByIdParams,
    response: { 200: 'Filter', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Get one filter.',
      operationId: 'getApiV1FiltersById',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/api/v1/filters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1FiltersByIdParams,
    response: { 200: 'Filter', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      description: 'Update a filter.',
      operationId: 'putApiV1FiltersById',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/api/v1/filters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1FiltersByIdParams,
    response: { 200: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Delete a filter.',
      operationId: 'deleteApiV1FiltersById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/follow_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Follow_requestsQuery,
    response: { 200: ApiModel.getApiV1Follow_requestsResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Pending Follows',
      operationId: 'getApiV1Follow_requests',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/follow_requests/:id/authorize', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1Follow_requestsByIdAuthorizeParams,
    response: { 200: 'Relationship', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Accept Follow',
      operationId: 'postApiV1Follow_requestsByIdAuthorize',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/follow_requests/:id/reject', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1Follow_requestsByIdRejectParams,
    response: { 200: 'Relationship', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Accept Follow',
      operationId: 'postApiV1Follow_requestsByIdReject',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/instance', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Instance' },
    detail: {
      tags: [],
      description: 'Information about the server.',
      operationId: 'getApiV1Instance',
    },
  })
  .get('/api/v1/instance/activity', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1InstanceActivityResponse200 },
    detail: {
      tags: [],
      description: 'Instance activity over the last 3 months, binned weekly.',
      operationId: 'getApiV1InstanceActivity',
    },
  })
  .get('/api/v1/instance/peers', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1InstancePeersResponse200 },
    detail: {
      tags: [],
      description: 'Information about the server.',
      operationId: 'getApiV1InstancePeers',
    },
  })
  .get('/api/v1/lists', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1ListsResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Fetch all lists that the user owns.',
      operationId: 'getApiV1Lists',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/api/v1/lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiV1ListsBody,
    response: { 200: 'List', 401: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      description: 'Change the title of a list, or which replies to show.',
      operationId: 'putApiV1Lists',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1ListsBody,
    response: { 200: 'List', 401: 'Error' },
    detail: {
      tags: [],
      description: 'Create a new list.',
      operationId: 'postApiV1Lists',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/api/v1/lists', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.deleteApiV1ListsResponse200, 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Delete a list',
      operationId: 'deleteApiV1Lists',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/lists/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ListsByIdParams,
    response: { 200: 'List', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Remove converstation',
      operationId: 'getApiV1ListsById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/lists/:id/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ListsByIdAccountsParams,
    query: ApiModel.getApiV1ListsByIdAccountsQuery,
    response: { 200: ApiModel.getApiV1ListsByIdAccountsResponse200, 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'View accounts in List',
      operationId: 'getApiV1ListsByIdAccounts',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/lists/:id/accounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1ListsByIdAccountsParams,
    body: ApiModel.postApiV1ListsByIdAccountsBody,
    response: {
      200: ApiModel.postApiV1ListsByIdAccountsResponse200,
      401: 'Error',
      404: 'Error',
      422: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Add accounts to the given list. Note that the user must be following these accounts.',
      operationId: 'postApiV1ListsByIdAccounts',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/api/v1/lists/:id/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ListsByIdAccountsParams,
    query: ApiModel.deleteApiV1ListsByIdAccountsQuery,
    response: {
      200: ApiModel.deleteApiV1ListsByIdAccountsResponse200,
      401: 'Error',
      404: 'Error',
      422: 'Error',
    },
    detail: {
      tags: [],
      description: 'Remove accounts from the given list.',
      operationId: 'deleteApiV1ListsByIdAccounts',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/markers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1MarkersQuery,
    response: { 200: ApiModel.getApiV1MarkersResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Get saved timeline position',
      operationId: 'getApiV1Markers',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/markers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1MarkersBody,
    response: { 200: ApiModel.postApiV1MarkersResponse200, 401: 'Error', 409: 'Error' },
    detail: {
      tags: [],
      description: 'Get saved timeline position',
      operationId: 'postApiV1Markers',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/media', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Attachment', 401: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      description: 'Creates an attachment to be used with a new status.',
      operationId: 'postApiV1Media',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/media/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1MediaByIdParams,
    response: { 200: 'Attachment', 206: 'Attachment', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      description: 'Get an attachement.',
      operationId: 'getApiV1MediaById',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/media/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1MediaByIdParams,
    response: { 200: 'Attachment', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      description: 'Update an Attachment, before it is attached to a status and posted.',
      operationId: 'postApiV1MediaById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/mutes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1MutesQuery,
    response: { 200: ApiModel.getApiV1MutesResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Accounts the user has muted.',
      operationId: 'getApiV1Mutes',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1NotificationsQuery,
    response: { 200: ApiModel.getApiV1NotificationsResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description:
        'Notifications concerning the user. This API returns Link headers containing links to the next/previous page. However, the links can also be constructed dynamically using query params and id values.',
      operationId: 'getApiV1Notifications',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/notifications/clear', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.postApiV1NotificationsClearResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Clear all notifications from the server.',
      operationId: 'postApiV1NotificationsClear',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/notifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1NotificationsByIdParams,
    response: { 200: 'Notification', 401: 'Error' },
    detail: {
      tags: [],
      description: 'View information about a notification with a given ID.',
      operationId: 'getApiV1NotificationsById',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/notifications/:id/dismiss', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1NotificationsByIdDismissParams,
    response: { 200: 'Notification', 401: 'Error' },
    detail: {
      tags: [],
      description: 'Clear a single notification from the server.',
      operationId: 'postApiV1NotificationsByIdDismiss',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/polls/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1PollsByIdParams,
    response: { 200: 'Poll', 404: 'Error' },
    detail: { tags: [], description: 'View a poll.', operationId: 'getApiV1PollsById' },
  })
  .post('/api/v1/polls/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1PollsByIdParams,
    body: ApiModel.postApiV1PollsByIdBody,
    response: { 200: 'Poll', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      description: 'Vote on a poll.',
      operationId: 'postApiV1PollsById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/preferences', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Preferences', 401: 'Error' },
    detail: {
      tags: [],
      description: 'Shows your 10 most-used tags, with usage history for the past week.',
      operationId: 'getApiV1Preferences',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/push/subscription', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PushSubscription', 404: 'Error' },
    detail: {
      tags: [],
      description: 'View the PushSubscription currently associated with this access token.',
      operationId: 'getApiV1PushSubscription',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/api/v1/push/subscription', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiV1PushSubscriptionBody,
    response: { 200: 'PushSubscription', 404: 'Error' },
    detail: {
      tags: [],
      description:
        'Updates the current push subscription. Only the data part can be updated. To change fundamentals, a new subscription must be created instead.',
      operationId: 'putApiV1PushSubscription',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/push/subscription', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1PushSubscriptionBody,
    response: { 200: 'PushSubscription', 401: 'Error' },
    detail: {
      tags: [],
      description:
        'Add a Web Push API subscription to receive notifications. Each access token can have one push subscription. If you create a new subscription, the old subscription is deleted.',
      operationId: 'postApiV1PushSubscription',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/api/v1/push/subscription', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.deleteApiV1PushSubscriptionResponse200 },
    detail: {
      tags: [],
      description:
        'Updates the current push subscription. Only the data part can be updated. To change fundamentals, a new subscription must be created instead.',
      operationId: 'deleteApiV1PushSubscription',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/reports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1ReportsBody,
    response: { 200: 'Report', 401: 'Error' },
    detail: {
      tags: [],
      description: 'File a report.',
      operationId: 'postApiV1Reports',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/scheduled_statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Scheduled_statusesQuery,
    response: { 200: ApiModel.getApiV1Scheduled_statusesResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'View scheduled statuses',
      operationId: 'getApiV1Scheduled_statuses',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/scheduled_statuses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Scheduled_statusesByIdParams,
    response: { 200: 'ScheduledStatus', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'View a single scheduled status',
      operationId: 'getApiV1Scheduled_statusesById',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/api/v1/scheduled_statuses/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1Scheduled_statusesByIdParams,
    body: ApiModel.putApiV1Scheduled_statusesByIdBody,
    response: { 200: 'ScheduledStatus', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      description: 'View a single scheduled status',
      operationId: 'putApiV1Scheduled_statusesById',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/api/v1/scheduled_statuses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1Scheduled_statusesByIdParams,
    response: {
      200: ApiModel.deleteApiV1Scheduled_statusesByIdResponse200,
      401: 'Error',
      404: 'Error',
    },
    detail: {
      tags: [],
      description: 'Cancel a scheduled status',
      operationId: 'deleteApiV1Scheduled_statusesById',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/statuses', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1StatusesHeaders,
    body: ApiModel.postApiV1StatusesBody,
    response: { 200: ApiModel.postApiV1StatusesResponse200, 401: 'Error' },
    detail: { tags: [], operationId: 'postApiV1Statuses', security: [{ bearerAuth: [] }] },
  })
  .get('/api/v1/statuses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1StatusesByIdParams,
    response: { 200: 'Status', 401: 'Error', 404: 'Error' },
    detail: { tags: [], operationId: 'getApiV1StatusesById', security: [{ bearerAuth: [] }] },
  })
  .delete('/api/v1/statuses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1StatusesByIdParams,
    response: { 200: 'Status', 401: 'Error', 404: 'Error' },
    detail: { tags: [], operationId: 'deleteApiV1StatusesById', security: [{ bearerAuth: [] }] },
  })
  .post('/api/v1/statuses/:id/bookmark', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1StatusesByIdBookmarkParams,
    response: { 200: 'Status', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Privately bookmark a status.',
      operationId: 'postApiV1StatusesByIdBookmark',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/statuses/:id/context', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1StatusesByIdContextParams,
    response: { 200: 'Context', 404: 'Error' },
    detail: {
      tags: [],
      operationId: 'getApiV1StatusesByIdContext',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/statuses/:id/favourite', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1StatusesByIdFavouriteParams,
    response: { 200: 'Status', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Add a status to your favourites list.',
      operationId: 'postApiV1StatusesByIdFavourite',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/statuses/:id/favourited_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1StatusesByIdFavourited_byParams,
    response: { 200: 'Account', 404: 'Error' },
    detail: {
      tags: [],
      description: 'View who favourited a given status.',
      operationId: 'getApiV1StatusesByIdFavourited_by',
    },
  })
  .post('/api/v1/statuses/:id/mute', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1StatusesByIdMuteParams,
    response: { 200: 'Status', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description:
        'Do not receive notifications for the thread that this status is part of. Must be a thread in which you are a participant.',
      operationId: 'postApiV1StatusesByIdMute',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/statuses/:id/pin', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1StatusesByIdPinParams,
    response: { 200: 'Status', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      description: 'Feature one of your own public statuses at the top of your profile.',
      operationId: 'postApiV1StatusesByIdPin',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/statuses/:id/reblog', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1StatusesByIdReblogParams,
    body: ApiModel.postApiV1StatusesByIdReblogBody,
    response: { 200: 'Status', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Reshare a status.',
      operationId: 'postApiV1StatusesByIdReblog',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/statuses/:id/reblogged_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1StatusesByIdReblogged_byParams,
    response: { 200: 'Account', 404: 'Error' },
    detail: {
      tags: [],
      description: 'View who boosted a given status.',
      operationId: 'getApiV1StatusesByIdReblogged_by',
    },
  })
  .post('/api/v1/statuses/:id/unbookmark', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1StatusesByIdUnbookmarkParams,
    response: { 200: 'Status', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Remove a status from your private bookmarks.',
      operationId: 'postApiV1StatusesByIdUnbookmark',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/statuses/:id/unfavourite', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1StatusesByIdUnfavouriteParams,
    response: { 200: 'Status', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Remove a status from your favourites list.',
      operationId: 'postApiV1StatusesByIdUnfavourite',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/statuses/:id/unmute', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1StatusesByIdUnmuteParams,
    response: { 200: 'Status', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: "Status's conversation unmuted, or was already unmuted",
      operationId: 'postApiV1StatusesByIdUnmute',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/statuses/:id/unpin', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1StatusesByIdUnpinParams,
    response: { 200: 'Status', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Unfeature a status from the top of your profile.',
      operationId: 'postApiV1StatusesByIdUnpin',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/api/v1/statuses/:id/unreblog', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1StatusesByIdUnreblogParams,
    response: { 200: 'Status', 401: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      description: 'Undo a reshare of a status.',
      operationId: 'postApiV1StatusesByIdUnreblog',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/suggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SuggestionsQuery,
    response: { 200: 'Account', 401: 'Error' },
    detail: {
      tags: [],
      description:
        'Accounts the user has had past positive interactions with, but is not yet following.',
      operationId: 'getApiV1Suggestions',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/api/v1/suggestions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1SuggestionsByIdParams,
    response: { 200: ApiModel.deleteApiV1SuggestionsByIdResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Delete user suggestion',
      operationId: 'deleteApiV1SuggestionsById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/timelines/home', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TimelinesHomeQuery,
    response: { 200: ApiModel.getApiV1TimelinesHomeResponse200, 206: t.Void(), 401: 'Error' },
    detail: {
      tags: [],
      description: 'View statuses from followed users.',
      operationId: 'getApiV1TimelinesHome',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/timelines/list/:list_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TimelinesListByList_idParams,
    query: ApiModel.getApiV1TimelinesListByList_idQuery,
    response: { 200: ApiModel.getApiV1TimelinesListByList_idResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'View statuses in the given list timeline.',
      operationId: 'getApiV1TimelinesListByList_id',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/v1/timelines/public', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TimelinesPublicQuery,
    response: { 200: ApiModel.getApiV1TimelinesPublicResponse200 },
    detail: { tags: [], description: 'Public timeline', operationId: 'getApiV1TimelinesPublic' },
  })
  .get('/api/v1/timelines/tag/:hashtag', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TimelinesTagByHashtagParams,
    query: ApiModel.getApiV1TimelinesTagByHashtagQuery,
    response: { 200: ApiModel.getApiV1TimelinesTagByHashtagResponse200 },
    detail: {
      tags: [],
      description: 'View public statuses containing the given hashtag.',
      operationId: 'getApiV1TimelinesTagByHashtag',
    },
  })
  .get('/api/v1/trends', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TrendsQuery,
    response: { 200: ApiModel.getApiV1TrendsResponse200 },
    detail: {
      tags: [],
      description: 'Tags that are being used more frequently within the past week.',
      operationId: 'getApiV1Trends',
    },
  })
  .get('/api/v2/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV2SearchQuery,
    response: { 200: ApiModel.getApiV2SearchResponse200, 401: 'Error' },
    detail: {
      tags: [],
      description: 'Search results',
      operationId: 'getApiV2Search',
      security: [{ bearerAuth: [] }],
    },
  })
