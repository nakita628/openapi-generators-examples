import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's Elasticsearch access token or JWT.\nBoth `access` and `id` JWT token types are supported and they depend on the underlying JWT realm configuration.\nIf you specify the `access_token` grant type, this parameter is required.\nIt is not valid with other grant types.",
            }),
          ),
          grant_type: SecurityTypesGrantTypeSchema.annotate({ description: 'The type of grant.' }),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's password.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.",
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The username that identifies the user.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/_authenticate', (c) => { throw new Error('Not implemented') })
  .get(
    '/_security/role',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_implicit: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roles: Schema.Record(Schema.String, SecurityTypesRoleDescriptorSchema).annotate({
            description: 'A dictionary of role name to RoleDescriptor objects to add or update',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/role',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          names: Schema.Array(Schema.String).annotate({
            description: 'An array of role names to delete',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/_bulk_update',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'Expiration time for the API keys.\nBy default, API keys never expire.\nThis property can be omitted to leave the value unchanged.',
            }),
          ),
          ids: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
            description: 'The API key identifiers.',
          }),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary nested metadata to associate with the API keys.\nWithin the `metadata` object, top-level keys beginning with an underscore (`_`) are reserved for system usage.\nAny information specified with this parameter fully replaces metadata previously associated with the API key.',
            }),
          ),
          role_descriptors: Schema.optionalKey(
            Schema.Record(Schema.String, SecurityTypesRoleDescriptorSchema).annotate({
              description:
                "The role descriptors to assign to the API keys.\nAn API key's effective permissions are an intersection of its assigned privileges and the point-in-time snapshot of permissions of the owner user.\nYou can assign new privileges by specifying them in this parameter.\nTo remove assigned privileges, supply the `role_descriptors` parameter as an empty object `{}`.\nIf an API key has no assigned privileges, it inherits the owner user's full permissions.\nThe snapshot of the owner's permissions is always updated, whether you supply the `role_descriptors` parameter.\nThe structure of a role descriptor is the same as the request for the create API keys API.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username/_password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            TypesPasswordSchema.annotate({
              description: 'The new password value. Passwords must be at least 6 characters long.',
            }),
          ),
          password_hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username/_password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            TypesPasswordSchema.annotate({
              description: 'The new password value. Passwords must be at least 6 characters long.',
            }),
          ),
          password_hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/_password',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            TypesPasswordSchema.annotate({
              description: 'The new password value. Passwords must be at least 6 characters long.',
            }),
          ),
          password_hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/_password',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            TypesPasswordSchema.annotate({
              description: 'The new password value. Passwords must be at least 6 characters long.',
            }),
          ),
          password_hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/:ids/_clear_cache',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Union([
            TypesIdSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesIdSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/privilege/:application/_clear_cache',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/realm/:realms/_clear_cache',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realms: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usernames: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role/:name/_clear_cache',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/service/:namespace/:service/credential/token/:name/_clear_cache',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: TypesNamespaceSchema,
          service: TypesServiceSchema,
          name: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/api_key/clone',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({
            description:
              'The credentials of the API key to clone.\nThis is the secret value returned when the key was originally created.',
          }),
          name: Schema.optionalKey(
            TypesNameSchema.annotate({
              description:
                'A name for the cloned API key.\nIf not provided, the name of the source key is used.',
            }),
          ),
          expiration: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The expiration time for the cloned API key.\nBy default, API keys never expire.\nSet to `null` to explicitly create a key with no expiration.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary metadata to associate with the cloned API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/clone',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({
            description:
              'The credentials of the API key to clone.\nThis is the secret value returned when the key was originally created.',
          }),
          name: Schema.optionalKey(
            TypesNameSchema.annotate({
              description:
                'A name for the cloned API key.\nIf not provided, the name of the source key is used.',
            }),
          ),
          expiration: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The expiration time for the cloned API key.\nBy default, API keys never expire.\nSet to `null` to explicitly create a key with no expiration.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary metadata to associate with the cloned API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/api_key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(TypesIdSchema),
          name: Schema.optionalKey(TypesNameSchema),
          owner: Schema.String.check(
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
          realm_name: Schema.optionalKey(TypesNameSchema),
          username: Schema.optionalKey(TypesUsernameSchema),
          with_limited_by: Schema.String.check(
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
          active_only: Schema.String.check(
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
          with_profile_uid: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/api_key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The expiration time for the API key.\nBy default, API keys never expire.',
            }),
          ),
          name: TypesNameSchema.annotate({
            description:
              'A name for the API key.\nIt is required, and it cannot be longer than 256 characters, begin or end with whitespace, or begin with an underscore.',
          }),
          role_descriptors: Schema.optionalKey(
            Schema.Record(Schema.String, SecurityTypesRoleDescriptorSchema).annotate({
              description:
                "An array of role descriptors for this API key.\nWhen it is not specified or it is an empty array, the API key will have a point in time snapshot of permissions of the authenticated user.\nIf you supply role descriptors, the resultant permissions are an intersection of API keys permissions and the authenticated user's permissions thereby limiting the access scope for API keys.\nThe structure of role descriptor is the same as the request for the create role API.\nFor more details, refer to the create or update roles API.\n\nNOTE: Due to the way in which this permission intersection is calculated, it is not possible to create an API key that is a child of another API key, unless the derived key is created without any privileges.\nIn this case, you must explicitly specify a role descriptor with no privileges.\nThe derived API key can be used for authentication; it will not have authority to call Elasticsearch APIs.",
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-security-put-role',
              },
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary metadata that you want to associate with the API key. It supports nested data structure. Within the metadata object, keys beginning with `_` are reserved for system usage.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The expiration time for the API key.\nBy default, API keys never expire.',
            }),
          ),
          name: TypesNameSchema.annotate({
            description:
              'A name for the API key.\nIt is required, and it cannot be longer than 256 characters, begin or end with whitespace, or begin with an underscore.',
          }),
          role_descriptors: Schema.optionalKey(
            Schema.Record(Schema.String, SecurityTypesRoleDescriptorSchema).annotate({
              description:
                "An array of role descriptors for this API key.\nWhen it is not specified or it is an empty array, the API key will have a point in time snapshot of permissions of the authenticated user.\nIf you supply role descriptors, the resultant permissions are an intersection of API keys permissions and the authenticated user's permissions thereby limiting the access scope for API keys.\nThe structure of role descriptor is the same as the request for the create role API.\nFor more details, refer to the create or update roles API.\n\nNOTE: Due to the way in which this permission intersection is calculated, it is not possible to create an API key that is a child of another API key, unless the derived key is created without any privileges.\nIn this case, you must explicitly specify a role descriptor with no privileges.\nThe derived API key can be used for authentication; it will not have authority to call Elasticsearch APIs.",
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-security-put-role',
              },
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary metadata that you want to associate with the API key. It supports nested data structure. Within the metadata object, keys beginning with `_` are reserved for system usage.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/api_key',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(TypesIdSchema),
          ids: Schema.optionalKey(
            Schema.Array(TypesIdSchema).annotate({
              description:
                'A list of API key ids.\nThis parameter cannot be used with any of `name`, `realm_name`, or `username`.',
            }),
          ),
          name: Schema.optionalKey(
            TypesNameSchema.annotate({
              description:
                'An API key name.\nThis parameter cannot be used with any of `ids`, `realm_name` or `username`.',
            }),
          ),
          owner: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Query API keys owned by the currently authenticated user.\nThe `realm_name` or `username` parameters cannot be specified when this parameter is set to `true` as they are assumed to be the currently authenticated ones.\n\nNOTE: At least one of `ids`, `name`, `username`, and `realm_name` must be specified if `owner` is `false`.',
          }),
          realm_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of an authentication realm.\nThis parameter cannot be used with either `ids` or `name`, or when `owner` flag is set to `true`.',
            }),
          ),
          username: Schema.optionalKey(
            TypesUsernameSchema.annotate({
              description:
                'The username of a user.\nThis parameter cannot be used with either `ids` or `name` or when `owner` flag is set to `true`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/cross_cluster/api_key',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: SecurityTypesAccessSchema.annotate({
            description:
              'The access to be granted to this API key.\nThe access is composed of permissions for cross-cluster search and cross-cluster replication.\nAt least one of them must be specified.\n\nNOTE: No explicit privileges should be specified for either search or replication access.\nThe creation process automatically converts the access specification to a role descriptor which has relevant privileges assigned accordingly.',
          }),
          expiration: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description: 'Expiration time for the API key.\nBy default, API keys never expire.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary metadata that you want to associate with the API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
            }),
          ),
          name: TypesNameSchema.annotate({ description: 'Specifies the name for this API key.' }),
          certificate_identity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The certificate identity to associate with this API key.\nThis field is used to restrict the API key to connections authenticated by a specific TLS certificate.\nThe value should match the certificate's distinguished name (DN) pattern.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/service/:namespace/:service/credential/token/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: TypesNamespaceSchema,
          service: TypesServiceSchema,
          name: TypesNameSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/service/:namespace/:service/credential/token/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: TypesNamespaceSchema,
          service: TypesServiceSchema,
          name: TypesNameSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/service/:namespace/:service/credential/token/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: TypesNamespaceSchema,
          service: TypesServiceSchema,
          name: TypesNameSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/service/:namespace/:service/credential/token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/delegate_pki',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          x509_certificate_chain: Schema.Array(Schema.String).annotate({
            description:
              "The X509Certificate chain, which is represented as an ordered string array.\nEach string in the array is a base64-encoded (Section 4 of RFC4648 - not base64url-encoded) of the certificate's DER encoding.\n\nThe first element is the target certificate that contains the subject distinguished name that is requesting access.\nThis may be followed by additional certificates; each subsequent certificate is used to certify the previous one.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/privilege/:application/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: TypesNameSchema,
          name: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/privilege/:application/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: TypesNameSchema,
          name: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/role/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_implicit: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/role/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applications: Schema.optionalKey(
            Schema.Array(SecurityTypesApplicationPrivilegesSchema).annotate({
              description: 'A list of application privilege entries.',
            }),
          ),
          cluster: Schema.optionalKey(
            Schema.Array(SecurityTypesClusterPrivilegeSchema).annotate({
              description:
                'A list of cluster privileges. These privileges define the cluster-level actions for users with this role.',
            }),
          ),
          global: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'An object defining global privileges. A global privilege is a form of cluster privilege that is request-aware. Support for global privileges is currently limited to the management of application privileges.',
            }),
          ),
          indices: Schema.optionalKey(
            Schema.Array(SecurityTypesIndicesPrivilegesSchema).annotate({
              description: 'A list of indices permissions entries.',
            }),
          ),
          remote_indices: Schema.optionalKey(
            Schema.Array(SecurityTypesRemoteIndicesPrivilegesSchema).annotate({
              description:
                'A list of remote indices permissions entries.\n\nNOTE: Remote indices are effective for remote clusters configured with the API key based model.\nThey have no effect for remote clusters configured with the certificate based model.',
            }),
          ),
          remote_cluster: Schema.optionalKey(
            Schema.Array(SecurityTypesRemoteClusterPrivilegesSchema).annotate({
              description: 'A list of remote cluster permissions entries.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Optional metadata. Within the metadata object, keys that begin with an underscore (`_`) are reserved for system use.',
            }),
          ),
          run_as: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of users that the owners of this role can impersonate. *Note*: in Serverless, the run-as feature is disabled. For API compatibility, you can still specify an empty `run_as` field, but a non-empty list will be rejected.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/submitting-requests-on-behalf-of-other-users',
              },
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional description of the role descriptor' }),
          ),
          transient_metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Indicates roles that might be incompatible with the current cluster license, specifically roles with document and field level security. When the cluster license doesn’t allow certain features for a given role, this parameter is updated dynamically to list the incompatible features. If `enabled` is `false`, the role is ignored, but is still listed in the response from the authenticate API.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applications: Schema.optionalKey(
            Schema.Array(SecurityTypesApplicationPrivilegesSchema).annotate({
              description: 'A list of application privilege entries.',
            }),
          ),
          cluster: Schema.optionalKey(
            Schema.Array(SecurityTypesClusterPrivilegeSchema).annotate({
              description:
                'A list of cluster privileges. These privileges define the cluster-level actions for users with this role.',
            }),
          ),
          global: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'An object defining global privileges. A global privilege is a form of cluster privilege that is request-aware. Support for global privileges is currently limited to the management of application privileges.',
            }),
          ),
          indices: Schema.optionalKey(
            Schema.Array(SecurityTypesIndicesPrivilegesSchema).annotate({
              description: 'A list of indices permissions entries.',
            }),
          ),
          remote_indices: Schema.optionalKey(
            Schema.Array(SecurityTypesRemoteIndicesPrivilegesSchema).annotate({
              description:
                'A list of remote indices permissions entries.\n\nNOTE: Remote indices are effective for remote clusters configured with the API key based model.\nThey have no effect for remote clusters configured with the certificate based model.',
            }),
          ),
          remote_cluster: Schema.optionalKey(
            Schema.Array(SecurityTypesRemoteClusterPrivilegesSchema).annotate({
              description: 'A list of remote cluster permissions entries.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Optional metadata. Within the metadata object, keys that begin with an underscore (`_`) are reserved for system use.',
            }),
          ),
          run_as: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of users that the owners of this role can impersonate. *Note*: in Serverless, the run-as feature is disabled. For API compatibility, you can still specify an empty `run_as` field, but a non-empty list will be rejected.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/submitting-requests-on-behalf-of-other-users',
              },
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional description of the role descriptor' }),
          ),
          transient_metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Indicates roles that might be incompatible with the current cluster license, specifically roles with document and field level security. When the cluster license doesn’t allow certain features for a given role, this parameter is updated dynamically to list the incompatible features. If `enabled` is `false`, the role is ignored, but is still listed in the response from the authenticate API.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/role/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/role_mapping/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/role_mapping/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Mappings that have `enabled` set to `false` are ignored when role mapping is performed.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Additional metadata that helps define which roles are assigned to each user.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
            }),
          ),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of role names that are granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
            }),
          ),
          role_templates: Schema.optionalKey(
            Schema.Array(SecurityTypesRoleTemplateSchema).annotate({
              description:
                'A list of Mustache templates that will be evaluated to determine the roles names that should granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
            }),
          ),
          rules: Schema.optionalKey(
            SecurityTypesRoleMappingRuleSchema.annotate({
              description:
                'The rules that determine which users should be matched by the mapping.\nA rule is a logical condition that is expressed by using a JSON DSL.',
            }),
          ),
          run_as: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/role_mapping/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Mappings that have `enabled` set to `false` are ignored when role mapping is performed.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Additional metadata that helps define which roles are assigned to each user.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
            }),
          ),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of role names that are granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
            }),
          ),
          role_templates: Schema.optionalKey(
            Schema.Array(SecurityTypesRoleTemplateSchema).annotate({
              description:
                'A list of Mustache templates that will be evaluated to determine the roles names that should granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
            }),
          ),
          rules: Schema.optionalKey(
            SecurityTypesRoleMappingRuleSchema.annotate({
              description:
                'The rules that determine which users should be matched by the mapping.\nA rule is a logical condition that is expressed by using a JSON DSL.',
            }),
          ),
          run_as: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/role_mapping/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.Union([
            TypesUsernameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesUsernameSchema)),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          with_profile_uid: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('true'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(TypesUsernameSchema),
          email: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.NullOr(Schema.String)]).annotate({
              description: 'The email of the user.',
            }),
          ),
          full_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.NullOr(Schema.String)]).annotate({
              description: 'The full name of the user.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description: 'Arbitrary metadata that you want to associate with the user.',
            }),
          ),
          password: Schema.optionalKey(
            TypesPasswordSchema.annotate({
              description:
                "The user's password.\nPasswords must be at least 6 characters long.\nWhen adding a user, one of `password` or `password_hash` is required.\nWhen updating an existing user, the password is optional, so that other fields on the user (such as their roles) may be updated without modifying the user's password",
            }),
          ),
          password_hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A hash of the user's password.\nThis must be produced using the same hashing algorithm as has been configured for password storage.\nFor more details, see the explanation of the `xpack.security.authc.password_hashing.algorithm` setting in the user cache and password hash algorithm documentation.\nUsing this parameter allows the client to pre-hash the password for performance and/or confidentiality reasons.\nThe `password` parameter and the `password_hash` parameter cannot be used in the same request.",
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/security-settings#hashing-settings',
              },
            }),
          ),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "A set of roles the user has.\nThe roles determine the user's access permissions.\nTo create a user without any roles, specify an empty list (`[]`).",
            }),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Specifies whether the user is enabled.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('true'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(TypesUsernameSchema),
          email: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.NullOr(Schema.String)]).annotate({
              description: 'The email of the user.',
            }),
          ),
          full_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.NullOr(Schema.String)]).annotate({
              description: 'The full name of the user.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description: 'Arbitrary metadata that you want to associate with the user.',
            }),
          ),
          password: Schema.optionalKey(
            TypesPasswordSchema.annotate({
              description:
                "The user's password.\nPasswords must be at least 6 characters long.\nWhen adding a user, one of `password` or `password_hash` is required.\nWhen updating an existing user, the password is optional, so that other fields on the user (such as their roles) may be updated without modifying the user's password",
            }),
          ),
          password_hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A hash of the user's password.\nThis must be produced using the same hashing algorithm as has been configured for password storage.\nFor more details, see the explanation of the `xpack.security.authc.password_hashing.algorithm` setting in the user cache and password hash algorithm documentation.\nUsing this parameter allows the client to pre-hash the password for performance and/or confidentiality reasons.\nThe `password` parameter and the `password_hash` parameter cannot be used in the same request.",
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/security-settings#hashing-settings',
              },
            }),
          ),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "A set of roles the user has.\nThe roles determine the user's access permissions.\nTo create a user without any roles, specify an empty list (`[]`).",
            }),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Specifies whether the user is enabled.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/user/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/service/:namespace/:service',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Union([
              SecurityGetServiceAccountsServiceAccountTypeSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(SecurityGetServiceAccountsServiceAccountTypeSchema)),
              ),
            ]),
          ),
          with_profile_uid: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/service/:namespace/:service',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('wait_for')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roles: Schema.Array(Schema.String).annotate({
            description:
              'The names of the roles to grant to the service account, up to a maximum of 1000.\nThe roles are resolved when the account authenticates, so they do not have to exist yet.',
          }),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Whether the account can authenticate.\nTokens can still be created for a disabled account; they just cannot be used until the account is enabled.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A free-text description of the account, as sent on the last PUT of the account.\nIt has no meaning to Elasticsearch. Absent when the account has no description.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/service/:namespace/:service',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('wait_for')),
          ),
          force: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username/_disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username/_disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/profile/:uid/_disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/:uid/_disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/user/:username/_enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username/_enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/profile/:uid/_enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/:uid/_enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/enroll/kibana', (c) => { throw new Error('Not implemented') })
  .get('/_security/enroll/node', (c) => { throw new Error('Not implemented') })
  .get('/_security/privilege/_builtin', (c) => { throw new Error('Not implemented') })
  .get('/_security/privilege', (c) => { throw new Error('Not implemented') })
  .put(
    '/_security/privilege',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Record(Schema.String, SecurityPutPrivilegesActionsSchema),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/privilege',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Record(Schema.String, SecurityPutPrivilegesActionsSchema),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/privilege/:application',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ application: TypesNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/role_mapping', (c) => { throw new Error('Not implemented') })
  .get(
    '/_security/service/:namespace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: TypesNamespaceSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Union([
              SecurityGetServiceAccountsServiceAccountTypeSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(SecurityGetServiceAccountsServiceAccountTypeSchema)),
              ),
            ]),
          ),
          with_profile_uid: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/service',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Union([
              SecurityGetServiceAccountsServiceAccountTypeSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(SecurityGetServiceAccountsServiceAccountTypeSchema)),
              ),
            ]),
          ),
          with_profile_uid: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/service/:namespace/:service/credential',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: TypesNamespaceSchema, service: TypesNameSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          security: Schema.optionalKey(
            SecurityTypesSecuritySettingsSchema.annotate({
              description:
                'Settings for the index used for most security configuration, including native realm users and roles configured with the API.',
            }),
          ),
          'security-profile': Schema.optionalKey(
            SecurityTypesSecuritySettingsSchema.annotate({
              description: 'Settings for the index used to store profile information.',
            }),
          ),
          'security-tokens': Schema.optionalKey(
            SecurityTypesSecuritySettingsSchema.annotate({
              description: 'Settings for the index used to store tokens.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/_security/oauth2/token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.optionalKey(
            SecurityGetTokenAccessTokenGrantTypeSchema.annotate({
              description:
                'The type of grant.\nSupported grant types are: `password`, `_kerberos`, `client_credentials`, `refresh_token`, and `_user_managed_service_account`.',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The scope of the token.\nCurrently tokens are only issued for a scope of FULL regardless of the value sent with the request.',
            }),
          ),
          password: Schema.optionalKey(
            TypesPasswordSchema.annotate({
              description:
                "The user's password.\nIf you specify the `password` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.",
            }),
          ),
          kerberos_ticket: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The base64 encoded kerberos ticket.\nIf you specify the `_kerberos` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
            }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The string that was returned when you created the token, which enables you to extend its life.\nIf you specify the `refresh_token` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
            }),
          ),
          service_account_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The service account token of a user-managed service account, as returned by the create service account token API.\nIf you specify the `_user_managed_service_account` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
            }),
          ),
          username: Schema.optionalKey(
            TypesUsernameSchema.annotate({
              description:
                'The username that identifies the user.\nIf you specify the `password` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/oauth2/token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An access token.\nThis parameter cannot be used if any of `refresh_token`, `realm_name`, or `username` are used.',
            }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A refresh token.\nThis parameter cannot be used if any of `refresh_token`, `realm_name`, or `username` are used.',
            }),
          ),
          realm_name: Schema.optionalKey(
            TypesNameSchema.annotate({
              description:
                'The name of an authentication realm.\nThis parameter cannot be used with either `refresh_token` or `token`.',
            }),
          ),
          username: Schema.optionalKey(
            TypesUsernameSchema.annotate({
              description:
                'The username of a user.\nThis parameter cannot be used with either `refresh_token` or `token`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          with_profile_uid: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_security/user/_privileges', (c) => { throw new Error('Not implemented') })
  .get(
    '/_security/profile/:uid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.Union([
            SecurityTypesUserProfileIdSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SecurityTypesUserProfileIdSchema)),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/api_key/grant',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: SecurityGrantApiKeyGrantApiKeySchema.annotate({ description: 'The API key.' }),
          grant_type: SecurityGrantApiKeyApiKeyGrantTypeSchema.annotate({
            description:
              'The type of grant. Supported grant types are: `access_token`, `password`, and `_user_managed_service_account`.',
          }),
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's access token.\nIf you specify the `access_token` grant type, this parameter is required.\nIt is not valid with other grant types.",
            }),
          ),
          client_authentication: Schema.optionalKey(
            SecurityGrantApiKeyGrantApiKeyClientAuthenticationSchema.annotate({
              description:
                'The client authentication for a JWT that requires it, which is what is normally sent in the `ES-Client-Authentication` request header.\nIt is valid only with the `access_token` grant type, when the access token is a JWT.',
            }),
          ),
          service_account_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The service account token of a user-managed service account, as returned by the create service account token API.\nIf you specify the `_user_managed_service_account` grant type, this parameter is required.\nIt is not valid with other grant types.',
            }),
          ),
          username: Schema.optionalKey(
            TypesUsernameSchema.annotate({
              description:
                'The user name that identifies the user.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.',
            }),
          ),
          password: Schema.optionalKey(
            TypesPasswordSchema.annotate({
              description:
                "The user's password.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.",
            }),
          ),
          run_as: Schema.optionalKey(
            TypesUsernameSchema.annotate({
              description:
                'The name of the user to be impersonated.\nIt is not valid with the `_user_managed_service_account` grant type.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user/_has_privileges',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.optionalKey(
            Schema.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema),
          ),
          cluster: Schema.optionalKey(
            Schema.Array(SecurityTypesClusterPrivilegeSchema).annotate({
              description: 'A list of the cluster privileges that you want to check.',
            }),
          ),
          index: Schema.optionalKey(Schema.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/_has_privileges',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.optionalKey(
            Schema.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema),
          ),
          cluster: Schema.optionalKey(
            Schema.Array(SecurityTypesClusterPrivilegeSchema).annotate({
              description: 'A list of the cluster privileges that you want to check.',
            }),
          ),
          index: Schema.optionalKey(Schema.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user/:user/_has_privileges',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: TypesNameSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.optionalKey(
            Schema.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema),
          ),
          cluster: Schema.optionalKey(
            Schema.Array(SecurityTypesClusterPrivilegeSchema).annotate({
              description: 'A list of the cluster privileges that you want to check.',
            }),
          ),
          index: Schema.optionalKey(Schema.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:user/_has_privileges',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: TypesNameSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.optionalKey(
            Schema.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema),
          ),
          cluster: Schema.optionalKey(
            Schema.Array(SecurityTypesClusterPrivilegeSchema).annotate({
              description: 'A list of the cluster privileges that you want to check.',
            }),
          ),
          index: Schema.optionalKey(Schema.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/profile/_has_privileges',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.Array(SecurityTypesUserProfileIdSchema).annotate({
            description:
              'A list of profile IDs. The privileges are checked for associated users of the profiles.',
          }),
          privileges: SecurityHasPrivilegesUserProfilePrivilegesCheckSchema.annotate({
            description: 'An object containing all the privileges to be checked.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/_has_privileges',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.Array(SecurityTypesUserProfileIdSchema).annotate({
            description:
              'A list of profile IDs. The privileges are checked for associated users of the profiles.',
          }),
          privileges: SecurityHasPrivilegesUserProfilePrivilegesCheckSchema.annotate({
            description: 'An object containing all the privileges to be checked.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/oidc/authenticate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nonce: Schema.String.annotate({
            description:
              'Associate a client session with an ID token and mitigate replay attacks.\nThis value needs to be the same as the one that was provided to the `/_security/oidc/prepare` API or the one that was generated by Elasticsearch and included in the response to that call.',
          }),
          realm: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the OpenID Connect realm.\nThis property is useful in cases where multiple realms are defined.',
            }),
          ),
          redirect_uri: Schema.String.annotate({
            description:
              'The URL to which the OpenID Connect Provider redirected the User Agent in response to an authentication request after a successful authentication.\nThis URL must be provided as-is (URL encoded), taken from the body of the response or as the value of a location header in the response from the OpenID Connect Provider.',
          }),
          state: Schema.String.annotate({
            description:
              'Maintain state between the authentication request and the response.\nThis value needs to be the same as the one that was provided to the `/_security/oidc/prepare` API or the one that was generated by Elasticsearch and included in the response to that call.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/oidc/logout',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'The access token to be invalidated.' }),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'The refresh token to be invalidated.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/oidc/prepare',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iss: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'In the case of a third party initiated single sign on, this is the issuer identifier for the OP that the RP is to send the authentication request to.\nIt cannot be specified when *realm* is specified.\nOne of *realm* or *iss* is required.',
            }),
          ),
          login_hint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'In the case of a third party initiated single sign on, it is a string value that is included in the authentication request as the *login_hint* parameter.\nThis parameter is not valid when *realm* is specified.',
            }),
          ),
          nonce: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value used to associate a client session with an ID token and to mitigate replay attacks.\nIf the caller of the API does not provide a value, Elasticsearch will generate one with sufficient entropy and return it in the response.',
            }),
          ),
          realm: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the OpenID Connect realm in Elasticsearch the configuration of which should be used in order to generate the authentication request.\nIt cannot be specified when *iss* is specified.\nOne of *realm* or *iss* is required.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value used to maintain state between the authentication request and the response, typically used as a Cross-Site Request Forgery mitigation.\nIf the caller of the API does not provide a value, Elasticsearch will generate one with sufficient entropy and return it in the response.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/_query/api_key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          with_limited_by: Schema.String.check(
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
          with_profile_uid: Schema.String.check(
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
          typed_keys: Schema.String.check(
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
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aggregations: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              SecurityQueryApiKeysApiKeyAggregationContainerSchema,
            ).annotate({
              description:
                'Any aggregations to run over the corpus of returned API keys.\nAggregations and queries work together. Aggregations are computed only on the API keys that match the query.\nThis supports only a subset of aggregation types, namely: `terms`, `range`, `date_range`, `missing`,\n`cardinality`, `value_count`, `composite`, `filter`, and `filters`.\nAdditionally, aggregations only run over the same subset of fields that query works with.',
            }),
          ),
          query: Schema.optionalKey(
            SecurityQueryApiKeysApiKeyQueryContainerSchema.annotate({
              description:
                'A query to filter which API keys to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following public information associated with an API key: `id`, `type`, `name`,\n`creation`, `expiration`, `invalidated`, `invalidation`, `username`, `realm`, and `metadata`.\n\nNOTE: The queryable string values associated with API keys are internally mapped as keywords.\nConsequently, if no `analyzer` parameter is specified for a `match` query, then the provided match query string is interpreted as a single keyword value.\nSuch a match query is hence equivalent to a `term` query.',
            }),
          ),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          sort: Schema.optionalKey(
            TypesSortSchema.annotate({
              description:
                'The sort definition.\nOther than `id`, all public fields of an API key are eligible for sorting.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description:
              'The number of hits to return.\nIt must not be negative.\nThe `size` parameter can be set to `0`, in which case no API key matches are returned, only the aggregation results.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description: 'The search after definition.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/_query/api_key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          with_limited_by: Schema.String.check(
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
          with_profile_uid: Schema.String.check(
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
          typed_keys: Schema.String.check(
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
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aggregations: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              SecurityQueryApiKeysApiKeyAggregationContainerSchema,
            ).annotate({
              description:
                'Any aggregations to run over the corpus of returned API keys.\nAggregations and queries work together. Aggregations are computed only on the API keys that match the query.\nThis supports only a subset of aggregation types, namely: `terms`, `range`, `date_range`, `missing`,\n`cardinality`, `value_count`, `composite`, `filter`, and `filters`.\nAdditionally, aggregations only run over the same subset of fields that query works with.',
            }),
          ),
          query: Schema.optionalKey(
            SecurityQueryApiKeysApiKeyQueryContainerSchema.annotate({
              description:
                'A query to filter which API keys to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following public information associated with an API key: `id`, `type`, `name`,\n`creation`, `expiration`, `invalidated`, `invalidation`, `username`, `realm`, and `metadata`.\n\nNOTE: The queryable string values associated with API keys are internally mapped as keywords.\nConsequently, if no `analyzer` parameter is specified for a `match` query, then the provided match query string is interpreted as a single keyword value.\nSuch a match query is hence equivalent to a `term` query.',
            }),
          ),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          sort: Schema.optionalKey(
            TypesSortSchema.annotate({
              description:
                'The sort definition.\nOther than `id`, all public fields of an API key are eligible for sorting.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description:
              'The number of hits to return.\nIt must not be negative.\nThe `size` parameter can be set to `0`, in which case no API key matches are returned, only the aggregation results.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description: 'The search after definition.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/_query/role',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            SecurityQueryRoleRoleQueryContainerSchema.annotate({
              description:
                'A query to filter which roles to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with roles: `name`, `description`, `metadata`,\n`applications.application`, `applications.privileges`, and `applications.resources`.',
            }),
          ),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          sort: Schema.optionalKey(
            TypesSortSchema.annotate({
              description:
                'The sort definition.\nYou can sort on `name`, `description`, `metadata`, `applications.application`, `applications.privileges`,\nand `applications.resources`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
            }),
          ),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description:
              'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description: 'The search after definition.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/_query/role',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            SecurityQueryRoleRoleQueryContainerSchema.annotate({
              description:
                'A query to filter which roles to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with roles: `name`, `description`, `metadata`,\n`applications.application`, `applications.privileges`, and `applications.resources`.',
            }),
          ),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          sort: Schema.optionalKey(
            TypesSortSchema.annotate({
              description:
                'The sort definition.\nYou can sort on `name`, `description`, `metadata`, `applications.application`, `applications.privileges`,\nand `applications.resources`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
            }),
          ),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description:
              'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description: 'The search after definition.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/_query/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          with_profile_uid: Schema.String.check(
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
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            SecurityQueryUserUserQueryContainerSchema.annotate({
              description:
                'A query to filter which users to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with user: `username`, `roles`, `enabled`, `full_name`, and `email`.',
            }),
          ),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          sort: Schema.optionalKey(
            TypesSortSchema.annotate({
              description:
                'The sort definition.\nFields eligible for sorting are: `username`, `roles`, `enabled`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description:
              'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description: 'The search after definition',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/_query/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          with_profile_uid: Schema.String.check(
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
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            SecurityQueryUserUserQueryContainerSchema.annotate({
              description:
                'A query to filter which users to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with user: `username`, `roles`, `enabled`, `full_name`, and `email`.',
            }),
          ),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            description:
              'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          sort: Schema.optionalKey(
            TypesSortSchema.annotate({
              description:
                'The sort definition.\nFields eligible for sorting are: `username`, `roles`, `enabled`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description:
              'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          }),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description: 'The search after definition',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/authenticate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.String.annotate({
            description:
              "The SAML response as it was sent by the user's browser, usually a Base64 encoded XML document.",
          }),
          ids: TypesIdsSchema.annotate({
            description:
              'A JSON array with all the valid SAML Request Ids that the caller of the API has for the current user.',
          }),
          realm: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the realm that should authenticate the SAML response. Useful in cases where many SAML realms are defined.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/complete_logout',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String.annotate({
            description:
              'The name of the SAML realm in Elasticsearch for which the configuration is used to verify the logout response.',
          }),
          ids: TypesIdsSchema.annotate({
            description:
              'A JSON array with all the valid SAML Request Ids that the caller of the API has for the current user.',
          }),
          query_string: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the SAML IdP sends the logout response with the HTTP-Redirect binding, this field must be set to the query string of the redirect URI.',
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the SAML IdP sends the logout response with the HTTP-Post binding, this field must be set to the value of the SAMLResponse form parameter from the logout response.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/invalidate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Assertion Consumer Service URL that matches the one of the SAML realm in Elasticsearch that should be used. You must specify either this parameter or the `realm` parameter.',
            }),
          ),
          query_string: Schema.String.annotate({
            description:
              "The query part of the URL that the user was redirected to by the SAML IdP to initiate the Single Logout.\nThis query should include a single parameter named `SAMLRequest` that contains a SAML logout request that is deflated and Base64 encoded.\nIf the SAML IdP has signed the logout request, the URL should include two extra parameters named `SigAlg` and `Signature` that contain the algorithm used for the signature and the signature value itself.\nIn order for Elasticsearch to be able to verify the IdP's signature, the value of the `query_string` field must be an exact match to the string provided by the browser.\nThe client application must not attempt to parse or process the string in any way.",
          }),
          realm: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the SAML realm in Elasticsearch the configuration. You must specify either this parameter or the `acs` parameter.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/logout',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description:
              'The access token that was returned as a response to calling the SAML authenticate API.\nAlternatively, the most recent token that was received after refreshing the original one by using a `refresh_token`.',
          }),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The refresh token that was returned as a response to calling the SAML authenticate API.\nAlternatively, the most recent refresh token that was received after refreshing the original access token.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/saml/prepare',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Assertion Consumer Service URL that matches the one of the SAML realms in Elasticsearch.\nThe realm is used to generate the authentication request. You must specify either this parameter or the `realm` parameter.',
            }),
          ),
          realm: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the SAML realm in Elasticsearch for which the configuration is used to generate the authentication request.\nYou must specify either this parameter or the `acs` parameter.',
            }),
          ),
          relay_state: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string that will be included in the redirect URL that this API returns as the `RelayState` query parameter.\nIf the Authentication Request is signed, this value is used as part of the signature computation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/saml/metadata/:realm_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm_name: TypesNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/profile/_suggest',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A query string used to match name-related fields in user profile documents.\nName-related fields are the user's `username`, `full_name`, and `email`.",
            }),
          ),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description: 'The number of profiles to return.',
          }),
          data: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description:
                'A comma-separated list of filters for the `data` field of the profile document.\nTo return all content use `data=*`.\nTo return a subset of content, use `data=<key>` to retrieve content nested under the specified `<key>`.\nBy default, the API returns no `data` content.\nIt is an error to specify `data` as both the query parameter and the request body field.',
            }),
          ),
          hint: Schema.optionalKey(
            SecuritySuggestUserProfilesHintSchema.annotate({
              description:
                "Extra search criteria to improve relevance of the suggestion result.\nProfiles matching the spcified hint are ranked higher in the response.\nProfiles not matching the hint aren't excluded from the response as long as the profile matches the `name` field query.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/_suggest',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A query string used to match name-related fields in user profile documents.\nName-related fields are the user's `username`, `full_name`, and `email`.",
            }),
          ),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description: 'The number of profiles to return.',
          }),
          data: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description:
                'A comma-separated list of filters for the `data` field of the profile document.\nTo return all content use `data=*`.\nTo return a subset of content, use `data=<key>` to retrieve content nested under the specified `<key>`.\nBy default, the API returns no `data` content.\nIt is an error to specify `data` as both the query parameter and the request body field.',
            }),
          ),
          hint: Schema.optionalKey(
            SecuritySuggestUserProfilesHintSchema.annotate({
              description:
                "Extra search criteria to improve relevance of the suggestion result.\nProfiles matching the spcified hint are ranked higher in the response.\nProfiles not matching the hint aren't excluded from the response as long as the profile matches the `name` field query.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/api_key/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_descriptors: Schema.optionalKey(
            Schema.Record(Schema.String, SecurityTypesRoleDescriptorSchema).annotate({
              description:
                "The role descriptors to assign to this API key.\nThe API key's effective permissions are an intersection of its assigned privileges and the point in time snapshot of permissions of the owner user.\nYou can assign new privileges by specifying them in this parameter.\nTo remove assigned privileges, you can supply an empty `role_descriptors` parameter, that is to say, an empty object `{}`.\nIf an API key has no assigned privileges, it inherits the owner user's full permissions.\nThe snapshot of the owner's permissions is always updated, whether you supply the `role_descriptors` parameter or not.\nThe structure of a role descriptor is the same as the request for the create API keys API.",
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary metadata that you want to associate with the API key.\nIt supports a nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.\nWhen specified, this value fully replaces the metadata previously associated with the API key.',
            }),
          ),
          expiration: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The expiration time for the API key.\nBy default, API keys never expire.\nThis property can be omitted to leave the expiration unchanged.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/cross_cluster/api_key/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: SecurityTypesAccessSchema.annotate({
            description:
              'The access to be granted to this API key.\nThe access is composed of permissions for cross cluster search and cross cluster replication.\nAt least one of them must be specified.\nWhen specified, the new access assignment fully replaces the previously assigned access.',
          }),
          expiration: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The expiration time for the API key.\nBy default, API keys never expire. This property can be omitted to leave the value unchanged.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary metadata that you want to associate with the API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.\nWhen specified, this information fully replaces metadata previously associated with the API key.',
            }),
          ),
          certificate_identity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The certificate identity to associate with this API key.\nThis field is used to restrict the API key to connections authenticated by a specific TLS certificate.\nThe value should match the certificate's distinguished name (DN) pattern.\nWhen specified, this fully replaces any previously assigned certificate identity.\nTo clear an existing certificate identity, explicitly set this field to `null`.\nWhen omitted, the existing certificate identity remains unchanged.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/profile/:uid/_data',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          if_seq_no: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          if_primary_term: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the labels object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).',
            }),
          ),
          data: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Non-searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the `data` object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).\nThe data object is not searchable, but can be retrieved with the get user profile API.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/profile/:uid/_data',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          if_seq_no: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          if_primary_term: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the labels object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).',
            }),
          ),
          data: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Non-searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the `data` object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).\nThe data object is not searchable, but can be retrieved with the get user profile API.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
