import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExportedUserSchema,
  ExternalJwtTokenSchema,
  GlobalOffboardPreviewSchema,
  GlobalUserInfoSchema,
  GuestListSchema,
  NewTokenImpersonateSchema,
  NewTokenSchema,
  OffboardResponseSchema,
  TokenForReviewSchema,
  TokenRiskCountsSchema,
  TruncatedTokenSchema,
  WorkspaceInviteSchema,
  WorkspaceReassignmentSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsersSetpassword: t.procedure.input(type({ password: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTotp: t.procedure
    .output(
      type({
        enabled: 'boolean',
        required: type('boolean').describe(
          'whether the instance requires two-factor authentication for password logins',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpSetup: t.procedure
    .input(type({ password: 'string' }))
    .output(type({ secret: 'string', otpauth_url: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpEnable: t.procedure
    .input(type({ code: 'string' }))
    .output(
      type({
        recovery_codes: type('string[]').describe(
          'single-use codes accepted in place of an authenticator code, shown only once',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpRecoveryCodes: t.procedure
    .input(type({ code: 'string' }))
    .output(
      type({
        recovery_codes: type('string[]').describe(
          'single-use codes accepted in place of an authenticator code, shown only once',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpDisable: t.procedure.input(type({ code: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersTotpResetUser: t.procedure.input(type({ user: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTotpEnabled: t.procedure
    .output(
      type({
        required: type('boolean').describe(
          'whether the instance requires two-factor authentication for password logins',
        ),
        users: 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSetPasswordOfUser: t.procedure
    .input(type({ user: 'string', password: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSetLoginTypeUser: t.procedure
    .input(type({ user: 'string', login_type: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersCreate: t.procedure
    .input(
      type({
        email: 'string',
        'password?': 'string',
        super_admin: 'boolean',
        'name?': 'string',
        'company?': 'string',
        'skip_email?': type('boolean').describe('Skip sending email notifications to the user'),
        'login_type?': type('string').describe(
          'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUpdateEmail: t.procedure
    .input(
      type({
        email: 'string',
        'is_super_admin?': 'boolean',
        'is_devops?': 'boolean',
        'name?': 'string',
        'disabled?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameInfoEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(
      type({
        username: 'string',
        workspace_usernames: type(type({ workspace_id: 'string', username: 'string' })).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersRenameEmail: t.procedure
    .input(type({ email: 'string', new_username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersChangeEmailEmail: t.procedure
    .input(type({ email: 'string', new_email: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersDeleteEmail: t.procedure.input(type({ email: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersOverwrite: t.procedure.input(type(ExportedUserSchema).array()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExport: t.procedure.output(type(ExportedUserSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExtJwtTokens: t.procedure
    .input(
      type({ 'page?': 'number.integer', 'per_page?': 'number.integer', 'active_only?': 'boolean' }),
    )
    .output(type(ExternalJwtTokenSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersGuests: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(GuestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOnboarding: t.procedure
    .input(type({ 'touch_point?': 'string', 'use_case?': 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersOffboardPreviewEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(GlobalOffboardPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOffboardEmail: t.procedure
    .input(
      type({
        email: 'string',
        'reassignments?': type({ '[string]': WorkspaceReassignmentSchema }).describe(
          'Map of workspace_id to reassignment config',
        ),
        'delete_user?': type('boolean').describe(
          'Whether to also remove the user from the instance',
        ),
      }),
    )
    .output(OffboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersEmail: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersRefreshToken: t.procedure
    .input(type({ 'if_expiring_in_less_than_s?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTutorialProgress: t.procedure
    .output(type({ 'progress?': 'number.integer', 'skipped_all?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTutorialProgress: t.procedure
    .input(type({ 'progress?': 'number.integer', 'skipped_all?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersLeaveInstance: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUsage: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersAllRunnables: t.procedure
    .output(
      type({
        workspace: 'string',
        endpoint_async: 'string',
        endpoint_sync: 'string',
        summary: 'string',
        'description?': 'string',
        kind: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersWhoami: t.procedure.output(GlobalUserInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersListInvites: t.procedure.output(type(WorkspaceInviteSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersAcceptInvite: t.procedure
    .input(type({ workspace_id: 'string', 'username?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersDeclineInvite: t.procedure.input(type({ workspace_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExistsEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersListAsSuperAdmin: t.procedure
    .input(
      type({ 'page?': 'number.integer', 'per_page?': 'number.integer', 'active_only?': 'boolean' }),
    )
    .output(type(GlobalUserInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensCreate: t.procedure.input(NewTokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersTokensImpersonate: t.procedure.input(NewTokenImpersonateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersLoginLinks: t.procedure
    .input(
      type({
        email: 'string',
        'expires_in_s?': type('number.integer').describe(
          'link lifetime in seconds, at most 900 (default 600)',
        ),
        'rd?': type('string').describe(
          'same-origin path the browser lands on after login (default /user/workspaces)',
        ),
        'require_login_type?': type('string').describe(
          'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
        ),
      }),
    )
    .output(
      type({
        url: 'string',
        expires_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersCloudTrialOffer: t.procedure.output(type({ offered: 'boolean' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersCloudTrialOffer: t.procedure
    .input(
      type({
        email: 'string',
        'consumed?': type('boolean').describe(
          'mark the offer used (a trial or subscription now exists) instead of recording it',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersCloudTrialOfferGo: t.procedure
    .output(
      type({
        location: 'string',
        'reason?': type('string').describe(
          'present when the portal refused (e.g. the account already has a subscription); the offer is then spent',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersOnboardingProfile: t.procedure
    .output(type({ 'profile?': 'unknown | null' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOnboardingProfile: t.procedure
    .input(
      type({
        email: 'string',
        profile: type({}).describe(
          "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokensDeleteTokenPrefix: t.procedure
    .input(type({ token_prefix: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateScopesTokenPrefix: t.procedure
    .input(type({ token_prefix: 'string', 'scopes?': 'string[] | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateLimitsTokenPrefix: t.procedure
    .input(
      type({
        token_prefix: 'string',
        'expiration?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('new expiration (null = never expires)'),
        'allowed_ips?': type('string[] | null').describe(
          'IPs or CIDRs the token may be used from (null = anywhere)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateLabelTokenPrefix: t.procedure
    .input(type({ token_prefix: 'string', 'label?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokensList: t.procedure
    .input(
      type({
        'exclude_ephemeral?': 'boolean',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(TruncatedTokenSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokensRiskCounts: t.procedure.output(TokenRiskCountsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTokensRiskCountsAsSuperAdmin: t.procedure.output(TokenRiskCountsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTokensListAsSuperAdmin: t.procedure
    .input(
      type({
        'flag?': "'all' | 'superadmin' | 'admin' | 'all_workspaces' | 'never_expires' | 'unused'",
        'search?': 'string',
        'per_page?': 'number.integer',
        'after_last_used_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_token_prefix?': 'string',
      }),
    )
    .output(type(TokenForReviewSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefix: t.procedure
    .input(type({ email: 'string', token_prefix: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
