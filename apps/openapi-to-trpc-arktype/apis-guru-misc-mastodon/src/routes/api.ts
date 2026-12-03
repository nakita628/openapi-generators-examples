import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
  FeaturedTagSchema,
  FilterSchema,
  IdentityProofSchema,
  InstanceSchema,
  ListSchema,
  NotificationSchema,
  PollSchema,
  PreferencesSchema,
  PushSubscriptionSchema,
  RelationshipSchema,
  ReportSchema,
  ScheduledStatusSchema,
  StatusSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiOembed: t.procedure
    .input(
      type({ 'url?': 'string', 'maxwidth?': 'number.integer', 'maxheight?': 'number.integer' }),
    )
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProofs: t.procedure
    .input(type({ 'provider?': 'string', 'username?': 'string' }))
    .output(IdentityProofSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Accounts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AccountsRelationships: t.procedure
    .input(type({ id: 'string[]' }))
    .output(type(RelationshipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsSearch: t.procedure
    .input(
      type({
        q: 'string',
        'limit?': 'number.integer',
        'resolve?': 'string',
        'following?': 'boolean',
      }),
    )
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsUpdateCredentials: t.procedure.output(AccountSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AccountsVerifyCredentials: t.procedure.output(AccountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AccountsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdBlock: t.procedure
    .input(type({ id: 'string' }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdFeaturedTags: t.procedure
    .input(type({ id: 'string' }))
    .output(type(FeaturedTagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdFollow: t.procedure
    .input(type({ id: 'string' }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdFollowers: t.procedure
    .input(
      type({
        id: 'string',
        'max_id?': 'string',
        'since_id?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdFollowing: t.procedure
    .input(
      type({
        id: 'string',
        'max_id?': 'string',
        'since_id?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdIdentityProofs: t.procedure
    .input(type({ id: 'string' }))
    .output(type(IdentityProofSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdLists: t.procedure
    .input(type({ id: 'string' }))
    .output(type(ListSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdMute: t.procedure
    .input(type({ id: 'string' }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdNote: t.procedure
    .input(type({ id: 'string' }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdPin: t.procedure
    .input(type({ id: 'string' }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdStatuses: t.procedure
    .input(type({ id: 'string' }))
    .output(type(StatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnblock: t.procedure
    .input(type({ id: 'string' }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnfollow: t.procedure
    .input(type({ id: 'string' }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnmute: t.procedure
    .input(type({ id: 'string' }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnpin: t.procedure
    .input(type({ id: 'string' }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdminAccounts: t.procedure
    .input(
      type({
        'local?': 'boolean',
        'remote?': 'boolean',
        'by_domain?': 'string',
        'active?': 'boolean',
        'pending?': 'boolean',
        'disabled?': 'boolean',
        'silenced?': 'boolean',
        'suspended?': 'boolean',
        'staff?': 'boolean',
        'username?': 'string',
        'display_name?': 'string',
        'email?': 'string',
        'ip?': 'string',
      }),
    )
    .output(type(AdminAccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdminAccountsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AdminAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminAccountsIdAction: t.procedure
    .input(
      type({
        id: 'string',
        'report_id?': type('string').describe(
          'ID of an associated report that caused this action to be taken',
        ),
        'send_email_notification?': type('boolean').describe(
          'Whether an email should be sent to the user with the above information.',
        ),
        'text?': type('string').describe(
          'Additional text for clarification of why this action was taken',
        ),
        'type?': type("'none' | 'disable' | 'silence' | 'suspend'").describe(
          'Type of action to be taken. Enumerable oneOf: none disable silence suspend',
        ),
        'warning_preset_id?': type('string').describe('ID of a preset warning'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminAccountsIdApprove: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AdminAccountsIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AdminAccountsIdReject: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AdminAccountsIdUnsilence: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AdminAccountsIdUnsuspend: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AdminReports: t.procedure
    .input(
      type({ 'resolved?': 'boolean', 'account_id?': 'string', 'target_account_id?': 'string' }),
    )
    .output(type(AdminReportSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdminReportsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AdminReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdAssignToSelf: t.procedure
    .input(type({ id: 'string' }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdReopen: t.procedure
    .input(type({ id: 'string' }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdResolve: t.procedure
    .input(type({ id: 'string' }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdUnassign: t.procedure
    .input(type({ id: 'string' }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Announcements: t.procedure
    .input(type({ 'with_dismissed?': 'boolean' }))
    .output(type(AnnouncementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AnnouncementsIdDismiss: t.procedure
    .input(type({ id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AnnouncementsIdReactionsName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnouncementsIdReactionsName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Apps: t.procedure
    .output(
      type({
        'client_id?': 'string',
        'client_secret?': 'string',
        'id?': 'string',
        'name?': 'string',
        'redirect_uri?': 'string',
        'vapid_key?': 'string',
        'website?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppsVerifyCredentials: t.procedure.output(ApplicationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Blocks: t.procedure
    .input(type({ 'limit?': 'number.integer', 'max_id?': 'string', 'since_id?': 'string' }))
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Bookmarks: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    )
    .output(type(StatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Conversations: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    )
    .output(type(ConversationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ConversationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ConversationsIdRead: t.procedure
    .input(type({ id: 'string' }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomEmojis: t.procedure.output(type(EmojiSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Directory: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'order?': "'active' | 'new'",
        'local?': 'boolean',
      }),
    )
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DomainBlocks: t.procedure
    .input(type({ 'limit?': 'number.integer', 'max_id?': 'string', 'since_id?': 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DomainBlocks: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1DomainBlocks: t.procedure
    .input(type({ domain: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Endorsements: t.procedure
    .input(type({ 'limit?': 'number.integer', 'max_id?': 'string', 'since_id?': 'string' }))
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Favourites: t.procedure
    .input(type({ 'limit?': 'string', 'max_id?': 'string', 'min_id?': 'string' }))
    .output(type(StatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FeaturedTags: t.procedure.output(type(FeaturedTagSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1FeaturedTags: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(FeaturedTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FeaturedTagsSuggestions: t.procedure.output(type(FeaturedTagSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1FeaturedTagsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Filters: t.procedure.output(type(FilterSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Filters: t.procedure.output(FilterSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1FiltersId: t.procedure
    .input(type({ id: 'string' }))
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1FiltersId: t.procedure
    .input(type({ id: 'string' }))
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FiltersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1FollowRequests: t.procedure
    .input(type({ 'limit?': 'number.integer' }))
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FollowRequestsIdAuthorize: t.procedure
    .input(type({ id: 'string' }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FollowRequestsIdReject: t.procedure
    .input(type({ id: 'string' }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Instance: t.procedure.output(InstanceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InstanceActivity: t.procedure.output(type(ActivitySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InstancePeers: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Lists: t.procedure.output(type(ListSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Lists: t.procedure
    .input(
      type({
        'replies_policy?': type("'followed' | 'list' | 'none'").describe(
          'Enumerable oneOf followed list none. Defaults to list.',
        ),
        'title?': type('string').describe('The title of the list to be created.'),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Lists: t.procedure
    .input(
      type({
        'replies_policy?': type("'followed' | 'list' | 'none'").describe(
          'Enumerable oneOf followed list none. Defaults to list.',
        ),
        title: type('string').describe('The title of the list to be created.'),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Lists: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ListsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ListsIdAccounts: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'max_id?': 'string',
        'since_id?': 'string',
      }),
    )
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ListsIdAccounts: t.procedure
    .input(
      type({
        id: 'string',
        account_ids: type('string[]').describe('Array of account IDs to add to the list.'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ListsIdAccounts: t.procedure
    .input(type({ id: 'string', account_ids: 'string[]' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Markers: t.procedure
    .input(type({ timeline: type(type({})).array() }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Markers: t.procedure
    .input(type({}))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Media: t.procedure.output(AttachmentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MediaId: t.procedure
    .input(type({ id: 'string' }))
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MediaId: t.procedure
    .input(type({ id: 'string' }))
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Mutes: t.procedure
    .input(type({ 'limit?': 'string', 'max_id?': 'string', 'since_id?': 'string' }))
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Notifications: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
        'exclude_types?': 'string[]',
        'account_id?': 'string',
      }),
    )
    .output(type(NotificationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationsClear: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1NotificationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationsIdDismiss: t.procedure
    .input(type({ id: 'string' }))
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PollsId: t.procedure
    .input(type({ id: 'string' }))
    .output(PollSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PollsId: t.procedure
    .input(type({ id: 'string', choices: 'string[]' }))
    .output(PollSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Preferences: t.procedure.output(PreferencesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1PushSubscription: t.procedure.output(PushSubscriptionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1PushSubscription: t.procedure
    .input(type({ data: 'string' }))
    .output(PushSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PushSubscription: t.procedure
    .input(type({ data: 'string', subscription: 'string' }))
    .output(PushSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PushSubscription: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Reports: t.procedure
    .input(
      type({
        account_id: type('string').describe('ID of the account to report'),
        'comment?': type('string').describe('Reason for the report (default max 1000 characters)'),
        'forward?': type('boolean').describe(
          'If the account is remote, should the report be forwarded to the remote admin?',
        ),
        'status_ids?': type('string[]').describe(
          'Array of Statuses to attach to the report, for context',
        ),
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ScheduledStatuses: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    )
    .output(type(ScheduledStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ScheduledStatusesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ScheduledStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ScheduledStatusesId: t.procedure
    .input(
      type({
        id: 'string',
        'scheduled_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'ISO 8601 Datetime at which the status will be published. Must be at least 5 minutes into the future.',
        ),
      }),
    )
    .output(ScheduledStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ScheduledStatusesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Statuses: t.procedure
    .input(
      type(
        type({
          'in_reply_to_id?': type('string').describe(
            'ID of the status being replied to, if status is a reply',
          ),
          'language?': type('string').describe('ISO 639 language code for this status.'),
          'media_ids?': type('string[]').describe(
            'Array of Attachment ids to be attached as media. If provided, `status` becomes optional, and `poll` cannot be used.',
          ),
          'poll?': type(type({})).array(),
          'scheduled_at?': type('string').describe(
            'ISO 8601 Datetime at which to schedule a status. Providing this paramter will cause ScheduledStatus to be returned instead of Status. Must be at least 5 minutes in the future.',
          ),
          'sensitive?': type('boolean').describe('Mark status and attached media as sensitive?'),
          'spoiler_text?': type('string').describe(
            'Text to be shown as a warning or subject before the actual content. Statuses are generally collapsed behind this field.',
          ),
          'status?': type('string').describe(
            'Text content of the status. If `media_ids` is provided, this becomes optional. Attaching a `poll` is optional while `status` is provided.',
          ),
          'visibility?': type("'public' | 'unlisted' | 'private' | 'direct'").describe(
            'Visibility of the posted status. Enumerable oneOf public, unlisted, private, direct.',
          ),
        }),
      ).array(),
    )
    .output(type(StatusSchema).or(ScheduledStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesId: t.procedure
    .input(type({ id: 'string' }))
    .output(StatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1StatusesId: t.procedure
    .input(type({ id: 'string' }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdBookmark: t.procedure
    .input(type({ id: 'string' }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesIdContext: t.procedure
    .input(type({ id: 'string' }))
    .output(ContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdFavourite: t.procedure
    .input(type({ id: 'string' }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesIdFavouritedBy: t.procedure
    .input(type({ id: 'string' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdMute: t.procedure
    .input(type({ id: 'string' }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdPin: t.procedure
    .input(type({ id: 'string' }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdReblog: t.procedure
    .input(
      type({
        id: 'string',
        'visibility?': type('string').describe(
          'any visibility except limited or direct (i.e. public, unlisted, private). Defaults to public. Currently unused in UI.',
        ),
      }),
    )
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesIdRebloggedBy: t.procedure
    .input(type({ id: 'string' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnbookmark: t.procedure
    .input(type({ id: 'string' }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnfavourite: t.procedure
    .input(type({ id: 'string' }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnmute: t.procedure
    .input(type({ id: 'string' }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnpin: t.procedure
    .input(type({ id: 'string' }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnreblog: t.procedure
    .input(type({ id: 'string' }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Suggestions: t.procedure
    .input(type({ 'limit?': 'number.integer' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SuggestionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesHome: t.procedure
    .input(
      type({
        'local?': 'boolean',
        'limit?': 'number.integer',
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    )
    .output(type(StatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesListListId: t.procedure
    .input(
      type({
        list_id: 'string',
        'limit?': 'number.integer',
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    )
    .output(type(StatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesPublic: t.procedure
    .input(
      type({
        'local?': 'boolean',
        'remote?': 'boolean',
        'only_media?': 'boolean',
        'limit?': 'number.integer',
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    )
    .output(type(StatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesTagHashtag: t.procedure
    .input(
      type({
        hashtag: 'string',
        'local?': 'boolean',
        'remote?': 'boolean',
        'only_media?': 'boolean',
        'limit?': 'number.integer',
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    )
    .output(type(StatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Trends: t.procedure
    .input(type({ 'limit?': 'number.integer' }))
    .output(type(TagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Search: t.procedure
    .input(
      type({
        q: 'string',
        'limit?': 'number.integer',
        'resolve?': 'string',
        'following?': 'boolean',
        'account_id?': 'string',
        'max_id?': 'string',
        'min_id?': 'string',
        'type?': "'accounts' | 'hashtags' | 'statuses'",
        'exclude_unreviewed?': 'boolean',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        'accounts?': type(AccountSchema).array(),
        'hashtags?': type(StatusSchema).array(),
        'statuses?': type(TagSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
