import { t, type UnwrapSchema } from 'elysia'
import {
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesErrorCauseSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNodeStatisticsSchema,
  TypesPasswordSchema,
  TypesSortSchema,
  TypesSortResultsSchema,
  TypesUsernameSchema,
  SecurityTypesAccessSchema,
  SecurityTypesApiKeySchema,
  SecurityTypesApplicationPrivilegesSchema,
  SecurityTypesBulkErrorSchema,
  SecurityTypesClusterNodeSchema,
  SecurityTypesClusterPrivilegeSchema,
  SecurityTypesCreatedStatusSchema,
  SecurityTypesGlobalPrivilegeSchema,
  SecurityTypesGrantTypeSchema,
  SecurityTypesIndicesPrivilegesSchema,
  SecurityTypesNodeSecurityStatsSchema,
  SecurityTypesRealmInfoSchema,
  SecurityTypesRemoteClusterPrivilegeSchema,
  SecurityTypesRemoteClusterPrivilegesSchema,
  SecurityTypesRemoteIndicesPrivilegesSchema,
  SecurityTypesRemoteUserIndicesPrivilegesSchema,
  SecurityTypesRoleDescriptorSchema,
  SecurityTypesRoleMappingSchema,
  SecurityTypesRoleMappingRuleSchema,
  SecurityTypesRoleTemplateSchema,
  SecurityTypesSecuritySettingsSchema,
  SecurityTypesUserSchema,
  SecurityTypesUserIndicesPrivilegesSchema,
  SecurityTypesUserProfileSchema,
  SecurityTypesUserProfileIdSchema,
  SecurityTypesUserProfileWithMetadataSchema,
  SecurityAuthenticateAuthenticateApiKeySchema,
  SecurityAuthenticateTokenSchema,
  SecurityCreateServiceTokenTokenSchema,
  SecurityDelegatePkiAuthenticationSchema,
  SecurityDeletePrivilegesFoundStatusSchema,
  SecurityEnrollKibanaTokenSchema,
  SecurityGetRoleRoleSchema,
  SecurityGetServiceAccountsServiceAccountInfoSchema,
  SecurityGetServiceCredentialsNodesCredentialsSchema,
  SecurityGetTokenAccessTokenGrantTypeSchema,
  SecurityGetTokenAuthenticatedUserSchema,
  SecurityGetUserProfileGetUserProfileErrorsSchema,
  SecurityGrantApiKeyApiKeyGrantTypeSchema,
  SecurityGrantApiKeyGrantApiKeySchema,
  SecurityGrantApiKeyGrantApiKeyClientAuthenticationSchema,
  SecurityHasPrivilegesApplicationPrivilegesCheckSchema,
  SecurityHasPrivilegesApplicationsPrivilegesSchema,
  SecurityHasPrivilegesIndexPrivilegesCheckSchema,
  SecurityHasPrivilegesPrivilegesSchema,
  SecurityHasPrivilegesUserProfileHasPrivilegesUserProfileErrorsSchema,
  SecurityHasPrivilegesUserProfilePrivilegesCheckSchema,
  SecurityPutPrivilegesActionsSchema,
  SecurityQueryApiKeysApiKeyAggregateSchema,
  SecurityQueryApiKeysApiKeyAggregationContainerSchema,
  SecurityQueryApiKeysApiKeyQueryContainerSchema,
  SecurityQueryRoleQueryRoleSchema,
  SecurityQueryRoleRoleQueryContainerSchema,
  SecurityQueryUserQueryUserSchema,
  SecurityQueryUserUserQueryContainerSchema,
  SecuritySuggestUserProfilesHintSchema,
  SecuritySuggestUserProfilesTotalUserProfilesSchema,
} from '../../components/schemas'

