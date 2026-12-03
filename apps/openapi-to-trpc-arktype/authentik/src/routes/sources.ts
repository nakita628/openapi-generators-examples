import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthorizationCodeAuthMethodEnumSchema,
  BindingTypeEnumSchema,
  DigestAlgorithmEnumSchema,
  GroupKerberosSourceConnectionRequestSchema,
  GroupKerberosSourceConnectionSchema,
  GroupLDAPSourceConnectionRequestSchema,
  GroupLDAPSourceConnectionSchema,
  GroupMatchingModeEnumSchema,
  GroupOAuthSourceConnectionRequestSchema,
  GroupOAuthSourceConnectionSchema,
  GroupPlexSourceConnectionRequestSchema,
  GroupPlexSourceConnectionSchema,
  GroupSAMLSourceConnectionRequestSchema,
  GroupSAMLSourceConnectionSchema,
  GroupSourceConnectionSchema,
  GroupTelegramSourceConnectionRequestSchema,
  GroupTelegramSourceConnectionSchema,
  KadminTypeEnumSchema,
  KerberosSourceRequestSchema,
  KerberosSourceSchema,
  LDAPDebugSchema,
  LDAPSourceRequestSchema,
  LDAPSourceSchema,
  OAuthSourceRequestSchema,
  OAuthSourceSchema,
  PKCEMethodEnumSchema,
  PaginatedGroupKerberosSourceConnectionListSchema,
  PaginatedGroupLDAPSourceConnectionListSchema,
  PaginatedGroupOAuthSourceConnectionListSchema,
  PaginatedGroupPlexSourceConnectionListSchema,
  PaginatedGroupSAMLSourceConnectionListSchema,
  PaginatedGroupSourceConnectionListSchema,
  PaginatedGroupTelegramSourceConnectionListSchema,
  PaginatedKerberosSourceListSchema,
  PaginatedLDAPSourceListSchema,
  PaginatedOAuthSourceListSchema,
  PaginatedPlexSourceListSchema,
  PaginatedSAMLSourceListSchema,
  PaginatedSCIMSourceGroupListSchema,
  PaginatedSCIMSourceListSchema,
  PaginatedSCIMSourceUserListSchema,
  PaginatedSourceListSchema,
  PaginatedTelegramSourceListSchema,
  PaginatedUserKerberosSourceConnectionListSchema,
  PaginatedUserLDAPSourceConnectionListSchema,
  PaginatedUserOAuthSourceConnectionListSchema,
  PaginatedUserPlexSourceConnectionListSchema,
  PaginatedUserSAMLSourceConnectionListSchema,
  PaginatedUserSourceConnectionListSchema,
  PaginatedUserTelegramSourceConnectionListSchema,
  PlexSourceRequestSchema,
  PlexSourceSchema,
  PolicyEngineModeSchema,
  ProviderTypeEnumSchema,
  RedirectChallengeSchema,
  SAMLMetadataSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLSourceRequestSchema,
  SAMLSourceSchema,
  SCIMSourceGroupRequestSchema,
  SCIMSourceGroupSchema,
  SCIMSourceRequestSchema,
  SCIMSourceSchema,
  SCIMSourceUserRequestSchema,
  SCIMSourceUserSchema,
  ServiceBindMethodEnumSchema,
  SignatureAlgorithmEnumSchema,
  SourceSchema,
  SourceTypeSchema,
  SyncOutgoingTriggerModeEnumSchema,
  SyncStatusSchema,
  TelegramSourceRequestSchema,
  TelegramSourceSchema,
  TypeCreateSchema,
  UsedBySchema,
  UserKerberosSourceConnectionRequestSchema,
  UserKerberosSourceConnectionSchema,
  UserLDAPSourceConnectionRequestSchema,
  UserLDAPSourceConnectionSchema,
  UserMatchingModeEnumSchema,
  UserOAuthSourceConnectionRequestSchema,
  UserOAuthSourceConnectionSchema,
  UserPlexSourceConnectionRequestSchema,
  UserPlexSourceConnectionSchema,
  UserSAMLSourceConnectionRequestSchema,
  UserSAMLSourceConnectionSchema,
  UserSettingSchema,
  UserSourceConnectionSchema,
  UserTelegramSourceConnectionRequestSchema,
  UserTelegramSourceConnectionSchema,
} from '../components'

const t = initTRPC.create()

