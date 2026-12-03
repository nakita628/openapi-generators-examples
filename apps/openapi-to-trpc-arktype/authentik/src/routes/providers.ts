import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClientTypeEnumSchema,
  CompatibilityModeEnumSchema,
  DigestAlgorithmEnumSchema,
  EncryptionAlgorithmEnumSchema,
  ForceBindingEnumSchema,
  GoogleWorkspaceProviderGroupRequestSchema,
  GoogleWorkspaceProviderGroupSchema,
  GoogleWorkspaceProviderRequestSchema,
  GoogleWorkspaceProviderSchema,
  GoogleWorkspaceProviderUserRequestSchema,
  GoogleWorkspaceProviderUserSchema,
  GrantTypeEnumSchema,
  IssuerModeEnumSchema,
  LDAPAPIAccessModeSchema,
  LDAPProviderRequestSchema,
  LDAPProviderSchema,
  MicrosoftEntraProviderGroupRequestSchema,
  MicrosoftEntraProviderGroupSchema,
  MicrosoftEntraProviderRequestSchema,
  MicrosoftEntraProviderSchema,
  MicrosoftEntraProviderUserRequestSchema,
  MicrosoftEntraProviderUserSchema,
  OAuth2DynamicClientRegistrationRequestSchema,
  OAuth2DynamicClientRegistrationSchema,
  OAuth2ProviderLogoutMethodEnumSchema,
  OAuth2ProviderRequestSchema,
  OAuth2ProviderSchema,
  OAuth2ProviderSetupURLsSchema,
  OutgoingSyncDeleteActionSchema,
  PaginatedGoogleWorkspaceProviderGroupListSchema,
  PaginatedGoogleWorkspaceProviderListSchema,
  PaginatedGoogleWorkspaceProviderUserListSchema,
  PaginatedLDAPProviderListSchema,
  PaginatedMicrosoftEntraProviderGroupListSchema,
  PaginatedMicrosoftEntraProviderListSchema,
  PaginatedMicrosoftEntraProviderUserListSchema,
  PaginatedOAuth2DynamicClientRegistrationListSchema,
  PaginatedOAuth2ProviderListSchema,
  PaginatedProviderListSchema,
  PaginatedProxyProviderListSchema,
  PaginatedRACProviderListSchema,
  PaginatedRadiusProviderListSchema,
  PaginatedSAMLProviderListSchema,
  PaginatedSCIMProviderGroupListSchema,
  PaginatedSCIMProviderListSchema,
  PaginatedSCIMProviderUserListSchema,
  PaginatedSSFProviderListSchema,
  PaginatedWSFederationProviderListSchema,
  PolicyEngineModeSchema,
  PropertyMappingPreviewSchema,
  ProviderSchema,
  ProxyModeSchema,
  ProxyProviderRequestSchema,
  ProxyProviderSchema,
  RACProviderAuthModeEnumSchema,
  RACProviderRequestSchema,
  RACProviderSchema,
  RadiusProviderRequestSchema,
  RadiusProviderSchema,
  RedirectURIRequestSchema,
  SAMLBindingsEnumSchema,
  SAMLLogoutMethodsSchema,
  SAMLMetadataSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLProviderRequestSchema,
  SAMLProviderSchema,
  SCIMAuthenticationModeEnumSchema,
  SCIMProviderGroupRequestSchema,
  SCIMProviderGroupSchema,
  SCIMProviderRequestSchema,
  SCIMProviderSchema,
  SCIMProviderUserRequestSchema,
  SCIMProviderUserSchema,
  SSFProviderRequestSchema,
  SSFProviderSchema,
  SignatureAlgorithmEnumSchema,
  SubModeEnumSchema,
  SyncObjectModelEnumSchema,
  SyncObjectResultSchema,
  SyncStatusSchema,
  TypeCreateSchema,
  UsedBySchema,
  WSFedSAMLVersionEnumSchema,
  WSFederationProviderRequestSchema,
  WSFederationProviderSchema,
} from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProvidersAll: t.procedure
    .input(
      type({
        'application__isnull?': 'boolean',
        'backchannel?': 'boolean',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersAllId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersAllId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersAllIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersAllTypes: t.procedure.output(type(TypeCreateSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersGoogleWorkspace: t.procedure
    .input(
      type({
        'delegated_subject?': 'string',
        'exclude_users_service_account?': 'boolean',
        'group_filters?': 'string.uuid[]',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedGoogleWorkspaceProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspace: t.procedure
    .input(GoogleWorkspaceProviderRequestSchema)
    .output(GoogleWorkspaceProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(GoogleWorkspaceProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersGoogleWorkspaceId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': 'string.uuid[]',
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        delegated_subject: type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        credentials: type({ '[string]': 'unknown' }),
        'scopes?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'exclude_users_service_account?': 'boolean',
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'user_delete_action?': OutgoingSyncDeleteActionSchema,
        'group_delete_action?': OutgoingSyncDeleteActionSchema,
        default_group_email_domain: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
      }),
    )
    .output(GoogleWorkspaceProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersGoogleWorkspaceId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': 'string.uuid[]',
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        'delegated_subject?': type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'credentials?': type({ '[string]': 'unknown' }),
        'scopes?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'exclude_users_service_account?': 'boolean',
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'user_delete_action?': OutgoingSyncDeleteActionSchema,
        'group_delete_action?': OutgoingSyncDeleteActionSchema,
        'default_group_email_domain?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
      }),
    )
    .output(GoogleWorkspaceProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspaceIdSyncObject: t.procedure
    .input(
      type({
        id: 'number.integer',
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'override_dry_run?': 'boolean',
      }),
    )
    .output(SyncObjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceIdSyncStatus: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceGroups: t.procedure
    .input(
      type({
        'group__group_uuid?': 'string.uuid',
        'group__name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider__id?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedGoogleWorkspaceProviderGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspaceGroups: t.procedure
    .input(GoogleWorkspaceProviderGroupRequestSchema)
    .output(GoogleWorkspaceProviderGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceGroupsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GoogleWorkspaceProviderGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceGroupsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceGroupsIdUsedBy: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceUsers: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider__id?': 'number.integer',
        'search?': 'string',
        'user__id?': 'number.integer',
        'user__username?': 'string',
      }),
    )
    .output(PaginatedGoogleWorkspaceProviderUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspaceUsers: t.procedure
    .input(GoogleWorkspaceProviderUserRequestSchema)
    .output(GoogleWorkspaceProviderUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceUsersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GoogleWorkspaceProviderUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceUsersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceUsersIdUsedBy: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersLdap: t.procedure
    .input(
      type({
        'application__isnull?': 'boolean',
        'authorization_flow__slug__iexact?': 'string',
        'base_dn__iexact?': 'string',
        'certificate__kp_uuid__iexact?': 'string.uuid',
        'certificate__name__iexact?': 'string',
        'gid_start_number__iexact?': 'number.integer',
        'name__iexact?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'tls_server_name__iexact?': 'string',
        'uid_start_number__iexact?': 'number.integer',
      }),
    )
    .output(PaginatedLDAPProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersLdap: t.procedure
    .input(LDAPProviderRequestSchema)
    .output(LDAPProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersLdapId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(LDAPProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersLdapId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'base_dn?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('DN under which objects are accessible.'),
        'certificate?': 'string.uuid | null',
        'tls_server_name?': 'string',
        'uid_start_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
        ),
        'gid_start_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
        ),
        'search_mode?': LDAPAPIAccessModeSchema,
        'bind_mode?': LDAPAPIAccessModeSchema,
        'mfa_support?': type('boolean').describe(
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        ),
      }),
    )
    .output(LDAPProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersLdapId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersLdapId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'base_dn?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('DN under which objects are accessible.'),
        'certificate?': 'string.uuid | null',
        'tls_server_name?': 'string',
        'uid_start_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
        ),
        'gid_start_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
        ),
        'search_mode?': LDAPAPIAccessModeSchema,
        'bind_mode?': LDAPAPIAccessModeSchema,
        'mfa_support?': type('boolean').describe(
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        ),
      }),
    )
    .output(LDAPProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersLdapIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntra: t.procedure
    .input(
      type({
        'exclude_users_service_account?': 'boolean',
        'group_filters?': 'string.uuid[]',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedMicrosoftEntraProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntra: t.procedure
    .input(MicrosoftEntraProviderRequestSchema)
    .output(MicrosoftEntraProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(MicrosoftEntraProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersMicrosoftEntraId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': 'string.uuid[]',
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        client_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        client_secret: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        tenant_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'exclude_users_service_account?': 'boolean',
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'user_delete_action?': OutgoingSyncDeleteActionSchema,
        'group_delete_action?': OutgoingSyncDeleteActionSchema,
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
      }),
    )
    .output(MicrosoftEntraProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersMicrosoftEntraId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': 'string.uuid[]',
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        'client_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'tenant_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'exclude_users_service_account?': 'boolean',
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'user_delete_action?': OutgoingSyncDeleteActionSchema,
        'group_delete_action?': OutgoingSyncDeleteActionSchema,
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
      }),
    )
    .output(MicrosoftEntraProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntraIdSyncObject: t.procedure
    .input(
      type({
        id: 'number.integer',
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'override_dry_run?': 'boolean',
      }),
    )
    .output(SyncObjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraIdSyncStatus: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraGroups: t.procedure
    .input(
      type({
        'group__group_uuid?': 'string.uuid',
        'group__name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider__id?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedMicrosoftEntraProviderGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntraGroups: t.procedure
    .input(MicrosoftEntraProviderGroupRequestSchema)
    .output(MicrosoftEntraProviderGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraGroupsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(MicrosoftEntraProviderGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraGroupsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraGroupsIdUsedBy: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraUsers: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider__id?': 'number.integer',
        'search?': 'string',
        'user__id?': 'number.integer',
        'user__username?': 'string',
      }),
    )
    .output(PaginatedMicrosoftEntraProviderUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntraUsers: t.procedure
    .input(MicrosoftEntraProviderUserRequestSchema)
    .output(MicrosoftEntraProviderUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraUsersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(MicrosoftEntraProviderUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraUsersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraUsersIdUsedBy: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2: t.procedure
    .input(
      type({
        'access_code_validity?': 'string',
        'access_token_validity?': 'string',
        'application?': 'string.uuid',
        'authorization_flow?': 'string.uuid',
        'client_id?': 'string',
        'client_type?': ClientTypeEnumSchema.describe(
          'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable\n\n',
        ),
        'include_claims_in_id_token?': 'boolean',
        'issuer_mode?': IssuerModeEnumSchema.describe(
          'Configure how the issuer field of the ID Token should be filled.\n\n',
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'property_mappings?': 'string.uuid[]',
        'refresh_token_validity?': 'string',
        'search?': 'string',
        'signing_key?': 'string.uuid',
        'sub_mode?': SubModeEnumSchema.describe(
          'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.\n\n',
        ),
      }),
    )
    .output(PaginatedOAuth2ProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersOauth2: t.procedure
    .input(OAuth2ProviderRequestSchema)
    .output(OAuth2ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2Dcr: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedOAuth2DynamicClientRegistrationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersOauth2Dcr: t.procedure
    .input(OAuth2DynamicClientRegistrationRequestSchema)
    .output(OAuth2DynamicClientRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2DcrPbmUuid: t.procedure
    .input(type({ pbm_uuid: 'string.uuid' }))
    .output(OAuth2DynamicClientRegistrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersOauth2DcrPbmUuid: t.procedure
    .input(
      type({
        pbm_uuid: 'string.uuid',
        provider: 'number.integer',
        'default_application_group?': type('string').describe(
          'Group to assign to automatically created applications.',
        ),
        'override_authorization_flow?': type('string.uuid | null').describe(
          'Authorization flow applied to dynamically registered clients.',
        ),
        'override_invalidation_flow?': 'string.uuid | null',
        'override_property_mappings?': type('string.uuid[]').describe(
          'Scope mappings applied to dynamically registered clients.',
        ),
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        'allowed_grant_types?': type(GrantTypeEnumSchema)
          .array()
          .describe('If empty, all grant types are allowed.'),
        'policy_engine_mode?': PolicyEngineModeSchema,
      }),
    )
    .output(OAuth2DynamicClientRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersOauth2DcrPbmUuid: t.procedure
    .input(type({ pbm_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersOauth2DcrPbmUuid: t.procedure
    .input(
      type({
        pbm_uuid: 'string.uuid',
        'provider?': 'number.integer',
        'default_application_group?': type('string').describe(
          'Group to assign to automatically created applications.',
        ),
        'override_authorization_flow?': type('string.uuid | null').describe(
          'Authorization flow applied to dynamically registered clients.',
        ),
        'override_invalidation_flow?': 'string.uuid | null',
        'override_property_mappings?': type('string.uuid[]').describe(
          'Scope mappings applied to dynamically registered clients.',
        ),
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        'allowed_grant_types?': type(GrantTypeEnumSchema)
          .array()
          .describe('If empty, all grant types are allowed.'),
        'policy_engine_mode?': PolicyEngineModeSchema,
      }),
    )
    .output(OAuth2DynamicClientRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2Id: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(OAuth2ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersOauth2Id: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'client_type?': ClientTypeEnumSchema.describe(
          'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
        ),
        'grant_types?': type(GrantTypeEnumSchema).array(),
        'client_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'access_code_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_threshold?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
          ),
        'include_claims_in_id_token?': type('boolean').describe(
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
        ),
        'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
        'encryption_key?': type('string.uuid | null').describe(
          'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        ),
        redirect_uris: type(RedirectURIRequestSchema).array(),
        'logout_uri?': 'string.url',
        'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
          'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
        ),
        'sub_mode?': SubModeEnumSchema.describe(
          'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
        ),
        'issuer_mode?': IssuerModeEnumSchema.describe(
          'Configure how the issuer field of the ID Token should be filled.',
        ),
        'jwt_federation_sources?': 'string.uuid[]',
        'jwt_federation_providers?': 'number.integer[]',
      }),
    )
    .output(OAuth2ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersOauth2Id: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersOauth2Id: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'client_type?': ClientTypeEnumSchema.describe(
          'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
        ),
        'grant_types?': type(GrantTypeEnumSchema).array(),
        'client_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'access_code_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_threshold?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
          ),
        'include_claims_in_id_token?': type('boolean').describe(
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
        ),
        'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
        'encryption_key?': type('string.uuid | null').describe(
          'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        ),
        'redirect_uris?': type(RedirectURIRequestSchema).array(),
        'logout_uri?': 'string.url',
        'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
          'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
        ),
        'sub_mode?': SubModeEnumSchema.describe(
          'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
        ),
        'issuer_mode?': IssuerModeEnumSchema.describe(
          'Configure how the issuer field of the ID Token should be filled.',
        ),
        'jwt_federation_sources?': 'string.uuid[]',
        'jwt_federation_providers?': 'number.integer[]',
      }),
    )
    .output(OAuth2ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdPreviewUser: t.procedure
    .input(type({ 'for_user?': 'number.integer', id: 'number.integer' }))
    .output(PropertyMappingPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdSetupUrls: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(OAuth2ProviderSetupURLsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProxy: t.procedure
    .input(
      type({
        'application__isnull?': 'boolean',
        'authorization_flow__slug__iexact?': 'string',
        'basic_auth_enabled__iexact?': 'boolean',
        'basic_auth_password_attribute__iexact?': 'string',
        'basic_auth_user_attribute__iexact?': 'string',
        'certificate__kp_uuid__iexact?': 'string.uuid',
        'certificate__name__iexact?': 'string',
        'cookie_domain__iexact?': 'string',
        'external_host__iexact?': 'string',
        'internal_host__iexact?': 'string',
        'internal_host_ssl_validation__iexact?': 'boolean',
        'mode__iexact?': 'string',
        'name__iexact?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'property_mappings__iexact?': 'string.uuid[]',
        'search?': 'string',
        'skip_path_regex__iexact?': 'string',
      }),
    )
    .output(PaginatedProxyProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersProxy: t.procedure
    .input(ProxyProviderRequestSchema)
    .output(ProxyProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProxyId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ProxyProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersProxyId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'internal_host?': 'string.url',
        external_host: type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'internal_host_ssl_validation?': type('boolean').describe(
          'Validate SSL Certificates of upstream servers',
        ),
        'certificate?': 'string.uuid | null',
        'skip_path_regex?': type('string').describe(
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
        ),
        'basic_auth_enabled?': type('boolean').describe(
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
        ),
        'basic_auth_password_attribute?': type('string').describe(
          'User/Group Attribute used for the password part of the HTTP-Basic Header.',
        ),
        'basic_auth_user_attribute?': type('string').describe(
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
        ),
        'mode?': ProxyModeSchema.describe(
          'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
        ),
        'intercept_header_auth?': type('boolean').describe(
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
        ),
        'cookie_domain?': 'string',
        'jwt_federation_sources?': 'string.uuid[]',
        'jwt_federation_providers?': 'number.integer[]',
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
      }),
    )
    .output(ProxyProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersProxyId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersProxyId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'internal_host?': 'string.url',
        'external_host?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'internal_host_ssl_validation?': type('boolean').describe(
          'Validate SSL Certificates of upstream servers',
        ),
        'certificate?': 'string.uuid | null',
        'skip_path_regex?': type('string').describe(
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
        ),
        'basic_auth_enabled?': type('boolean').describe(
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
        ),
        'basic_auth_password_attribute?': type('string').describe(
          'User/Group Attribute used for the password part of the HTTP-Basic Header.',
        ),
        'basic_auth_user_attribute?': type('string').describe(
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
        ),
        'mode?': ProxyModeSchema.describe(
          'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
        ),
        'intercept_header_auth?': type('boolean').describe(
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
        ),
        'cookie_domain?': 'string',
        'jwt_federation_sources?': 'string.uuid[]',
        'jwt_federation_providers?': 'number.integer[]',
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
      }),
    )
    .output(ProxyProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProxyIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRac: t.procedure
    .input(
      type({
        'application__isnull?': 'boolean',
        'name__iexact?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedRACProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersRac: t.procedure
    .input(RACProviderRequestSchema)
    .output(RACProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRacId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(RACProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersRacId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'settings?': type({ '[string]': 'unknown' }),
        'access_group?': type('string.uuid | null').describe(
          'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        ),
        'maximum_connections?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
        ),
        'auth_mode?': RACProviderAuthModeEnumSchema,
        'connection_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'delete_token_on_disconnect?': type('boolean').describe(
          'When set to true, connection tokens will be deleted upon disconnect.',
        ),
      }),
    )
    .output(RACProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersRacId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersRacId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'settings?': type({ '[string]': 'unknown' }),
        'access_group?': type('string.uuid | null').describe(
          'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        ),
        'maximum_connections?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
        ),
        'auth_mode?': RACProviderAuthModeEnumSchema,
        'connection_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'delete_token_on_disconnect?': type('boolean').describe(
          'When set to true, connection tokens will be deleted upon disconnect.',
        ),
      }),
    )
    .output(RACProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRacIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRadius: t.procedure
    .input(
      type({
        'application__isnull?': 'boolean',
        'authorization_flow__slug__iexact?': 'string',
        'client_networks__iexact?': 'string',
        'name__iexact?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedRadiusProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersRadius: t.procedure
    .input(RadiusProviderRequestSchema)
    .output(RadiusProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRadiusId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(RadiusProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersRadiusId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'client_networks?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
          ),
        'shared_secret?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Shared secret between clients and server to hash packets.'),
        'mfa_support?': type('boolean').describe(
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        ),
        'certificate?': 'string.uuid | null',
      }),
    )
    .output(RadiusProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersRadiusId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersRadiusId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'client_networks?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
          ),
        'shared_secret?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Shared secret between clients and server to hash packets.'),
        'mfa_support?': type('boolean').describe(
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        ),
        'certificate?': 'string.uuid | null',
      }),
    )
    .output(RadiusProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRadiusIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSaml: t.procedure
    .input(
      type({
        'acs_url?': 'string',
        'assertion_valid_not_before?': 'string',
        'assertion_valid_not_on_or_after?': 'string',
        'audience?': 'string',
        'authentication_flow?': 'string.uuid',
        'authn_context_class_ref_mapping?': 'string.uuid',
        'authorization_flow?': 'string.uuid',
        'backchannel_application?': 'string.uuid',
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
        'default_relay_state?': 'string',
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.\n\n',
        ),
        'encryption_kp?': 'string.uuid',
        'ignore_force_authn?': 'boolean',
        'invalidation_flow?': 'string.uuid',
        'is_backchannel?': 'boolean',
        'issuer_override?': 'string',
        'jwt_federation_providers?': 'number.integer[]',
        'logout_method?': SAMLLogoutMethodsSchema.describe(
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
        ),
        'name?': 'string',
        'name_id_mapping?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'property_mappings?': 'string.uuid[]',
        'search?': 'string',
        'session_valid_not_on_or_after?': 'string',
        'sign_assertion?': 'boolean',
        'sign_logout_request?': 'boolean',
        'sign_logout_response?': 'boolean',
        'sign_response?': 'boolean',
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': 'string.uuid',
        'sls_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the logout response back to the Service Provider.\n\n',
        ),
        'sls_url?': 'string',
        'sp_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the response back to the Service Provider.\n\n',
        ),
        'verification_kp?': 'string.uuid',
      }),
    )
    .output(PaginatedSAMLProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersSaml: t.procedure
    .input(SAMLProviderRequestSchema)
    .output(SAMLProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SAMLProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersSamlId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        acs_url: type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sls_url?': type('string.url').describe(
          'Single Logout Service URL where the logout response should be sent.',
        ),
        'audience?': type('string').describe(
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
        ),
        'issuer_override?': type('string').describe(
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
        ),
        'assertion_valid_not_before?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        'assertion_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'session_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'name_id_mapping?': type('string.uuid | null').describe(
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        ),
        'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Service Provider.',
        ),
        'verification_kp?': type('string.uuid | null').describe(
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.',
        ),
        'sign_assertion?': 'boolean',
        'sign_response?': 'boolean',
        'sign_logout_request?': 'boolean',
        'sign_logout_response?': 'boolean',
        'ignore_force_authn?': type('boolean').describe(
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
        ),
        'sp_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the response back to the Service Provider.',
        ),
        'sls_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the logout response back to the Service Provider.',
        ),
        'logout_method?': SAMLLogoutMethodsSchema.describe(
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
        ),
        'default_relay_state?': type('string').describe(
          'Default relay_state value for IDP-initiated logins',
        ),
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
        'jwt_federation_providers?': type('number.integer[]').describe(
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
        ),
      }),
    )
    .output(SAMLProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersSamlId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersSamlId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'acs_url?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sls_url?': type('string.url').describe(
          'Single Logout Service URL where the logout response should be sent.',
        ),
        'audience?': type('string').describe(
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
        ),
        'issuer_override?': type('string').describe(
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
        ),
        'assertion_valid_not_before?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        'assertion_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'session_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'name_id_mapping?': type('string.uuid | null').describe(
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        ),
        'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Service Provider.',
        ),
        'verification_kp?': type('string.uuid | null').describe(
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.',
        ),
        'sign_assertion?': 'boolean',
        'sign_response?': 'boolean',
        'sign_logout_request?': 'boolean',
        'sign_logout_response?': 'boolean',
        'ignore_force_authn?': type('boolean').describe(
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
        ),
        'sp_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the response back to the Service Provider.',
        ),
        'sls_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the logout response back to the Service Provider.',
        ),
        'logout_method?': SAMLLogoutMethodsSchema.describe(
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
        ),
        'default_relay_state?': type('string').describe(
          'Default relay_state value for IDP-initiated logins',
        ),
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
        'jwt_federation_providers?': type('number.integer[]').describe(
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
        ),
      }),
    )
    .output(SAMLProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdMetadata: t.procedure
    .input(
      type({
        'download?': 'boolean',
        'force_binding?': ForceBindingEnumSchema.describe(
          'Optionally force the metadata to only include one binding.',
        ),
        id: 'number.integer',
      }),
    )
    .output(SAMLMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdPreviewUser: t.procedure
    .input(type({ 'for_user?': 'number.integer', id: 'number.integer' }))
    .output(PropertyMappingPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersSamlImportMetadata: t.procedure.output(SAMLProviderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersScim: t.procedure
    .input(
      type({
        'exclude_users_service_account?': 'boolean',
        'group_filters?': 'string.uuid[]',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'url?': 'string',
      }),
    )
    .output(PaginatedSCIMProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScim: t.procedure
    .input(SCIMProviderRequestSchema)
    .output(SCIMProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SCIMProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersScimId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': 'string.uuid[]',
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Base URL to SCIM requests, usually ends in /v2'),
        'verify_certificates?': 'boolean',
        'token?': type('string').describe('Authentication token'),
        'auth_mode?': SCIMAuthenticationModeEnumSchema,
        'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
        'auth_basic_password?': type('string').describe('Password used for Basic authentication'),
        'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
        'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
          'Additional OAuth parameters, such as grant_type',
        ),
        'compatibility_mode?': CompatibilityModeEnumSchema.describe(
          'Alter authentik behavior for vendor-specific SCIM implementations.',
        ),
        'service_provider_config_cache_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
          ),
        'exclude_users_service_account?': 'boolean',
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
      }),
    )
    .output(SCIMProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersScimId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': 'string.uuid[]',
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        'url?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Base URL to SCIM requests, usually ends in /v2'),
        'verify_certificates?': 'boolean',
        'token?': type('string').describe('Authentication token'),
        'auth_mode?': SCIMAuthenticationModeEnumSchema,
        'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
        'auth_basic_password?': type('string').describe('Password used for Basic authentication'),
        'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
        'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
          'Additional OAuth parameters, such as grant_type',
        ),
        'compatibility_mode?': CompatibilityModeEnumSchema.describe(
          'Alter authentik behavior for vendor-specific SCIM implementations.',
        ),
        'service_provider_config_cache_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
          ),
        'exclude_users_service_account?': 'boolean',
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
      }),
    )
    .output(SCIMProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScimIdSyncObject: t.procedure
    .input(
      type({
        id: 'number.integer',
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'override_dry_run?': 'boolean',
      }),
    )
    .output(SyncObjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimIdSyncStatus: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimGroups: t.procedure
    .input(
      type({
        'group__group_uuid?': 'string.uuid',
        'group__name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider__id?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedSCIMProviderGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScimGroups: t.procedure
    .input(SCIMProviderGroupRequestSchema)
    .output(SCIMProviderGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimGroupsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SCIMProviderGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimGroupsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersScimGroupsIdUsedBy: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimUsers: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider__id?': 'number.integer',
        'search?': 'string',
        'user__id?': 'number.integer',
        'user__username?': 'string',
      }),
    )
    .output(PaginatedSCIMProviderUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScimUsers: t.procedure
    .input(SCIMProviderUserRequestSchema)
    .output(SCIMProviderUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimUsersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SCIMProviderUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimUsersId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersScimUsersIdUsedBy: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSsf: t.procedure
    .input(
      type({
        'application__isnull?': 'boolean',
        'name__iexact?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedSSFProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersSsf: t.procedure
    .input(SSFProviderRequestSchema)
    .output(SSFProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSsfId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SSFProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersSsfId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        signing_key: type('string.uuid').describe('Key used to sign the SSF Events.'),
        'oidc_auth_providers?': 'number.integer[]',
        'event_retention?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'push_verify_certificates?': 'boolean',
      }),
    )
    .output(SSFProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersSsfId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersSsfId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'signing_key?': type('string.uuid').describe('Key used to sign the SSF Events.'),
        'oidc_auth_providers?': 'number.integer[]',
        'event_retention?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'push_verify_certificates?': 'boolean',
      }),
    )
    .output(SSFProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSsfIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfed: t.procedure
    .input(
      type({
        'acs_url?': 'string',
        'assertion_valid_not_before?': 'string',
        'assertion_valid_not_on_or_after?': 'string',
        'audience?': 'string',
        'authentication_flow?': 'string.uuid',
        'authn_context_class_ref_mapping?': 'string.uuid',
        'authorization_flow?': 'string.uuid',
        'backchannel_application?': 'string.uuid',
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
        'default_relay_state?': 'string',
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.\n\n',
        ),
        'encryption_kp?': 'string.uuid',
        'ignore_force_authn?': 'boolean',
        'invalidation_flow?': 'string.uuid',
        'is_backchannel?': 'boolean',
        'issuer_override?': 'string',
        'jwt_federation_providers?': 'number.integer[]',
        'logout_method?': SAMLLogoutMethodsSchema.describe(
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
        ),
        'name?': 'string',
        'name_id_mapping?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'property_mappings?': 'string.uuid[]',
        'saml_version?': WSFedSAMLVersionEnumSchema.describe(
          'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.\n\n',
        ),
        'search?': 'string',
        'session_valid_not_on_or_after?': 'string',
        'sign_assertion?': 'boolean',
        'sign_logout_request?': 'boolean',
        'sign_logout_response?': 'boolean',
        'sign_response?': 'boolean',
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': 'string.uuid',
        'sls_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the logout response back to the Service Provider.\n\n',
        ),
        'sls_url?': 'string',
        'sp_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the response back to the Service Provider.\n\n',
        ),
        'verification_kp?': 'string.uuid',
      }),
    )
    .output(PaginatedWSFederationProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersWsfed: t.procedure
    .input(WSFederationProviderRequestSchema)
    .output(WSFederationProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(WSFederationProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersWsfedId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        reply_url: type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        wtrealm: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'assertion_valid_not_before?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        'assertion_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'session_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'name_id_mapping?': type('string.uuid | null').describe(
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        ),
        'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        ),
        'saml_version?': WSFedSAMLVersionEnumSchema.describe(
          'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Service Provider.',
        ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.',
        ),
        'sign_assertion?': 'boolean',
        'sign_logout_request?': 'boolean',
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
      }),
    )
    .output(WSFederationProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersWsfedId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersWsfedId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': 'string.uuid[]',
        'reply_url?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'wtrealm?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'assertion_valid_not_before?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        'assertion_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'session_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'name_id_mapping?': type('string.uuid | null').describe(
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        ),
        'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        ),
        'saml_version?': WSFedSAMLVersionEnumSchema.describe(
          'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Service Provider.',
        ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.',
        ),
        'sign_assertion?': 'boolean',
        'sign_logout_request?': 'boolean',
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
      }),
    )
    .output(WSFederationProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdMetadata: t.procedure
    .input(
      type({
        'download?': 'boolean',
        'force_binding?': ForceBindingEnumSchema.describe(
          'Optionally force the metadata to only include one binding.',
        ),
        id: 'number.integer',
      }),
    )
    .output(SAMLMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdPreviewUser: t.procedure
    .input(type({ 'for_user?': 'number.integer', id: 'number.integer' }))
    .output(PropertyMappingPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
