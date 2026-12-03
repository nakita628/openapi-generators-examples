import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesSortResultsSchema,
  TypesNameSchema,
  TypesSortSchema,
  TypesIdsSchema,
  TypesRefreshSchema,
  TypesPasswordSchema,
  TypesUsernameSchema,
  SecurityTypesGrantTypeSchema,
  SecurityTypesUserProfileIdSchema,
  SecurityTypesRoleDescriptorSchema,
  SecurityTypesClusterPrivilegeSchema,
  SecurityTypesIndicesPrivilegesSchema,
  SecurityTypesRemoteIndicesPrivilegesSchema,
  SecurityTypesRemoteClusterPrivilegesSchema,
  SecurityTypesApplicationPrivilegesSchema,
  TypesNamespaceSchema,
  TypesServiceSchema,
  SecurityTypesAccessSchema,
  SecurityPutPrivilegesActionsSchema,
  SecurityTypesRoleTemplateSchema,
  SecurityTypesRoleMappingRuleSchema,
  SecurityGetServiceAccountsServiceAccountTypeSchema,
  SecurityTypesSecuritySettingsSchema,
  SecurityGetTokenAccessTokenGrantTypeSchema,
  SecurityGrantApiKeyGrantApiKeySchema,
  SecurityGrantApiKeyApiKeyGrantTypeSchema,
  SecurityGrantApiKeyGrantApiKeyClientAuthenticationSchema,
  SecurityHasPrivilegesApplicationPrivilegesCheckSchema,
  SecurityHasPrivilegesIndexPrivilegesCheckSchema,
  SecurityHasPrivilegesUserProfilePrivilegesCheckSchema,
  SecurityQueryApiKeysApiKeyAggregationContainerSchema,
  SecurityQueryApiKeysApiKeyQueryContainerSchema,
  SecurityQueryRoleRoleQueryContainerSchema,
  SecurityQueryUserUserQueryContainerSchema,
  SecuritySuggestUserProfilesHintSchema,
} from '../components'