export const sourcesRouter = t.router({
  getSourcesAll: t.procedure
    .input(
      type({
        'managed?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
        'slug?': 'string',
      }),
    )
    .output(PaginatedSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesAllSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllSlugUsedBy: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllTypes: t.procedure.output(type(TypeCreateSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSourcesAllUserSettings: t.procedure.output(type(UserSettingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSourcesGroupConnectionsAll: t.procedure
    .input(
      type({
        'group?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
      }),
    )
    .output(PaginatedGroupSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsAllId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(GroupSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsAllId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsAllId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsAllId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsAllIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsKerberos: t.procedure
    .input(
      type({
        'group?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
      }),
    )
    .output(PaginatedGroupKerberosSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsKerberos: t.procedure
    .input(GroupKerberosSourceConnectionRequestSchema)
    .output(GroupKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsKerberosId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(GroupKerberosSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsKerberosId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsKerberosId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsKerberosId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsKerberosIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsLdap: t.procedure
    .input(
      type({
        'group?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
      }),
    )
    .output(PaginatedGroupLDAPSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsLdap: t.procedure
    .input(GroupLDAPSourceConnectionRequestSchema)
    .output(GroupLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsLdapId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(GroupLDAPSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsLdapId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsLdapId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsLdapId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsLdapIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsOauth: t.procedure
    .input(
      type({
        'group?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
      }),
    )
    .output(PaginatedGroupOAuthSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsOauth: t.procedure
    .input(GroupOAuthSourceConnectionRequestSchema)
    .output(GroupOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsOauthId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(GroupOAuthSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsOauthId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsOauthId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsOauthId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsOauthIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsPlex: t.procedure
    .input(
      type({
        'group?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
      }),
    )
    .output(PaginatedGroupPlexSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsPlex: t.procedure
    .input(GroupPlexSourceConnectionRequestSchema)
    .output(GroupPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsPlexId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(GroupPlexSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsPlexId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsPlexId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsPlexId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsPlexIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsSaml: t.procedure
    .input(
      type({
        'group?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
      }),
    )
    .output(PaginatedGroupSAMLSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsSaml: t.procedure
    .input(GroupSAMLSourceConnectionRequestSchema)
    .output(GroupSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsSamlId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(GroupSAMLSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsSamlId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsSamlId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsSamlId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsSamlIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsTelegram: t.procedure
    .input(
      type({
        'group?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
      }),
    )
    .output(PaginatedGroupTelegramSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsTelegram: t.procedure
    .input(GroupTelegramSourceConnectionRequestSchema)
    .output(GroupTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsTelegramId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(GroupTelegramSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsTelegramId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsTelegramId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsTelegramId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsTelegramIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberos: t.procedure
    .input(
      type({
        'enabled?': 'boolean',
        'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type\n\n'),
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'password_login_update_internal_password?': 'boolean',
        'pbm_uuid?': 'string.uuid',
        'realm?': 'string',
        'search?': 'string',
        'slug?': 'string',
        'spnego_server_name?': 'string',
        'sync_principal?': 'string',
        'sync_users?': 'boolean',
        'sync_users_password?': 'boolean',
      }),
    )
    .output(PaginatedKerberosSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesKerberos: t.procedure
    .input(KerberosSourceRequestSchema)
    .output(KerberosSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberosSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(KerberosSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesKerberosSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        realm: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Kerberos realm'),
        'krb5_conf?': type('string').describe(
          'Custom krb5.conf to use. Uses the system one by default',
        ),
        'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
        'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
        'sync_users_password?': type('boolean').describe(
          'When a user changes their password, sync it back to Kerberos',
        ),
        'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
        'sync_password?': type('string').describe('Password to authenticate to kadmin for sync'),
        'sync_keytab?': type('string').describe(
          'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
        ),
        'sync_ccache?': type('string').describe(
          'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
        ),
        'spnego_server_name?': type('string').describe(
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
        ),
        'spnego_keytab?': type('string').describe(
          'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
        ),
        'spnego_ccache?': type('string').describe(
          'Credential cache to use for SPNEGO in form type:residual',
        ),
        'password_login_update_internal_password?': type('boolean').describe(
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
        ),
        'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
          'When to trigger sync for outgoing providers',
        ),
      }),
    )
    .output(KerberosSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesKerberosSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesKerberosSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        'realm?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Kerberos realm'),
        'krb5_conf?': type('string').describe(
          'Custom krb5.conf to use. Uses the system one by default',
        ),
        'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
        'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
        'sync_users_password?': type('boolean').describe(
          'When a user changes their password, sync it back to Kerberos',
        ),
        'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
        'sync_password?': type('string').describe('Password to authenticate to kadmin for sync'),
        'sync_keytab?': type('string').describe(
          'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
        ),
        'sync_ccache?': type('string').describe(
          'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
        ),
        'spnego_server_name?': type('string').describe(
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
        ),
        'spnego_keytab?': type('string').describe(
          'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
        ),
        'spnego_ccache?': type('string').describe(
          'Credential cache to use for SPNEGO in form type:residual',
        ),
        'password_login_update_internal_password?': type('boolean').describe(
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
        ),
        'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
          'When to trigger sync for outgoing providers',
        ),
      }),
    )
    .output(KerberosSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberosSlugSyncStatus: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberosSlugUsedBy: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdap: t.procedure
    .input(
      type({
        'additional_group_dn?': 'string',
        'additional_user_dn?': 'string',
        'base_dn?': 'string',
        'bind_cn?': 'string',
        'client_certificate?': 'string.uuid',
        'delete_not_found_objects?': 'boolean',
        'enabled?': 'boolean',
        'group_membership_field?': 'string',
        'group_object_filter?': 'string',
        'group_property_mappings?': 'string.uuid[]',
        'lookup_groups_from_user?': 'boolean',
        'name?': 'string',
        'object_uniqueness_field?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'password_login_update_internal_password?': 'boolean',
        'pbm_uuid?': 'string.uuid',
        'peer_certificate?': 'string.uuid',
        'search?': 'string',
        'server_uri?': 'string',
        'service_bind_method?': ServiceBindMethodEnumSchema.describe(
          'Authentication method used for LDAP synchronization and writeback.\n\n',
        ),
        'slug?': 'string',
        'sni?': 'boolean',
        'start_tls?': 'boolean',
        'sync_group_hierarchy?': 'boolean',
        'sync_groups?': 'boolean',
        'sync_parent_group?': 'string.uuid',
        'sync_users?': 'boolean',
        'sync_users_password?': 'boolean',
        'user_membership_attribute?': 'string',
        'user_object_filter?': 'string',
        'user_property_mappings?': 'string.uuid[]',
      }),
    )
    .output(PaginatedLDAPSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesLdap: t.procedure
    .input(LDAPSourceRequestSchema)
    .output(LDAPSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(LDAPSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesLdapSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        server_uri: type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'peer_certificate?': type('string.uuid | null').describe(
          "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        ),
        'client_certificate?': type('string.uuid | null').describe(
          "Client certificate to authenticate against the LDAP Server's Certificate.",
        ),
        'bind_cn?': 'string',
        'bind_password?': 'string',
        'service_bind_method?': ServiceBindMethodEnumSchema.describe(
          'Authentication method used for LDAP synchronization and writeback.',
        ),
        'start_tls?': 'boolean',
        'sni?': 'boolean',
        base_dn: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
        'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
        'user_object_filter?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Consider Objects matching this filter to be Users.'),
        'group_object_filter?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Consider Objects matching this filter to be Groups.'),
        'group_membership_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field which contains members of a group.'),
        'user_membership_attribute?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Attribute which matches the value of `group_membership_field`.'),
        'object_uniqueness_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field which contains a unique Identifier.'),
        'password_login_update_internal_password?': type('boolean').describe(
          'Update internal authentik password when login succeeds with LDAP',
        ),
        'sync_users?': 'boolean',
        'sync_users_password?': type('boolean').describe(
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
        ),
        'sync_groups?': 'boolean',
        'sync_parent_group?': 'string.uuid | null',
        'lookup_groups_from_user?': type('boolean').describe(
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
        ),
        'delete_not_found_objects?': type('boolean').describe(
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
        ),
        'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
          'When to trigger sync for outgoing providers',
        ),
        'sync_group_hierarchy?': type('boolean').describe(
          'Sync group parentage/hierarchy from LDAP directories.',
        ),
      }),
    )
    .output(LDAPSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesLdapSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesLdapSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        'server_uri?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'peer_certificate?': type('string.uuid | null').describe(
          "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        ),
        'client_certificate?': type('string.uuid | null').describe(
          "Client certificate to authenticate against the LDAP Server's Certificate.",
        ),
        'bind_cn?': 'string',
        'bind_password?': 'string',
        'service_bind_method?': ServiceBindMethodEnumSchema.describe(
          'Authentication method used for LDAP synchronization and writeback.',
        ),
        'start_tls?': 'boolean',
        'sni?': 'boolean',
        'base_dn?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
        'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
        'user_object_filter?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Consider Objects matching this filter to be Users.'),
        'group_object_filter?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Consider Objects matching this filter to be Groups.'),
        'group_membership_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field which contains members of a group.'),
        'user_membership_attribute?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Attribute which matches the value of `group_membership_field`.'),
        'object_uniqueness_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field which contains a unique Identifier.'),
        'password_login_update_internal_password?': type('boolean').describe(
          'Update internal authentik password when login succeeds with LDAP',
        ),
        'sync_users?': 'boolean',
        'sync_users_password?': type('boolean').describe(
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
        ),
        'sync_groups?': 'boolean',
        'sync_parent_group?': 'string.uuid | null',
        'lookup_groups_from_user?': type('boolean').describe(
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
        ),
        'delete_not_found_objects?': type('boolean').describe(
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
        ),
        'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
          'When to trigger sync for outgoing providers',
        ),
        'sync_group_hierarchy?': type('boolean').describe(
          'Sync group parentage/hierarchy from LDAP directories.',
        ),
      }),
    )
    .output(LDAPSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugDebug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(LDAPDebugSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugSyncStatus: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugUsedBy: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauth: t.procedure
    .input(
      type({
        'access_token_url?': 'string',
        'additional_scopes?': 'string',
        'authentication_flow?': 'string.uuid',
        'authorization_url?': 'string',
        'consumer_key?': 'string',
        'enabled?': 'boolean',
        'enrollment_flow?': 'string.uuid',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.\n\n',
        ),
        'has_jwks?': 'boolean',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'profile_url?': 'string',
        'provider_type?': 'string',
        'request_token_url?': 'string',
        'search?': 'string',
        'slug?': 'string',
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
      }),
    )
    .output(PaginatedOAuthSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesOauth: t.procedure
    .input(OAuthSourceRequestSchema)
    .output(OAuthSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauthSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(OAuthSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesOauthSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        provider_type: ProviderTypeEnumSchema,
        'request_token_url?': type('string | null').describe(
          'URL used to request the initial token. This URL is only required for OAuth 1.',
        ),
        'authorization_url?': type('string | null').describe(
          'URL the user is redirect to to conest the flow.',
        ),
        'access_token_url?': type('string | null').describe(
          'URL used by authentik to retrieve tokens.',
        ),
        'profile_url?': type('string | null').describe(
          'URL used by authentik to get user information.',
        ),
        'pkce?': PKCEMethodEnumSchema,
        consumer_key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'consumer_secret?': 'string',
        'additional_scopes?': 'string',
        'oidc_well_known_url?': 'string',
        'oidc_jwks_url?': 'string',
        'oidc_jwks?': type({ '[string]': 'unknown' }),
        'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
          'How to perform authentication during an authorization_code token request flow',
        ),
      }),
    )
    .output(OAuthSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesOauthSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesOauthSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        'provider_type?': ProviderTypeEnumSchema,
        'request_token_url?': type('string | null').describe(
          'URL used to request the initial token. This URL is only required for OAuth 1.',
        ),
        'authorization_url?': type('string | null').describe(
          'URL the user is redirect to to conest the flow.',
        ),
        'access_token_url?': type('string | null').describe(
          'URL used by authentik to retrieve tokens.',
        ),
        'profile_url?': type('string | null').describe(
          'URL used by authentik to get user information.',
        ),
        'pkce?': PKCEMethodEnumSchema,
        'consumer_key?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'consumer_secret?': 'string',
        'additional_scopes?': 'string',
        'oidc_well_known_url?': 'string',
        'oidc_jwks_url?': 'string',
        'oidc_jwks?': type({ '[string]': 'unknown' }),
        'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
          'How to perform authentication during an authorization_code token request flow',
        ),
      }),
    )
    .output(OAuthSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauthSlugUsedBy: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauthSourceTypes: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(type(SourceTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesPlex: t.procedure
    .input(
      type({
        'allow_friends?': 'boolean',
        'authentication_flow?': 'string.uuid',
        'client_id?': 'string',
        'enabled?': 'boolean',
        'enrollment_flow?': 'string.uuid',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.\n\n',
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'search?': 'string',
        'slug?': 'string',
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
      }),
    )
    .output(PaginatedPlexSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesPlex: t.procedure
    .input(PlexSourceRequestSchema)
    .output(PlexSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesPlexSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(PlexSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesPlexSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        'client_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Client identifier used to talk to Plex.'),
        'allowed_servers?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe(
            'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
          ),
        'allow_friends?': type('boolean').describe(
          "Allow friends to authenticate, even if you don't share a server.",
        ),
        plex_token: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Plex token used to check friends'),
      }),
    )
    .output(PlexSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesPlexSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesPlexSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        'client_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Client identifier used to talk to Plex.'),
        'allowed_servers?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe(
            'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
          ),
        'allow_friends?': type('boolean').describe(
          "Allow friends to authenticate, even if you don't share a server.",
        ),
        'plex_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Plex token used to check friends'),
      }),
    )
    .output(PlexSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesPlexSlugUsedBy: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesPlexRedeemToken: t.procedure
    .input(
      type({
        'slug?': 'string',
        plex_token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(RedirectChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesPlexRedeemTokenAuthenticated: t.procedure
    .input(
      type({
        'slug?': 'string',
        plex_token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSaml: t.procedure
    .input(
      type({
        'allow_idp_initiated?': 'boolean',
        'authentication_flow?': 'string.uuid',
        'binding_type?': BindingTypeEnumSchema,
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'enabled?': 'boolean',
        'enrollment_flow?': 'string.uuid',
        'force_authn?': 'boolean',
        'issuer_override?': 'string',
        'managed?': 'string',
        'name?': 'string',
        'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
          'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
        ),
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'pre_authentication_flow?': 'string.uuid',
        'search?': 'string',
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signed_assertion?': 'boolean',
        'signed_response?': 'boolean',
        'signing_kp?': 'string.uuid',
        'slo_url?': 'string',
        'slug?': 'string',
        'sso_url?': 'string',
        'temporary_user_delete_after?': 'string',
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
        'verification_kp?': 'string.uuid',
      }),
    )
    .output(PaginatedSAMLSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesSaml: t.procedure
    .input(SAMLSourceRequestSchema)
    .output(SAMLSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSamlSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SAMLSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesSamlSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
        'issuer_override?': type('string').describe(
          'Also known as Entity ID. Defaults to the Metadata URL.',
        ),
        sso_url: type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('URL that the initial Login request is sent to.'),
        'slo_url?': type('string.url | null').describe(
          'Optional URL if your IDP supports Single-Logout.',
        ),
        'allow_idp_initiated?': type('boolean').describe(
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
        ),
        'force_authn?': type('boolean').describe(
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
        ),
        'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
          'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
        ),
        'binding_type?': BindingTypeEnumSchema,
        'verification_kp?': type('string.uuid | null').describe(
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        ),
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Identity Provider.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'temporary_user_delete_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
          ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'signed_assertion?': 'boolean',
        'signed_response?': 'boolean',
      }),
    )
    .output(SAMLSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesSamlSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesSamlSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        'pre_authentication_flow?': type('string.uuid').describe(
          'Flow used before authentication.',
        ),
        'issuer_override?': type('string').describe(
          'Also known as Entity ID. Defaults to the Metadata URL.',
        ),
        'sso_url?': type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('URL that the initial Login request is sent to.'),
        'slo_url?': type('string.url | null').describe(
          'Optional URL if your IDP supports Single-Logout.',
        ),
        'allow_idp_initiated?': type('boolean').describe(
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
        ),
        'force_authn?': type('boolean').describe(
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
        ),
        'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
          'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
        ),
        'binding_type?': BindingTypeEnumSchema,
        'verification_kp?': type('string.uuid | null').describe(
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        ),
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Identity Provider.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'temporary_user_delete_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
          ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'signed_assertion?': 'boolean',
        'signed_response?': 'boolean',
      }),
    )
    .output(SAMLSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSamlSlugMetadata: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SAMLMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSamlSlugUsedBy: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScim: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
        'slug?': 'string',
      }),
    )
    .output(PaginatedSCIMSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesScim: t.procedure
    .input(SCIMSourceRequestSchema)
    .output(SCIMSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SCIMSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SCIMSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesScimSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SCIMSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimSlugUsedBy: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimGroups: t.procedure
    .input(
      type({
        'group__group_uuid?': 'string.uuid',
        'group__name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
      }),
    )
    .output(PaginatedSCIMSourceGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesScimGroups: t.procedure
    .input(SCIMSourceGroupRequestSchema)
    .output(SCIMSourceGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimGroupsId: t.procedure
    .input(type({ id: 'string' }))
    .output(SCIMSourceGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimGroupsId: t.procedure
    .input(
      type({
        id: 'string',
        external_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        group: 'string.uuid',
        source: 'string.uuid',
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(SCIMSourceGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimGroupsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesScimGroupsId: t.procedure
    .input(
      type({
        id: 'string',
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'group?': 'string.uuid',
        'source?': 'string.uuid',
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(SCIMSourceGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimGroupsIdUsedBy: t.procedure
    .input(type({ id: 'string' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimUsers: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
        'user__id?': 'number.integer',
        'user__username?': 'string',
      }),
    )
    .output(PaginatedSCIMSourceUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesScimUsers: t.procedure
    .input(SCIMSourceUserRequestSchema)
    .output(SCIMSourceUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimUsersId: t.procedure
    .input(type({ id: 'string' }))
    .output(SCIMSourceUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimUsersId: t.procedure
    .input(
      type({
        id: 'string',
        external_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        user: 'number.integer',
        source: 'string.uuid',
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(SCIMSourceUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimUsersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesScimUsersId: t.procedure
    .input(
      type({
        id: 'string',
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user?': 'number.integer',
        'source?': 'string.uuid',
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(SCIMSourceUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimUsersIdUsedBy: t.procedure
    .input(type({ id: 'string' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesTelegram: t.procedure
    .input(
      type({
        'authentication_flow?': 'string.uuid',
        'bot_username?': 'string',
        'enabled?': 'boolean',
        'enrollment_flow?': 'string.uuid',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.\n\n',
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'request_message_access?': 'boolean',
        'search?': 'string',
        'slug?': 'string',
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
      }),
    )
    .output(PaginatedTelegramSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesTelegram: t.procedure
    .input(TelegramSourceRequestSchema)
    .output(TelegramSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesTelegramSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(TelegramSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesTelegramSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        bot_username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Telegram bot username'),
        bot_token: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Telegram bot token'),
        'request_message_access?': type('boolean').describe(
          'Request access to send messages from your bot.',
        ),
        pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
      }),
    )
    .output(TelegramSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesTelegramSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesTelegramSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': 'boolean',
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': 'string.uuid[]',
        'group_property_mappings?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': 'string',
        'bot_username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Telegram bot username'),
        'bot_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Telegram bot token'),
        'request_message_access?': type('boolean').describe(
          'Request access to send messages from your bot.',
        ),
        'pre_authentication_flow?': type('string.uuid').describe(
          'Flow used before authentication.',
        ),
      }),
    )
    .output(TelegramSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesTelegramSlugConnectUser: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        id: 'number.integer',
        'first_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'last_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'photo_url?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        auth_date: 'number.integer',
        hash: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(UserTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesTelegramSlugUsedBy: t.procedure
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAll: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedUserSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAllId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsAllId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsAllId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsAllId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAllIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsKerberos: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedUserKerberosSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsKerberos: t.procedure
    .input(UserKerberosSourceConnectionRequestSchema)
    .output(UserKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsKerberosId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserKerberosSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsKerberosId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsKerberosId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsKerberosId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsKerberosIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsLdap: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedUserLDAPSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsLdap: t.procedure
    .input(UserLDAPSourceConnectionRequestSchema)
    .output(UserLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsLdapId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserLDAPSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsLdapId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsLdapId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsLdapId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsLdapIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsOauth: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedUserOAuthSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsOauth: t.procedure
    .input(UserOAuthSourceConnectionRequestSchema)
    .output(UserOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsOauthId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserOAuthSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsOauthId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'access_token?': 'string | null',
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(UserOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsOauthId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsOauthId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'access_token?': 'string | null',
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(UserOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsOauthIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsPlex: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedUserPlexSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsPlex: t.procedure
    .input(UserPlexSourceConnectionRequestSchema)
    .output(UserPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsPlexId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserPlexSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsPlexId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        plex_token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsPlexId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsPlexId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'plex_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsPlexIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsSaml: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedUserSAMLSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsSaml: t.procedure
    .input(UserSAMLSourceConnectionRequestSchema)
    .output(UserSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsSamlId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserSAMLSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsSamlId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsSamlId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsSamlId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsSamlIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsTelegram: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source__slug?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedUserTelegramSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsTelegram: t.procedure
    .input(UserTelegramSourceConnectionRequestSchema)
    .output(UserTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsTelegramId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserTelegramSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsTelegramId: t.procedure
    .input(
      type({
        id: 'number.integer',
        source: 'string.uuid',
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsTelegramId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsTelegramId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'source?': 'string.uuid',
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsTelegramIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
