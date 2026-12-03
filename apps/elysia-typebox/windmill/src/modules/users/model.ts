import { t, type UnwrapSchema } from 'elysia'
import {
  ExportedUserSchema,
  ExternalJwtTokenSchema,
  GlobalUserInfoSchema,
  TokenForReviewSchema,
  TruncatedTokenSchema,
  WorkspaceInviteSchema,
} from '../../components/schemas'

export const UsersModel = {
  setPasswordBody: t.Object({ password: t.String() }),
  getTotpStatusResponse200: t.Object({
    enabled: t.Boolean(),
    required: t.Boolean({
      description: 'whether the instance requires two-factor authentication for password logins',
    }),
  }),
  setupTotpBody: t.Object({ password: t.String() }),
  setupTotpResponse200: t.Object({ secret: t.String(), otpauth_url: t.String() }),
  enableTotpBody: t.Object({ code: t.String() }),
  enableTotpResponse200: t.Object({
    recovery_codes: t.Array(t.String(), {
      description: 'single-use codes accepted in place of an authenticator code, shown only once',
    }),
  }),
  regenerateTotpRecoveryCodesBody: t.Object({ code: t.String() }),
  regenerateTotpRecoveryCodesResponse200: t.Object({
    recovery_codes: t.Array(t.String(), {
      description: 'single-use codes accepted in place of an authenticator code, shown only once',
    }),
  }),
  disableTotpBody: t.Object({ code: t.String() }),
  resetTotpOfUserParams: t.Object({ user: t.String() }),
  listTotpEnabledUsersResponse200: t.Object({
    required: t.Boolean({
      description: 'whether the instance requires two-factor authentication for password logins',
    }),
    users: t.Array(t.String()),
  }),
  setPasswordForUserParams: t.Object({ user: t.String() }),
  setPasswordForUserBody: t.Object({ password: t.String() }),
  setLoginTypeForUserParams: t.Object({ user: t.String() }),
  setLoginTypeForUserBody: t.Object({ login_type: t.String() }),
  createUserGloballyBody: t.Object({
    email: t.String(),
    password: t.Optional(t.String()),
    super_admin: t.Boolean(),
    name: t.Optional(t.String()),
    company: t.Optional(t.String()),
    skip_email: t.Optional(
      t.Boolean({ description: 'Skip sending email notifications to the user' }),
    ),
    login_type: t.Optional(
      t.String({
        description:
          'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
      }),
    ),
  }),
  globalUserUpdateParams: t.Object({ email: t.String() }),
  globalUserUpdateBody: t.Object({
    is_super_admin: t.Optional(t.Boolean()),
    is_devops: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    disabled: t.Optional(t.Boolean()),
  }),
  globalUsernameInfoParams: t.Object({ email: t.String() }),
  globalUsernameInfoResponse200: t.Object({
    username: t.String(),
    workspace_usernames: t.Array(t.Object({ workspace_id: t.String(), username: t.String() })),
  }),
  globalUserRenameParams: t.Object({ email: t.String() }),
  globalUserRenameBody: t.Object({ new_username: t.String() }),
  globalUserChangeEmailParams: t.Object({ email: t.String() }),
  globalUserChangeEmailBody: t.Object({ new_email: t.String() }),
  globalUserDeleteParams: t.Object({ email: t.String() }),
  globalUsersOverwriteBody: t.Array(ExportedUserSchema),
  globalUsersExportResponse200: t.Array(ExportedUserSchema),
  listExtJwtTokensQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    active_only: t.Optional(t.Boolean()),
  }),
  listExtJwtTokensResponse200: t.Array(ExternalJwtTokenSchema),
  listGuestsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  submitOnboardingDataBody: t.Object({
    touch_point: t.Optional(t.String()),
    use_case: t.Optional(t.String()),
  }),
  submitOnboardingDataResponse200: t.String(),
  globalOffboardPreviewParams: t.Object({ email: t.String() }),
  offboardGlobalUserParams: t.Object({ email: t.String() }),
  refreshUserTokenQuery: t.Object({
    if_expiring_in_less_than_s: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getTutorialProgressResponse200: t.Object({
    progress: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    skipped_all: t.Optional(t.Boolean()),
  }),
  updateTutorialProgressBody: t.Object({
    progress: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    skipped_all: t.Optional(t.Boolean()),
  }),
  getRunnableResponse200: t.Object({
    workspace: t.String(),
    endpoint_async: t.String(),
    endpoint_sync: t.String(),
    summary: t.String(),
    description: t.Optional(t.String()),
    kind: t.String(),
  }),
  listWorkspaceInvitesResponse200: t.Array(WorkspaceInviteSchema),
  acceptInviteBody: t.Object({ workspace_id: t.String(), username: t.Optional(t.String()) }),
  declineInviteBody: t.Object({ workspace_id: t.String() }),
  existsEmailParams: t.Object({ email: t.String() }),
  existsEmailResponse200: t.Boolean(),
  listUsersAsSuperAdminQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    active_only: t.Optional(t.Boolean()),
  }),
  listUsersAsSuperAdminResponse200: t.Array(GlobalUserInfoSchema),
  createLoginLinkBody: t.Object({
    email: t.String(),
    expires_in_s: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'link lifetime in seconds, at most 900 (default 600)',
      }),
    ),
    rd: t.Optional(
      t.String({
        description: 'same-origin path the browser lands on after login (default /user/workspaces)',
      }),
    ),
    require_login_type: t.Optional(
      t.String({
        description:
          'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
      }),
    ),
  }),
  createLoginLinkResponse201: t.Object({ url: t.String(), expires_at: t.Date() }),
  getCloudTrialOfferResponse200: t.Object({ offered: t.Boolean() }),
  setCloudTrialOfferBody: t.Object({
    email: t.String(),
    consumed: t.Optional(
      t.Boolean({
        description:
          'mark the offer used (a trial or subscription now exists) instead of recording it',
      }),
    ),
  }),
  goCloudTrialOfferResponse200: t.Object({
    location: t.String(),
    reason: t.Optional(
      t.String({
        description:
          'present when the portal refused (e.g. the account already has a subscription); the offer is then spent',
      }),
    ),
  }),
  getOnboardingProfileResponse200: t.Object({
    profile: t.Optional(t.Union([t.Object({}), t.Null()])),
  }),
  setOnboardingProfileBody: t.Object({
    email: t.String(),
    profile: t.Object(
      {},
      {
        description:
          "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
      },
    ),
  }),
  deleteTokenParams: t.Object({ token_prefix: t.String() }),
  updateTokenScopesParams: t.Object({ token_prefix: t.String() }),
  updateTokenScopesBody: t.Object({ scopes: t.Optional(t.Union([t.Array(t.String()), t.Null()])) }),
  updateTokenLimitsParams: t.Object({ token_prefix: t.String() }),
  updateTokenLimitsBody: t.Object({
    expiration: t.Optional(
      t.Union([t.Date({ description: 'new expiration (null = never expires)' }), t.Null()]),
    ),
    allowed_ips: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'IPs or CIDRs the token may be used from (null = anywhere)',
        }),
        t.Null(),
      ]),
    ),
  }),
  updateTokenLabelParams: t.Object({ token_prefix: t.String() }),
  updateTokenLabelBody: t.Object({ label: t.Optional(t.Union([t.String(), t.Null()])) }),
  listTokensQuery: t.Object({
    exclude_ephemeral: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listTokensResponse200: t.Array(TruncatedTokenSchema),
  listTokensAsSuperAdminQuery: t.Object({
    flag: t.Optional(
      t.UnionEnum(['all', 'superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused'], {
        default: undefined,
      }),
    ),
    search: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    after_last_used_at: t.Optional(t.Date()),
    after_token_prefix: t.Optional(t.String()),
  }),
  listTokensAsSuperAdminResponse200: t.Array(TokenForReviewSchema),
  deleteTokenAsSuperAdminParams: t.Object({ email: t.String(), token_prefix: t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