export const securityHandler = new Hono()
  .post(
    '/_security/profile/_activate',
    sValidator(
      'json',
      type({
        'access_token?': type('string').describe(
          "The user's Elasticsearch access token or JWT.\nBoth `access` and `id` JWT token types are supported and they depend on the underlying JWT realm configuration.\nIf you specify the `access_token` grant type, this parameter is required.\nIt is not valid with other grant types.",
        ),
        grant_type: SecurityTypesGrantTypeSchema.describe('The type of grant.'),
        'password?': type('string').describe(
          "The user's password.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.",
        ),
        'username?': type('string').describe(
          'The username that identifies the user.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/_authenticate', (c) => { throw new Error('Not implemented') })
  .get(
    '/_security/role',
    sValidator(
      'query',
      type({
        'include_implicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role',
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        roles: type({ '[string]': SecurityTypesRoleDescriptorSchema }).describe(
          'A dictionary of role name to RoleDescriptor objects to add or update',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/role',
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({ names: type('string[]').describe('An array of role names to delete') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/_bulk_update',
    sValidator(
      'json',
      type({
        'expiration?': TypesDurationSchema.describe(
          'Expiration time for the API keys.\nBy default, API keys never expire.\nThis property can be omitted to leave the value unchanged.',
        ),
        ids: type('string | string[]').describe('The API key identifiers.'),
        'metadata?': TypesMetadataSchema.describe(
          'Arbitrary nested metadata to associate with the API keys.\nWithin the `metadata` object, top-level keys beginning with an underscore (`_`) are reserved for system usage.\nAny information specified with this parameter fully replaces metadata previously associated with the API key.',
        ),
        'role_descriptors?': type({ '[string]': SecurityTypesRoleDescriptorSchema }).describe(
          "The role descriptors to assign to the API keys.\nAn API key's effective permissions are an intersection of its assigned privileges and the point-in-time snapshot of permissions of the owner user.\nYou can assign new privileges by specifying them in this parameter.\nTo remove assigned privileges, supply the `role_descriptors` parameter as an empty object `{}`.\nIf an API key has no assigned privileges, it inherits the owner user's full permissions.\nThe snapshot of the owner's permissions is always updated, whether you supply the `role_descriptors` parameter.\nThe structure of a role descriptor is the same as the request for the create API keys API.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username/_password',
    sValidator('param', type({ username: TypesUsernameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'password?': TypesPasswordSchema.describe(
          'The new password value. Passwords must be at least 6 characters long.',
        ),
        'password_hash?': type('string').describe(
          'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username/_password',
    sValidator('param', type({ username: TypesUsernameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'password?': TypesPasswordSchema.describe(
          'The new password value. Passwords must be at least 6 characters long.',
        ),
        'password_hash?': type('string').describe(
          'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/_password',
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'password?': TypesPasswordSchema.describe(
          'The new password value. Passwords must be at least 6 characters long.',
        ),
        'password_hash?': type('string').describe(
          'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/_password',
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'password?': TypesPasswordSchema.describe(
          'The new password value. Passwords must be at least 6 characters long.',
        ),
        'password_hash?': type('string').describe(
          'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/:ids/_clear_cache',
    sValidator(
      'param',
      type({
        ids: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/privilege/:application/_clear_cache',
    sValidator(
      'param',
      type({
        application: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/realm/:realms/_clear_cache',
    sValidator(
      'param',
      type({
        realms: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'usernames?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role/:name/_clear_cache',
    sValidator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/service/:namespace/:service/credential/token/:name/_clear_cache',
    sValidator(
      'param',
      type({
        namespace: TypesNamespaceSchema,
        service: TypesServiceSchema,
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/api_key/clone',
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        api_key: type('string').describe(
          'The credentials of the API key to clone.\nThis is the secret value returned when the key was originally created.',
        ),
        'name?': TypesNameSchema.describe(
          'A name for the cloned API key.\nIf not provided, the name of the source key is used.',
        ),
        'expiration?': TypesDurationSchema.describe(
          'The expiration time for the cloned API key.\nBy default, API keys never expire.\nSet to `null` to explicitly create a key with no expiration.',
        ),
        'metadata?': TypesMetadataSchema.describe(
          'Arbitrary metadata to associate with the cloned API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/clone',
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        api_key: type('string').describe(
          'The credentials of the API key to clone.\nThis is the secret value returned when the key was originally created.',
        ),
        'name?': TypesNameSchema.describe(
          'A name for the cloned API key.\nIf not provided, the name of the source key is used.',
        ),
        'expiration?': TypesDurationSchema.describe(
          'The expiration time for the cloned API key.\nBy default, API keys never expire.\nSet to `null` to explicitly create a key with no expiration.',
        ),
        'metadata?': TypesMetadataSchema.describe(
          'Arbitrary metadata to associate with the cloned API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/api_key',
    sValidator(
      'query',
      type({
        'id?': TypesIdSchema,
        'name?': TypesNameSchema,
        'owner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'realm_name?': TypesNameSchema,
        'username?': TypesUsernameSchema,
        'with_limited_by?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'active_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'with_profile_uid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/api_key',
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'expiration?': TypesDurationSchema.describe(
          'The expiration time for the API key.\nBy default, API keys never expire.',
        ),
        name: TypesNameSchema.describe(
          'A name for the API key.\nIt is required, and it cannot be longer than 256 characters, begin or end with whitespace, or begin with an underscore.',
        ),
        'role_descriptors?': type({ '[string]': SecurityTypesRoleDescriptorSchema }).describe(
          "An array of role descriptors for this API key.\nWhen it is not specified or it is an empty array, the API key will have a point in time snapshot of permissions of the authenticated user.\nIf you supply role descriptors, the resultant permissions are an intersection of API keys permissions and the authenticated user's permissions thereby limiting the access scope for API keys.\nThe structure of role descriptor is the same as the request for the create role API.\nFor more details, refer to the create or update roles API.\n\nNOTE: Due to the way in which this permission intersection is calculated, it is not possible to create an API key that is a child of another API key, unless the derived key is created without any privileges.\nIn this case, you must explicitly specify a role descriptor with no privileges.\nThe derived API key can be used for authentication; it will not have authority to call Elasticsearch APIs.",
        ),
        'metadata?': TypesMetadataSchema.describe(
          'Arbitrary metadata that you want to associate with the API key. It supports nested data structure. Within the metadata object, keys beginning with `_` are reserved for system usage.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key',
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'expiration?': TypesDurationSchema.describe(
          'The expiration time for the API key.\nBy default, API keys never expire.',
        ),
        name: TypesNameSchema.describe(
          'A name for the API key.\nIt is required, and it cannot be longer than 256 characters, begin or end with whitespace, or begin with an underscore.',
        ),
        'role_descriptors?': type({ '[string]': SecurityTypesRoleDescriptorSchema }).describe(
          "An array of role descriptors for this API key.\nWhen it is not specified or it is an empty array, the API key will have a point in time snapshot of permissions of the authenticated user.\nIf you supply role descriptors, the resultant permissions are an intersection of API keys permissions and the authenticated user's permissions thereby limiting the access scope for API keys.\nThe structure of role descriptor is the same as the request for the create role API.\nFor more details, refer to the create or update roles API.\n\nNOTE: Due to the way in which this permission intersection is calculated, it is not possible to create an API key that is a child of another API key, unless the derived key is created without any privileges.\nIn this case, you must explicitly specify a role descriptor with no privileges.\nThe derived API key can be used for authentication; it will not have authority to call Elasticsearch APIs.",
        ),
        'metadata?': TypesMetadataSchema.describe(
          'Arbitrary metadata that you want to associate with the API key. It supports nested data structure. Within the metadata object, keys beginning with `_` are reserved for system usage.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/api_key',
    sValidator(
      'json',
      type({
        'id?': TypesIdSchema,
        'ids?': type(TypesIdSchema)
          .array()
          .describe(
            'A list of API key ids.\nThis parameter cannot be used with any of `name`, `realm_name`, or `username`.',
          ),
        'name?': TypesNameSchema.describe(
          'An API key name.\nThis parameter cannot be used with any of `ids`, `realm_name` or `username`.',
        ),
        'owner?': type('boolean').describe(
          'Query API keys owned by the currently authenticated user.\nThe `realm_name` or `username` parameters cannot be specified when this parameter is set to `true` as they are assumed to be the currently authenticated ones.\n\nNOTE: At least one of `ids`, `name`, `username`, and `realm_name` must be specified if `owner` is `false`.',
        ),
        'realm_name?': type('string').describe(
          'The name of an authentication realm.\nThis parameter cannot be used with either `ids` or `name`, or when `owner` flag is set to `true`.',
        ),
        'username?': TypesUsernameSchema.describe(
          'The username of a user.\nThis parameter cannot be used with either `ids` or `name` or when `owner` flag is set to `true`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/cross_cluster/api_key',
    sValidator(
      'json',
      type({
        access: SecurityTypesAccessSchema.describe(
          'The access to be granted to this API key.\nThe access is composed of permissions for cross-cluster search and cross-cluster replication.\nAt least one of them must be specified.\n\nNOTE: No explicit privileges should be specified for either search or replication access.\nThe creation process automatically converts the access specification to a role descriptor which has relevant privileges assigned accordingly.',
        ),
        'expiration?': TypesDurationSchema.describe(
          'Expiration time for the API key.\nBy default, API keys never expire.',
        ),
        'metadata?': TypesMetadataSchema.describe(
          'Arbitrary metadata that you want to associate with the API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
        ),
        name: TypesNameSchema.describe('Specifies the name for this API key.'),
        'certificate_identity?': type('string').describe(
          "The certificate identity to associate with this API key.\nThis field is used to restrict the API key to connections authenticated by a specific TLS certificate.\nThe value should match the certificate's distinguished name (DN) pattern.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/service/:namespace/:service/credential/token/:name',
    sValidator(
      'param',
      type({ namespace: TypesNamespaceSchema, service: TypesServiceSchema, name: TypesNameSchema }),
    ),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/service/:namespace/:service/credential/token/:name',
    sValidator(
      'param',
      type({ namespace: TypesNamespaceSchema, service: TypesServiceSchema, name: TypesNameSchema }),
    ),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/service/:namespace/:service/credential/token/:name',
    sValidator(
      'param',
      type({ namespace: TypesNamespaceSchema, service: TypesServiceSchema, name: TypesNameSchema }),
    ),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/service/:namespace/:service/credential/token',
    sValidator('param', type({ namespace: TypesNamespaceSchema, service: TypesServiceSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/delegate_pki',
    sValidator(
      'json',
      type({
        x509_certificate_chain: type('string[]').describe(
          "The X509Certificate chain, which is represented as an ordered string array.\nEach string in the array is a base64-encoded (Section 4 of RFC4648 - not base64url-encoded) of the certificate's DER encoding.\n\nThe first element is the target certificate that contains the subject distinguished name that is requesting access.\nThis may be followed by additional certificates; each subsequent certificate is used to certify the previous one.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/privilege/:application/:name',
    sValidator(
      'param',
      type({
        application: TypesNameSchema,
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/privilege/:application/:name',
    sValidator(
      'param',
      type({
        application: TypesNameSchema,
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/role/:name',
    sValidator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'include_implicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/role/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'applications?': type(SecurityTypesApplicationPrivilegesSchema)
          .array()
          .describe('A list of application privilege entries.'),
        'cluster?': type(SecurityTypesClusterPrivilegeSchema)
          .array()
          .describe(
            'A list of cluster privileges. These privileges define the cluster-level actions for users with this role.',
          ),
        'global?': type({ '[string]': type({}) }).describe(
          'An object defining global privileges. A global privilege is a form of cluster privilege that is request-aware. Support for global privileges is currently limited to the management of application privileges.',
        ),
        'indices?': type(SecurityTypesIndicesPrivilegesSchema)
          .array()
          .describe('A list of indices permissions entries.'),
        'remote_indices?': type(SecurityTypesRemoteIndicesPrivilegesSchema)
          .array()
          .describe(
            'A list of remote indices permissions entries.\n\nNOTE: Remote indices are effective for remote clusters configured with the API key based model.\nThey have no effect for remote clusters configured with the certificate based model.',
          ),
        'remote_cluster?': type(SecurityTypesRemoteClusterPrivilegesSchema)
          .array()
          .describe('A list of remote cluster permissions entries.'),
        'metadata?': TypesMetadataSchema.describe(
          'Optional metadata. Within the metadata object, keys that begin with an underscore (`_`) are reserved for system use.',
        ),
        'run_as?': type('string[]').describe(
          'A list of users that the owners of this role can impersonate. *Note*: in Serverless, the run-as feature is disabled. For API compatibility, you can still specify an empty `run_as` field, but a non-empty list will be rejected.',
        ),
        'description?': type('string').describe('Optional description of the role descriptor'),
        'transient_metadata?': type({ '[string]': type({}) }).describe(
          'Indicates roles that might be incompatible with the current cluster license, specifically roles with document and field level security. When the cluster license doesn’t allow certain features for a given role, this parameter is updated dynamically to list the incompatible features. If `enabled` is `false`, the role is ignored, but is still listed in the response from the authenticate API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'applications?': type(SecurityTypesApplicationPrivilegesSchema)
          .array()
          .describe('A list of application privilege entries.'),
        'cluster?': type(SecurityTypesClusterPrivilegeSchema)
          .array()
          .describe(
            'A list of cluster privileges. These privileges define the cluster-level actions for users with this role.',
          ),
        'global?': type({ '[string]': type({}) }).describe(
          'An object defining global privileges. A global privilege is a form of cluster privilege that is request-aware. Support for global privileges is currently limited to the management of application privileges.',
        ),
        'indices?': type(SecurityTypesIndicesPrivilegesSchema)
          .array()
          .describe('A list of indices permissions entries.'),
        'remote_indices?': type(SecurityTypesRemoteIndicesPrivilegesSchema)
          .array()
          .describe(
            'A list of remote indices permissions entries.\n\nNOTE: Remote indices are effective for remote clusters configured with the API key based model.\nThey have no effect for remote clusters configured with the certificate based model.',
          ),
        'remote_cluster?': type(SecurityTypesRemoteClusterPrivilegesSchema)
          .array()
          .describe('A list of remote cluster permissions entries.'),
        'metadata?': TypesMetadataSchema.describe(
          'Optional metadata. Within the metadata object, keys that begin with an underscore (`_`) are reserved for system use.',
        ),
        'run_as?': type('string[]').describe(
          'A list of users that the owners of this role can impersonate. *Note*: in Serverless, the run-as feature is disabled. For API compatibility, you can still specify an empty `run_as` field, but a non-empty list will be rejected.',
        ),
        'description?': type('string').describe('Optional description of the role descriptor'),
        'transient_metadata?': type({ '[string]': type({}) }).describe(
          'Indicates roles that might be incompatible with the current cluster license, specifically roles with document and field level security. When the cluster license doesn’t allow certain features for a given role, this parameter is updated dynamically to list the incompatible features. If `enabled` is `false`, the role is ignored, but is still listed in the response from the authenticate API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/role/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/role_mapping/:name',
    sValidator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/role_mapping/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'Mappings that have `enabled` set to `false` are ignored when role mapping is performed.',
        ),
        'metadata?': TypesMetadataSchema.describe(
          'Additional metadata that helps define which roles are assigned to each user.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
        ),
        'roles?': type('string[]').describe(
          'A list of role names that are granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
        ),
        'role_templates?': type(SecurityTypesRoleTemplateSchema)
          .array()
          .describe(
            'A list of Mustache templates that will be evaluated to determine the roles names that should granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
          ),
        'rules?': SecurityTypesRoleMappingRuleSchema.describe(
          'The rules that determine which users should be matched by the mapping.\nA rule is a logical condition that is expressed by using a JSON DSL.',
        ),
        'run_as?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role_mapping/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'Mappings that have `enabled` set to `false` are ignored when role mapping is performed.',
        ),
        'metadata?': TypesMetadataSchema.describe(
          'Additional metadata that helps define which roles are assigned to each user.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
        ),
        'roles?': type('string[]').describe(
          'A list of role names that are granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
        ),
        'role_templates?': type(SecurityTypesRoleTemplateSchema)
          .array()
          .describe(
            'A list of Mustache templates that will be evaluated to determine the roles names that should granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
          ),
        'rules?': SecurityTypesRoleMappingRuleSchema.describe(
          'The rules that determine which users should be matched by the mapping.\nA rule is a logical condition that is expressed by using a JSON DSL.',
        ),
        'run_as?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/role_mapping/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user/:username',
    sValidator(
      'param',
      type({
        username: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesUsernameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesUsernameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'with_profile_uid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username',
    sValidator('param', type({ username: TypesUsernameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'username?': TypesUsernameSchema,
        'email?': type('string | string | null').describe('The email of the user.'),
        'full_name?': type('string | string | null').describe('The full name of the user.'),
        'metadata?': TypesMetadataSchema.describe(
          'Arbitrary metadata that you want to associate with the user.',
        ),
        'password?': TypesPasswordSchema.describe(
          "The user's password.\nPasswords must be at least 6 characters long.\nWhen adding a user, one of `password` or `password_hash` is required.\nWhen updating an existing user, the password is optional, so that other fields on the user (such as their roles) may be updated without modifying the user's password",
        ),
        'password_hash?': type('string').describe(
          "A hash of the user's password.\nThis must be produced using the same hashing algorithm as has been configured for password storage.\nFor more details, see the explanation of the `xpack.security.authc.password_hashing.algorithm` setting in the user cache and password hash algorithm documentation.\nUsing this parameter allows the client to pre-hash the password for performance and/or confidentiality reasons.\nThe `password` parameter and the `password_hash` parameter cannot be used in the same request.",
        ),
        'roles?': type('string[]').describe(
          "A set of roles the user has.\nThe roles determine the user's access permissions.\nTo create a user without any roles, specify an empty list (`[]`).",
        ),
        'enabled?': type('boolean').describe('Specifies whether the user is enabled.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username',
    sValidator('param', type({ username: TypesUsernameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        'username?': TypesUsernameSchema,
        'email?': type('string | string | null').describe('The email of the user.'),
        'full_name?': type('string | string | null').describe('The full name of the user.'),
        'metadata?': TypesMetadataSchema.describe(
          'Arbitrary metadata that you want to associate with the user.',
        ),
        'password?': TypesPasswordSchema.describe(
          "The user's password.\nPasswords must be at least 6 characters long.\nWhen adding a user, one of `password` or `password_hash` is required.\nWhen updating an existing user, the password is optional, so that other fields on the user (such as their roles) may be updated without modifying the user's password",
        ),
        'password_hash?': type('string').describe(
          "A hash of the user's password.\nThis must be produced using the same hashing algorithm as has been configured for password storage.\nFor more details, see the explanation of the `xpack.security.authc.password_hashing.algorithm` setting in the user cache and password hash algorithm documentation.\nUsing this parameter allows the client to pre-hash the password for performance and/or confidentiality reasons.\nThe `password` parameter and the `password_hash` parameter cannot be used in the same request.",
        ),
        'roles?': type('string[]').describe(
          "A set of roles the user has.\nThe roles determine the user's access permissions.\nTo create a user without any roles, specify an empty list (`[]`).",
        ),
        'enabled?': type('boolean').describe('Specifies whether the user is enabled.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/user/:username',
    sValidator('param', type({ username: TypesUsernameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/service/:namespace/:service',
    sValidator('param', type({ namespace: TypesNamespaceSchema, service: TypesServiceSchema })),
    sValidator(
      'query',
      type({
        'type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            SecurityGetServiceAccountsServiceAccountTypeSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(SecurityGetServiceAccountsServiceAccountTypeSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'with_profile_uid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/service/:namespace/:service',
    sValidator('param', type({ namespace: TypesNamespaceSchema, service: TypesServiceSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        roles: type('string[]').describe(
          'The names of the roles to grant to the service account, up to a maximum of 1000.\nThe roles are resolved when the account authenticates, so they do not have to exist yet.',
        ),
        'enabled?': type('boolean').describe(
          'Whether the account can authenticate.\nTokens can still be created for a disabled account; they just cannot be used until the account is enabled.',
        ),
        'description?': type('string').describe(
          'A free-text description of the account, as sent on the last PUT of the account.\nIt has no meaning to Elasticsearch. Absent when the account has no description.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/service/:namespace/:service',
    sValidator('param', type({ namespace: TypesNamespaceSchema, service: TypesServiceSchema })),
    sValidator(
      'query',
      type({
        'refresh?': TypesRefreshSchema,
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username/_disable',
    sValidator('param', type({ username: TypesUsernameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username/_disable',
    sValidator('param', type({ username: TypesUsernameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/profile/:uid/_disable',
    sValidator('param', type({ uid: SecurityTypesUserProfileIdSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/:uid/_disable',
    sValidator('param', type({ uid: SecurityTypesUserProfileIdSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username/_enable',
    sValidator('param', type({ username: TypesUsernameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username/_enable',
    sValidator('param', type({ username: TypesUsernameSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/profile/:uid/_enable',
    sValidator('param', type({ uid: SecurityTypesUserProfileIdSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/:uid/_enable',
    sValidator('param', type({ uid: SecurityTypesUserProfileIdSchema })),
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/enroll/kibana', (c) => { throw new Error('Not implemented') })
  .get('/_security/enroll/node', (c) => { throw new Error('Not implemented') })
  .get('/_security/privilege/_builtin', (c) => { throw new Error('Not implemented') })
  .get('/_security/privilege', (c) => { throw new Error('Not implemented') })
  .put(
    '/_security/privilege',
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({ '[string]': type({ '[string]': SecurityPutPrivilegesActionsSchema }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/privilege',
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({ '[string]': type({ '[string]': SecurityPutPrivilegesActionsSchema }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/privilege/:application',
    sValidator('param', type({ application: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/role_mapping', (c) => { throw new Error('Not implemented') })
  .get(
    '/_security/service/:namespace',
    sValidator('param', type({ namespace: TypesNamespaceSchema })),
    sValidator(
      'query',
      type({
        'type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            SecurityGetServiceAccountsServiceAccountTypeSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(SecurityGetServiceAccountsServiceAccountTypeSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'with_profile_uid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/service',
    sValidator(
      'query',
      type({
        'type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            SecurityGetServiceAccountsServiceAccountTypeSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(SecurityGetServiceAccountsServiceAccountTypeSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'with_profile_uid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/service/:namespace/:service/credential',
    sValidator('param', type({ namespace: TypesNamespaceSchema, service: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/settings',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/settings',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    sValidator(
      'json',
      type({
        'security?': SecurityTypesSecuritySettingsSchema.describe(
          'Settings for the index used for most security configuration, including native realm users and roles configured with the API.',
        ),
        'security-profile?': SecurityTypesSecuritySettingsSchema.describe(
          'Settings for the index used to store profile information.',
        ),
        'security-tokens?': SecurityTypesSecuritySettingsSchema.describe(
          'Settings for the index used to store tokens.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/_security/oauth2/token',
    sValidator(
      'json',
      type({
        'grant_type?': SecurityGetTokenAccessTokenGrantTypeSchema.describe(
          'The type of grant.\nSupported grant types are: `password`, `_kerberos`, `client_credentials`, `refresh_token`, and `_user_managed_service_account`.',
        ),
        'scope?': type('string').describe(
          'The scope of the token.\nCurrently tokens are only issued for a scope of FULL regardless of the value sent with the request.',
        ),
        'password?': TypesPasswordSchema.describe(
          "The user's password.\nIf you specify the `password` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.",
        ),
        'kerberos_ticket?': type('string').describe(
          'The base64 encoded kerberos ticket.\nIf you specify the `_kerberos` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
        ),
        'refresh_token?': type('string').describe(
          'The string that was returned when you created the token, which enables you to extend its life.\nIf you specify the `refresh_token` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
        ),
        'service_account_token?': type('string').describe(
          'The service account token of a user-managed service account, as returned by the create service account token API.\nIf you specify the `_user_managed_service_account` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
        ),
        'username?': TypesUsernameSchema.describe(
          'The username that identifies the user.\nIf you specify the `password` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/oauth2/token',
    sValidator(
      'json',
      type({
        'token?': type('string').describe(
          'An access token.\nThis parameter cannot be used if any of `refresh_token`, `realm_name`, or `username` are used.',
        ),
        'refresh_token?': type('string').describe(
          'A refresh token.\nThis parameter cannot be used if any of `refresh_token`, `realm_name`, or `username` are used.',
        ),
        'realm_name?': TypesNameSchema.describe(
          'The name of an authentication realm.\nThis parameter cannot be used with either `refresh_token` or `token`.',
        ),
        'username?': TypesUsernameSchema.describe(
          'The username of a user.\nThis parameter cannot be used with either `refresh_token` or `token`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user',
    sValidator(
      'query',
      type({
        'with_profile_uid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/user/_privileges', (c) => { throw new Error('Not implemented') })
  .get(
    '/_security/profile/:uid',
    sValidator(
      'param',
      type({
        uid: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            SecurityTypesUserProfileIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(SecurityTypesUserProfileIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'data?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/grant',
    sValidator('query', type({ 'refresh?': TypesRefreshSchema })),
    sValidator(
      'json',
      type({
        api_key: SecurityGrantApiKeyGrantApiKeySchema.describe('The API key.'),
        grant_type: SecurityGrantApiKeyApiKeyGrantTypeSchema.describe(
          'The type of grant. Supported grant types are: `access_token`, `password`, and `_user_managed_service_account`.',
        ),
        'access_token?': type('string').describe(
          "The user's access token.\nIf you specify the `access_token` grant type, this parameter is required.\nIt is not valid with other grant types.",
        ),
        'client_authentication?': SecurityGrantApiKeyGrantApiKeyClientAuthenticationSchema.describe(
          'The client authentication for a JWT that requires it, which is what is normally sent in the `ES-Client-Authentication` request header.\nIt is valid only with the `access_token` grant type, when the access token is a JWT.',
        ),
        'service_account_token?': type('string').describe(
          'The service account token of a user-managed service account, as returned by the create service account token API.\nIf you specify the `_user_managed_service_account` grant type, this parameter is required.\nIt is not valid with other grant types.',
        ),
        'username?': TypesUsernameSchema.describe(
          'The user name that identifies the user.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.',
        ),
        'password?': TypesPasswordSchema.describe(
          "The user's password.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.",
        ),
        'run_as?': TypesUsernameSchema.describe(
          'The name of the user to be impersonated.\nIt is not valid with the `_user_managed_service_account` grant type.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user/_has_privileges',
    sValidator(
      'json',
      type({
        'application?': type(SecurityHasPrivilegesApplicationPrivilegesCheckSchema).array(),
        'cluster?': type(SecurityTypesClusterPrivilegeSchema)
          .array()
          .describe('A list of the cluster privileges that you want to check.'),
        'index?': type(SecurityHasPrivilegesIndexPrivilegesCheckSchema).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/_has_privileges',
    sValidator(
      'json',
      type({
        'application?': type(SecurityHasPrivilegesApplicationPrivilegesCheckSchema).array(),
        'cluster?': type(SecurityTypesClusterPrivilegeSchema)
          .array()
          .describe('A list of the cluster privileges that you want to check.'),
        'index?': type(SecurityHasPrivilegesIndexPrivilegesCheckSchema).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user/:user/_has_privileges',
    sValidator('param', type({ user: TypesNameSchema })),
    sValidator(
      'json',
      type({
        'application?': type(SecurityHasPrivilegesApplicationPrivilegesCheckSchema).array(),
        'cluster?': type(SecurityTypesClusterPrivilegeSchema)
          .array()
          .describe('A list of the cluster privileges that you want to check.'),
        'index?': type(SecurityHasPrivilegesIndexPrivilegesCheckSchema).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:user/_has_privileges',
    sValidator('param', type({ user: TypesNameSchema })),
    sValidator(
      'json',
      type({
        'application?': type(SecurityHasPrivilegesApplicationPrivilegesCheckSchema).array(),
        'cluster?': type(SecurityTypesClusterPrivilegeSchema)
          .array()
          .describe('A list of the cluster privileges that you want to check.'),
        'index?': type(SecurityHasPrivilegesIndexPrivilegesCheckSchema).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/profile/_has_privileges',
    sValidator(
      'json',
      type({
        uids: type(SecurityTypesUserProfileIdSchema)
          .array()
          .describe(
            'A list of profile IDs. The privileges are checked for associated users of the profiles.',
          ),
        privileges: SecurityHasPrivilegesUserProfilePrivilegesCheckSchema.describe(
          'An object containing all the privileges to be checked.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/_has_privileges',
    sValidator(
      'json',
      type({
        uids: type(SecurityTypesUserProfileIdSchema)
          .array()
          .describe(
            'A list of profile IDs. The privileges are checked for associated users of the profiles.',
          ),
        privileges: SecurityHasPrivilegesUserProfilePrivilegesCheckSchema.describe(
          'An object containing all the privileges to be checked.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/oidc/authenticate',
    sValidator(
      'json',
      type({
        nonce: type('string').describe(
          'Associate a client session with an ID token and mitigate replay attacks.\nThis value needs to be the same as the one that was provided to the `/_security/oidc/prepare` API or the one that was generated by Elasticsearch and included in the response to that call.',
        ),
        'realm?': type('string').describe(
          'The name of the OpenID Connect realm.\nThis property is useful in cases where multiple realms are defined.',
        ),
        redirect_uri: type('string').describe(
          'The URL to which the OpenID Connect Provider redirected the User Agent in response to an authentication request after a successful authentication.\nThis URL must be provided as-is (URL encoded), taken from the body of the response or as the value of a location header in the response from the OpenID Connect Provider.',
        ),
        state: type('string').describe(
          'Maintain state between the authentication request and the response.\nThis value needs to be the same as the one that was provided to the `/_security/oidc/prepare` API or the one that was generated by Elasticsearch and included in the response to that call.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/oidc/logout',
    sValidator(
      'json',
      type({
        token: type('string').describe('The access token to be invalidated.'),
        'refresh_token?': type('string').describe('The refresh token to be invalidated.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/oidc/prepare',
    sValidator(
      'json',
      type({
        'iss?': type('string').describe(
          'In the case of a third party initiated single sign on, this is the issuer identifier for the OP that the RP is to send the authentication request to.\nIt cannot be specified when *realm* is specified.\nOne of *realm* or *iss* is required.',
        ),
        'login_hint?': type('string').describe(
          'In the case of a third party initiated single sign on, it is a string value that is included in the authentication request as the *login_hint* parameter.\nThis parameter is not valid when *realm* is specified.',
        ),
        'nonce?': type('string').describe(
          'The value used to associate a client session with an ID token and to mitigate replay attacks.\nIf the caller of the API does not provide a value, Elasticsearch will generate one with sufficient entropy and return it in the response.',
        ),
        'realm?': type('string').describe(
          'The name of the OpenID Connect realm in Elasticsearch the configuration of which should be used in order to generate the authentication request.\nIt cannot be specified when *iss* is specified.\nOne of *realm* or *iss* is required.',
        ),
        'state?': type('string').describe(
          'The value used to maintain state between the authentication request and the response, typically used as a Cross-Site Request Forgery mitigation.\nIf the caller of the API does not provide a value, Elasticsearch will generate one with sufficient entropy and return it in the response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/_query/api_key',
    sValidator(
      'query',
      type({
        'with_limited_by?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'with_profile_uid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'typed_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'aggregations?': type({
          '[string]': SecurityQueryApiKeysApiKeyAggregationContainerSchema,
        }).describe(
          'Any aggregations to run over the corpus of returned API keys.\nAggregations and queries work together. Aggregations are computed only on the API keys that match the query.\nThis supports only a subset of aggregation types, namely: `terms`, `range`, `date_range`, `missing`,\n`cardinality`, `value_count`, `composite`, `filter`, and `filters`.\nAdditionally, aggregations only run over the same subset of fields that query works with.',
        ),
        'query?': SecurityQueryApiKeysApiKeyQueryContainerSchema.describe(
          'A query to filter which API keys to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following public information associated with an API key: `id`, `type`, `name`,\n`creation`, `expiration`, `invalidated`, `invalidation`, `username`, `realm`, and `metadata`.\n\nNOTE: The queryable string values associated with API keys are internally mapped as keywords.\nConsequently, if no `analyzer` parameter is specified for a `match` query, then the provided match query string is interpreted as a single keyword value.\nSuch a match query is hence equivalent to a `term` query.',
        ),
        'from?': type('number').describe(
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'sort?': TypesSortSchema.describe(
          'The sort definition.\nOther than `id`, all public fields of an API key are eligible for sorting.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
        ),
        'size?': type('number').describe(
          'The number of hits to return.\nIt must not be negative.\nThe `size` parameter can be set to `0`, in which case no API key matches are returned, only the aggregation results.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'search_after?': TypesSortResultsSchema.describe('The search after definition.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/_query/api_key',
    sValidator(
      'query',
      type({
        'with_limited_by?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'with_profile_uid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'typed_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'aggregations?': type({
          '[string]': SecurityQueryApiKeysApiKeyAggregationContainerSchema,
        }).describe(
          'Any aggregations to run over the corpus of returned API keys.\nAggregations and queries work together. Aggregations are computed only on the API keys that match the query.\nThis supports only a subset of aggregation types, namely: `terms`, `range`, `date_range`, `missing`,\n`cardinality`, `value_count`, `composite`, `filter`, and `filters`.\nAdditionally, aggregations only run over the same subset of fields that query works with.',
        ),
        'query?': SecurityQueryApiKeysApiKeyQueryContainerSchema.describe(
          'A query to filter which API keys to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following public information associated with an API key: `id`, `type`, `name`,\n`creation`, `expiration`, `invalidated`, `invalidation`, `username`, `realm`, and `metadata`.\n\nNOTE: The queryable string values associated with API keys are internally mapped as keywords.\nConsequently, if no `analyzer` parameter is specified for a `match` query, then the provided match query string is interpreted as a single keyword value.\nSuch a match query is hence equivalent to a `term` query.',
        ),
        'from?': type('number').describe(
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'sort?': TypesSortSchema.describe(
          'The sort definition.\nOther than `id`, all public fields of an API key are eligible for sorting.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
        ),
        'size?': type('number').describe(
          'The number of hits to return.\nIt must not be negative.\nThe `size` parameter can be set to `0`, in which case no API key matches are returned, only the aggregation results.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'search_after?': TypesSortResultsSchema.describe('The search after definition.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/_query/role',
    sValidator(
      'json',
      type({
        'query?': SecurityQueryRoleRoleQueryContainerSchema.describe(
          'A query to filter which roles to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with roles: `name`, `description`, `metadata`,\n`applications.application`, `applications.privileges`, and `applications.resources`.',
        ),
        'from?': type('number').describe(
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'sort?': TypesSortSchema.describe(
          'The sort definition.\nYou can sort on `name`, `description`, `metadata`, `applications.application`, `applications.privileges`,\nand `applications.resources`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
        ),
        'size?': type('number').describe(
          'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'search_after?': TypesSortResultsSchema.describe('The search after definition.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/_query/role',
    sValidator(
      'json',
      type({
        'query?': SecurityQueryRoleRoleQueryContainerSchema.describe(
          'A query to filter which roles to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with roles: `name`, `description`, `metadata`,\n`applications.application`, `applications.privileges`, and `applications.resources`.',
        ),
        'from?': type('number').describe(
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'sort?': TypesSortSchema.describe(
          'The sort definition.\nYou can sort on `name`, `description`, `metadata`, `applications.application`, `applications.privileges`,\nand `applications.resources`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
        ),
        'size?': type('number').describe(
          'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'search_after?': TypesSortResultsSchema.describe('The search after definition.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/_query/user',
    sValidator(
      'query',
      type({
        'with_profile_uid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'query?': SecurityQueryUserUserQueryContainerSchema.describe(
          'A query to filter which users to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with user: `username`, `roles`, `enabled`, `full_name`, and `email`.',
        ),
        'from?': type('number').describe(
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'sort?': TypesSortSchema.describe(
          'The sort definition.\nFields eligible for sorting are: `username`, `roles`, `enabled`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
        ),
        'size?': type('number').describe(
          'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'search_after?': TypesSortResultsSchema.describe('The search after definition'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/_query/user',
    sValidator(
      'query',
      type({
        'with_profile_uid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'query?': SecurityQueryUserUserQueryContainerSchema.describe(
          'A query to filter which users to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with user: `username`, `roles`, `enabled`, `full_name`, and `email`.',
        ),
        'from?': type('number').describe(
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'sort?': TypesSortSchema.describe(
          'The sort definition.\nFields eligible for sorting are: `username`, `roles`, `enabled`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
        ),
        'size?': type('number').describe(
          'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
        'search_after?': TypesSortResultsSchema.describe('The search after definition'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/authenticate',
    sValidator(
      'json',
      type({
        content: type('string').describe(
          "The SAML response as it was sent by the user's browser, usually a Base64 encoded XML document.",
        ),
        ids: TypesIdsSchema.describe(
          'A JSON array with all the valid SAML Request Ids that the caller of the API has for the current user.',
        ),
        'realm?': type('string').describe(
          'The name of the realm that should authenticate the SAML response. Useful in cases where many SAML realms are defined.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/complete_logout',
    sValidator(
      'json',
      type({
        realm: type('string').describe(
          'The name of the SAML realm in Elasticsearch for which the configuration is used to verify the logout response.',
        ),
        ids: TypesIdsSchema.describe(
          'A JSON array with all the valid SAML Request Ids that the caller of the API has for the current user.',
        ),
        'query_string?': type('string').describe(
          'If the SAML IdP sends the logout response with the HTTP-Redirect binding, this field must be set to the query string of the redirect URI.',
        ),
        'content?': type('string').describe(
          'If the SAML IdP sends the logout response with the HTTP-Post binding, this field must be set to the value of the SAMLResponse form parameter from the logout response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/invalidate',
    sValidator(
      'json',
      type({
        'acs?': type('string').describe(
          'The Assertion Consumer Service URL that matches the one of the SAML realm in Elasticsearch that should be used. You must specify either this parameter or the `realm` parameter.',
        ),
        query_string: type('string').describe(
          "The query part of the URL that the user was redirected to by the SAML IdP to initiate the Single Logout.\nThis query should include a single parameter named `SAMLRequest` that contains a SAML logout request that is deflated and Base64 encoded.\nIf the SAML IdP has signed the logout request, the URL should include two extra parameters named `SigAlg` and `Signature` that contain the algorithm used for the signature and the signature value itself.\nIn order for Elasticsearch to be able to verify the IdP's signature, the value of the `query_string` field must be an exact match to the string provided by the browser.\nThe client application must not attempt to parse or process the string in any way.",
        ),
        'realm?': type('string').describe(
          'The name of the SAML realm in Elasticsearch the configuration. You must specify either this parameter or the `acs` parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/logout',
    sValidator(
      'json',
      type({
        token: type('string').describe(
          'The access token that was returned as a response to calling the SAML authenticate API.\nAlternatively, the most recent token that was received after refreshing the original one by using a `refresh_token`.',
        ),
        'refresh_token?': type('string').describe(
          'The refresh token that was returned as a response to calling the SAML authenticate API.\nAlternatively, the most recent refresh token that was received after refreshing the original access token.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/prepare',
    sValidator(
      'json',
      type({
        'acs?': type('string').describe(
          'The Assertion Consumer Service URL that matches the one of the SAML realms in Elasticsearch.\nThe realm is used to generate the authentication request. You must specify either this parameter or the `realm` parameter.',
        ),
        'realm?': type('string').describe(
          'The name of the SAML realm in Elasticsearch for which the configuration is used to generate the authentication request.\nYou must specify either this parameter or the `acs` parameter.',
        ),
        'relay_state?': type('string').describe(
          'A string that will be included in the redirect URL that this API returns as the `RelayState` query parameter.\nIf the Authentication Request is signed, this value is used as part of the signature computation.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/saml/metadata/:realm_name',
    sValidator('param', type({ realm_name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/profile/_suggest',
    sValidator(
      'query',
      type({
        'data?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          "A query string used to match name-related fields in user profile documents.\nName-related fields are the user's `username`, `full_name`, and `email`.",
        ),
        'size?': type('number').describe('The number of profiles to return.'),
        'data?': type('string | string[]').describe(
          'A comma-separated list of filters for the `data` field of the profile document.\nTo return all content use `data=*`.\nTo return a subset of content, use `data=<key>` to retrieve content nested under the specified `<key>`.\nBy default, the API returns no `data` content.\nIt is an error to specify `data` as both the query parameter and the request body field.',
        ),
        'hint?': SecuritySuggestUserProfilesHintSchema.describe(
          "Extra search criteria to improve relevance of the suggestion result.\nProfiles matching the spcified hint are ranked higher in the response.\nProfiles not matching the hint aren't excluded from the response as long as the profile matches the `name` field query.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/_suggest',
    sValidator(
      'query',
      type({
        'data?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          "A query string used to match name-related fields in user profile documents.\nName-related fields are the user's `username`, `full_name`, and `email`.",
        ),
        'size?': type('number').describe('The number of profiles to return.'),
        'data?': type('string | string[]').describe(
          'A comma-separated list of filters for the `data` field of the profile document.\nTo return all content use `data=*`.\nTo return a subset of content, use `data=<key>` to retrieve content nested under the specified `<key>`.\nBy default, the API returns no `data` content.\nIt is an error to specify `data` as both the query parameter and the request body field.',
        ),
        'hint?': SecuritySuggestUserProfilesHintSchema.describe(
          "Extra search criteria to improve relevance of the suggestion result.\nProfiles matching the spcified hint are ranked higher in the response.\nProfiles not matching the hint aren't excluded from the response as long as the profile matches the `name` field query.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/api_key/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        'role_descriptors?': type({ '[string]': SecurityTypesRoleDescriptorSchema }).describe(
          "The role descriptors to assign to this API key.\nThe API key's effective permissions are an intersection of its assigned privileges and the point in time snapshot of permissions of the owner user.\nYou can assign new privileges by specifying them in this parameter.\nTo remove assigned privileges, you can supply an empty `role_descriptors` parameter, that is to say, an empty object `{}`.\nIf an API key has no assigned privileges, it inherits the owner user's full permissions.\nThe snapshot of the owner's permissions is always updated, whether you supply the `role_descriptors` parameter or not.\nThe structure of a role descriptor is the same as the request for the create API keys API.",
        ),
        'metadata?': TypesMetadataSchema.describe(
          'Arbitrary metadata that you want to associate with the API key.\nIt supports a nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.\nWhen specified, this value fully replaces the metadata previously associated with the API key.',
        ),
        'expiration?': TypesDurationSchema.describe(
          'The expiration time for the API key.\nBy default, API keys never expire.\nThis property can be omitted to leave the expiration unchanged.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/cross_cluster/api_key/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        access: SecurityTypesAccessSchema.describe(
          'The access to be granted to this API key.\nThe access is composed of permissions for cross cluster search and cross cluster replication.\nAt least one of them must be specified.\nWhen specified, the new access assignment fully replaces the previously assigned access.',
        ),
        'expiration?': TypesDurationSchema.describe(
          'The expiration time for the API key.\nBy default, API keys never expire. This property can be omitted to leave the value unchanged.',
        ),
        'metadata?': TypesMetadataSchema.describe(
          'Arbitrary metadata that you want to associate with the API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.\nWhen specified, this information fully replaces metadata previously associated with the API key.',
        ),
        'certificate_identity?': type('string').describe(
          "The certificate identity to associate with this API key.\nThis field is used to restrict the API key to connections authenticated by a specific TLS certificate.\nThe value should match the certificate's distinguished name (DN) pattern.\nWhen specified, this fully replaces any previously assigned certificate identity.\nTo clear an existing certificate identity, explicitly set this field to `null`.\nWhen omitted, the existing certificate identity remains unchanged.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/profile/:uid/_data',
    sValidator('param', type({ uid: SecurityTypesUserProfileIdSchema })),
    sValidator(
      'query',
      type({
        'if_seq_no?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'if_primary_term?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'refresh?': TypesRefreshSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'labels?': type({ '[string]': type({}) }).describe(
          'Searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the labels object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).',
        ),
        'data?': type({ '[string]': type({}) }).describe(
          'Non-searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the `data` object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).\nThe data object is not searchable, but can be retrieved with the get user profile API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/:uid/_data',
    sValidator('param', type({ uid: SecurityTypesUserProfileIdSchema })),
    sValidator(
      'query',
      type({
        'if_seq_no?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'if_primary_term?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'refresh?': TypesRefreshSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'labels?': type({ '[string]': type({}) }).describe(
          'Searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the labels object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).',
        ),
        'data?': type({ '[string]': type({}) }).describe(
          'Non-searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the `data` object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).\nThe data object is not searchable, but can be retrieved with the get user profile API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
