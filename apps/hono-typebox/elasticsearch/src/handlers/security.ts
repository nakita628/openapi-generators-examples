import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesSortResultsSchema,
  TypesNameSchema,
  TypesSortSchema,
  TypesIdsSchema,
  TypesRefreshSchema,
  TypesNamesSchema,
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
    tbValidator(
      'json',
      Type.Object({
        access_token: Type.Optional(
          Type.String({
            description:
              "The user's Elasticsearch access token or JWT.\nBoth `access` and `id` JWT token types are supported and they depend on the underlying JWT realm configuration.\nIf you specify the `access_token` grant type, this parameter is required.\nIt is not valid with other grant types.",
          }),
        ),
        grant_type: SecurityTypesGrantTypeSchema,
        password: Type.Optional(
          Type.String({
            description:
              "The user's password.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.",
          }),
        ),
        username: Type.Optional(
          Type.String({
            description:
              'The username that identifies the user.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/_authenticate', (c) => { throw new Error('Not implemented') })
  .get(
    '/_security/role',
    tbValidator(
      'query',
      Type.Object({
        include_implicit: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role',
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        roles: Type.Record(Type.String(), SecurityTypesRoleDescriptorSchema, {
          description: 'A dictionary of role name to RoleDescriptor objects to add or update',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/role',
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        names: Type.Array(Type.String(), { description: 'An array of role names to delete' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/_bulk_update',
    tbValidator(
      'json',
      Type.Object({
        expiration: Type.Optional(TypesDurationSchema),
        ids: Type.Union([Type.String(), Type.Array(Type.String())], {
          description: 'The API key identifiers.',
        }),
        metadata: Type.Optional(TypesMetadataSchema),
        role_descriptors: Type.Optional(
          Type.Record(Type.String(), SecurityTypesRoleDescriptorSchema, {
            description:
              "The role descriptors to assign to the API keys.\nAn API key's effective permissions are an intersection of its assigned privileges and the point-in-time snapshot of permissions of the owner user.\nYou can assign new privileges by specifying them in this parameter.\nTo remove assigned privileges, supply the `role_descriptors` parameter as an empty object `{}`.\nIf an API key has no assigned privileges, it inherits the owner user's full permissions.\nThe snapshot of the owner's permissions is always updated, whether you supply the `role_descriptors` parameter.\nThe structure of a role descriptor is the same as the request for the create API keys API.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username/_password',
    tbValidator('param', Type.Object({ username: TypesUsernameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        password: Type.Optional(TypesPasswordSchema),
        password_hash: Type.Optional(
          Type.String({
            description:
              'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username/_password',
    tbValidator('param', Type.Object({ username: TypesUsernameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        password: Type.Optional(TypesPasswordSchema),
        password_hash: Type.Optional(
          Type.String({
            description:
              'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/_password',
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        password: Type.Optional(TypesPasswordSchema),
        password_hash: Type.Optional(
          Type.String({
            description:
              'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/_password',
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        password: Type.Optional(TypesPasswordSchema),
        password_hash: Type.Optional(
          Type.String({
            description:
              'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/:ids/_clear_cache',
    tbValidator('param', Type.Object({ ids: TypesIdsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/privilege/:application/_clear_cache',
    tbValidator('param', Type.Object({ application: TypesNamesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/realm/:realms/_clear_cache',
    tbValidator('param', Type.Object({ realms: TypesNamesSchema })),
    tbValidator('query', Type.Object({ usernames: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role/:name/_clear_cache',
    tbValidator('param', Type.Object({ name: TypesNamesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/service/:namespace/:service/credential/token/:name/_clear_cache',
    tbValidator(
      'param',
      Type.Object({
        namespace: TypesNamespaceSchema,
        service: TypesServiceSchema,
        name: TypesNamesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/api_key/clone',
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        api_key: Type.String({
          description:
            'The credentials of the API key to clone.\nThis is the secret value returned when the key was originally created.',
        }),
        name: Type.Optional(TypesNameSchema),
        expiration: Type.Optional(TypesDurationSchema),
        metadata: Type.Optional(TypesMetadataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/clone',
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        api_key: Type.String({
          description:
            'The credentials of the API key to clone.\nThis is the secret value returned when the key was originally created.',
        }),
        name: Type.Optional(TypesNameSchema),
        expiration: Type.Optional(TypesDurationSchema),
        metadata: Type.Optional(TypesMetadataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/api_key',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(TypesIdSchema),
        name: Type.Optional(TypesNameSchema),
        owner: Type.Optional(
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
        realm_name: Type.Optional(TypesNameSchema),
        username: Type.Optional(TypesUsernameSchema),
        with_limited_by: Type.Optional(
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
        active_only: Type.Optional(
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
        with_profile_uid: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/api_key',
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        expiration: Type.Optional(TypesDurationSchema),
        name: TypesNameSchema,
        role_descriptors: Type.Optional(
          Type.Record(Type.String(), SecurityTypesRoleDescriptorSchema, {
            description:
              "An array of role descriptors for this API key.\nWhen it is not specified or it is an empty array, the API key will have a point in time snapshot of permissions of the authenticated user.\nIf you supply role descriptors, the resultant permissions are an intersection of API keys permissions and the authenticated user's permissions thereby limiting the access scope for API keys.\nThe structure of role descriptor is the same as the request for the create role API.\nFor more details, refer to the create or update roles API.\n\nNOTE: Due to the way in which this permission intersection is calculated, it is not possible to create an API key that is a child of another API key, unless the derived key is created without any privileges.\nIn this case, you must explicitly specify a role descriptor with no privileges.\nThe derived API key can be used for authentication; it will not have authority to call Elasticsearch APIs.",
            externalDocs: {
              url: 'https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-security-put-role',
            },
          }),
        ),
        metadata: Type.Optional(TypesMetadataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key',
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        expiration: Type.Optional(TypesDurationSchema),
        name: TypesNameSchema,
        role_descriptors: Type.Optional(
          Type.Record(Type.String(), SecurityTypesRoleDescriptorSchema, {
            description:
              "An array of role descriptors for this API key.\nWhen it is not specified or it is an empty array, the API key will have a point in time snapshot of permissions of the authenticated user.\nIf you supply role descriptors, the resultant permissions are an intersection of API keys permissions and the authenticated user's permissions thereby limiting the access scope for API keys.\nThe structure of role descriptor is the same as the request for the create role API.\nFor more details, refer to the create or update roles API.\n\nNOTE: Due to the way in which this permission intersection is calculated, it is not possible to create an API key that is a child of another API key, unless the derived key is created without any privileges.\nIn this case, you must explicitly specify a role descriptor with no privileges.\nThe derived API key can be used for authentication; it will not have authority to call Elasticsearch APIs.",
            externalDocs: {
              url: 'https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-security-put-role',
            },
          }),
        ),
        metadata: Type.Optional(TypesMetadataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/api_key',
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(TypesIdSchema),
        ids: Type.Optional(
          Type.Array(TypesIdSchema, {
            description:
              'A list of API key ids.\nThis parameter cannot be used with any of `name`, `realm_name`, or `username`.',
          }),
        ),
        name: Type.Optional(TypesNameSchema),
        owner: Type.Optional(
          Type.Boolean({
            description:
              'Query API keys owned by the currently authenticated user.\nThe `realm_name` or `username` parameters cannot be specified when this parameter is set to `true` as they are assumed to be the currently authenticated ones.\n\nNOTE: At least one of `ids`, `name`, `username`, and `realm_name` must be specified if `owner` is `false`.',
            default: false,
          }),
        ),
        realm_name: Type.Optional(
          Type.String({
            description:
              'The name of an authentication realm.\nThis parameter cannot be used with either `ids` or `name`, or when `owner` flag is set to `true`.',
          }),
        ),
        username: Type.Optional(TypesUsernameSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/cross_cluster/api_key',
    tbValidator(
      'json',
      Type.Object({
        access: SecurityTypesAccessSchema,
        expiration: Type.Optional(TypesDurationSchema),
        metadata: Type.Optional(TypesMetadataSchema),
        name: TypesNameSchema,
        certificate_identity: Type.Optional(
          Type.String({
            description:
              "The certificate identity to associate with this API key.\nThis field is used to restrict the API key to connections authenticated by a specific TLS certificate.\nThe value should match the certificate's distinguished name (DN) pattern.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/service/:namespace/:service/credential/token/:name',
    tbValidator(
      'param',
      Type.Object({
        namespace: TypesNamespaceSchema,
        service: TypesServiceSchema,
        name: TypesNameSchema,
      }),
    ),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/service/:namespace/:service/credential/token/:name',
    tbValidator(
      'param',
      Type.Object({
        namespace: TypesNamespaceSchema,
        service: TypesServiceSchema,
        name: TypesNameSchema,
      }),
    ),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/service/:namespace/:service/credential/token/:name',
    tbValidator(
      'param',
      Type.Object({
        namespace: TypesNamespaceSchema,
        service: TypesServiceSchema,
        name: TypesNameSchema,
      }),
    ),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/service/:namespace/:service/credential/token',
    tbValidator(
      'param',
      Type.Object({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
    ),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/delegate_pki',
    tbValidator(
      'json',
      Type.Object({
        x509_certificate_chain: Type.Array(Type.String(), {
          description:
            "The X509Certificate chain, which is represented as an ordered string array.\nEach string in the array is a base64-encoded (Section 4 of RFC4648 - not base64url-encoded) of the certificate's DER encoding.\n\nThe first element is the target certificate that contains the subject distinguished name that is requesting access.\nThis may be followed by additional certificates; each subsequent certificate is used to certify the previous one.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/privilege/:application/:name',
    tbValidator('param', Type.Object({ application: TypesNameSchema, name: TypesNamesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/privilege/:application/:name',
    tbValidator('param', Type.Object({ application: TypesNameSchema, name: TypesNamesSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/role/:name',
    tbValidator('param', Type.Object({ name: TypesNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        include_implicit: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/role/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        applications: Type.Optional(
          Type.Array(SecurityTypesApplicationPrivilegesSchema, {
            description: 'A list of application privilege entries.',
          }),
        ),
        cluster: Type.Optional(
          Type.Array(SecurityTypesClusterPrivilegeSchema, {
            description:
              'A list of cluster privileges. These privileges define the cluster-level actions for users with this role.',
          }),
        ),
        global: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'An object defining global privileges. A global privilege is a form of cluster privilege that is request-aware. Support for global privileges is currently limited to the management of application privileges.',
          }),
        ),
        indices: Type.Optional(
          Type.Array(SecurityTypesIndicesPrivilegesSchema, {
            description: 'A list of indices permissions entries.',
          }),
        ),
        remote_indices: Type.Optional(
          Type.Array(SecurityTypesRemoteIndicesPrivilegesSchema, {
            description:
              'A list of remote indices permissions entries.\n\nNOTE: Remote indices are effective for remote clusters configured with the API key based model.\nThey have no effect for remote clusters configured with the certificate based model.',
          }),
        ),
        remote_cluster: Type.Optional(
          Type.Array(SecurityTypesRemoteClusterPrivilegesSchema, {
            description: 'A list of remote cluster permissions entries.',
          }),
        ),
        metadata: Type.Optional(TypesMetadataSchema),
        run_as: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of users that the owners of this role can impersonate. *Note*: in Serverless, the run-as feature is disabled. For API compatibility, you can still specify an empty `run_as` field, but a non-empty list will be rejected.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/submitting-requests-on-behalf-of-other-users',
            },
          }),
        ),
        description: Type.Optional(
          Type.String({ description: 'Optional description of the role descriptor' }),
        ),
        transient_metadata: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Indicates roles that might be incompatible with the current cluster license, specifically roles with document and field level security. When the cluster license doesn’t allow certain features for a given role, this parameter is updated dynamically to list the incompatible features. If `enabled` is `false`, the role is ignored, but is still listed in the response from the authenticate API.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        applications: Type.Optional(
          Type.Array(SecurityTypesApplicationPrivilegesSchema, {
            description: 'A list of application privilege entries.',
          }),
        ),
        cluster: Type.Optional(
          Type.Array(SecurityTypesClusterPrivilegeSchema, {
            description:
              'A list of cluster privileges. These privileges define the cluster-level actions for users with this role.',
          }),
        ),
        global: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'An object defining global privileges. A global privilege is a form of cluster privilege that is request-aware. Support for global privileges is currently limited to the management of application privileges.',
          }),
        ),
        indices: Type.Optional(
          Type.Array(SecurityTypesIndicesPrivilegesSchema, {
            description: 'A list of indices permissions entries.',
          }),
        ),
        remote_indices: Type.Optional(
          Type.Array(SecurityTypesRemoteIndicesPrivilegesSchema, {
            description:
              'A list of remote indices permissions entries.\n\nNOTE: Remote indices are effective for remote clusters configured with the API key based model.\nThey have no effect for remote clusters configured with the certificate based model.',
          }),
        ),
        remote_cluster: Type.Optional(
          Type.Array(SecurityTypesRemoteClusterPrivilegesSchema, {
            description: 'A list of remote cluster permissions entries.',
          }),
        ),
        metadata: Type.Optional(TypesMetadataSchema),
        run_as: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of users that the owners of this role can impersonate. *Note*: in Serverless, the run-as feature is disabled. For API compatibility, you can still specify an empty `run_as` field, but a non-empty list will be rejected.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/submitting-requests-on-behalf-of-other-users',
            },
          }),
        ),
        description: Type.Optional(
          Type.String({ description: 'Optional description of the role descriptor' }),
        ),
        transient_metadata: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Indicates roles that might be incompatible with the current cluster license, specifically roles with document and field level security. When the cluster license doesn’t allow certain features for a given role, this parameter is updated dynamically to list the incompatible features. If `enabled` is `false`, the role is ignored, but is still listed in the response from the authenticate API.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/role/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/role_mapping/:name',
    tbValidator('param', Type.Object({ name: TypesNamesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/role_mapping/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        enabled: Type.Optional(
          Type.Boolean({
            description:
              'Mappings that have `enabled` set to `false` are ignored when role mapping is performed.',
          }),
        ),
        metadata: Type.Optional(TypesMetadataSchema),
        roles: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of role names that are granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
          }),
        ),
        role_templates: Type.Optional(
          Type.Array(SecurityTypesRoleTemplateSchema, {
            description:
              'A list of Mustache templates that will be evaluated to determine the roles names that should granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
          }),
        ),
        rules: Type.Optional(SecurityTypesRoleMappingRuleSchema),
        run_as: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role_mapping/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Object({
        enabled: Type.Optional(
          Type.Boolean({
            description:
              'Mappings that have `enabled` set to `false` are ignored when role mapping is performed.',
          }),
        ),
        metadata: Type.Optional(TypesMetadataSchema),
        roles: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of role names that are granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
          }),
        ),
        role_templates: Type.Optional(
          Type.Array(SecurityTypesRoleTemplateSchema, {
            description:
              'A list of Mustache templates that will be evaluated to determine the roles names that should granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
          }),
        ),
        rules: Type.Optional(SecurityTypesRoleMappingRuleSchema),
        run_as: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/role_mapping/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user/:username',
    tbValidator(
      'param',
      Type.Object({ username: Type.Union([TypesUsernameSchema, Type.Array(TypesUsernameSchema)]) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        with_profile_uid: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username',
    tbValidator('param', Type.Object({ username: TypesUsernameSchema })),
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(Type.Intersect([TypesRefreshSchema], { default: 'true' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        username: Type.Optional(TypesUsernameSchema),
        email: Type.Optional(
          Type.Union([Type.String(), Type.Union([Type.String(), Type.Null()])], {
            description: 'The email of the user.',
          }),
        ),
        full_name: Type.Optional(
          Type.Union([Type.String(), Type.Union([Type.String(), Type.Null()])], {
            description: 'The full name of the user.',
          }),
        ),
        metadata: Type.Optional(TypesMetadataSchema),
        password: Type.Optional(TypesPasswordSchema),
        password_hash: Type.Optional(
          Type.String({
            description:
              "A hash of the user's password.\nThis must be produced using the same hashing algorithm as has been configured for password storage.\nFor more details, see the explanation of the `xpack.security.authc.password_hashing.algorithm` setting in the user cache and password hash algorithm documentation.\nUsing this parameter allows the client to pre-hash the password for performance and/or confidentiality reasons.\nThe `password` parameter and the `password_hash` parameter cannot be used in the same request.",
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/security-settings#hashing-settings',
            },
          }),
        ),
        roles: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "A set of roles the user has.\nThe roles determine the user's access permissions.\nTo create a user without any roles, specify an empty list (`[]`).",
          }),
        ),
        enabled: Type.Optional(
          Type.Boolean({ description: 'Specifies whether the user is enabled.', default: true }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username',
    tbValidator('param', Type.Object({ username: TypesUsernameSchema })),
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(Type.Intersect([TypesRefreshSchema], { default: 'true' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        username: Type.Optional(TypesUsernameSchema),
        email: Type.Optional(
          Type.Union([Type.String(), Type.Union([Type.String(), Type.Null()])], {
            description: 'The email of the user.',
          }),
        ),
        full_name: Type.Optional(
          Type.Union([Type.String(), Type.Union([Type.String(), Type.Null()])], {
            description: 'The full name of the user.',
          }),
        ),
        metadata: Type.Optional(TypesMetadataSchema),
        password: Type.Optional(TypesPasswordSchema),
        password_hash: Type.Optional(
          Type.String({
            description:
              "A hash of the user's password.\nThis must be produced using the same hashing algorithm as has been configured for password storage.\nFor more details, see the explanation of the `xpack.security.authc.password_hashing.algorithm` setting in the user cache and password hash algorithm documentation.\nUsing this parameter allows the client to pre-hash the password for performance and/or confidentiality reasons.\nThe `password` parameter and the `password_hash` parameter cannot be used in the same request.",
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/security-settings#hashing-settings',
            },
          }),
        ),
        roles: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "A set of roles the user has.\nThe roles determine the user's access permissions.\nTo create a user without any roles, specify an empty list (`[]`).",
          }),
        ),
        enabled: Type.Optional(
          Type.Boolean({ description: 'Specifies whether the user is enabled.', default: true }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/user/:username',
    tbValidator('param', Type.Object({ username: TypesUsernameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/service/:namespace/:service',
    tbValidator(
      'param',
      Type.Object({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            SecurityGetServiceAccountsServiceAccountTypeSchema,
            Type.Array(SecurityGetServiceAccountsServiceAccountTypeSchema),
          ]),
        ),
        with_profile_uid: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/service/:namespace/:service',
    tbValidator(
      'param',
      Type.Object({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(Type.Intersect([TypesRefreshSchema], { default: 'wait_for' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roles: Type.Array(Type.String(), {
          description:
            'The names of the roles to grant to the service account, up to a maximum of 1000.\nThe roles are resolved when the account authenticates, so they do not have to exist yet.',
        }),
        enabled: Type.Optional(
          Type.Boolean({
            description:
              'Whether the account can authenticate.\nTokens can still be created for a disabled account; they just cannot be used until the account is enabled.',
            default: true,
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'A free-text description of the account, as sent on the last PUT of the account.\nIt has no meaning to Elasticsearch. Absent when the account has no description.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/service/:namespace/:service',
    tbValidator(
      'param',
      Type.Object({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(Type.Intersect([TypesRefreshSchema], { default: 'wait_for' })),
        force: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username/_disable',
    tbValidator('param', Type.Object({ username: TypesUsernameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username/_disable',
    tbValidator('param', Type.Object({ username: TypesUsernameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/profile/:uid/_disable',
    tbValidator('param', Type.Object({ uid: SecurityTypesUserProfileIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(Type.Intersect([TypesRefreshSchema], { default: 'false' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/:uid/_disable',
    tbValidator('param', Type.Object({ uid: SecurityTypesUserProfileIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(Type.Intersect([TypesRefreshSchema], { default: 'false' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username/_enable',
    tbValidator('param', Type.Object({ username: TypesUsernameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username/_enable',
    tbValidator('param', Type.Object({ username: TypesUsernameSchema })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/profile/:uid/_enable',
    tbValidator('param', Type.Object({ uid: SecurityTypesUserProfileIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(Type.Intersect([TypesRefreshSchema], { default: 'false' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/:uid/_enable',
    tbValidator('param', Type.Object({ uid: SecurityTypesUserProfileIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(Type.Intersect([TypesRefreshSchema], { default: 'false' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/enroll/kibana', (c) => { throw new Error('Not implemented') })
  .get('/_security/enroll/node', (c) => { throw new Error('Not implemented') })
  .get('/_security/privilege/_builtin', (c) => { throw new Error('Not implemented') })
  .get('/_security/privilege', (c) => { throw new Error('Not implemented') })
  .put(
    '/_security/privilege',
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Record(Type.String(), Type.Record(Type.String(), SecurityPutPrivilegesActionsSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/privilege',
    tbValidator('query', Type.Object({ refresh: Type.Optional(TypesRefreshSchema) })),
    tbValidator(
      'json',
      Type.Record(Type.String(), Type.Record(Type.String(), SecurityPutPrivilegesActionsSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/privilege/:application',
    tbValidator('param', Type.Object({ application: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/role_mapping', (c) => { throw new Error('Not implemented') })
  .get(
    '/_security/service/:namespace',
    tbValidator('param', Type.Object({ namespace: TypesNamespaceSchema })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            SecurityGetServiceAccountsServiceAccountTypeSchema,
            Type.Array(SecurityGetServiceAccountsServiceAccountTypeSchema),
          ]),
        ),
        with_profile_uid: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/service',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            SecurityGetServiceAccountsServiceAccountTypeSchema,
            Type.Array(SecurityGetServiceAccountsServiceAccountTypeSchema),
          ]),
        ),
        with_profile_uid: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/service/:namespace/:service/credential',
    tbValidator(
      'param',
      Type.Object({ namespace: TypesNamespaceSchema, service: TypesNameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/settings',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/settings',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(TypesDurationSchema),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        security: Type.Optional(SecurityTypesSecuritySettingsSchema),
        'security-profile': Type.Optional(SecurityTypesSecuritySettingsSchema),
        'security-tokens': Type.Optional(SecurityTypesSecuritySettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/_security/oauth2/token',
    tbValidator(
      'json',
      Type.Object({
        grant_type: Type.Optional(SecurityGetTokenAccessTokenGrantTypeSchema),
        scope: Type.Optional(
          Type.String({
            description:
              'The scope of the token.\nCurrently tokens are only issued for a scope of FULL regardless of the value sent with the request.',
          }),
        ),
        password: Type.Optional(TypesPasswordSchema),
        kerberos_ticket: Type.Optional(
          Type.String({
            description:
              'The base64 encoded kerberos ticket.\nIf you specify the `_kerberos` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
          }),
        ),
        refresh_token: Type.Optional(
          Type.String({
            description:
              'The string that was returned when you created the token, which enables you to extend its life.\nIf you specify the `refresh_token` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
          }),
        ),
        service_account_token: Type.Optional(
          Type.String({
            description:
              'The service account token of a user-managed service account, as returned by the create service account token API.\nIf you specify the `_user_managed_service_account` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
          }),
        ),
        username: Type.Optional(TypesUsernameSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/oauth2/token',
    tbValidator(
      'json',
      Type.Object({
        token: Type.Optional(
          Type.String({
            description:
              'An access token.\nThis parameter cannot be used if any of `refresh_token`, `realm_name`, or `username` are used.',
          }),
        ),
        refresh_token: Type.Optional(
          Type.String({
            description:
              'A refresh token.\nThis parameter cannot be used if any of `refresh_token`, `realm_name`, or `username` are used.',
          }),
        ),
        realm_name: Type.Optional(TypesNameSchema),
        username: Type.Optional(TypesUsernameSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user',
    tbValidator(
      'query',
      Type.Object({
        with_profile_uid: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/user/_privileges', (c) => { throw new Error('Not implemented') })
  .get(
    '/_security/profile/:uid',
    tbValidator(
      'param',
      Type.Object({
        uid: Type.Union([
          SecurityTypesUserProfileIdSchema,
          Type.Array(SecurityTypesUserProfileIdSchema),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ data: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/grant',
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(Type.Intersect([TypesRefreshSchema], { default: 'false' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        api_key: SecurityGrantApiKeyGrantApiKeySchema,
        grant_type: SecurityGrantApiKeyApiKeyGrantTypeSchema,
        access_token: Type.Optional(
          Type.String({
            description:
              "The user's access token.\nIf you specify the `access_token` grant type, this parameter is required.\nIt is not valid with other grant types.",
          }),
        ),
        client_authentication: Type.Optional(
          SecurityGrantApiKeyGrantApiKeyClientAuthenticationSchema,
        ),
        service_account_token: Type.Optional(
          Type.String({
            description:
              'The service account token of a user-managed service account, as returned by the create service account token API.\nIf you specify the `_user_managed_service_account` grant type, this parameter is required.\nIt is not valid with other grant types.',
          }),
        ),
        username: Type.Optional(TypesUsernameSchema),
        password: Type.Optional(TypesPasswordSchema),
        run_as: Type.Optional(TypesUsernameSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user/_has_privileges',
    tbValidator(
      'json',
      Type.Object({
        application: Type.Optional(
          Type.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema),
        ),
        cluster: Type.Optional(
          Type.Array(SecurityTypesClusterPrivilegeSchema, {
            description: 'A list of the cluster privileges that you want to check.',
          }),
        ),
        index: Type.Optional(Type.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/_has_privileges',
    tbValidator(
      'json',
      Type.Object({
        application: Type.Optional(
          Type.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema),
        ),
        cluster: Type.Optional(
          Type.Array(SecurityTypesClusterPrivilegeSchema, {
            description: 'A list of the cluster privileges that you want to check.',
          }),
        ),
        index: Type.Optional(Type.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user/:user/_has_privileges',
    tbValidator('param', Type.Object({ user: TypesNameSchema })),
    tbValidator(
      'json',
      Type.Object({
        application: Type.Optional(
          Type.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema),
        ),
        cluster: Type.Optional(
          Type.Array(SecurityTypesClusterPrivilegeSchema, {
            description: 'A list of the cluster privileges that you want to check.',
          }),
        ),
        index: Type.Optional(Type.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:user/_has_privileges',
    tbValidator('param', Type.Object({ user: TypesNameSchema })),
    tbValidator(
      'json',
      Type.Object({
        application: Type.Optional(
          Type.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema),
        ),
        cluster: Type.Optional(
          Type.Array(SecurityTypesClusterPrivilegeSchema, {
            description: 'A list of the cluster privileges that you want to check.',
          }),
        ),
        index: Type.Optional(Type.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/profile/_has_privileges',
    tbValidator(
      'json',
      Type.Object({
        uids: Type.Array(SecurityTypesUserProfileIdSchema, {
          description:
            'A list of profile IDs. The privileges are checked for associated users of the profiles.',
        }),
        privileges: SecurityHasPrivilegesUserProfilePrivilegesCheckSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/_has_privileges',
    tbValidator(
      'json',
      Type.Object({
        uids: Type.Array(SecurityTypesUserProfileIdSchema, {
          description:
            'A list of profile IDs. The privileges are checked for associated users of the profiles.',
        }),
        privileges: SecurityHasPrivilegesUserProfilePrivilegesCheckSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/oidc/authenticate',
    tbValidator(
      'json',
      Type.Object({
        nonce: Type.String({
          description:
            'Associate a client session with an ID token and mitigate replay attacks.\nThis value needs to be the same as the one that was provided to the `/_security/oidc/prepare` API or the one that was generated by Elasticsearch and included in the response to that call.',
        }),
        realm: Type.Optional(
          Type.String({
            description:
              'The name of the OpenID Connect realm.\nThis property is useful in cases where multiple realms are defined.',
          }),
        ),
        redirect_uri: Type.String({
          description:
            'The URL to which the OpenID Connect Provider redirected the User Agent in response to an authentication request after a successful authentication.\nThis URL must be provided as-is (URL encoded), taken from the body of the response or as the value of a location header in the response from the OpenID Connect Provider.',
        }),
        state: Type.String({
          description:
            'Maintain state between the authentication request and the response.\nThis value needs to be the same as the one that was provided to the `/_security/oidc/prepare` API or the one that was generated by Elasticsearch and included in the response to that call.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/oidc/logout',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({ description: 'The access token to be invalidated.' }),
        refresh_token: Type.Optional(
          Type.String({ description: 'The refresh token to be invalidated.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/oidc/prepare',
    tbValidator(
      'json',
      Type.Object({
        iss: Type.Optional(
          Type.String({
            description:
              'In the case of a third party initiated single sign on, this is the issuer identifier for the OP that the RP is to send the authentication request to.\nIt cannot be specified when *realm* is specified.\nOne of *realm* or *iss* is required.',
          }),
        ),
        login_hint: Type.Optional(
          Type.String({
            description:
              'In the case of a third party initiated single sign on, it is a string value that is included in the authentication request as the *login_hint* parameter.\nThis parameter is not valid when *realm* is specified.',
          }),
        ),
        nonce: Type.Optional(
          Type.String({
            description:
              'The value used to associate a client session with an ID token and to mitigate replay attacks.\nIf the caller of the API does not provide a value, Elasticsearch will generate one with sufficient entropy and return it in the response.',
          }),
        ),
        realm: Type.Optional(
          Type.String({
            description:
              'The name of the OpenID Connect realm in Elasticsearch the configuration of which should be used in order to generate the authentication request.\nIt cannot be specified when *iss* is specified.\nOne of *realm* or *iss* is required.',
          }),
        ),
        state: Type.Optional(
          Type.String({
            description:
              'The value used to maintain state between the authentication request and the response, typically used as a Cross-Site Request Forgery mitigation.\nIf the caller of the API does not provide a value, Elasticsearch will generate one with sufficient entropy and return it in the response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/_query/api_key',
    tbValidator(
      'query',
      Type.Object({
        with_limited_by: Type.Optional(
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
        with_profile_uid: Type.Optional(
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
        typed_keys: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        aggregations: Type.Optional(
          Type.Record(Type.String(), SecurityQueryApiKeysApiKeyAggregationContainerSchema, {
            description:
              'Any aggregations to run over the corpus of returned API keys.\nAggregations and queries work together. Aggregations are computed only on the API keys that match the query.\nThis supports only a subset of aggregation types, namely: `terms`, `range`, `date_range`, `missing`,\n`cardinality`, `value_count`, `composite`, `filter`, and `filters`.\nAdditionally, aggregations only run over the same subset of fields that query works with.',
          }),
        ),
        query: Type.Optional(SecurityQueryApiKeysApiKeyQueryContainerSchema),
        from: Type.Optional(
          Type.Number({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 0,
          }),
        ),
        sort: Type.Optional(TypesSortSchema),
        size: Type.Optional(
          Type.Number({
            description:
              'The number of hits to return.\nIt must not be negative.\nThe `size` parameter can be set to `0`, in which case no API key matches are returned, only the aggregation results.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 10,
          }),
        ),
        search_after: Type.Optional(TypesSortResultsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/_query/api_key',
    tbValidator(
      'query',
      Type.Object({
        with_limited_by: Type.Optional(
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
        with_profile_uid: Type.Optional(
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
        typed_keys: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        aggregations: Type.Optional(
          Type.Record(Type.String(), SecurityQueryApiKeysApiKeyAggregationContainerSchema, {
            description:
              'Any aggregations to run over the corpus of returned API keys.\nAggregations and queries work together. Aggregations are computed only on the API keys that match the query.\nThis supports only a subset of aggregation types, namely: `terms`, `range`, `date_range`, `missing`,\n`cardinality`, `value_count`, `composite`, `filter`, and `filters`.\nAdditionally, aggregations only run over the same subset of fields that query works with.',
          }),
        ),
        query: Type.Optional(SecurityQueryApiKeysApiKeyQueryContainerSchema),
        from: Type.Optional(
          Type.Number({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 0,
          }),
        ),
        sort: Type.Optional(TypesSortSchema),
        size: Type.Optional(
          Type.Number({
            description:
              'The number of hits to return.\nIt must not be negative.\nThe `size` parameter can be set to `0`, in which case no API key matches are returned, only the aggregation results.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 10,
          }),
        ),
        search_after: Type.Optional(TypesSortResultsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/_query/role',
    tbValidator(
      'json',
      Type.Object({
        query: Type.Optional(SecurityQueryRoleRoleQueryContainerSchema),
        from: Type.Optional(
          Type.Number({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 0,
          }),
        ),
        sort: Type.Optional(TypesSortSchema),
        size: Type.Optional(
          Type.Number({
            description:
              'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 10,
          }),
        ),
        search_after: Type.Optional(TypesSortResultsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/_query/role',
    tbValidator(
      'json',
      Type.Object({
        query: Type.Optional(SecurityQueryRoleRoleQueryContainerSchema),
        from: Type.Optional(
          Type.Number({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 0,
          }),
        ),
        sort: Type.Optional(TypesSortSchema),
        size: Type.Optional(
          Type.Number({
            description:
              'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 10,
          }),
        ),
        search_after: Type.Optional(TypesSortResultsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/_query/user',
    tbValidator(
      'query',
      Type.Object({
        with_profile_uid: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        query: Type.Optional(SecurityQueryUserUserQueryContainerSchema),
        from: Type.Optional(
          Type.Number({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 0,
          }),
        ),
        sort: Type.Optional(TypesSortSchema),
        size: Type.Optional(
          Type.Number({
            description:
              'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 10,
          }),
        ),
        search_after: Type.Optional(TypesSortResultsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/_query/user',
    tbValidator(
      'query',
      Type.Object({
        with_profile_uid: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        query: Type.Optional(SecurityQueryUserUserQueryContainerSchema),
        from: Type.Optional(
          Type.Number({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 0,
          }),
        ),
        sort: Type.Optional(TypesSortSchema),
        size: Type.Optional(
          Type.Number({
            description:
              'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            default: 10,
          }),
        ),
        search_after: Type.Optional(TypesSortResultsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/authenticate',
    tbValidator(
      'json',
      Type.Object({
        content: Type.String({
          description:
            "The SAML response as it was sent by the user's browser, usually a Base64 encoded XML document.",
        }),
        ids: TypesIdsSchema,
        realm: Type.Optional(
          Type.String({
            description:
              'The name of the realm that should authenticate the SAML response. Useful in cases where many SAML realms are defined.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/complete_logout',
    tbValidator(
      'json',
      Type.Object({
        realm: Type.String({
          description:
            'The name of the SAML realm in Elasticsearch for which the configuration is used to verify the logout response.',
        }),
        ids: TypesIdsSchema,
        query_string: Type.Optional(
          Type.String({
            description:
              'If the SAML IdP sends the logout response with the HTTP-Redirect binding, this field must be set to the query string of the redirect URI.',
          }),
        ),
        content: Type.Optional(
          Type.String({
            description:
              'If the SAML IdP sends the logout response with the HTTP-Post binding, this field must be set to the value of the SAMLResponse form parameter from the logout response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/invalidate',
    tbValidator(
      'json',
      Type.Object({
        acs: Type.Optional(
          Type.String({
            description:
              'The Assertion Consumer Service URL that matches the one of the SAML realm in Elasticsearch that should be used. You must specify either this parameter or the `realm` parameter.',
          }),
        ),
        query_string: Type.String({
          description:
            "The query part of the URL that the user was redirected to by the SAML IdP to initiate the Single Logout.\nThis query should include a single parameter named `SAMLRequest` that contains a SAML logout request that is deflated and Base64 encoded.\nIf the SAML IdP has signed the logout request, the URL should include two extra parameters named `SigAlg` and `Signature` that contain the algorithm used for the signature and the signature value itself.\nIn order for Elasticsearch to be able to verify the IdP's signature, the value of the `query_string` field must be an exact match to the string provided by the browser.\nThe client application must not attempt to parse or process the string in any way.",
        }),
        realm: Type.Optional(
          Type.String({
            description:
              'The name of the SAML realm in Elasticsearch the configuration. You must specify either this parameter or the `acs` parameter.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/logout',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({
          description:
            'The access token that was returned as a response to calling the SAML authenticate API.\nAlternatively, the most recent token that was received after refreshing the original one by using a `refresh_token`.',
        }),
        refresh_token: Type.Optional(
          Type.String({
            description:
              'The refresh token that was returned as a response to calling the SAML authenticate API.\nAlternatively, the most recent refresh token that was received after refreshing the original access token.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/prepare',
    tbValidator(
      'json',
      Type.Object({
        acs: Type.Optional(
          Type.String({
            description:
              'The Assertion Consumer Service URL that matches the one of the SAML realms in Elasticsearch.\nThe realm is used to generate the authentication request. You must specify either this parameter or the `realm` parameter.',
          }),
        ),
        realm: Type.Optional(
          Type.String({
            description:
              'The name of the SAML realm in Elasticsearch for which the configuration is used to generate the authentication request.\nYou must specify either this parameter or the `acs` parameter.',
          }),
        ),
        relay_state: Type.Optional(
          Type.String({
            description:
              'A string that will be included in the redirect URL that this API returns as the `RelayState` query parameter.\nIf the Authentication Request is signed, this value is used as part of the signature computation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/saml/metadata/:realm_name',
    tbValidator('param', Type.Object({ realm_name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/profile/_suggest',
    tbValidator(
      'query',
      Type.Object({ data: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              "A query string used to match name-related fields in user profile documents.\nName-related fields are the user's `username`, `full_name`, and `email`.",
          }),
        ),
        size: Type.Optional(
          Type.Number({ description: 'The number of profiles to return.', default: 10 }),
        ),
        data: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], {
            description:
              'A comma-separated list of filters for the `data` field of the profile document.\nTo return all content use `data=*`.\nTo return a subset of content, use `data=<key>` to retrieve content nested under the specified `<key>`.\nBy default, the API returns no `data` content.\nIt is an error to specify `data` as both the query parameter and the request body field.',
          }),
        ),
        hint: Type.Optional(SecuritySuggestUserProfilesHintSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/_suggest',
    tbValidator(
      'query',
      Type.Object({ data: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              "A query string used to match name-related fields in user profile documents.\nName-related fields are the user's `username`, `full_name`, and `email`.",
          }),
        ),
        size: Type.Optional(
          Type.Number({ description: 'The number of profiles to return.', default: 10 }),
        ),
        data: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], {
            description:
              'A comma-separated list of filters for the `data` field of the profile document.\nTo return all content use `data=*`.\nTo return a subset of content, use `data=<key>` to retrieve content nested under the specified `<key>`.\nBy default, the API returns no `data` content.\nIt is an error to specify `data` as both the query parameter and the request body field.',
          }),
        ),
        hint: Type.Optional(SecuritySuggestUserProfilesHintSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/api_key/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        role_descriptors: Type.Optional(
          Type.Record(Type.String(), SecurityTypesRoleDescriptorSchema, {
            description:
              "The role descriptors to assign to this API key.\nThe API key's effective permissions are an intersection of its assigned privileges and the point in time snapshot of permissions of the owner user.\nYou can assign new privileges by specifying them in this parameter.\nTo remove assigned privileges, you can supply an empty `role_descriptors` parameter, that is to say, an empty object `{}`.\nIf an API key has no assigned privileges, it inherits the owner user's full permissions.\nThe snapshot of the owner's permissions is always updated, whether you supply the `role_descriptors` parameter or not.\nThe structure of a role descriptor is the same as the request for the create API keys API.",
          }),
        ),
        metadata: Type.Optional(TypesMetadataSchema),
        expiration: Type.Optional(TypesDurationSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/cross_cluster/api_key/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        access: SecurityTypesAccessSchema,
        expiration: Type.Optional(TypesDurationSchema),
        metadata: Type.Optional(TypesMetadataSchema),
        certificate_identity: Type.Optional(
          Type.String({
            description:
              "The certificate identity to associate with this API key.\nThis field is used to restrict the API key to connections authenticated by a specific TLS certificate.\nThe value should match the certificate's distinguished name (DN) pattern.\nWhen specified, this fully replaces any previously assigned certificate identity.\nTo clear an existing certificate identity, explicitly set this field to `null`.\nWhen omitted, the existing certificate identity remains unchanged.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/profile/:uid/_data',
    tbValidator('param', Type.Object({ uid: SecurityTypesUserProfileIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        if_seq_no: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        if_primary_term: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        refresh: Type.Optional(Type.Intersect([TypesRefreshSchema], { default: 'false' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        labels: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the labels object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).',
          }),
        ),
        data: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Non-searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the `data` object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).\nThe data object is not searchable, but can be retrieved with the get user profile API.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/:uid/_data',
    tbValidator('param', Type.Object({ uid: SecurityTypesUserProfileIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        if_seq_no: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        if_primary_term: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        refresh: Type.Optional(Type.Intersect([TypesRefreshSchema], { default: 'false' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        labels: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the labels object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).',
          }),
        ),
        data: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Non-searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the `data` object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).\nThe data object is not searchable, but can be retrieved with the get user profile API.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