export const SecurityModel = {
  securityActivateUserProfileBody: t.Object({
    access_token: t.Optional(
      t.String({
        description:
          "The user's Elasticsearch access token or JWT.\nBoth `access` and `id` JWT token types are supported and they depend on the underlying JWT realm configuration.\nIf you specify the `access_token` grant type, this parameter is required.\nIt is not valid with other grant types.",
      }),
    ),
    grant_type: SecurityTypesGrantTypeSchema,
    password: t.Optional(
      t.String({
        description:
          "The user's password.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.",
      }),
    ),
    username: t.Optional(
      t.String({
        description:
          'The username that identifies the user.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.',
      }),
    ),
  }),
  securityAuthenticateResponse200: t.Object({
    api_key: t.Optional(SecurityAuthenticateAuthenticateApiKeySchema),
    authentication_realm: SecurityTypesRealmInfoSchema,
    email: t.Optional(t.Union([t.String(), t.Union([t.String(), t.Null()])])),
    full_name: t.Optional(t.Union([TypesNameSchema, t.Union([t.String(), t.Null()])])),
    lookup_realm: SecurityTypesRealmInfoSchema,
    metadata: TypesMetadataSchema,
    roles: t.Array(t.String()),
    username: TypesUsernameSchema,
    enabled: t.Boolean(),
    authentication_type: t.String(),
    token: t.Optional(SecurityAuthenticateTokenSchema),
  }),
  securityGetRole1Query: t.Object({ include_implicit: t.Optional(t.Boolean({ default: false })) }),
  securityGetRole1Response200: t.Record(t.String(), SecurityGetRoleRoleSchema),
  securityBulkPutRoleQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityBulkPutRoleBody: t.Object({
    roles: t.Record(t.String(), SecurityTypesRoleDescriptorSchema, {
      description: 'A dictionary of role name to RoleDescriptor objects to add or update',
    }),
  }),
  securityBulkPutRoleResponse200: t.Object({
    created: t.Optional(t.Array(t.String(), { description: 'Array of created roles' })),
    updated: t.Optional(t.Array(t.String(), { description: 'Array of updated roles' })),
    noop: t.Optional(
      t.Array(t.String(), { description: 'Array of role names without any changes' }),
    ),
    errors: t.Optional(SecurityTypesBulkErrorSchema),
  }),
  securityBulkDeleteRoleQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityBulkDeleteRoleBody: t.Object({
    names: t.Array(t.String(), { description: 'An array of role names to delete' }),
  }),
  securityBulkDeleteRoleResponse200: t.Object({
    deleted: t.Optional(t.Array(t.String(), { description: 'Array of deleted roles' })),
    not_found: t.Optional(
      t.Array(t.String(), { description: 'Array of roles that could not be found' }),
    ),
    errors: t.Optional(SecurityTypesBulkErrorSchema),
  }),
  securityBulkUpdateApiKeysBody: t.Object({
    expiration: t.Optional(TypesDurationSchema),
    ids: t.Union([t.String(), t.Array(t.String())], { description: 'The API key identifiers.' }),
    metadata: t.Optional(TypesMetadataSchema),
    role_descriptors: t.Optional(
      t.Record(t.String(), SecurityTypesRoleDescriptorSchema, {
        description:
          "The role descriptors to assign to the API keys.\nAn API key's effective permissions are an intersection of its assigned privileges and the point-in-time snapshot of permissions of the owner user.\nYou can assign new privileges by specifying them in this parameter.\nTo remove assigned privileges, supply the `role_descriptors` parameter as an empty object `{}`.\nIf an API key has no assigned privileges, it inherits the owner user's full permissions.\nThe snapshot of the owner's permissions is always updated, whether you supply the `role_descriptors` parameter.\nThe structure of a role descriptor is the same as the request for the create API keys API.",
      }),
    ),
  }),
  securityBulkUpdateApiKeysResponse200: t.Object({
    errors: t.Optional(SecurityTypesBulkErrorSchema),
    noops: t.Array(t.String()),
    updated: t.Array(t.String()),
  }),
  securityChangePasswordParams: t.Object({ username: t.String() }),
  securityChangePasswordQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityChangePasswordBody: t.Object({
    password: t.Optional(TypesPasswordSchema),
    password_hash: t.Optional(
      t.String({
        description:
          'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
      }),
    ),
  }),
  securityChangePasswordResponse200: t.Object({}),
  securityChangePassword1Params: t.Object({ username: t.String() }),
  securityChangePassword1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityChangePassword1Body: t.Object({
    password: t.Optional(TypesPasswordSchema),
    password_hash: t.Optional(
      t.String({
        description:
          'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
      }),
    ),
  }),
  securityChangePassword1Response200: t.Object({}),
  securityChangePassword2Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityChangePassword2Body: t.Object({
    password: t.Optional(TypesPasswordSchema),
    password_hash: t.Optional(
      t.String({
        description:
          'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
      }),
    ),
  }),
  securityChangePassword2Response200: t.Object({}),
  securityChangePassword3Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityChangePassword3Body: t.Object({
    password: t.Optional(TypesPasswordSchema),
    password_hash: t.Optional(
      t.String({
        description:
          'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
      }),
    ),
  }),
  securityChangePassword3Response200: t.Object({}),
  securityClearApiKeyCacheParams: t.Object({ ids: t.Union([t.String(), t.Array(t.String())]) }),
  securityClearApiKeyCacheResponse200: t.Object({
    _nodes: TypesNodeStatisticsSchema,
    cluster_name: TypesNameSchema,
    nodes: t.Record(t.String(), SecurityTypesClusterNodeSchema),
  }),
  securityClearCachedPrivilegesParams: t.Object({
    application: t.Union([t.String(), t.Array(t.String())]),
  }),
  securityClearCachedPrivilegesResponse200: t.Object({
    _nodes: TypesNodeStatisticsSchema,
    cluster_name: TypesNameSchema,
    nodes: t.Record(t.String(), SecurityTypesClusterNodeSchema),
  }),
  securityClearCachedRealmsParams: t.Object({ realms: t.Union([t.String(), t.Array(t.String())]) }),
  securityClearCachedRealmsQuery: t.Object({ usernames: t.Optional(t.Array(t.String())) }),
  securityClearCachedRealmsResponse200: t.Object({
    _nodes: TypesNodeStatisticsSchema,
    cluster_name: TypesNameSchema,
    nodes: t.Record(t.String(), SecurityTypesClusterNodeSchema),
  }),
  securityClearCachedRolesParams: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  securityClearCachedRolesResponse200: t.Object({
    _nodes: TypesNodeStatisticsSchema,
    cluster_name: TypesNameSchema,
    nodes: t.Record(t.String(), SecurityTypesClusterNodeSchema),
  }),
  securityClearCachedServiceTokensParams: t.Object({
    namespace: t.String(),
    service: t.String(),
    name: t.Union([t.String(), t.Array(t.String())]),
  }),
  securityClearCachedServiceTokensResponse200: t.Object({
    _nodes: TypesNodeStatisticsSchema,
    cluster_name: TypesNameSchema,
    nodes: t.Record(t.String(), SecurityTypesClusterNodeSchema),
  }),
  securityCloneApiKey1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityCloneApiKey1Body: t.Object({
    api_key: t.String({
      description:
        'The credentials of the API key to clone.\nThis is the secret value returned when the key was originally created.',
    }),
    name: t.Optional(TypesNameSchema),
    expiration: t.Optional(TypesDurationSchema),
    metadata: t.Optional(TypesMetadataSchema),
  }),
  securityCloneApiKey1Response200: t.Object({
    api_key: t.String({ description: 'The generated API key value for the cloned key.' }),
    expiration: t.Optional(
      t.Number({ description: 'Expiration in milliseconds for the API key.' }),
    ),
    id: TypesIdSchema,
    name: TypesNameSchema,
    encoded: t.String({
      description:
        'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
    }),
  }),
  securityCloneApiKeyQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityCloneApiKeyBody: t.Object({
    api_key: t.String({
      description:
        'The credentials of the API key to clone.\nThis is the secret value returned when the key was originally created.',
    }),
    name: t.Optional(TypesNameSchema),
    expiration: t.Optional(TypesDurationSchema),
    metadata: t.Optional(TypesMetadataSchema),
  }),
  securityCloneApiKeyResponse200: t.Object({
    api_key: t.String({ description: 'The generated API key value for the cloned key.' }),
    expiration: t.Optional(
      t.Number({ description: 'Expiration in milliseconds for the API key.' }),
    ),
    id: TypesIdSchema,
    name: TypesNameSchema,
    encoded: t.String({
      description:
        'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
    }),
  }),
  securityGetApiKeyQuery: t.Object({
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    owner: t.Optional(t.Boolean({ default: false })),
    realm_name: t.Optional(t.String()),
    username: t.Optional(t.String()),
    with_limited_by: t.Optional(t.Boolean({ default: false })),
    active_only: t.Optional(t.Boolean({ default: false })),
    with_profile_uid: t.Optional(t.Boolean({ default: false })),
  }),
  securityGetApiKeyResponse200: t.Object({ api_keys: t.Array(SecurityTypesApiKeySchema) }),
  securityCreateApiKeyQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityCreateApiKeyBody: t.Object({
    expiration: t.Optional(TypesDurationSchema),
    name: TypesNameSchema,
    role_descriptors: t.Optional(
      t.Record(t.String(), SecurityTypesRoleDescriptorSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-security-put-role',
        },
        description:
          "An array of role descriptors for this API key.\nWhen it is not specified or it is an empty array, the API key will have a point in time snapshot of permissions of the authenticated user.\nIf you supply role descriptors, the resultant permissions are an intersection of API keys permissions and the authenticated user's permissions thereby limiting the access scope for API keys.\nThe structure of role descriptor is the same as the request for the create role API.\nFor more details, refer to the create or update roles API.\n\nNOTE: Due to the way in which this permission intersection is calculated, it is not possible to create an API key that is a child of another API key, unless the derived key is created without any privileges.\nIn this case, you must explicitly specify a role descriptor with no privileges.\nThe derived API key can be used for authentication; it will not have authority to call Elasticsearch APIs.",
      }),
    ),
    metadata: t.Optional(TypesMetadataSchema),
  }),
  securityCreateApiKeyResponse200: t.Object({
    api_key: t.String({ description: 'Generated API key.' }),
    expiration: t.Optional(
      t.Number({ description: 'Expiration in milliseconds for the API key.' }),
    ),
    id: TypesIdSchema,
    name: TypesNameSchema,
    encoded: t.String({
      description:
        'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
    }),
  }),
  securityCreateApiKey1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityCreateApiKey1Body: t.Object({
    expiration: t.Optional(TypesDurationSchema),
    name: TypesNameSchema,
    role_descriptors: t.Optional(
      t.Record(t.String(), SecurityTypesRoleDescriptorSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-security-put-role',
        },
        description:
          "An array of role descriptors for this API key.\nWhen it is not specified or it is an empty array, the API key will have a point in time snapshot of permissions of the authenticated user.\nIf you supply role descriptors, the resultant permissions are an intersection of API keys permissions and the authenticated user's permissions thereby limiting the access scope for API keys.\nThe structure of role descriptor is the same as the request for the create role API.\nFor more details, refer to the create or update roles API.\n\nNOTE: Due to the way in which this permission intersection is calculated, it is not possible to create an API key that is a child of another API key, unless the derived key is created without any privileges.\nIn this case, you must explicitly specify a role descriptor with no privileges.\nThe derived API key can be used for authentication; it will not have authority to call Elasticsearch APIs.",
      }),
    ),
    metadata: t.Optional(TypesMetadataSchema),
  }),
  securityCreateApiKey1Response200: t.Object({
    api_key: t.String({ description: 'Generated API key.' }),
    expiration: t.Optional(
      t.Number({ description: 'Expiration in milliseconds for the API key.' }),
    ),
    id: TypesIdSchema,
    name: TypesNameSchema,
    encoded: t.String({
      description:
        'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
    }),
  }),
  securityInvalidateApiKeyBody: t.Object({
    id: t.Optional(TypesIdSchema),
    ids: t.Optional(
      t.Array(TypesIdSchema, {
        description:
          'A list of API key ids.\nThis parameter cannot be used with any of `name`, `realm_name`, or `username`.',
      }),
    ),
    name: t.Optional(TypesNameSchema),
    owner: t.Optional(
      t.Boolean({
        description:
          'Query API keys owned by the currently authenticated user.\nThe `realm_name` or `username` parameters cannot be specified when this parameter is set to `true` as they are assumed to be the currently authenticated ones.\n\nNOTE: At least one of `ids`, `name`, `username`, and `realm_name` must be specified if `owner` is `false`.',
        default: false,
      }),
    ),
    realm_name: t.Optional(
      t.String({
        description:
          'The name of an authentication realm.\nThis parameter cannot be used with either `ids` or `name`, or when `owner` flag is set to `true`.',
      }),
    ),
    username: t.Optional(TypesUsernameSchema),
  }),
  securityInvalidateApiKeyResponse200: t.Object({
    error_count: t.Number({
      description: 'The number of errors that were encountered when invalidating the API keys.',
    }),
    error_details: t.Optional(
      t.Array(TypesErrorCauseSchema, {
        description:
          'Details about the errors.\nThis field is not present in the response when `error_count` is `0`.',
      }),
    ),
    invalidated_api_keys: t.Array(t.String(), {
      description: 'The IDs of the API keys that were invalidated as part of this request.',
    }),
    previously_invalidated_api_keys: t.Array(t.String(), {
      description: 'The IDs of the API keys that were already invalidated.',
    }),
  }),
  securityCreateCrossClusterApiKeyBody: t.Object({
    access: SecurityTypesAccessSchema,
    expiration: t.Optional(TypesDurationSchema),
    metadata: t.Optional(TypesMetadataSchema),
    name: TypesNameSchema,
    certificate_identity: t.Optional(
      t.String({
        description:
          "The certificate identity to associate with this API key.\nThis field is used to restrict the API key to connections authenticated by a specific TLS certificate.\nThe value should match the certificate's distinguished name (DN) pattern.",
      }),
    ),
  }),
  securityCreateCrossClusterApiKeyResponse200: t.Object({
    api_key: t.String({ description: 'Generated API key.' }),
    expiration: t.Optional(TypesDurationValueUnitMillisSchema),
    id: TypesIdSchema,
    name: TypesNameSchema,
    encoded: t.String({
      description:
        'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
    }),
  }),
  securityCreateServiceTokenParams: t.Object({
    namespace: t.String(),
    service: t.String(),
    name: t.String(),
  }),
  securityCreateServiceTokenQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityCreateServiceTokenResponse200: t.Object({
    created: t.Boolean(),
    token: SecurityCreateServiceTokenTokenSchema,
  }),
  securityCreateServiceToken1Params: t.Object({
    namespace: t.String(),
    service: t.String(),
    name: t.String(),
  }),
  securityCreateServiceToken1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityCreateServiceToken1Response200: t.Object({
    created: t.Boolean(),
    token: SecurityCreateServiceTokenTokenSchema,
  }),
  securityDeleteServiceTokenParams: t.Object({
    namespace: t.String(),
    service: t.String(),
    name: t.String(),
  }),
  securityDeleteServiceTokenQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityDeleteServiceTokenResponse200: t.Object({
    found: t.Boolean({
      description:
        'If the service account token is successfully deleted, the request returns `{"found": true}`.\nOtherwise, the response will have status code 404 and `found` is set to `false`.',
    }),
  }),
  securityCreateServiceToken2Params: t.Object({ namespace: t.String(), service: t.String() }),
  securityCreateServiceToken2Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityCreateServiceToken2Response200: t.Object({
    created: t.Boolean(),
    token: SecurityCreateServiceTokenTokenSchema,
  }),
  securityDelegatePkiBody: t.Object({
    x509_certificate_chain: t.Array(t.String(), {
      description:
        "The X509Certificate chain, which is represented as an ordered string array.\nEach string in the array is a base64-encoded (Section 4 of RFC4648 - not base64url-encoded) of the certificate's DER encoding.\n\nThe first element is the target certificate that contains the subject distinguished name that is requesting access.\nThis may be followed by additional certificates; each subsequent certificate is used to certify the previous one.",
    }),
  }),
  securityDelegatePkiResponse200: t.Object({
    access_token: t.String({
      description:
        "An access token associated with the subject distinguished name of the client's certificate.",
    }),
    expires_in: t.Number({
      description: 'The amount of time (in seconds) before the token expires.',
    }),
    type: t.String({ description: 'The type of token.' }),
    authentication: t.Optional(SecurityDelegatePkiAuthenticationSchema),
  }),
  securityGetPrivileges2Params: t.Object({
    application: t.String(),
    name: t.Union([t.String(), t.Array(t.String())]),
  }),
  securityGetPrivileges2Response200: t.Record(
    t.String(),
    t.Record(t.String(), SecurityPutPrivilegesActionsSchema),
  ),
  securityDeletePrivilegesParams: t.Object({
    application: t.String(),
    name: t.Union([t.String(), t.Array(t.String())]),
  }),
  securityDeletePrivilegesQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityDeletePrivilegesResponse200: t.Record(
    t.String(),
    t.Record(t.String(), SecurityDeletePrivilegesFoundStatusSchema),
  ),
  securityGetRoleParams: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  securityGetRoleQuery: t.Object({ include_implicit: t.Optional(t.Boolean({ default: false })) }),
  securityGetRoleResponse200: t.Record(t.String(), SecurityGetRoleRoleSchema),
  securityPutRoleParams: t.Object({ name: t.String() }),
  securityPutRoleQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityPutRoleBody: t.Object({
    applications: t.Optional(
      t.Array(SecurityTypesApplicationPrivilegesSchema, {
        description: 'A list of application privilege entries.',
      }),
    ),
    cluster: t.Optional(
      t.Array(SecurityTypesClusterPrivilegeSchema, {
        description:
          'A list of cluster privileges. These privileges define the cluster-level actions for users with this role.',
      }),
    ),
    global: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'An object defining global privileges. A global privilege is a form of cluster privilege that is request-aware. Support for global privileges is currently limited to the management of application privileges.',
      }),
    ),
    indices: t.Optional(
      t.Array(SecurityTypesIndicesPrivilegesSchema, {
        description: 'A list of indices permissions entries.',
      }),
    ),
    remote_indices: t.Optional(
      t.Array(SecurityTypesRemoteIndicesPrivilegesSchema, {
        description:
          'A list of remote indices permissions entries.\n\nNOTE: Remote indices are effective for remote clusters configured with the API key based model.\nThey have no effect for remote clusters configured with the certificate based model.',
      }),
    ),
    remote_cluster: t.Optional(
      t.Array(SecurityTypesRemoteClusterPrivilegesSchema, {
        description: 'A list of remote cluster permissions entries.',
      }),
    ),
    metadata: t.Optional(TypesMetadataSchema),
    run_as: t.Optional(
      t.Array(t.String(), {
        externalDocs: {
          url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/submitting-requests-on-behalf-of-other-users',
        },
        description:
          'A list of users that the owners of this role can impersonate. *Note*: in Serverless, the run-as feature is disabled. For API compatibility, you can still specify an empty `run_as` field, but a non-empty list will be rejected.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional description of the role descriptor' }),
    ),
    transient_metadata: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Indicates roles that might be incompatible with the current cluster license, specifically roles with document and field level security. When the cluster license doesn’t allow certain features for a given role, this parameter is updated dynamically to list the incompatible features. If `enabled` is `false`, the role is ignored, but is still listed in the response from the authenticate API.',
      }),
    ),
  }),
  securityPutRoleResponse200: t.Object({ role: SecurityTypesCreatedStatusSchema }),
  securityPutRole1Params: t.Object({ name: t.String() }),
  securityPutRole1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityPutRole1Body: t.Object({
    applications: t.Optional(
      t.Array(SecurityTypesApplicationPrivilegesSchema, {
        description: 'A list of application privilege entries.',
      }),
    ),
    cluster: t.Optional(
      t.Array(SecurityTypesClusterPrivilegeSchema, {
        description:
          'A list of cluster privileges. These privileges define the cluster-level actions for users with this role.',
      }),
    ),
    global: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'An object defining global privileges. A global privilege is a form of cluster privilege that is request-aware. Support for global privileges is currently limited to the management of application privileges.',
      }),
    ),
    indices: t.Optional(
      t.Array(SecurityTypesIndicesPrivilegesSchema, {
        description: 'A list of indices permissions entries.',
      }),
    ),
    remote_indices: t.Optional(
      t.Array(SecurityTypesRemoteIndicesPrivilegesSchema, {
        description:
          'A list of remote indices permissions entries.\n\nNOTE: Remote indices are effective for remote clusters configured with the API key based model.\nThey have no effect for remote clusters configured with the certificate based model.',
      }),
    ),
    remote_cluster: t.Optional(
      t.Array(SecurityTypesRemoteClusterPrivilegesSchema, {
        description: 'A list of remote cluster permissions entries.',
      }),
    ),
    metadata: t.Optional(TypesMetadataSchema),
    run_as: t.Optional(
      t.Array(t.String(), {
        externalDocs: {
          url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/submitting-requests-on-behalf-of-other-users',
        },
        description:
          'A list of users that the owners of this role can impersonate. *Note*: in Serverless, the run-as feature is disabled. For API compatibility, you can still specify an empty `run_as` field, but a non-empty list will be rejected.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional description of the role descriptor' }),
    ),
    transient_metadata: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Indicates roles that might be incompatible with the current cluster license, specifically roles with document and field level security. When the cluster license doesn’t allow certain features for a given role, this parameter is updated dynamically to list the incompatible features. If `enabled` is `false`, the role is ignored, but is still listed in the response from the authenticate API.',
      }),
    ),
  }),
  securityPutRole1Response200: t.Object({ role: SecurityTypesCreatedStatusSchema }),
  securityDeleteRoleParams: t.Object({ name: t.String() }),
  securityDeleteRoleQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityDeleteRoleResponse200: t.Object({
    found: t.Boolean({
      description:
        'If the role is successfully deleted, `found` is `true`.\nOtherwise, `found` is `false`.',
    }),
  }),
  securityGetRoleMappingParams: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  securityGetRoleMappingResponse200: t.Record(t.String(), SecurityTypesRoleMappingSchema),
  securityPutRoleMappingParams: t.Object({ name: t.String() }),
  securityPutRoleMappingQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityPutRoleMappingBody: t.Object({
    enabled: t.Optional(
      t.Boolean({
        description:
          'Mappings that have `enabled` set to `false` are ignored when role mapping is performed.',
      }),
    ),
    metadata: t.Optional(TypesMetadataSchema),
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of role names that are granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
      }),
    ),
    role_templates: t.Optional(
      t.Array(SecurityTypesRoleTemplateSchema, {
        description:
          'A list of Mustache templates that will be evaluated to determine the roles names that should granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
      }),
    ),
    rules: t.Optional(SecurityTypesRoleMappingRuleSchema),
    run_as: t.Optional(t.Array(t.String())),
  }),
  securityPutRoleMappingResponse200: t.Object({
    created: t.Optional(t.Boolean()),
    role_mapping: SecurityTypesCreatedStatusSchema,
  }),
  securityPutRoleMapping1Params: t.Object({ name: t.String() }),
  securityPutRoleMapping1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityPutRoleMapping1Body: t.Object({
    enabled: t.Optional(
      t.Boolean({
        description:
          'Mappings that have `enabled` set to `false` are ignored when role mapping is performed.',
      }),
    ),
    metadata: t.Optional(TypesMetadataSchema),
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of role names that are granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
      }),
    ),
    role_templates: t.Optional(
      t.Array(SecurityTypesRoleTemplateSchema, {
        description:
          'A list of Mustache templates that will be evaluated to determine the roles names that should granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
      }),
    ),
    rules: t.Optional(SecurityTypesRoleMappingRuleSchema),
    run_as: t.Optional(t.Array(t.String())),
  }),
  securityPutRoleMapping1Response200: t.Object({
    created: t.Optional(t.Boolean()),
    role_mapping: SecurityTypesCreatedStatusSchema,
  }),
  securityDeleteRoleMappingParams: t.Object({ name: t.String() }),
  securityDeleteRoleMappingQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityDeleteRoleMappingResponse200: t.Object({
    found: t.Boolean({
      description:
        'If the mapping is successfully deleted, `found` is `true`.\nOtherwise, `found` is `false`.',
    }),
  }),
  securityGetUserParams: t.Object({ username: t.Union([t.String(), t.Array(t.String())]) }),
  securityGetUserQuery: t.Object({ with_profile_uid: t.Optional(t.Boolean({ default: false })) }),
  securityGetUserResponse200: t.Record(t.String(), SecurityTypesUserSchema),
  securityPutUserParams: t.Object({ username: t.String() }),
  securityPutUserQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityPutUserBody: t.Object({
    username: t.Optional(TypesUsernameSchema),
    email: t.Optional(
      t.Union([t.String(), t.Union([t.String(), t.Null()])], {
        description: 'The email of the user.',
      }),
    ),
    full_name: t.Optional(
      t.Union([t.String(), t.Union([t.String(), t.Null()])], {
        description: 'The full name of the user.',
      }),
    ),
    metadata: t.Optional(TypesMetadataSchema),
    password: t.Optional(TypesPasswordSchema),
    password_hash: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/security-settings#hashing-settings',
        },
        description:
          "A hash of the user's password.\nThis must be produced using the same hashing algorithm as has been configured for password storage.\nFor more details, see the explanation of the `xpack.security.authc.password_hashing.algorithm` setting in the user cache and password hash algorithm documentation.\nUsing this parameter allows the client to pre-hash the password for performance and/or confidentiality reasons.\nThe `password` parameter and the `password_hash` parameter cannot be used in the same request.",
      }),
    ),
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          "A set of roles the user has.\nThe roles determine the user's access permissions.\nTo create a user without any roles, specify an empty list (`[]`).",
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Specifies whether the user is enabled.', default: true }),
    ),
  }),
  securityPutUserResponse200: t.Object({
    created: t.Boolean({
      description:
        'A successful call returns a JSON structure that shows whether the user has been created or updated.\nWhen an existing user is updated, `created` is set to `false`.',
    }),
  }),
  securityPutUser1Params: t.Object({ username: t.String() }),
  securityPutUser1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityPutUser1Body: t.Object({
    username: t.Optional(TypesUsernameSchema),
    email: t.Optional(
      t.Union([t.String(), t.Union([t.String(), t.Null()])], {
        description: 'The email of the user.',
      }),
    ),
    full_name: t.Optional(
      t.Union([t.String(), t.Union([t.String(), t.Null()])], {
        description: 'The full name of the user.',
      }),
    ),
    metadata: t.Optional(TypesMetadataSchema),
    password: t.Optional(TypesPasswordSchema),
    password_hash: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/security-settings#hashing-settings',
        },
        description:
          "A hash of the user's password.\nThis must be produced using the same hashing algorithm as has been configured for password storage.\nFor more details, see the explanation of the `xpack.security.authc.password_hashing.algorithm` setting in the user cache and password hash algorithm documentation.\nUsing this parameter allows the client to pre-hash the password for performance and/or confidentiality reasons.\nThe `password` parameter and the `password_hash` parameter cannot be used in the same request.",
      }),
    ),
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          "A set of roles the user has.\nThe roles determine the user's access permissions.\nTo create a user without any roles, specify an empty list (`[]`).",
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Specifies whether the user is enabled.', default: true }),
    ),
  }),
  securityPutUser1Response200: t.Object({
    created: t.Boolean({
      description:
        'A successful call returns a JSON structure that shows whether the user has been created or updated.\nWhen an existing user is updated, `created` is set to `false`.',
    }),
  }),
  securityDeleteUserParams: t.Object({ username: t.String() }),
  securityDeleteUserQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityDeleteUserResponse200: t.Object({
    found: t.Boolean({
      description:
        'If the user is successfully deleted, the request returns `{"found": true}`.\nOtherwise, `found` is set to `false`.',
    }),
  }),
  securityGetServiceAccountsParams: t.Object({ namespace: t.String(), service: t.String() }),
  securityGetServiceAccountsQuery: t.Object({
    type: t.Optional(
      t.Union([
        t.UnionEnum(['built_in', 'user_managed'], { default: undefined }),
        t.Array(t.UnionEnum(['built_in', 'user_managed'], { default: undefined })),
      ]),
    ),
    with_profile_uid: t.Optional(t.Boolean({ default: false })),
  }),
  securityGetServiceAccountsResponse200: t.Record(
    t.String(),
    SecurityGetServiceAccountsServiceAccountInfoSchema,
  ),
  securityPutUserManagedServiceAccountParams: t.Object({
    namespace: t.String(),
    service: t.String(),
  }),
  securityPutUserManagedServiceAccountQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityPutUserManagedServiceAccountBody: t.Object({
    roles: t.Array(t.String(), {
      description:
        'The names of the roles to grant to the service account, up to a maximum of 1000.\nThe roles are resolved when the account authenticates, so they do not have to exist yet.',
    }),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Whether the account can authenticate.\nTokens can still be created for a disabled account; they just cannot be used until the account is enabled.',
        default: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A free-text description of the account, as sent on the last PUT of the account.\nIt has no meaning to Elasticsearch. Absent when the account has no description.',
      }),
    ),
  }),
  securityPutUserManagedServiceAccountResponse200: t.Object({
    created: t.Boolean({
      description:
        'A successful call returns a JSON structure that shows whether the service account has been created or updated.\nWhen an existing service account is replaced, `created` is set to `false`.',
    }),
  }),
  securityDeleteUserManagedServiceAccountParams: t.Object({
    namespace: t.String(),
    service: t.String(),
  }),
  securityDeleteUserManagedServiceAccountQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
    force: t.Optional(t.Boolean({ default: false })),
  }),
  securityDeleteUserManagedServiceAccountResponse200: t.Object({
    found: t.Boolean({
      description:
        'If the service account is successfully deleted, the request returns `{"found": true}`.\nOtherwise, the response will have status code 404 and `found` is set to `false`.',
    }),
  }),
  securityDisableUserParams: t.Object({ username: t.String() }),
  securityDisableUserQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityDisableUserResponse200: t.Object({}),
  securityDisableUser1Params: t.Object({ username: t.String() }),
  securityDisableUser1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityDisableUser1Response200: t.Object({}),
  securityDisableUserProfileParams: t.Object({ uid: t.String() }),
  securityDisableUserProfileQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityDisableUserProfile1Params: t.Object({ uid: t.String() }),
  securityDisableUserProfile1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityEnableUserParams: t.Object({ username: t.String() }),
  securityEnableUserQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityEnableUserResponse200: t.Object({}),
  securityEnableUser1Params: t.Object({ username: t.String() }),
  securityEnableUser1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityEnableUser1Response200: t.Object({}),
  securityEnableUserProfileParams: t.Object({ uid: t.String() }),
  securityEnableUserProfileQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityEnableUserProfile1Params: t.Object({ uid: t.String() }),
  securityEnableUserProfile1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityEnrollKibanaResponse200: t.Object({
    token: SecurityEnrollKibanaTokenSchema,
    http_ca: t.String({
      description:
        'The CA certificate used to sign the node certificates that Elasticsearch uses for TLS on the HTTP layer.\nThe certificate is returned as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
    }),
  }),
  securityEnrollNodeResponse200: t.Object({
    http_ca_key: t.String({
      description:
        'The CA private key that can be used by the new node in order to sign its certificate for the HTTP layer, as a Base64 encoded string of the ASN.1 DER encoding of the key.',
    }),
    http_ca_cert: t.String({
      description:
        'The CA certificate that can be used by the new node in order to sign its certificate for the HTTP layer, as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
    }),
    transport_ca_cert: t.String({
      description:
        'The CA certificate that is used to sign the TLS certificate for the transport layer, as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
    }),
    transport_key: t.String({
      description:
        'The private key that the node can use for TLS for its transport layer, as a Base64 encoded string of the ASN.1 DER encoding of the key.',
    }),
    transport_cert: t.String({
      description:
        'The certificate that the node can use for TLS for its transport layer, as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
    }),
    nodes_addresses: t.Array(t.String(), {
      description:
        'A list of transport addresses in the form of `host:port` for the nodes that are already members of the cluster.',
    }),
  }),
  securityGetBuiltinPrivilegesResponse200: t.Object({
    cluster: t.Array(SecurityTypesClusterPrivilegeSchema, {
      description:
        'The list of cluster privileges that are understood by this version of Elasticsearch.',
    }),
    index: t.Array(TypesIndexNameSchema, {
      description:
        'The list of index privileges that are understood by this version of Elasticsearch.',
    }),
    remote_cluster: t.Array(SecurityTypesRemoteClusterPrivilegeSchema, {
      description:
        'The list of remote_cluster privileges that are understood by this version of Elasticsearch.',
    }),
  }),
  securityGetPrivilegesResponse200: t.Record(
    t.String(),
    t.Record(t.String(), SecurityPutPrivilegesActionsSchema),
  ),
  securityPutPrivilegesQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityPutPrivilegesBody: t.Record(
    t.String(),
    t.Record(t.String(), SecurityPutPrivilegesActionsSchema),
  ),
  securityPutPrivilegesResponse200: t.Record(
    t.String(),
    t.Record(t.String(), SecurityTypesCreatedStatusSchema),
  ),
  securityPutPrivileges1Query: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityPutPrivileges1Body: t.Record(
    t.String(),
    t.Record(t.String(), SecurityPutPrivilegesActionsSchema),
  ),
  securityPutPrivileges1Response200: t.Record(
    t.String(),
    t.Record(t.String(), SecurityTypesCreatedStatusSchema),
  ),
  securityGetPrivileges1Params: t.Object({ application: t.String() }),
  securityGetPrivileges1Response200: t.Record(
    t.String(),
    t.Record(t.String(), SecurityPutPrivilegesActionsSchema),
  ),
  securityGetRoleMapping1Response200: t.Record(t.String(), SecurityTypesRoleMappingSchema),
  securityGetServiceAccounts1Params: t.Object({ namespace: t.String() }),
  securityGetServiceAccounts1Query: t.Object({
    type: t.Optional(
      t.Union([
        t.UnionEnum(['built_in', 'user_managed'], { default: undefined }),
        t.Array(t.UnionEnum(['built_in', 'user_managed'], { default: undefined })),
      ]),
    ),
    with_profile_uid: t.Optional(t.Boolean({ default: false })),
  }),
  securityGetServiceAccounts1Response200: t.Record(
    t.String(),
    SecurityGetServiceAccountsServiceAccountInfoSchema,
  ),
  securityGetServiceAccounts2Query: t.Object({
    type: t.Optional(
      t.Union([
        t.UnionEnum(['built_in', 'user_managed'], { default: undefined }),
        t.Array(t.UnionEnum(['built_in', 'user_managed'], { default: undefined })),
      ]),
    ),
    with_profile_uid: t.Optional(t.Boolean({ default: false })),
  }),
  securityGetServiceAccounts2Response200: t.Record(
    t.String(),
    SecurityGetServiceAccountsServiceAccountInfoSchema,
  ),
  securityGetServiceCredentialsParams: t.Object({ namespace: t.String(), service: t.String() }),
  securityGetServiceCredentialsResponse200: t.Object({
    service_account: t.String(),
    count: t.Number(),
    tokens: t.Record(t.String(), TypesMetadataSchema),
    nodes_credentials: SecurityGetServiceCredentialsNodesCredentialsSchema,
  }),
  securityGetSettingsQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  securityGetSettingsResponse200: t.Object({
    security: SecurityTypesSecuritySettingsSchema,
    'security-profile': SecurityTypesSecuritySettingsSchema,
    'security-tokens': SecurityTypesSecuritySettingsSchema,
  }),
  securityUpdateSettingsQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  securityUpdateSettingsBody: t.Object({
    security: t.Optional(SecurityTypesSecuritySettingsSchema),
    'security-profile': t.Optional(SecurityTypesSecuritySettingsSchema),
    'security-tokens': t.Optional(SecurityTypesSecuritySettingsSchema),
  }),
  securityUpdateSettingsResponse200: t.Object({ acknowledged: t.Boolean() }),
  securityGetStatsResponse200: t.Object({
    nodes: t.Record(t.String(), SecurityTypesNodeSecurityStatsSchema, {
      description: 'A map of node IDs to security statistics for that node.',
    }),
  }),
  securityGetTokenBody: t.Object({
    grant_type: t.Optional(SecurityGetTokenAccessTokenGrantTypeSchema),
    scope: t.Optional(
      t.String({
        description:
          'The scope of the token.\nCurrently tokens are only issued for a scope of FULL regardless of the value sent with the request.',
      }),
    ),
    password: t.Optional(TypesPasswordSchema),
    kerberos_ticket: t.Optional(
      t.String({
        description:
          'The base64 encoded kerberos ticket.\nIf you specify the `_kerberos` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
      }),
    ),
    refresh_token: t.Optional(
      t.String({
        description:
          'The string that was returned when you created the token, which enables you to extend its life.\nIf you specify the `refresh_token` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
      }),
    ),
    service_account_token: t.Optional(
      t.String({
        description:
          'The service account token of a user-managed service account, as returned by the create service account token API.\nIf you specify the `_user_managed_service_account` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
      }),
    ),
    username: t.Optional(TypesUsernameSchema),
  }),
  securityGetTokenResponse200: t.Object({
    access_token: t.String(),
    expires_in: t.Number(),
    scope: t.Optional(t.String()),
    type: t.String(),
    refresh_token: t.Optional(t.String()),
    kerberos_authentication_response_token: t.Optional(t.String()),
    authentication: SecurityGetTokenAuthenticatedUserSchema,
  }),
  securityInvalidateTokenBody: t.Object({
    token: t.Optional(
      t.String({
        description:
          'An access token.\nThis parameter cannot be used if any of `refresh_token`, `realm_name`, or `username` are used.',
      }),
    ),
    refresh_token: t.Optional(
      t.String({
        description:
          'A refresh token.\nThis parameter cannot be used if any of `refresh_token`, `realm_name`, or `username` are used.',
      }),
    ),
    realm_name: t.Optional(TypesNameSchema),
    username: t.Optional(TypesUsernameSchema),
  }),
  securityInvalidateTokenResponse200: t.Object({
    error_count: t.Number({
      description: 'The number of errors that were encountered when invalidating the tokens.',
    }),
    error_details: t.Optional(
      t.Array(TypesErrorCauseSchema, {
        description:
          'Details about the errors.\nThis field is not present in the response when `error_count` is `0`.',
      }),
    ),
    invalidated_tokens: t.Number({
      description: 'The number of the tokens that were invalidated as part of this request.',
    }),
    previously_invalidated_tokens: t.Number({
      description: 'The number of tokens that were already invalidated.',
    }),
  }),
  securityGetUser1Query: t.Object({ with_profile_uid: t.Optional(t.Boolean({ default: false })) }),
  securityGetUser1Response200: t.Record(t.String(), SecurityTypesUserSchema),
  securityGetUserPrivilegesResponse200: t.Object({
    applications: t.Array(SecurityTypesApplicationPrivilegesSchema),
    cluster: t.Array(t.String()),
    remote_cluster: t.Optional(t.Array(SecurityTypesRemoteClusterPrivilegesSchema)),
    global: t.Array(SecurityTypesGlobalPrivilegeSchema),
    indices: t.Array(SecurityTypesUserIndicesPrivilegesSchema),
    remote_indices: t.Optional(t.Array(SecurityTypesRemoteUserIndicesPrivilegesSchema)),
    run_as: t.Array(t.String()),
  }),
  securityGetUserProfileParams: t.Object({ uid: t.Union([t.String(), t.Array(t.String())]) }),
  securityGetUserProfileQuery: t.Object({
    data: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  securityGetUserProfileResponse200: t.Object({
    profiles: t.Array(SecurityTypesUserProfileWithMetadataSchema, {
      description:
        'A successful call returns the JSON representation of the user profile and its internal versioning numbers.\nThe API returns an empty object if no profile document is found for the provided `uid`.\nThe content of the data field is not returned by default to avoid deserializing a potential large payload.',
    }),
    errors: t.Optional(SecurityGetUserProfileGetUserProfileErrorsSchema),
  }),
  securityGrantApiKeyQuery: t.Object({
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityGrantApiKeyBody: t.Object({
    api_key: SecurityGrantApiKeyGrantApiKeySchema,
    grant_type: SecurityGrantApiKeyApiKeyGrantTypeSchema,
    access_token: t.Optional(
      t.String({
        description:
          "The user's access token.\nIf you specify the `access_token` grant type, this parameter is required.\nIt is not valid with other grant types.",
      }),
    ),
    client_authentication: t.Optional(SecurityGrantApiKeyGrantApiKeyClientAuthenticationSchema),
    service_account_token: t.Optional(
      t.String({
        description:
          'The service account token of a user-managed service account, as returned by the create service account token API.\nIf you specify the `_user_managed_service_account` grant type, this parameter is required.\nIt is not valid with other grant types.',
      }),
    ),
    username: t.Optional(TypesUsernameSchema),
    password: t.Optional(TypesPasswordSchema),
    run_as: t.Optional(TypesUsernameSchema),
  }),
  securityGrantApiKeyResponse200: t.Object({
    api_key: t.String(),
    id: TypesIdSchema,
    name: TypesNameSchema,
    expiration: t.Optional(TypesEpochTimeUnitMillisSchema),
    encoded: t.String(),
  }),
  securityHasPrivilegesBody: t.Object({
    application: t.Optional(t.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema)),
    cluster: t.Optional(
      t.Array(SecurityTypesClusterPrivilegeSchema, {
        description: 'A list of the cluster privileges that you want to check.',
      }),
    ),
    index: t.Optional(t.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
  }),
  securityHasPrivilegesResponse200: t.Object({
    application: SecurityHasPrivilegesApplicationsPrivilegesSchema,
    cluster: t.Record(t.String(), t.Boolean()),
    has_all_requested: t.Boolean(),
    index: t.Record(t.String(), SecurityHasPrivilegesPrivilegesSchema),
    username: TypesUsernameSchema,
  }),
  securityHasPrivileges1Body: t.Object({
    application: t.Optional(t.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema)),
    cluster: t.Optional(
      t.Array(SecurityTypesClusterPrivilegeSchema, {
        description: 'A list of the cluster privileges that you want to check.',
      }),
    ),
    index: t.Optional(t.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
  }),
  securityHasPrivileges1Response200: t.Object({
    application: SecurityHasPrivilegesApplicationsPrivilegesSchema,
    cluster: t.Record(t.String(), t.Boolean()),
    has_all_requested: t.Boolean(),
    index: t.Record(t.String(), SecurityHasPrivilegesPrivilegesSchema),
    username: TypesUsernameSchema,
  }),
  securityHasPrivileges2Params: t.Object({ username: t.String() }),
  securityHasPrivileges2Body: t.Object({
    application: t.Optional(t.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema)),
    cluster: t.Optional(
      t.Array(SecurityTypesClusterPrivilegeSchema, {
        description: 'A list of the cluster privileges that you want to check.',
      }),
    ),
    index: t.Optional(t.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
  }),
  securityHasPrivileges2Response200: t.Object({
    application: SecurityHasPrivilegesApplicationsPrivilegesSchema,
    cluster: t.Record(t.String(), t.Boolean()),
    has_all_requested: t.Boolean(),
    index: t.Record(t.String(), SecurityHasPrivilegesPrivilegesSchema),
    username: TypesUsernameSchema,
  }),
  securityHasPrivileges3Params: t.Object({ username: t.String() }),
  securityHasPrivileges3Body: t.Object({
    application: t.Optional(t.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema)),
    cluster: t.Optional(
      t.Array(SecurityTypesClusterPrivilegeSchema, {
        description: 'A list of the cluster privileges that you want to check.',
      }),
    ),
    index: t.Optional(t.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
  }),
  securityHasPrivileges3Response200: t.Object({
    application: SecurityHasPrivilegesApplicationsPrivilegesSchema,
    cluster: t.Record(t.String(), t.Boolean()),
    has_all_requested: t.Boolean(),
    index: t.Record(t.String(), SecurityHasPrivilegesPrivilegesSchema),
    username: TypesUsernameSchema,
  }),
  securityHasPrivilegesUserProfileBody: t.Object({
    uids: t.Array(SecurityTypesUserProfileIdSchema, {
      description:
        'A list of profile IDs. The privileges are checked for associated users of the profiles.',
    }),
    privileges: SecurityHasPrivilegesUserProfilePrivilegesCheckSchema,
  }),
  securityHasPrivilegesUserProfileResponse200: t.Object({
    has_privilege_uids: t.Array(SecurityTypesUserProfileIdSchema, {
      description:
        'The subset of the requested profile IDs of the users that\nhave all the requested privileges.',
    }),
    errors: t.Optional(SecurityHasPrivilegesUserProfileHasPrivilegesUserProfileErrorsSchema),
  }),
  securityHasPrivilegesUserProfile1Body: t.Object({
    uids: t.Array(SecurityTypesUserProfileIdSchema, {
      description:
        'A list of profile IDs. The privileges are checked for associated users of the profiles.',
    }),
    privileges: SecurityHasPrivilegesUserProfilePrivilegesCheckSchema,
  }),
  securityHasPrivilegesUserProfile1Response200: t.Object({
    has_privilege_uids: t.Array(SecurityTypesUserProfileIdSchema, {
      description:
        'The subset of the requested profile IDs of the users that\nhave all the requested privileges.',
    }),
    errors: t.Optional(SecurityHasPrivilegesUserProfileHasPrivilegesUserProfileErrorsSchema),
  }),
  securityOidcAuthenticateBody: t.Object({
    nonce: t.String({
      description:
        'Associate a client session with an ID token and mitigate replay attacks.\nThis value needs to be the same as the one that was provided to the `/_security/oidc/prepare` API or the one that was generated by Elasticsearch and included in the response to that call.',
    }),
    realm: t.Optional(
      t.String({
        description:
          'The name of the OpenID Connect realm.\nThis property is useful in cases where multiple realms are defined.',
      }),
    ),
    redirect_uri: t.String({
      description:
        'The URL to which the OpenID Connect Provider redirected the User Agent in response to an authentication request after a successful authentication.\nThis URL must be provided as-is (URL encoded), taken from the body of the response or as the value of a location header in the response from the OpenID Connect Provider.',
    }),
    state: t.String({
      description:
        'Maintain state between the authentication request and the response.\nThis value needs to be the same as the one that was provided to the `/_security/oidc/prepare` API or the one that was generated by Elasticsearch and included in the response to that call.',
    }),
  }),
  securityOidcAuthenticateResponse200: t.Object({
    access_token: t.String({ description: 'The Elasticsearch access token.' }),
    expires_in: t.Number({ description: 'The duration (in seconds) of the tokens.' }),
    refresh_token: t.String({ description: 'The Elasticsearch refresh token.' }),
    type: t.String({ description: 'The type of token.' }),
  }),
  securityOidcLogoutBody: t.Object({
    token: t.String({ description: 'The access token to be invalidated.' }),
    refresh_token: t.Optional(t.String({ description: 'The refresh token to be invalidated.' })),
  }),
  securityOidcLogoutResponse200: t.Object({
    redirect: t.String({
      description:
        'A URI that points to the end session endpoint of the OpenID Connect Provider with all the parameters of the logout request as HTTP GET parameters.',
    }),
  }),
  securityOidcPrepareAuthenticationBody: t.Object({
    iss: t.Optional(
      t.String({
        description:
          'In the case of a third party initiated single sign on, this is the issuer identifier for the OP that the RP is to send the authentication request to.\nIt cannot be specified when *realm* is specified.\nOne of *realm* or *iss* is required.',
      }),
    ),
    login_hint: t.Optional(
      t.String({
        description:
          'In the case of a third party initiated single sign on, it is a string value that is included in the authentication request as the *login_hint* parameter.\nThis parameter is not valid when *realm* is specified.',
      }),
    ),
    nonce: t.Optional(
      t.String({
        description:
          'The value used to associate a client session with an ID token and to mitigate replay attacks.\nIf the caller of the API does not provide a value, Elasticsearch will generate one with sufficient entropy and return it in the response.',
      }),
    ),
    realm: t.Optional(
      t.String({
        description:
          'The name of the OpenID Connect realm in Elasticsearch the configuration of which should be used in order to generate the authentication request.\nIt cannot be specified when *iss* is specified.\nOne of *realm* or *iss* is required.',
      }),
    ),
    state: t.Optional(
      t.String({
        description:
          'The value used to maintain state between the authentication request and the response, typically used as a Cross-Site Request Forgery mitigation.\nIf the caller of the API does not provide a value, Elasticsearch will generate one with sufficient entropy and return it in the response.',
      }),
    ),
  }),
  securityOidcPrepareAuthenticationResponse200: t.Object({
    nonce: t.String(),
    realm: t.String(),
    redirect: t.String({
      description:
        'A URI that points to the authorization endpoint of the OpenID Connect Provider with all the parameters of the authentication request as HTTP GET parameters.',
    }),
    state: t.String(),
  }),
  securityQueryApiKeysQuery: t.Object({
    with_limited_by: t.Optional(t.Boolean({ default: false })),
    with_profile_uid: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  securityQueryApiKeysBody: t.Object({
    aggregations: t.Optional(
      t.Record(t.String(), SecurityQueryApiKeysApiKeyAggregationContainerSchema, {
        description:
          'Any aggregations to run over the corpus of returned API keys.\nAggregations and queries work together. Aggregations are computed only on the API keys that match the query.\nThis supports only a subset of aggregation types, namely: `terms`, `range`, `date_range`, `missing`,\n`cardinality`, `value_count`, `composite`, `filter`, and `filters`.\nAdditionally, aggregations only run over the same subset of fields that query works with.',
      }),
    ),
    query: t.Optional(SecurityQueryApiKeysApiKeyQueryContainerSchema),
    from: t.Optional(
      t.Number({
        description:
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 0,
      }),
    ),
    sort: t.Optional(TypesSortSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return.\nIt must not be negative.\nThe `size` parameter can be set to `0`, in which case no API key matches are returned, only the aggregation results.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 10,
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
  }),
  securityQueryApiKeysResponse200: t.Object({
    total: t.Number({ description: 'The total number of API keys found.' }),
    count: t.Number({ description: 'The number of API keys returned in the response.' }),
    api_keys: t.Array(SecurityTypesApiKeySchema, { description: 'A list of API key information.' }),
    aggregations: t.Optional(
      t.Record(t.String(), SecurityQueryApiKeysApiKeyAggregateSchema, {
        description: 'The aggregations result, if requested.',
      }),
    ),
  }),
  securityQueryApiKeys1Query: t.Object({
    with_limited_by: t.Optional(t.Boolean({ default: false })),
    with_profile_uid: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  securityQueryApiKeys1Body: t.Object({
    aggregations: t.Optional(
      t.Record(t.String(), SecurityQueryApiKeysApiKeyAggregationContainerSchema, {
        description:
          'Any aggregations to run over the corpus of returned API keys.\nAggregations and queries work together. Aggregations are computed only on the API keys that match the query.\nThis supports only a subset of aggregation types, namely: `terms`, `range`, `date_range`, `missing`,\n`cardinality`, `value_count`, `composite`, `filter`, and `filters`.\nAdditionally, aggregations only run over the same subset of fields that query works with.',
      }),
    ),
    query: t.Optional(SecurityQueryApiKeysApiKeyQueryContainerSchema),
    from: t.Optional(
      t.Number({
        description:
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 0,
      }),
    ),
    sort: t.Optional(TypesSortSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return.\nIt must not be negative.\nThe `size` parameter can be set to `0`, in which case no API key matches are returned, only the aggregation results.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 10,
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
  }),
  securityQueryApiKeys1Response200: t.Object({
    total: t.Number({ description: 'The total number of API keys found.' }),
    count: t.Number({ description: 'The number of API keys returned in the response.' }),
    api_keys: t.Array(SecurityTypesApiKeySchema, { description: 'A list of API key information.' }),
    aggregations: t.Optional(
      t.Record(t.String(), SecurityQueryApiKeysApiKeyAggregateSchema, {
        description: 'The aggregations result, if requested.',
      }),
    ),
  }),
  securityQueryRoleBody: t.Object({
    query: t.Optional(SecurityQueryRoleRoleQueryContainerSchema),
    from: t.Optional(
      t.Number({
        description:
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 0,
      }),
    ),
    sort: t.Optional(TypesSortSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 10,
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
  }),
  securityQueryRoleResponse200: t.Object({
    total: t.Number({ description: 'The total number of roles found.' }),
    count: t.Number({ description: 'The number of roles returned in the response.' }),
    roles: t.Array(SecurityQueryRoleQueryRoleSchema, {
      description:
        'A list of roles that match the query.\nThe returned role format is an extension of the role definition format.\nIt adds the `transient_metadata.enabled` and the `_sort` fields.\n`transient_metadata.enabled` is set to `false` in case the role is automatically disabled, for example when the role grants privileges that are not allowed by the installed license.\n`_sort` is present when the search query sorts on some field.\nIt contains the array of values that have been used for sorting.',
    }),
  }),
  securityQueryRole1Body: t.Object({
    query: t.Optional(SecurityQueryRoleRoleQueryContainerSchema),
    from: t.Optional(
      t.Number({
        description:
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 0,
      }),
    ),
    sort: t.Optional(TypesSortSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 10,
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
  }),
  securityQueryRole1Response200: t.Object({
    total: t.Number({ description: 'The total number of roles found.' }),
    count: t.Number({ description: 'The number of roles returned in the response.' }),
    roles: t.Array(SecurityQueryRoleQueryRoleSchema, {
      description:
        'A list of roles that match the query.\nThe returned role format is an extension of the role definition format.\nIt adds the `transient_metadata.enabled` and the `_sort` fields.\n`transient_metadata.enabled` is set to `false` in case the role is automatically disabled, for example when the role grants privileges that are not allowed by the installed license.\n`_sort` is present when the search query sorts on some field.\nIt contains the array of values that have been used for sorting.',
    }),
  }),
  securityQueryUserQuery: t.Object({ with_profile_uid: t.Optional(t.Boolean({ default: false })) }),
  securityQueryUserBody: t.Object({
    query: t.Optional(SecurityQueryUserUserQueryContainerSchema),
    from: t.Optional(
      t.Number({
        description:
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 0,
      }),
    ),
    sort: t.Optional(TypesSortSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 10,
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
  }),
  securityQueryUserResponse200: t.Object({
    total: t.Number({ description: 'The total number of users found.' }),
    count: t.Number({ description: 'The number of users returned in the response.' }),
    users: t.Array(SecurityQueryUserQueryUserSchema, {
      description: 'A list of users that match the query.',
    }),
  }),
  securityQueryUser1Query: t.Object({
    with_profile_uid: t.Optional(t.Boolean({ default: false })),
  }),
  securityQueryUser1Body: t.Object({
    query: t.Optional(SecurityQueryUserUserQueryContainerSchema),
    from: t.Optional(
      t.Number({
        description:
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 0,
      }),
    ),
    sort: t.Optional(TypesSortSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 10,
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
  }),
  securityQueryUser1Response200: t.Object({
    total: t.Number({ description: 'The total number of users found.' }),
    count: t.Number({ description: 'The number of users returned in the response.' }),
    users: t.Array(SecurityQueryUserQueryUserSchema, {
      description: 'A list of users that match the query.',
    }),
  }),
  securitySamlAuthenticateBody: t.Object({
    content: t.String({
      description:
        "The SAML response as it was sent by the user's browser, usually a Base64 encoded XML document.",
    }),
    ids: TypesIdsSchema,
    realm: t.Optional(
      t.String({
        description:
          'The name of the realm that should authenticate the SAML response. Useful in cases where many SAML realms are defined.',
      }),
    ),
  }),
  securitySamlAuthenticateResponse200: t.Object({
    access_token: t.String({
      description: 'The access token that was generated by Elasticsearch.',
    }),
    username: t.String({ description: "The authenticated user's name." }),
    expires_in: t.Number({
      description: 'The amount of time (in seconds) left until the token expires.',
    }),
    refresh_token: t.String({
      description: 'The refresh token that was generated by Elasticsearch.',
    }),
    realm: t.String({ description: 'The name of the realm where the user was authenticated.' }),
    in_response_to: t.Optional(
      t.String({ description: 'The id of the request that initiated the authentication process.' }),
    ),
  }),
  securitySamlCompleteLogoutBody: t.Object({
    realm: t.String({
      description:
        'The name of the SAML realm in Elasticsearch for which the configuration is used to verify the logout response.',
    }),
    ids: TypesIdsSchema,
    query_string: t.Optional(
      t.String({
        description:
          'If the SAML IdP sends the logout response with the HTTP-Redirect binding, this field must be set to the query string of the redirect URI.',
      }),
    ),
    content: t.Optional(
      t.String({
        description:
          'If the SAML IdP sends the logout response with the HTTP-Post binding, this field must be set to the value of the SAMLResponse form parameter from the logout response.',
      }),
    ),
  }),
  securitySamlInvalidateBody: t.Object({
    acs: t.Optional(
      t.String({
        description:
          'The Assertion Consumer Service URL that matches the one of the SAML realm in Elasticsearch that should be used. You must specify either this parameter or the `realm` parameter.',
      }),
    ),
    query_string: t.String({
      description:
        "The query part of the URL that the user was redirected to by the SAML IdP to initiate the Single Logout.\nThis query should include a single parameter named `SAMLRequest` that contains a SAML logout request that is deflated and Base64 encoded.\nIf the SAML IdP has signed the logout request, the URL should include two extra parameters named `SigAlg` and `Signature` that contain the algorithm used for the signature and the signature value itself.\nIn order for Elasticsearch to be able to verify the IdP's signature, the value of the `query_string` field must be an exact match to the string provided by the browser.\nThe client application must not attempt to parse or process the string in any way.",
    }),
    realm: t.Optional(
      t.String({
        description:
          'The name of the SAML realm in Elasticsearch the configuration. You must specify either this parameter or the `acs` parameter.',
      }),
    ),
  }),
  securitySamlInvalidateResponse200: t.Object({
    invalidated: t.Number({
      description: 'The number of tokens that were invalidated as part of this logout.',
    }),
    realm: t.String({
      description: 'The realm name of the SAML realm in Elasticsearch that authenticated the user.',
    }),
    redirect: t.String({
      description:
        'A SAML logout response as a parameter so that the user can be redirected back to the SAML IdP.',
    }),
  }),
  securitySamlLogoutBody: t.Object({
    token: t.String({
      description:
        'The access token that was returned as a response to calling the SAML authenticate API.\nAlternatively, the most recent token that was received after refreshing the original one by using a `refresh_token`.',
    }),
    refresh_token: t.Optional(
      t.String({
        description:
          'The refresh token that was returned as a response to calling the SAML authenticate API.\nAlternatively, the most recent refresh token that was received after refreshing the original access token.',
      }),
    ),
  }),
  securitySamlLogoutResponse200: t.Object({
    redirect: t.String({
      description:
        'A URL that contains a SAML logout request as a parameter.\nYou can use this URL to be redirected back to the SAML IdP and to initiate Single Logout.',
    }),
  }),
  securitySamlPrepareAuthenticationBody: t.Object({
    acs: t.Optional(
      t.String({
        description:
          'The Assertion Consumer Service URL that matches the one of the SAML realms in Elasticsearch.\nThe realm is used to generate the authentication request. You must specify either this parameter or the `realm` parameter.',
      }),
    ),
    realm: t.Optional(
      t.String({
        description:
          'The name of the SAML realm in Elasticsearch for which the configuration is used to generate the authentication request.\nYou must specify either this parameter or the `acs` parameter.',
      }),
    ),
    relay_state: t.Optional(
      t.String({
        description:
          'A string that will be included in the redirect URL that this API returns as the `RelayState` query parameter.\nIf the Authentication Request is signed, this value is used as part of the signature computation.',
      }),
    ),
  }),
  securitySamlPrepareAuthenticationResponse200: t.Object({
    id: TypesIdSchema,
    realm: t.String({
      description:
        'The name of the Elasticsearch realm that was used to construct the authentication request.',
    }),
    redirect: t.String({ description: 'The URL to redirect the user to.' }),
  }),
  securitySamlServiceProviderMetadataParams: t.Object({ realm_name: t.String() }),
  securitySamlServiceProviderMetadataResponse200: t.Object({
    metadata: t.String({
      description: "An XML string that contains a SAML Service Provider's metadata for the realm.",
    }),
  }),
  securitySuggestUserProfilesQuery: t.Object({
    data: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  securitySuggestUserProfilesBody: t.Object({
    name: t.Optional(
      t.String({
        description:
          "A query string used to match name-related fields in user profile documents.\nName-related fields are the user's `username`, `full_name`, and `email`.",
      }),
    ),
    size: t.Optional(t.Number({ description: 'The number of profiles to return.', default: 10 })),
    data: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'A comma-separated list of filters for the `data` field of the profile document.\nTo return all content use `data=*`.\nTo return a subset of content, use `data=<key>` to retrieve content nested under the specified `<key>`.\nBy default, the API returns no `data` content.\nIt is an error to specify `data` as both the query parameter and the request body field.',
      }),
    ),
    hint: t.Optional(SecuritySuggestUserProfilesHintSchema),
  }),
  securitySuggestUserProfilesResponse200: t.Object({
    total: SecuritySuggestUserProfilesTotalUserProfilesSchema,
    took: t.Number({
      description: 'The number of milliseconds it took Elasticsearch to run the request.',
    }),
    profiles: t.Array(SecurityTypesUserProfileSchema, {
      description:
        'A list of profile documents, ordered by relevance, that match the search criteria.',
    }),
  }),
  securitySuggestUserProfiles1Query: t.Object({
    data: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  securitySuggestUserProfiles1Body: t.Object({
    name: t.Optional(
      t.String({
        description:
          "A query string used to match name-related fields in user profile documents.\nName-related fields are the user's `username`, `full_name`, and `email`.",
      }),
    ),
    size: t.Optional(t.Number({ description: 'The number of profiles to return.', default: 10 })),
    data: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'A comma-separated list of filters for the `data` field of the profile document.\nTo return all content use `data=*`.\nTo return a subset of content, use `data=<key>` to retrieve content nested under the specified `<key>`.\nBy default, the API returns no `data` content.\nIt is an error to specify `data` as both the query parameter and the request body field.',
      }),
    ),
    hint: t.Optional(SecuritySuggestUserProfilesHintSchema),
  }),
  securitySuggestUserProfiles1Response200: t.Object({
    total: SecuritySuggestUserProfilesTotalUserProfilesSchema,
    took: t.Number({
      description: 'The number of milliseconds it took Elasticsearch to run the request.',
    }),
    profiles: t.Array(SecurityTypesUserProfileSchema, {
      description:
        'A list of profile documents, ordered by relevance, that match the search criteria.',
    }),
  }),
  securityUpdateApiKeyParams: t.Object({ ids: t.String() }),
  securityUpdateApiKeyBody: t.Object({
    role_descriptors: t.Optional(
      t.Record(t.String(), SecurityTypesRoleDescriptorSchema, {
        description:
          "The role descriptors to assign to this API key.\nThe API key's effective permissions are an intersection of its assigned privileges and the point in time snapshot of permissions of the owner user.\nYou can assign new privileges by specifying them in this parameter.\nTo remove assigned privileges, you can supply an empty `role_descriptors` parameter, that is to say, an empty object `{}`.\nIf an API key has no assigned privileges, it inherits the owner user's full permissions.\nThe snapshot of the owner's permissions is always updated, whether you supply the `role_descriptors` parameter or not.\nThe structure of a role descriptor is the same as the request for the create API keys API.",
      }),
    ),
    metadata: t.Optional(TypesMetadataSchema),
    expiration: t.Optional(TypesDurationSchema),
  }),
  securityUpdateApiKeyResponse200: t.Object({
    updated: t.Boolean({
      description:
        "If `true`, the API key was updated.\nIf `false`, the API key didn't change because no change was detected.",
    }),
  }),
  securityUpdateCrossClusterApiKeyParams: t.Object({ id: t.String() }),
  securityUpdateCrossClusterApiKeyBody: t.Object({
    access: SecurityTypesAccessSchema,
    expiration: t.Optional(TypesDurationSchema),
    metadata: t.Optional(TypesMetadataSchema),
    certificate_identity: t.Optional(
      t.String({
        description:
          "The certificate identity to associate with this API key.\nThis field is used to restrict the API key to connections authenticated by a specific TLS certificate.\nThe value should match the certificate's distinguished name (DN) pattern.\nWhen specified, this fully replaces any previously assigned certificate identity.\nTo clear an existing certificate identity, explicitly set this field to `null`.\nWhen omitted, the existing certificate identity remains unchanged.",
      }),
    ),
  }),
  securityUpdateCrossClusterApiKeyResponse200: t.Object({
    updated: t.Boolean({
      description:
        'If `true`, the API key was updated.\nIf `false`, the API key didn’t change because no change was detected.',
    }),
  }),
  securityUpdateUserProfileDataParams: t.Object({ uid: t.String() }),
  securityUpdateUserProfileDataQuery: t.Object({
    if_seq_no: t.Optional(t.Number()),
    if_primary_term: t.Optional(t.Number()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityUpdateUserProfileDataBody: t.Object({
    labels: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the labels object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).',
      }),
    ),
    data: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Non-searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the `data` object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).\nThe data object is not searchable, but can be retrieved with the get user profile API.',
      }),
    ),
  }),
  securityUpdateUserProfileData1Params: t.Object({ uid: t.String() }),
  securityUpdateUserProfileData1Query: t.Object({
    if_seq_no: t.Optional(t.Number()),
    if_primary_term: t.Optional(t.Number()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
  }),
  securityUpdateUserProfileData1Body: t.Object({
    labels: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the labels object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).',
      }),
    ),
    data: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Non-searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the `data` object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).\nThe data object is not searchable, but can be retrieved with the get user profile API.',
      }),
    ),
  }),
} as const

export type SecurityModel = {
  [k in keyof typeof SecurityModel]: UnwrapSchema<(typeof SecurityModel)[k]>
}
