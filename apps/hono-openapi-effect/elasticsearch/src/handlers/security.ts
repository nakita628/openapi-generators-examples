import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIndexNameSchema,
  TypesSortResultsSchema,
  TypesDurationValueUnitMillisSchema,
  TypesErrorCauseSchema,
  TypesNameSchema,
  TypesSortSchema,
  TypesIdsSchema,
  TypesRefreshSchema,
  TypesNodeStatisticsSchema,
  TypesPasswordSchema,
  TypesUsernameSchema,
  SecurityTypesGrantTypeSchema,
  SecurityTypesUserProfileWithMetadataSchema,
  SecurityTypesUserProfileIdSchema,
  SecurityAuthenticateAuthenticateApiKeySchema,
  SecurityTypesRealmInfoSchema,
  SecurityAuthenticateTokenSchema,
  SecurityTypesBulkErrorSchema,
  SecurityTypesRoleDescriptorSchema,
  SecurityTypesClusterPrivilegeSchema,
  SecurityTypesIndicesPrivilegesSchema,
  SecurityTypesRemoteIndicesPrivilegesSchema,
  SecurityTypesRemoteClusterPrivilegesSchema,
  SecurityTypesRemoteClusterPrivilegeSchema,
  SecurityTypesGlobalPrivilegeSchema,
  SecurityTypesApplicationPrivilegesSchema,
  SecurityTypesClusterNodeSchema,
  TypesNamespaceSchema,
  TypesServiceSchema,
  SecurityTypesAccessSchema,
  SecurityDelegatePkiAuthenticationSchema,
  SecurityDeletePrivilegesFoundStatusSchema,
  SecurityEnrollKibanaTokenSchema,
  SecurityTypesApiKeySchema,
  SecurityPutPrivilegesActionsSchema,
  SecurityTypesRoleTemplateSchema,
  SecurityTypesRoleMappingRuleSchema,
  SecurityGetServiceAccountsServiceAccountTypeSchema,
  SecurityGetServiceCredentialsNodesCredentialsSchema,
  SecurityTypesSecuritySettingsSchema,
  SecurityTypesNodeSecurityStatsSchema,
  SecurityGetTokenAccessTokenGrantTypeSchema,
  SecurityGetTokenAuthenticatedUserSchema,
  SecurityTypesUserIndicesPrivilegesSchema,
  SecurityTypesRemoteUserIndicesPrivilegesSchema,
  SecurityGetUserProfileGetUserProfileErrorsSchema,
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
  SecurityChangePassword200Response,
  SecurityCloneApiKey200Response,
  SecurityCreateApiKey200Response,
  SecurityCreateServiceToken200Response,
  SecurityDisableUser200Response,
  SecurityDisableUserProfile200Response,
  SecurityEnableUser200Response,
  SecurityEnableUserProfile200Response,
  SecurityGetPrivileges200Response,
  SecurityGetRole200Response,
  SecurityGetRoleMapping200Response,
  SecurityGetServiceAccounts200Response,
  SecurityGetUser200Response,
  SecurityHasPrivileges200Response,
  SecurityHasPrivilegesUserProfile200Response,
  SecurityPutPrivileges200Response,
  SecurityPutRole200Response,
  SecurityPutRoleMapping200Response,
  SecurityPutUser200Response,
  SecurityQueryApiKeys200Response,
  SecurityQueryRole200Response,
  SecurityQueryUser200Response,
  SecuritySuggestUserProfiles200Response,
  SecurityUpdateUserProfileData200Response,
} from '../components'

export const securityHandler = new Hono()
  .post(
    '/_security/profile/_activate',
    describeRoute({
      tags: ['security'],
      summary: 'Activate a user profile',
      description:
        "Create or update a user profile on behalf of another user.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nThe calling application must have either an `access_token` or a combination of `username` and `password` for the user that the profile document is intended for.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nThis API creates or updates a profile document for end users with information that is extracted from the user's authentication object including `username`, `full_name,` `roles`, and the authentication realm.\nFor example, in the JWT `access_token` case, the profile user's `username` is extracted from the JWT token claim pointed to by the `claims.principal` setting of the JWT realm that authenticated the token.\n\nWhen updating a profile document, the API enables the document if it was disabled.\nAny updates do not change existing content for either the `labels` or `data` fields.\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
      operationId: 'security-activate-user-profile',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SecurityTypesUserProfileWithMetadataSchema),
              ),
              examples: {
                ActivateUserProfileResponseExample1: {
                  description: 'A successful response from `POST /_security/profile/_activate`.',
                  value:
                    '{\n  "uid": "u_79HkWkwmnBH5gqFKwoxggWPjEBOur1zLPXQPEl1VBW0_0",\n  "enabled": true,\n  "last_synchronized": 1642650651037,\n  "user": {\n    "username": "jacknich",\n    "roles": [\n      "admin", "other_role1"\n    ],\n    "realm_name": "native",\n    "full_name": "Jack Nicholson",\n    "email": "jacknich@example.com"\n  },\n  "labels": {},\n  "data": {},\n  "_doc": {\n    "_primary_term": 88,\n    "_seq_no": 66\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
  .get(
    '/_security/_authenticate',
    describeRoute({
      tags: ['security'],
      summary: 'Authenticate a user',
      description:
        'Authenticates a user and returns information about the authenticated user.\nInclude the user information in a [basic auth header](https://en.wikipedia.org/wiki/Basic_access_authentication).\nA successful call returns a JSON structure that shows user information such as their username, the roles that are assigned to the user, any assigned metadata, and information about the realms that authenticated and authorized the user.\nIf the user cannot be authenticated, this API returns a 401 status code.',
      operationId: 'security-authenticate',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    api_key: Schema.optionalKey(SecurityAuthenticateAuthenticateApiKeySchema),
                    authentication_realm: SecurityTypesRealmInfoSchema,
                    email: Schema.optionalKey(
                      Schema.Union([Schema.String, Schema.NullOr(Schema.String)]),
                    ),
                    full_name: Schema.optionalKey(
                      Schema.Union([TypesNameSchema, Schema.NullOr(Schema.String)]),
                    ),
                    lookup_realm: SecurityTypesRealmInfoSchema,
                    metadata: TypesMetadataSchema,
                    roles: Schema.Array(Schema.String),
                    username: TypesUsernameSchema,
                    enabled: Schema.Boolean,
                    authentication_type: Schema.String,
                    token: Schema.optionalKey(SecurityAuthenticateTokenSchema),
                  }),
                ),
              ),
              examples: {
                SecurityAuthenticateResponseExample1: {
                  description: 'A successful response from `GET /_security/_authenticate`.',
                  value:
                    '{\n  "username": "rdeniro",\n  "roles": [\n    "admin"\n  ],\n  "full_name": null,\n  "email":  null,\n  "metadata": { },\n  "enabled": true,\n  "authentication_realm": {\n    "name" : "file",\n    "type" : "file"\n  },\n  "lookup_realm": {\n    "name" : "file",\n    "type" : "file"\n  },\n  "authentication_type": "realm"\n}',
                },
                SecurityAuthenticateResponseExample2: {
                  description:
                    'A successful response from `GET /_security/_authenticate` for access token authentication.',
                  value:
                    '{\n  "username": "0000000001",\n  "roles": [\n    "admin"\n  ],\n  "full_name": "Peter Parker",\n  "email": "spider-man@marvel.com",\n  "metadata": {},\n  "enabled": true,\n  "authentication_realm": {\n    "name": "cloud-saml-kibana",\n    "type": "saml"\n  },\n  "lookup_realm": {\n    "name": "cloud-saml-kibana",\n    "type": "saml"\n  },\n  "authentication_type": "token",\n  "token": {\n    "managed_by": "cloud"\n  }\n}',
                },
                SecurityAuthenticateResponseExample3: {
                  description:
                    'A successful response from `GET /_security/_authenticate` for service account token authentication.',
                  value:
                    '{\n  "username": "elastic/fleet-server",\n  "roles": [ ],\n  "full_name": "Service account - elastic/fleet-server",\n  "email": null,\n  "metadata": {\n    "_elastic_service_account": true\n  },\n  "enabled": true,\n  "authentication_realm": {\n    "name": "_service_account",\n    "type": "_service_account"\n  },\n  "lookup_realm": {\n    "name": "_service_account",\n    "type": "_service_account"\n  },\n  "authentication_type": "token",\n  "token": {\n    "type": "_service_account_index",\n    "name": "token_abcd1234",\n    "managed_by": "elasticsearch"\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/role',
    describeRoute({
      tags: ['security'],
      summary: 'Get roles',
      description:
        'Get roles in the native realm.\nThe role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe get roles API cannot retrieve roles that are defined in roles files.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      operationId: 'security-get-role-1',
      responses: { '200': SecurityGetRole200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Bulk create or update roles',
      description:
        'The role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe bulk create or update roles API cannot update roles that are defined in roles files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      operationId: 'security-bulk-put-role',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    created: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Array of created roles',
                      }),
                    ),
                    updated: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Array of updated roles',
                      }),
                    ),
                    noop: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Array of role names without any changes',
                      }),
                    ),
                    errors: Schema.optionalKey(
                      SecurityTypesBulkErrorSchema.annotate({
                        description: 'Present if any updates resulted in errors',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                SecurityBulkPutRoleResponseExample1: {
                  summary: 'A successful response',
                  description:
                    'A successful response from `POST /_security/role/my_admin_role` returns a JSON structure that shows whether the role has been created, updated, or had no changes made.\n',
                  value:
                    '{\n    "created": [ \n        "my_admin_role", \n        "my_user_role"\n    ]\n}',
                },
                SecurityBulkPutRoleResponseExample2: {
                  summary: 'A partially successful response',
                  description:
                    'A partially successful response from `POST /_security/role`. Errors are handled individually for each role create or update, thus the API allows partial success. In this example, the creation of the `my_user_role` role succeeds and the `my_admin_role` role fails.\n',
                  value:
                    '{\n  "created": [\n      "my_user_role" \n  ],\n  "errors": { \n      "count": 1, \n      "details": {\n          "my_admin_role": { \n              "type": "action_request_validation_exception",\n              "reason": "Validation Failed: 1: unknown cluster privilege [bad_cluster_privilege]. a privilege must be either one of the predefined cluster privilege names [manage_own_api_key,manage_data_stream_global_retention,monitor_data_stream_global_retention,none,cancel_task,cross_cluster_replication,cross_cluster_search,delegate_pki,grant_api_key,manage_autoscaling,manage_index_templates,manage_logstash_pipelines,manage_oidc,manage_saml,manage_search_application,manage_search_query_rules,manage_search_synonyms,manage_service_account,manage_token,manage_user_profile,monitor_connector,monitor_enrich,monitor_inference,monitor_ml,monitor_rollup,monitor_snapshot,monitor_stats,monitor_text_structure,monitor_watcher,post_behavioral_analytics_event,read_ccr,read_connector_secrets,read_fleet_secrets,read_ilm,read_pipeline,read_security,read_slm,transport_client,write_connector_secrets,write_fleet_secrets,create_snapshot,manage_behavioral_analytics,manage_ccr,manage_connector,manage_enrich,manage_ilm,manage_inference,manage_ml,manage_rollup,manage_slm,manage_watcher,monitor_data_frame_transforms,monitor_transform,manage_api_key,manage_ingest_pipelines,manage_pipeline,manage_data_frame_transforms,manage_transform,manage_security,monitor,manage,all] or a pattern over one of the available cluster actions;"\n          }\n      }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Bulk delete roles',
      description:
        'The role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe bulk delete roles API cannot delete roles that are defined in roles files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      operationId: 'security-bulk-delete-role',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    deleted: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Array of deleted roles',
                      }),
                    ),
                    not_found: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Array of roles that could not be found',
                      }),
                    ),
                    errors: Schema.optionalKey(
                      SecurityTypesBulkErrorSchema.annotate({
                        description: 'Present if any deletes resulted in errors',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                SecurityBulkDeleteRoleResponseExample1: {
                  summary: 'A successful response',
                  description: 'A successful response from `DELETE /_security/role`.',
                  value: '{\n  "deleted": [\n      "my_admin_role",\n      "my_user_role"\n  ]\n}',
                },
                SecurityBulkDeleteRoleResponseExample2: {
                  summary: 'A response with not_found roles',
                  description:
                    'A partially successful response from `DELETE /_security/role`. If a role cannot be found, it appears in the `not_found` list in the response.\n',
                  value:
                    '{\n  "deleted": [\n      "my_admin_role"\n  ],\n  "not_found": [\n      "not_an_existing_role"\n  ]\n}',
                },
                SecurityBulkDeleteRoleResponseExample3: {
                  summary: 'A response with errors',
                  description:
                    'A partially successful response from `DELETE /_security/role`. If part of a request fails or is invalid, the response includes `errors`.\n',
                  value:
                    '{\n  "deleted": [\n      "my_admin_role"\n  ],\n  "errors": {\n      "count": 1,\n      "details": {\n          "superuser": {\n              "type": "illegal_argument_exception",\n              "reason": "role [superuser] is reserved and cannot be deleted"\n          }\n      }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Bulk update API keys',
      description:
        "Update the attributes for multiple API keys.\n\nIMPORTANT: It is not possible to use an API key as the authentication credential for this API. To update API keys, the owner user's credentials are required.\n\nThis API is similar to the update API key API but enables you to apply the same update to multiple API keys in one API call. This operation can greatly improve performance over making individual updates.\n\nIt is not possible to update expired or invalidated API keys.\n\nThis API supports updates to API key access scope, metadata and expiration.\nThe access scope of each API key is derived from the `role_descriptors` you specify in the request and a snapshot of the owner user's permissions at the time of the request.\nThe snapshot of the owner's permissions is updated automatically on every call.\n\nIMPORTANT: If you don't specify `role_descriptors` in the request, a call to this API might still change an API key's access scope. This change can occur if the owner user's permissions have changed since the API key was created or last modified.\n\nA successful request returns a JSON structure that contains the IDs of all updated API keys, the IDs of API keys that already had the requested changes and did not require an update, and error details for any failed update.\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`\n",
      operationId: 'security-bulk-update-api-keys',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(SecurityTypesBulkErrorSchema),
                    noops: Schema.Array(Schema.String),
                    updated: Schema.Array(Schema.String),
                  }),
                ),
              ),
              examples: {
                SecurityBulkUpdateApiKeysResponseExample1: {
                  description: 'A successful response from updating two API keys.',
                  value:
                    '{\n  "updated": [\n    "VuaCfGcBCdbkQm-e5aOx",\n    "H3_AhoIBA9hmeQJdg7ij"\n  ],\n  "noops": []\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Change passwords',
      description: 'Change the passwords of users in the native realm and built-in users.',
      operationId: 'security-change-password',
      responses: { '200': SecurityChangePassword200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Change passwords',
      description: 'Change the passwords of users in the native realm and built-in users.',
      operationId: 'security-change-password-1',
      responses: { '200': SecurityChangePassword200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Change passwords',
      description: 'Change the passwords of users in the native realm and built-in users.',
      operationId: 'security-change-password-2',
      responses: { '200': SecurityChangePassword200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Change passwords',
      description: 'Change the passwords of users in the native realm and built-in users.',
      operationId: 'security-change-password-3',
      responses: { '200': SecurityChangePassword200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Clear the API key cache',
      description:
        'Evict a subset of all entries from the API key cache.\nThe cache is also automatically cleared on state changes of the security index.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      operationId: 'security-clear-api-key-cache',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _nodes: TypesNodeStatisticsSchema,
                    cluster_name: TypesNameSchema,
                    nodes: Schema.Record(Schema.String, SecurityTypesClusterNodeSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Clear the privileges cache',
      description:
        'Evict privileges from the native application privilege cache.\nThe cache is also automatically cleared for applications that have their privileges updated.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      operationId: 'security-clear-cached-privileges',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _nodes: TypesNodeStatisticsSchema,
                    cluster_name: TypesNameSchema,
                    nodes: Schema.Record(Schema.String, SecurityTypesClusterNodeSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Clear the user cache',
      description:
        'Evict users from the user cache.\nYou can completely clear the cache or evict specific users.\n\nUser credentials are cached in memory on each node to avoid connecting to a remote authentication service or hitting the disk for every incoming request.\nThere are realm settings that you can use to configure the user cache.\nFor more information, refer to the documentation about controlling the user cache.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'About controlling the user cache',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/controlling-user-cache',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-clear-cache.html',
      },
      operationId: 'security-clear-cached-realms',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _nodes: TypesNodeStatisticsSchema,
                    cluster_name: TypesNameSchema,
                    nodes: Schema.Record(Schema.String, SecurityTypesClusterNodeSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Clear the roles cache',
      description:
        'Evict roles from the native role cache.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      operationId: 'security-clear-cached-roles',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _nodes: TypesNodeStatisticsSchema,
                    cluster_name: TypesNameSchema,
                    nodes: Schema.Record(Schema.String, SecurityTypesClusterNodeSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Clear service account token caches',
      description:
        'Evict a subset of all entries from the service account token caches.\nTwo separate caches exist for service account tokens: one cache for tokens backed by the `service_tokens` file, and another for tokens backed by the `.security` index.\nThis API clears matching entries from both caches.\n\nThe cache for service account tokens backed by the `.security` index is cleared automatically on state changes of the security index.\nThe cache for tokens backed by the `service_tokens` file is cleared automatically on file changes.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'More about service accounts',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/service-accounts',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-clear-service-token-caches.html',
      },
      operationId: 'security-clear-cached-service-tokens',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _nodes: TypesNodeStatisticsSchema,
                    cluster_name: TypesNameSchema,
                    nodes: Schema.Record(Schema.String, SecurityTypesClusterNodeSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Clone an API key',
      description:
        'Create a copy of an existing API key with a new ID.\nThe cloned key inherits the role descriptors of the source key.\nThis is intended for applications (such as Kibana) that need to\ncreate API keys on behalf of a user using an existing API key credential,\nsince derived API keys (API keys created by API keys) are not otherwise supported.\n\n## Required authorization\n\n* Cluster privileges: `clone_api_key`\n',
      operationId: 'security-clone-api-key-1',
      responses: { '200': SecurityCloneApiKey200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Clone an API key',
      description:
        'Create a copy of an existing API key with a new ID.\nThe cloned key inherits the role descriptors of the source key.\nThis is intended for applications (such as Kibana) that need to\ncreate API keys on behalf of a user using an existing API key credential,\nsince derived API keys (API keys created by API keys) are not otherwise supported.\n\n## Required authorization\n\n* Cluster privileges: `clone_api_key`\n',
      operationId: 'security-clone-api-key',
      responses: { '200': SecurityCloneApiKey200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Get API key information',
      description:
        'Retrieves information for one or more API keys.\nNOTE: If you have only the `manage_own_api_key` privilege, this API returns only the API keys that you own.\nIf you have `read_security`, `manage_api_key` or greater privileges (including `manage_security`), this API returns all API keys regardless of ownership.\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`,`read_security`\n',
      operationId: 'security-get-api-key',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ api_keys: Schema.Array(SecurityTypesApiKeySchema) }),
                ),
              ),
              examples: {
                SecurityGetApiKeyResponseExample1: {
                  summary: 'Get a key by ID',
                  description:
                    'A successful response from `GET /_security/api_key?id=VuaCfGcBCdbkQm-e5aOx&with_limited_by=true`.',
                  value:
                    '{\n  "api_keys": [ \n    {\n      "id": "VuaCfGcBCdbkQm-e5aOx", \n      "name": "my-api-key", \n      "creation": 1548550550158, \n      "expiration": 1548551550158, \n      "invalidated": false, \n      "username": "myuser", \n      "realm": "native1", \n      "realm_type": "native",\n      "metadata": { \n        "application": "myapp"\n      },\n      "role_descriptors": { }, \n      "limited_by": [  \n        {\n          "role-power-user": {\n            "cluster": [\n              "monitor"\n            ],\n            "indices": [\n              {\n                "names": [\n                  "*"\n                ],\n                "privileges": [\n                  "read"\n                ],\n                "allow_restricted_indices": false\n              }\n            ],\n            "applications": [ ],\n            "run_as": [ ],\n            "metadata": { },\n            "transient_metadata": {\n              "enabled": true\n            }\n          }\n        }\n      ]\n    }\n  ]\n}',
                },
                SecurityGetApiKeyResponseExample2: {
                  summary: 'Get all keys for a user',
                  description:
                    'A successful response from `GET /_security/api_key?username=myuser&realm_name=native1`. The response contains all API keys for the user `myuser` in the `native1` realm.\n',
                  value:
                    '{\n  "api_keys": [\n    {\n      "id": "0GF5GXsBCXxz2eDxWwFN",\n      "name": "hadoop_myuser_key",\n      "creation": 1548550550158,\n      "expiration": 1548551550158,\n      "invalidated": false,\n      "username": "myuser",\n      "realm": "native1",\n      "realm_type": "native",\n      "metadata": {\n        "application": "myapp"\n      },\n      "role_descriptors": {\n        "role-a": {\n          "cluster": [\n            "monitor"\n          ],\n          "indices": [\n            {\n              "names": [\n                "index-a"\n              ],\n              "privileges": [\n                "read"\n              ],\n              "allow_restricted_indices": false\n            }\n          ],\n          "applications": [ ],\n          "run_as": [ ],\n          "metadata": { },\n          "transient_metadata": {\n            "enabled": true\n          }\n        }\n      }\n    },\n    {\n      "id": "6wHJmcQpReKBa42EHV5SBw",\n      "name": "api-key-name-2",\n      "creation": 1548550550158,\n      "invalidated": false,\n      "username": "user-y",\n      "realm": "realm-2",\n      "metadata": {},\n      "role_descriptors": { }\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create an API key',
      description:
        'Create an API key for access without requiring basic authentication.\n\nIMPORTANT: If the credential that is used to authenticate this request is an API key, the derived API key cannot have any privileges.\nIf you specify privileges, the API returns an error.\n\nA successful request returns a JSON structure that contains the API key, its unique id, and its name.\nIf applicable, it also returns expiration information for the API key in milliseconds.\n\nNOTE: By default, API keys never expire. You can specify expiration information when you create the API keys.\n\nThe API keys are created by the Elasticsearch API key service, which is automatically enabled.\nTo configure or turn off the API key service, refer to API key service setting documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`\n',
      externalDocs: {
        description: 'About API key service settings',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/security-settings#api-key-service-settings',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-create-api-key.html',
      },
      operationId: 'security-create-api-key',
      responses: { '200': SecurityCreateApiKey200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create an API key',
      description:
        'Create an API key for access without requiring basic authentication.\n\nIMPORTANT: If the credential that is used to authenticate this request is an API key, the derived API key cannot have any privileges.\nIf you specify privileges, the API returns an error.\n\nA successful request returns a JSON structure that contains the API key, its unique id, and its name.\nIf applicable, it also returns expiration information for the API key in milliseconds.\n\nNOTE: By default, API keys never expire. You can specify expiration information when you create the API keys.\n\nThe API keys are created by the Elasticsearch API key service, which is automatically enabled.\nTo configure or turn off the API key service, refer to API key service setting documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`\n',
      externalDocs: {
        description: 'About API key service settings',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/security-settings#api-key-service-settings',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-create-api-key.html',
      },
      operationId: 'security-create-api-key-1',
      responses: { '200': SecurityCreateApiKey200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Invalidate API keys',
      description:
        "This API invalidates API keys created by the create API key or grant API key APIs.\nInvalidated API keys fail authentication, but they can still be viewed using the get API key information and query API key information APIs, for at least the configured retention period, until they are automatically deleted.\n\nTo use this API, you must have at least the `manage_security`, `manage_api_key`, or `manage_own_api_key` cluster privileges.\nThe `manage_security` privilege allows deleting any API key, including both REST and cross cluster API keys.\nThe `manage_api_key` privilege allows deleting any REST API key, but not cross cluster API keys.\nThe `manage_own_api_key` only allows deleting REST API keys that are owned by the user.\nIn addition, with the `manage_own_api_key` privilege, an invalidation request must be issued in one of the three formats:\n\n- Set the parameter `owner=true`.\n- Or, set both `username` and `realm_name` to match the user's identity.\n- Or, if the request is issued by an API key, that is to say an API key invalidates itself, specify its ID in the `ids` field.\n\n## Required authorization\n\n* Cluster privileges: `manage_api_key`,`manage_own_api_key`\n",
      operationId: 'security-invalidate-api-key',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error_count: Schema.Number.annotate({
                      description:
                        'The number of errors that were encountered when invalidating the API keys.',
                    }),
                    error_details: Schema.optionalKey(
                      Schema.Array(TypesErrorCauseSchema).annotate({
                        description:
                          'Details about the errors.\nThis field is not present in the response when `error_count` is `0`.',
                      }),
                    ),
                    invalidated_api_keys: Schema.Array(Schema.String).annotate({
                      description:
                        'The IDs of the API keys that were invalidated as part of this request.',
                    }),
                    previously_invalidated_api_keys: Schema.Array(Schema.String).annotate({
                      description: 'The IDs of the API keys that were already invalidated.',
                    }),
                  }),
                ),
              ),
              examples: {
                SecurityInvalidateApiKeyResponseExample1: {
                  description: 'A successful response from `DELETE /_security/api_key`.\n',
                  value:
                    '{\n  "invalidated_api_keys": [ \n    "api-key-id-1"\n  ],\n  "previously_invalidated_api_keys": [ \n    "api-key-id-2",\n    "api-key-id-3"\n  ],\n  "error_count": 2, \n  "error_details": [ \n    {\n      "type": "exception",\n      "reason": "error occurred while invalidating api keys",\n      "caused_by": {\n        "type": "illegal_argument_exception",\n        "reason": "invalid api key id"\n      }\n    },\n    {\n      "type": "exception",\n      "reason": "error occurred while invalidating api keys",\n      "caused_by": {\n        "type": "illegal_argument_exception",\n        "reason": "invalid api key id"\n      }\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create a cross-cluster API key',
      description:
        'Create an API key of the `cross_cluster` type for the API key based remote cluster access.\nA `cross_cluster` API key cannot be used to authenticate through the REST interface.\n\nIMPORTANT: To authenticate this request you must use a credential that is not an API key. Even if you use an API key that has the required privilege, the API returns an error.\n\nCross-cluster API keys are created by the Elasticsearch API key service, which is automatically enabled.\n\nNOTE: Unlike REST API keys, a cross-cluster API key does not capture permissions of the authenticated user. The API key’s effective permission is exactly as specified with the `access` property.\n\nA successful request returns a JSON structure that contains the API key, its unique ID, and its name. If applicable, it also returns expiration information for the API key in milliseconds.\n\nBy default, API keys never expire. You can specify expiration information when you create the API keys.\n\nCross-cluster API keys can only be updated with the update cross-cluster API key API.\nAttempting to update them with the update REST API key API or the bulk update REST API keys API will result in an error.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'About adding remote clusters',
        url: 'https://www.elastic.co/docs/deploy-manage/remote-clusters/remote-clusters-api-key',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-create-cross-cluster-api-key.html',
      },
      operationId: 'security-create-cross-cluster-api-key',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    api_key: Schema.String.annotate({ description: 'Generated API key.' }),
                    expiration: Schema.optionalKey(
                      TypesDurationValueUnitMillisSchema.annotate({
                        description: 'Expiration in milliseconds for the API key.',
                      }),
                    ),
                    id: TypesIdSchema.annotate({ description: 'Unique ID for this API key.' }),
                    name: TypesNameSchema.annotate({
                      description: 'Specifies the name for this API key.',
                    }),
                    encoded: Schema.String.annotate({
                      description:
                        'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
                    }),
                  }),
                ),
              ),
              examples: {
                CreateCrossClusterApiKeyResponseExample1: {
                  description:
                    'A successful response from `POST /_security/service/elastic/fleet-server/credential/token`.\n',
                  value:
                    '{\n  "created": true,\n  "token": {\n    "name": "Jk5J1HgBuyBK5TpDrdo4",\n    "value": "AAEAAWVsYXN0aWM...vZmxlZXQtc2VydmVyL3Rva2VuMTo3TFdaSDZ"\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create a service account token',
      description:
        'Create a service accounts token for access without requiring basic authentication.\nThis route serves both kinds of service account, but the privileges differ: `manage_service_account` authorizes tokens of built-in accounts in the `elastic` namespace only, and tokens of a user-managed account require `manage_security`.\n\nNOTE: Service account tokens never expire.\nYou must actively delete them if they are no longer needed.\n\nIMPORTANT: On Serverless, non-operator users can create tokens for only `elastic/fleet-server` and `elastic/fleet-server-remote`.\nCreating tokens for any other service account requires operator privileges.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
      externalDocs: {
        description: 'More about service accounts',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/service-accounts',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-create-service-token.html',
      },
      operationId: 'security-create-service-token',
      responses: { '200': SecurityCreateServiceToken200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: TypesNamespaceSchema,
          service: TypesServiceSchema,
          name: TypesNameSchema,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/service/:namespace/:service/credential/token/:name',
    describeRoute({
      tags: ['security'],
      summary: 'Create a service account token',
      description:
        'Create a service accounts token for access without requiring basic authentication.\nThis route serves both kinds of service account, but the privileges differ: `manage_service_account` authorizes tokens of built-in accounts in the `elastic` namespace only, and tokens of a user-managed account require `manage_security`.\n\nNOTE: Service account tokens never expire.\nYou must actively delete them if they are no longer needed.\n\nIMPORTANT: On Serverless, non-operator users can create tokens for only `elastic/fleet-server` and `elastic/fleet-server-remote`.\nCreating tokens for any other service account requires operator privileges.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
      externalDocs: {
        description: 'More about service accounts',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/service-accounts',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-create-service-token.html',
      },
      operationId: 'security-create-service-token-1',
      responses: { '200': SecurityCreateServiceToken200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: TypesNamespaceSchema,
          service: TypesServiceSchema,
          name: TypesNameSchema,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_security/service/:namespace/:service/credential/token/:name',
    describeRoute({
      tags: ['security'],
      summary: 'Delete service account tokens',
      description:
        'Delete service account tokens for a service in a specified namespace.\nThis route serves both kinds of service account, but the privileges differ: `manage_service_account` authorizes tokens of built-in accounts in the `elastic` namespace only, and tokens of a user-managed account require `manage_security`.\n\nIMPORTANT: On Serverless, non-operator users can delete tokens for only `elastic/fleet-server` and `elastic/fleet-server-remote`.\nDeleting tokens for any other service account requires operator privileges.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
      externalDocs: {
        description: 'More about service accounts',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/service-accounts',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-delete-service-token.html',
      },
      operationId: 'security-delete-service-token',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    found: Schema.Boolean.annotate({
                      description:
                        'If the service account token is successfully deleted, the request returns `{"found": true}`.\nOtherwise, the response will have status code 404 and `found` is set to `false`.',
                    }),
                  }),
                ),
              ),
              examples: {
                DeleteServiceTokenResponseExample1: {
                  description:
                    'A successful response from `DELETE /_security/service/elastic/fleet-server/credential/token/token42`.\n',
                  value: '{\n  "found" : true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: TypesNamespaceSchema,
          service: TypesServiceSchema,
          name: TypesNameSchema,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/service/:namespace/:service/credential/token',
    describeRoute({
      tags: ['security'],
      summary: 'Create a service account token',
      description:
        'Create a service accounts token for access without requiring basic authentication.\nThis route serves both kinds of service account, but the privileges differ: `manage_service_account` authorizes tokens of built-in accounts in the `elastic` namespace only, and tokens of a user-managed account require `manage_security`.\n\nNOTE: Service account tokens never expire.\nYou must actively delete them if they are no longer needed.\n\nIMPORTANT: On Serverless, non-operator users can create tokens for only `elastic/fleet-server` and `elastic/fleet-server-remote`.\nCreating tokens for any other service account requires operator privileges.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
      externalDocs: {
        description: 'More about service accounts',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/service-accounts',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-create-service-token.html',
      },
      operationId: 'security-create-service-token-2',
      responses: { '200': SecurityCreateServiceToken200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/delegate_pki',
    describeRoute({
      tags: ['security'],
      summary: 'Delegate PKI authentication',
      description:
        "This API implements the exchange of an X509Certificate chain for an Elasticsearch access token.\nThe certificate chain is validated, according to RFC 5280, by sequentially considering the trust configuration of every installed PKI realm that has `delegation.enabled` set to `true`.\nA successfully trusted client certificate is also subject to the validation of the subject distinguished name according to thw `username_pattern` of the respective realm.\n\nThis API is called by smart and trusted proxies, such as Kibana, which terminate the user's TLS session but still want to authenticate the user by using a PKI realm—-​as if the user connected directly to Elasticsearch.\n\nIMPORTANT: The association between the subject public key in the target certificate and the corresponding private key is not validated.\nThis is part of the TLS authentication process and it is delegated to the proxy that calls this API.\nThe proxy is trusted to have performed the TLS authentication and this API translates that authentication into an Elasticsearch access token.\n\n## Required authorization\n\n* Cluster privileges: `all`\n",
      externalDocs: {
        description: 'Learn more about pki',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/pki',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-delegate-pki-authentication.html',
      },
      operationId: 'security-delegate-pki',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    access_token: Schema.String.annotate({
                      description:
                        "An access token associated with the subject distinguished name of the client's certificate.",
                    }),
                    expires_in: Schema.Number.annotate({
                      description: 'The amount of time (in seconds) before the token expires.',
                    }),
                    type: Schema.String.annotate({ description: 'The type of token.' }),
                    authentication: Schema.optionalKey(SecurityDelegatePkiAuthenticationSchema),
                  }),
                ),
              ),
              examples: {
                SecurityDelegatePkiResponseExample1: {
                  description:
                    'A successful response from delegating a one element certificate chain.',
                  value:
                    '{\n  "access_token": "dGhpcyBpcyBub3QgYSByZWFsIHRva2VuIGJ1dCBpdCBpcyBvbmx5IHRlc3QgZGF0YS4gZG8gbm90IHRyeSB0byByZWFkIHRva2VuIQ==",\n  "type": "Bearer",\n  "expires_in": 1200,\n  "authentication": {\n    "username": "Elasticsearch Test Client",\n    "roles": [],\n    "full_name": null,\n    "email": null,\n    "metadata": {\n      "pki_dn": "O=org, OU=Elasticsearch, CN=Elasticsearch Test Client",\n      "pki_delegated_by_user": "test_admin",\n      "pki_delegated_by_realm": "file"\n    },\n    "enabled": true,\n    "authentication_realm": {\n      "name": "pki1",\n      "type": "pki"\n    },\n    "lookup_realm": {\n      "name": "pki1",\n      "type": "pki"\n    },\n    "authentication_type": "realm"\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Get application privileges',
      description:
        'To use this API, you must have one of the following privileges:\n\n* The `read_security` cluster privilege (or a greater privilege such as `manage_security` or `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      externalDocs: {
        description: 'About Elasticsearch privileges',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/security-privileges',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-get-privileges.html',
      },
      operationId: 'security-get-privileges-2',
      responses: { '200': SecurityGetPrivileges200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Delete application privileges',
      description:
        'To use this API, you must have one of the following privileges:\n\n* The `manage_security` cluster privilege (or a greater privilege such as `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'About Elasticsearch privileges',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/security-privileges',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-delete-privilege.html',
      },
      operationId: 'security-delete-privileges',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(
                    Schema.String,
                    Schema.Record(Schema.String, SecurityDeletePrivilegesFoundStatusSchema),
                  ),
                ),
              ),
              examples: {
                SecurityDeletePrivilegesResponseExample1: {
                  description:
                    'A successful response from `DELETE /_security/privilege/myapp/read`. If the privilege is successfully deleted, `found` is set to `true`.\n',
                  value: '{\n  "myapp": {\n    "read": {\n      "found" : true\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/role/:name',
    describeRoute({
      tags: ['security'],
      summary: 'Get roles',
      description:
        'Get roles in the native realm.\nThe role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe get roles API cannot retrieve roles that are defined in roles files.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      operationId: 'security-get-role',
      responses: { '200': SecurityGetRole200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create or update roles',
      description:
        'The role management APIs are generally the preferred way to manage roles in the native realm, rather than using file-based role management.\nThe create or update roles API cannot update roles that are defined in roles files.\nFile-based role management is not available in Elastic Serverless.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'More about defining roles',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/defining-roles',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-put-role.html',
      },
      operationId: 'security-put-role',
      responses: { '200': SecurityPutRole200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create or update roles',
      description:
        'The role management APIs are generally the preferred way to manage roles in the native realm, rather than using file-based role management.\nThe create or update roles API cannot update roles that are defined in roles files.\nFile-based role management is not available in Elastic Serverless.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'More about defining roles',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/defining-roles',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-put-role.html',
      },
      operationId: 'security-put-role-1',
      responses: { '200': SecurityPutRole200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Delete roles',
      description:
        'Delete roles in the native realm.\nThe role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe delete roles API cannot remove roles that are defined in roles files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      operationId: 'security-delete-role',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    found: Schema.Boolean.annotate({
                      description:
                        'If the role is successfully deleted, `found` is `true`.\nOtherwise, `found` is `false`.',
                    }),
                  }),
                ),
              ),
              examples: {
                SecurityDeleteRoleResponseExample1: {
                  description:
                    'A successful response from `DELETE /_security/role/my_admin_role`. If the role is successfully deleted, `found` is set to `true`.\n',
                  value: '{\n  "found" : true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/role_mapping/:name',
    describeRoute({
      tags: ['security'],
      summary: 'Get role mappings',
      description:
        'Role mappings define which roles are assigned to each user.\nThe role mapping APIs are generally the preferred way to manage role mappings rather than using role mapping files.\nThe get role mappings API cannot retrieve role mappings that are defined in role mapping files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'About mapping users to roles',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/mapping-users-groups-to-roles',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-get-role-mapping.html',
      },
      operationId: 'security-get-role-mapping',
      responses: { '200': SecurityGetRoleMapping200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create or update role mappings',
      description:
        'Role mappings define which roles are assigned to each user.\nEach mapping has rules that identify users and a list of roles that are granted to those users.\nThe role mapping APIs are generally the preferred way to manage role mappings rather than using role mapping files. The create or update role mappings API cannot update role mappings that are defined in role mapping files.\n\nNOTE: This API does not create roles. Rather, it maps users to existing roles.\nRoles can be created by using the create or update roles API or roles files.\n\n**Role templates**\n\nThe most common use for role mappings is to create a mapping from a known value on the user to a fixed role name.\nFor example, all users in the `cn=admin,dc=example,dc=com` LDAP group should be given the superuser role in Elasticsearch.\nThe `roles` field is used for this purpose.\n\nFor more complex needs, it is possible to use Mustache templates to dynamically determine the names of the roles that should be granted to the user.\nThe `role_templates` field is used for this purpose.\n\nNOTE: To use role templates successfully, the relevant scripting feature must be enabled.\nOtherwise, all attempts to create a role mapping with role templates fail.\n\nAll of the user fields that are available in the role mapping rules are also available in the role templates.\nThus it is possible to assign a user to a role that reflects their username, their groups, or the name of the realm to which they authenticated.\n\nBy default a template is evaluated to produce a single string that is the name of the role which should be assigned to the user.\nIf the format of the template is set to "json" then the template is expected to produce a JSON string or an array of JSON strings for the role names.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'About mapping users to roles',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/mapping-users-groups-to-roles',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-put-role-mapping.html',
      },
      operationId: 'security-put-role-mapping',
      responses: { '200': SecurityPutRoleMapping200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create or update role mappings',
      description:
        'Role mappings define which roles are assigned to each user.\nEach mapping has rules that identify users and a list of roles that are granted to those users.\nThe role mapping APIs are generally the preferred way to manage role mappings rather than using role mapping files. The create or update role mappings API cannot update role mappings that are defined in role mapping files.\n\nNOTE: This API does not create roles. Rather, it maps users to existing roles.\nRoles can be created by using the create or update roles API or roles files.\n\n**Role templates**\n\nThe most common use for role mappings is to create a mapping from a known value on the user to a fixed role name.\nFor example, all users in the `cn=admin,dc=example,dc=com` LDAP group should be given the superuser role in Elasticsearch.\nThe `roles` field is used for this purpose.\n\nFor more complex needs, it is possible to use Mustache templates to dynamically determine the names of the roles that should be granted to the user.\nThe `role_templates` field is used for this purpose.\n\nNOTE: To use role templates successfully, the relevant scripting feature must be enabled.\nOtherwise, all attempts to create a role mapping with role templates fail.\n\nAll of the user fields that are available in the role mapping rules are also available in the role templates.\nThus it is possible to assign a user to a role that reflects their username, their groups, or the name of the realm to which they authenticated.\n\nBy default a template is evaluated to produce a single string that is the name of the role which should be assigned to the user.\nIf the format of the template is set to "json" then the template is expected to produce a JSON string or an array of JSON strings for the role names.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'About mapping users to roles',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/mapping-users-groups-to-roles',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-put-role-mapping.html',
      },
      operationId: 'security-put-role-mapping-1',
      responses: { '200': SecurityPutRoleMapping200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Delete role mappings',
      description:
        'Role mappings define which roles are assigned to each user.\nThe role mapping APIs are generally the preferred way to manage role mappings rather than using role mapping files.\nThe delete role mappings API cannot remove role mappings that are defined in role mapping files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'About mapping users to roles',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/mapping-users-groups-to-roles',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-delete-role-mapping.html',
      },
      operationId: 'security-delete-role-mapping',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    found: Schema.Boolean.annotate({
                      description:
                        'If the mapping is successfully deleted, `found` is `true`.\nOtherwise, `found` is `false`.',
                    }),
                  }),
                ),
              ),
              examples: {
                SecurityDeleteRoleMappingResponseExample1: {
                  description:
                    'A successful response from `DELETE /_security/role_mapping/mapping1`. If the mapping is successfully deleted, `found` is `true`.\n',
                  value: '{\n  "found" : true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/user/:username',
    describeRoute({
      tags: ['security'],
      summary: 'Get users',
      description:
        'Get information about users in the native realm and built-in users.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      operationId: 'security-get-user',
      responses: { '200': SecurityGetUser200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create or update users',
      description:
        "Add and update users in the native realm.\nA password is required for adding a new user but is optional when updating an existing user.\nTo change a user's password without updating any other fields, use the change password API.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n",
      operationId: 'security-put-user',
      responses: { '200': SecurityPutUser200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('true'))),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create or update users',
      description:
        "Add and update users in the native realm.\nA password is required for adding a new user but is optional when updating an existing user.\nTo change a user's password without updating any other fields, use the change password API.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n",
      operationId: 'security-put-user-1',
      responses: { '200': SecurityPutUser200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('true'))),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Delete users',
      description:
        'Delete users from the native realm.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      operationId: 'security-delete-user',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    found: Schema.Boolean.annotate({
                      description:
                        'If the user is successfully deleted, the request returns `{"found": true}`.\nOtherwise, `found` is set to `false`.',
                    }),
                  }),
                ),
              ),
              examples: {
                SecurityDeleteUserResponseExample1: {
                  description: 'A successful response from `DELETE /_security/user/jacknich`.\n',
                  value: '{\n  "found" : true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/service/:namespace/:service',
    describeRoute({
      tags: ['security'],
      summary: 'Get service accounts',
      description:
        'Get a list of service accounts that match the provided path parameters.\nBuilt-in service accounts ship with Elasticsearch in the `elastic` namespace; user-managed service accounts are created with the put user-managed service account API.\n\nNOTE: When `type` is omitted, a request without a namespace reports built-in accounts only, which preserves the response of a whole-cluster listing.\nA request scoped to a namespace reports both kinds, so an account you created is found without naming its kind.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
      externalDocs: {
        description: 'More about service accounts',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/service-accounts',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-get-service-accounts.html',
      },
      operationId: 'security-get-service-accounts',
      responses: { '200': SecurityGetServiceAccounts200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create user-managed service accounts',
      description:
        'Create a service account in a namespace of your own, or replace one that already exists.\nA replacement is not a partial update: every write applies the defaults, so an account that was disabled and is then written again without `enabled` comes back enabled.\n\nCreating an account whose name still has leftover service tokens is rejected.\nDelete those tokens first.\n\nNOTE: The `elastic` namespace is reserved for the built-in service accounts that ship with Elasticsearch.\nThe `manage_service_account` privilege does not authorize this API.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'More about service accounts',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/service-accounts',
      },
      operationId: 'security-put-user-managed-service-account',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    created: Schema.Boolean.annotate({
                      description:
                        'A successful call returns a JSON structure that shows whether the service account has been created or updated.\nWhen an existing service account is replaced, `created` is set to `false`.',
                    }),
                  }),
                ),
              ),
              examples: {
                PutUserManagedServiceAccountResponseExample1: {
                  description:
                    'A successful response from `PUT /_security/service/my-namespace/my-service`.\n',
                  value: '{\n  "created": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('wait_for')),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Delete user-managed service accounts',
      description:
        'Delete a service account from a namespace of your own.\n\nDeleting an account that still has service tokens is rejected unless `force` is `true`.\nA forced delete leaves the tokens behind: they cannot authenticate while no account of that name exists, and recreating the account is rejected until they are deleted.\n\nNOTE: The `elastic` namespace is reserved for the built-in service accounts that ship with Elasticsearch.\nA name that no user-managed service account could have is rejected rather than reported as not found.\nThe `manage_service_account` privilege does not authorize this API.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'More about service accounts',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/service-accounts',
      },
      operationId: 'security-delete-user-managed-service-account',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    found: Schema.Boolean.annotate({
                      description:
                        'If the service account is successfully deleted, the request returns `{"found": true}`.\nOtherwise, the response will have status code 404 and `found` is set to `false`.',
                    }),
                  }),
                ),
              ),
              examples: {
                DeleteUserManagedServiceAccountResponseExample1: {
                  description:
                    'A successful response from `DELETE /_security/service/my-namespace/my-service`.\n',
                  value: '{\n  "found": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: TypesNamespaceSchema, service: TypesServiceSchema }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Disable users',
      description:
        "Disable users in the native realm.\nBy default, when you create users, they are enabled.\nYou can use this API to revoke a user's access to Elasticsearch.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n",
      operationId: 'security-disable-user',
      responses: { '200': SecurityDisableUser200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username/_disable',
    describeRoute({
      tags: ['security'],
      summary: 'Disable users',
      description:
        "Disable users in the native realm.\nBy default, when you create users, they are enabled.\nYou can use this API to revoke a user's access to Elasticsearch.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n",
      operationId: 'security-disable-user-1',
      responses: { '200': SecurityDisableUser200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/profile/:uid/_disable',
    describeRoute({
      tags: ['security'],
      summary: 'Disable a user profile',
      description:
        "Disable user profiles so that they are not visible in user profile searches.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nWhen you activate a user profile, its automatically enabled and visible in user profile searches. You can use the disable user profile API to disable a user profile so it’s not visible in these searches.\nTo re-enable a disabled user profile, use the enable user profile API .\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
      operationId: 'security-disable-user-profile',
      responses: { '200': SecurityDisableUserProfile200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Disable a user profile',
      description:
        "Disable user profiles so that they are not visible in user profile searches.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nWhen you activate a user profile, its automatically enabled and visible in user profile searches. You can use the disable user profile API to disable a user profile so it’s not visible in these searches.\nTo re-enable a disabled user profile, use the enable user profile API .\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
      operationId: 'security-disable-user-profile-1',
      responses: { '200': SecurityDisableUserProfile200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Enable users',
      description:
        'Enable users in the native realm.\nBy default, when you create users, they are enabled.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      operationId: 'security-enable-user',
      responses: { '200': SecurityEnableUser200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/user/:username/_enable',
    describeRoute({
      tags: ['security'],
      summary: 'Enable users',
      description:
        'Enable users in the native realm.\nBy default, when you create users, they are enabled.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      operationId: 'security-enable-user-1',
      responses: { '200': SecurityEnableUser200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: TypesUsernameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/profile/:uid/_enable',
    describeRoute({
      tags: ['security'],
      summary: 'Enable a user profile',
      description:
        "Enable user profiles to make them visible in user profile searches.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nWhen you activate a user profile, it's automatically enabled and visible in user profile searches.\nIf you later disable the user profile, you can use the enable user profile API to make the profile visible in these searches again.\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
      operationId: 'security-enable-user-profile',
      responses: { '200': SecurityEnableUserProfile200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Enable a user profile',
      description:
        "Enable user profiles to make them visible in user profile searches.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nWhen you activate a user profile, it's automatically enabled and visible in user profile searches.\nIf you later disable the user profile, you can use the enable user profile API to make the profile visible in these searches again.\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
      operationId: 'security-enable-user-profile-1',
      responses: { '200': SecurityEnableUserProfile200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/enroll/kibana',
    describeRoute({
      tags: ['security'],
      summary: 'Enroll Kibana',
      description:
        'Enable a Kibana instance to configure itself for communication with a secured Elasticsearch cluster.\n\nNOTE: This API is currently intended for internal use only by Kibana.\nKibana uses this API internally to configure itself for communications with an Elasticsearch cluster that already has security features enabled.',
      operationId: 'security-enroll-kibana',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    token: SecurityEnrollKibanaTokenSchema,
                    http_ca: Schema.String.annotate({
                      description:
                        'The CA certificate used to sign the node certificates that Elasticsearch uses for TLS on the HTTP layer.\nThe certificate is returned as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
                    }),
                  }),
                ),
              ),
              examples: {
                EnrollKibanaResponseExample1: {
                  description: 'A successful response from `GET /_security/enroll/kibana`.',
                  value:
                    '{\n  "token" : {\n    "name" : "enroll-process-token-1629123923000", \n    "value": "AAEAAWVsYXN0aWM...vZmxlZXQtc2VydmVyL3Rva2VuMTo3TFdaSDZ" \n  },\n  "http_ca" : "MIIJlAIBAzVoGCSqGSIb3...vsDfsA3UZBAjEPfhubpQysAICAA=", \n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/enroll/node',
    describeRoute({
      tags: ['security'],
      summary: 'Enroll a node',
      description:
        'Enroll a new node to allow it to join an existing cluster with security features enabled.\n\nThe response contains all the necessary information for the joining node to bootstrap discovery and security related settings so that it can successfully join the cluster.\nThe response contains key and certificate material that allows the caller to generate valid signed certificates for the HTTP layer of all nodes in the cluster.',
      operationId: 'security-enroll-node',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    http_ca_key: Schema.String.annotate({
                      description:
                        'The CA private key that can be used by the new node in order to sign its certificate for the HTTP layer, as a Base64 encoded string of the ASN.1 DER encoding of the key.',
                    }),
                    http_ca_cert: Schema.String.annotate({
                      description:
                        'The CA certificate that can be used by the new node in order to sign its certificate for the HTTP layer, as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
                    }),
                    transport_ca_cert: Schema.String.annotate({
                      description:
                        'The CA certificate that is used to sign the TLS certificate for the transport layer, as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
                    }),
                    transport_key: Schema.String.annotate({
                      description:
                        'The private key that the node can use for TLS for its transport layer, as a Base64 encoded string of the ASN.1 DER encoding of the key.',
                    }),
                    transport_cert: Schema.String.annotate({
                      description:
                        'The certificate that the node can use for TLS for its transport layer, as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
                    }),
                    nodes_addresses: Schema.Array(Schema.String).annotate({
                      description:
                        'A list of transport addresses in the form of `host:port` for the nodes that are already members of the cluster.',
                    }),
                  }),
                ),
              ),
              examples: {
                EnrollNodeResponseExample1: {
                  description: 'A successful response from `PGET /security/enroll/node`.',
                  value:
                    '{\n  "http_ca_key" : "MIIJlAIBAzCCCVoGCSqGSIb3DQEHAaCCCUsEgglHMIIJQzCCA98GCSqGSIb3DQ....vsDfsA3UZBAjEPfhubpQysAICCAA=", \n  "http_ca_cert" : "MIIJlAIBAzCCCVoGCSqGSIb3DQEHAaCCCUsEgglHMIIJQzCCA98GCSqGSIb3DQ....vsDfsA3UZBAjEPfhubpQysAICCAA=", \n  "transport_ca_cert" : "MIIJlAIBAzCCCVoGCSqGSIb3DQEHAaCCCUsEgglHMIIJQzCCA98GCSqG....vsDfsA3UZBAjEPfhubpQysAICCAA=", \n  "transport_key" : "MIIEJgIBAzCCA98GCSqGSIb3DQEHAaCCA9AEggPMMIIDyDCCA8QGCSqGSIb3....YuEiOXvqZ6jxuVSQ0CAwGGoA==", \n  "transport_cert" : "MIIEJgIBAzCCA98GCSqGSIb3DQEHAaCCA9AEggPMMIIDyDCCA8QGCSqGSIb3....YuEiOXvqZ6jxuVSQ0CAwGGoA==", \n  "nodes_addresses" : [                          \n    "192.168.1.2:9300"\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/privilege/_builtin',
    describeRoute({
      tags: ['security'],
      summary: 'Get builtin privileges',
      description:
        'Get the list of cluster privileges and index privileges that are available in this version of Elasticsearch.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'About Elasticsearch privileges',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/security-privileges',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-get-builtin-privileges.html',
      },
      operationId: 'security-get-builtin-privileges',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cluster: Schema.Array(SecurityTypesClusterPrivilegeSchema).annotate({
                      description:
                        'The list of cluster privileges that are understood by this version of Elasticsearch.',
                    }),
                    index: Schema.Array(TypesIndexNameSchema).annotate({
                      description:
                        'The list of index privileges that are understood by this version of Elasticsearch.',
                    }),
                    remote_cluster: Schema.Array(
                      SecurityTypesRemoteClusterPrivilegeSchema,
                    ).annotate({
                      description:
                        'The list of remote_cluster privileges that are understood by this version of Elasticsearch.',
                    }),
                  }),
                ),
              ),
              examples: {
                SecurityGetBuiltinPrivilegesResponseExample1: {
                  description: 'A successful response from `GET /_security/privilege/_builtin`.',
                  value:
                    '{\n  "cluster" : [\n    "all",\n    "cancel_task",\n    "create_snapshot",\n    "cross_cluster_replication",\n    "cross_cluster_search",\n    "delegate_pki",\n    "grant_api_key",\n    "manage",\n    "manage_api_key",\n    "manage_autoscaling",\n    "manage_behavioral_analytics",\n    "manage_ccr",\n    "manage_connector",\n    "manage_data_frame_transforms",\n    "manage_data_stream_global_retention",\n    "manage_enrich",\n    "manage_ilm",\n    "manage_index_templates",\n    "manage_inference",\n    "manage_ingest_pipelines",\n    "manage_logstash_pipelines",\n    "manage_ml",\n    "manage_oidc",\n    "manage_own_api_key",\n    "manage_pipeline",\n    "manage_rollup",\n    "manage_saml",\n    "manage_search_application",\n    "manage_search_query_rules",\n    "manage_search_synonyms",\n    "manage_security",\n    "manage_service_account",\n    "manage_slm",\n    "manage_token",\n    "manage_transform",\n    "manage_user_profile",\n    "manage_watcher",\n    "monitor",\n    "monitor_connector",\n    "monitor_data_frame_transforms",\n    "monitor_data_stream_global_retention",\n    "monitor_enrich",\n    "monitor_inference",\n    "monitor_ml",\n    "monitor_rollup",\n    "monitor_snapshot",\n    "monitor_stats",\n    "monitor_text_structure",\n    "monitor_transform",\n    "monitor_watcher",\n    "none",\n    "post_behavioral_analytics_event",\n    "read_ccr",\n    "read_connector_secrets",\n    "read_fleet_secrets",\n    "read_ilm",\n    "read_pipeline",\n    "read_security",\n    "read_slm",\n    "transport_client",\n    "write_connector_secrets",\n    "write_fleet_secrets"\n  ],\n  "index" : [\n    "all",\n    "auto_configure",\n    "create",\n    "create_doc",\n    "create_index",\n    "cross_cluster_replication",\n    "cross_cluster_replication_internal",\n    "delete",\n    "delete_index",\n    "index",\n    "maintenance",\n    "manage",\n    "manage_data_stream_lifecycle",\n    "manage_follow_index",\n    "manage_ilm",\n    "manage_leader_index",\n    "monitor",\n    "none",\n    "read",\n    "read_cross_cluster",\n    "view_index_metadata",\n    "write"\n  ],\n  "remote_cluster" : [\n    "monitor_enrich",\n    "monitor_stats"\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/privilege',
    describeRoute({
      tags: ['security'],
      summary: 'Get application privileges',
      description:
        'To use this API, you must have one of the following privileges:\n\n* The `read_security` cluster privilege (or a greater privilege such as `manage_security` or `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      externalDocs: {
        description: 'About Elasticsearch privileges',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/security-privileges',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-get-privileges.html',
      },
      operationId: 'security-get-privileges',
      responses: { '200': SecurityGetPrivileges200Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_security/privilege',
    describeRoute({
      tags: ['security'],
      summary: 'Create or update application privileges',
      description:
        'To use this API, you must have one of the following privileges:\n\n* The `manage_security` cluster privilege (or a greater privilege such as `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\nApplication names are formed from a prefix, with an optional suffix that conform to the following rules:\n\n* The prefix must begin with a lowercase ASCII letter.\n* The prefix must contain only ASCII letters or digits.\n* The prefix must be at least 3 characters long.\n* If the suffix exists, it must begin with either a dash `-` or `_`.\n* The suffix cannot contain any of the following characters: `\\`, `/`, `*`, `?`, `"`, `<`, `>`, `|`, `,`, `*`.\n* No part of the name can contain whitespace.\n\nPrivilege names must begin with a lowercase ASCII letter and must contain only ASCII letters and digits along with the characters `_`, `-`, and `.`.\n\nAction names can contain any number of printable ASCII characters and must contain at least one of the following characters: `/`, `*`, `:`.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'About Elasticsearch privileges',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/security-privileges',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-put-privileges.html',
      },
      operationId: 'security-put-privileges',
      responses: { '200': SecurityPutPrivileges200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create or update application privileges',
      description:
        'To use this API, you must have one of the following privileges:\n\n* The `manage_security` cluster privilege (or a greater privilege such as `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\nApplication names are formed from a prefix, with an optional suffix that conform to the following rules:\n\n* The prefix must begin with a lowercase ASCII letter.\n* The prefix must contain only ASCII letters or digits.\n* The prefix must be at least 3 characters long.\n* If the suffix exists, it must begin with either a dash `-` or `_`.\n* The suffix cannot contain any of the following characters: `\\`, `/`, `*`, `?`, `"`, `<`, `>`, `|`, `,`, `*`.\n* No part of the name can contain whitespace.\n\nPrivilege names must begin with a lowercase ASCII letter and must contain only ASCII letters and digits along with the characters `_`, `-`, and `.`.\n\nAction names can contain any number of printable ASCII characters and must contain at least one of the following characters: `/`, `*`, `:`.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'About Elasticsearch privileges',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/security-privileges',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-put-privileges.html',
      },
      operationId: 'security-put-privileges-1',
      responses: { '200': SecurityPutPrivileges200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(TypesRefreshSchema) })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Get application privileges',
      description:
        'To use this API, you must have one of the following privileges:\n\n* The `read_security` cluster privilege (or a greater privilege such as `manage_security` or `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      externalDocs: {
        description: 'About Elasticsearch privileges',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/security-privileges',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-get-privileges.html',
      },
      operationId: 'security-get-privileges-1',
      responses: { '200': SecurityGetPrivileges200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ application: TypesNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/role_mapping',
    describeRoute({
      tags: ['security'],
      summary: 'Get role mappings',
      description:
        'Role mappings define which roles are assigned to each user.\nThe role mapping APIs are generally the preferred way to manage role mappings rather than using role mapping files.\nThe get role mappings API cannot retrieve role mappings that are defined in role mapping files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      externalDocs: {
        description: 'About mapping users to roles',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/mapping-users-groups-to-roles',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-get-role-mapping.html',
      },
      operationId: 'security-get-role-mapping-1',
      responses: { '200': SecurityGetRoleMapping200Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/service/:namespace',
    describeRoute({
      tags: ['security'],
      summary: 'Get service accounts',
      description:
        'Get a list of service accounts that match the provided path parameters.\nBuilt-in service accounts ship with Elasticsearch in the `elastic` namespace; user-managed service accounts are created with the put user-managed service account API.\n\nNOTE: When `type` is omitted, a request without a namespace reports built-in accounts only, which preserves the response of a whole-cluster listing.\nA request scoped to a namespace reports both kinds, so an account you created is found without naming its kind.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
      externalDocs: {
        description: 'More about service accounts',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/service-accounts',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-get-service-accounts.html',
      },
      operationId: 'security-get-service-accounts-1',
      responses: { '200': SecurityGetServiceAccounts200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: TypesNamespaceSchema })),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Get service accounts',
      description:
        'Get a list of service accounts that match the provided path parameters.\nBuilt-in service accounts ship with Elasticsearch in the `elastic` namespace; user-managed service accounts are created with the put user-managed service account API.\n\nNOTE: When `type` is omitted, a request without a namespace reports built-in accounts only, which preserves the response of a whole-cluster listing.\nA request scoped to a namespace reports both kinds, so an account you created is found without naming its kind.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
      externalDocs: {
        description: 'More about service accounts',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/service-accounts',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-get-service-accounts.html',
      },
      operationId: 'security-get-service-accounts-2',
      responses: { '200': SecurityGetServiceAccounts200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Get service account credentials',
      description:
        'To use this API, you must have at least the `read_security` cluster privilege (or a greater privilege such as `manage_service_account` or `manage_security`).\n\nThe response includes service account tokens that were created with the create service account tokens API as well as file-backed tokens from all nodes of the cluster.\n\nNOTE: For tokens backed by the `service_tokens` file, the API collects them from all nodes of the cluster.\nTokens with the same name from different nodes are assumed to be the same token and are only counted once towards the total number of service tokens.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      externalDocs: {
        description: 'More about service accounts',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/service-accounts',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-get-service-credentials.html',
      },
      operationId: 'security-get-service-credentials',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    service_account: Schema.String,
                    count: Schema.Number,
                    tokens: Schema.Record(Schema.String, TypesMetadataSchema),
                    nodes_credentials: SecurityGetServiceCredentialsNodesCredentialsSchema.annotate(
                      {
                        description:
                          'Service account credentials collected from all nodes of the cluster.',
                      },
                    ),
                  }),
                ),
              ),
              examples: {
                GetServiceCredentialsResponseExample1: {
                  description:
                    'A successful response from `GET /_security/service/elastic/fleet-server/credential`. The response contains all credentials for the `elastic/fleet-server` service account.\n',
                  value:
                    '{\n  "service_account": "elastic/fleet-server",\n  "count": 3,\n  "tokens": {\n    "token1": {},        \n    "token42": {}        \n  },\n  "nodes_credentials": { \n    "_nodes": {          \n      "total": 3,\n      "successful": 3,\n      "failed": 0\n    },\n    "file_tokens": {      \n      "my-token": {\n        "nodes": [ "node0", "node1" ] \n      }\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: TypesNamespaceSchema, service: TypesNameSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/settings',
    describeRoute({
      tags: ['security'],
      summary: 'Get security index settings',
      description:
        'Get the user-configurable settings for the security internal index (`.security` and associated indices).\nOnly a subset of the index settings — those that are user-configurable—will be shown.\nThis includes:\n\n* `index.auto_expand_replicas`\n* `index.number_of_replicas`\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      operationId: 'security-get-settings',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    security: SecurityTypesSecuritySettingsSchema.annotate({
                      description:
                        'Settings for the index used for most security configuration, including native realm users and roles configured with the API.',
                    }),
                    'security-profile': SecurityTypesSecuritySettingsSchema.annotate({
                      description: 'Settings for the index used to store profile information.',
                    }),
                    'security-tokens': SecurityTypesSecuritySettingsSchema.annotate({
                      description: 'Settings for the index used to store tokens.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Update security index settings',
      description:
        'Update the user-configurable settings for the security internal index (`.security` and associated indices). Only a subset of settings are allowed to be modified. This includes `index.auto_expand_replicas` and `index.number_of_replicas`.\n\nNOTE: If `index.auto_expand_replicas` is set, `index.number_of_replicas` will be ignored during updates.\n\nIf a specific index is not in use on the system and settings are provided for it, the request will be rejected.\nThis API does not yet support configuring the settings for indices before they are in use.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
      operationId: 'security-update-settings',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ acknowledged: Schema.Boolean })),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    validator(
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
  .get(
    '/_security/stats',
    describeRoute({
      tags: ['security'],
      summary: 'Get security stats',
      description:
        'Gather security usage statistics from all node(s) within the cluster.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'security-get-stats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    nodes: Schema.Record(
                      Schema.String,
                      SecurityTypesNodeSecurityStatsSchema,
                    ).annotate({
                      description: 'A map of node IDs to security statistics for that node.',
                    }),
                  }),
                ),
              ),
              examples: {
                SecurityStatsExample1: {
                  description: 'A successful response from `GET /_security/stats`.',
                  value:
                    '{\n  "nodes": {\n    "CLeCBfYETO2mQ1R2Il5-SA": {\n      "roles": {\n        "dls": {\n          "bit_set_cache": {\n            "count": 1,\n            "memory": "16b",\n            "memory_in_bytes": 16,\n            "hits": 212,\n            "misses": 1,\n            "evictions": 0,\n            "hits_time_in_millis": 5,\n            "misses_time_in_millis": 0\n          }\n        }\n      }\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_security/oauth2/token',
    describeRoute({
      tags: ['security'],
      summary: 'Get a token',
      description:
        'Create a bearer token for access without requiring basic authentication.\nThe tokens are created by the Elasticsearch Token Service, which is automatically enabled when you configure TLS on the HTTP interface.\nAlternatively, you can explicitly enable the `xpack.security.authc.token.enabled` setting.\nWhen you are running in production mode, a bootstrap check prevents you from enabling the token service unless you also enable TLS on the HTTP interface.\n\nThe get token API takes the same parameters as a typical OAuth 2.0 token API except for the use of a JSON request body.\n\nA successful get token API call returns a JSON structure that contains the access token, the amount of time (seconds) that the token expires in, the type, and the scope if available.\n\nThe tokens returned by the get token API have a finite period of time for which they are valid and after that time period, they can no longer be used.\nThat time period is defined by the `xpack.security.authc.token.timeout` setting.\nIf you want to invalidate a token immediately, you can do so by using the invalidate token API.\n\n## Required authorization\n\n* Cluster privileges: `manage_token`\n',
      externalDocs: {
        description: 'More about setting up https',
        url: 'https://www.elastic.co/docs/deploy-manage/security/set-up-basic-security-plus-https#encrypt-http-communication',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-get-token.html',
      },
      operationId: 'security-get-token',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    access_token: Schema.String,
                    expires_in: Schema.Number,
                    scope: Schema.optionalKey(Schema.String),
                    type: Schema.String,
                    refresh_token: Schema.optionalKey(Schema.String),
                    kerberos_authentication_response_token: Schema.optionalKey(Schema.String),
                    authentication: SecurityGetTokenAuthenticatedUserSchema,
                  }),
                ),
              ),
              examples: {
                GetUserAccessTokenResponseExample1: {
                  summary: 'A client_credentials grant type example',
                  description: 'A successful response from `POST /_security/oauth2/token`.',
                  value:
                    '{\n  "access_token" : "dGhpcyBpcyBub3QgYSByZWFsIHRva2VuIGJ1dCBpdCBpcyBvbmx5IHRlc3QgZGF0YS4gZG8gbm90IHRyeSB0byByZWFkIHRva2VuIQ==",\n  "type" : "Bearer",\n  "expires_in" : 1200,\n  "authentication" : {\n    "username" : "test_admin",\n    "roles" : [\n      "superuser"\n    ],\n    "full_name" : null,\n    "email" : null,\n    "metadata" : { },\n    "enabled" : true,\n    "authentication_realm" : {\n      "name" : "file",\n      "type" : "file"\n    },\n    "lookup_realm" : {\n      "name" : "file",\n      "type" : "file"\n    },\n    "authentication_type" : "realm"\n  }\n}',
                },
                GetUserAccessTokenResponseExample2: {
                  summary: 'A password grant type example',
                  description: 'A successful response from `POST /_security/oauth2/token`.',
                  value:
                    '{\n  "access_token" : "dGhpcyBpcyBub3QgYSByZWFsIHRva2VuIGJ1dCBpdCBpcyBvbmx5IHRlc3QgZGF0YS4gZG8gbm90IHRyeSB0byByZWFkIHRva2VuIQ==",\n  "type" : "Bearer",\n  "expires_in" : 1200,\n  "authentication" : {\n    "username" : "test_admin",\n    "roles" : [\n      "superuser"\n    ],\n    "full_name" : null,\n    "email" : null,\n    "metadata" : { },\n    "enabled" : true,\n    "authentication_realm" : {\n      "name" : "file",\n      "type" : "file"\n    },\n    "lookup_realm" : {\n      "name" : "file",\n      "type" : "file"\n    },\n    "authentication_type" : "realm"\n  }\n}',
                },
                GetUserAccessTokenResponseExample3: {
                  summary: 'A _user_managed_service_account grant type example',
                  description:
                    'A successful response from `POST /_security/oauth2/token` for the `_user_managed_service_account` grant type. No `refresh_token` is returned for this grant type; obtain a new access token by exchanging the service account token again.\n',
                  value:
                    '{\n  "access_token" : "dGhpcyBpcyBub3QgYSByZWFsIHRva2VuIGJ1dCBpdCBpcyBvbmx5IHRlc3QgZGF0YS4gZG8gbm90IHRyeSB0byByZWFkIHRva2VuIQ==",\n  "type" : "Bearer",\n  "expires_in" : 1200,\n  "authentication" : {\n    "username" : "apps/oauth2_worker",\n    "roles" : [\n      "umsa_oauth2_monitor"\n    ],\n    "full_name" : "User-managed service account - apps/oauth2_worker",\n    "email" : null,\n    "metadata" : {\n      "_user_managed_service_account" : true\n    },\n    "enabled" : true,\n    "authentication_realm" : {\n      "name" : "_service_account",\n      "type" : "_service_account"\n    },\n    "lookup_realm" : {\n      "name" : "_service_account",\n      "type" : "_service_account"\n    },\n    "authentication_type" : "token"\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Invalidate a token',
      description:
        'The access tokens returned by the get token API have a finite period of time for which they are valid.\nAfter that time period, they can no longer be used.\nThe time period is defined by the `xpack.security.authc.token.timeout` setting.\n\nThe refresh tokens returned by the get token API are only valid for 24 hours.\nThey can also be used exactly once.\nIf you want to invalidate one or more access or refresh tokens immediately, use this invalidate token API.\n\nNOTE: While all parameters are optional, at least one of them is required.\nMore specifically, either one of `token` or `refresh_token` parameters is required.\nIf none of these two are specified, then `realm_name` and/or `username` need to be specified.',
      operationId: 'security-invalidate-token',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error_count: Schema.Number.annotate({
                      description:
                        'The number of errors that were encountered when invalidating the tokens.',
                    }),
                    error_details: Schema.optionalKey(
                      Schema.Array(TypesErrorCauseSchema).annotate({
                        description:
                          'Details about the errors.\nThis field is not present in the response when `error_count` is `0`.',
                      }),
                    ),
                    invalidated_tokens: Schema.Number.annotate({
                      description:
                        'The number of the tokens that were invalidated as part of this request.',
                    }),
                    previously_invalidated_tokens: Schema.Number.annotate({
                      description: 'The number of tokens that were already invalidated.',
                    }),
                  }),
                ),
              ),
              examples: {
                SecurityInvalidateTokenResponseExample1: {
                  description:
                    'A partially successful response from `DELETE /_security/oauth2/token`. The response includes the number of the tokens that were invalidated, the number of errors that were encountered when invalidating the tokens, and details about these errors.\n',
                  value:
                    '{\n  "invalidated_tokens":9, \n  "previously_invalidated_tokens":15, \n  "error_count":2, \n  "error_details":[ \n    {\n      "type":"exception",\n      "reason":"Elasticsearch exception [type=exception, reason=foo]",\n      "caused_by":{\n        "type":"exception",\n        "reason":"Elasticsearch exception [type=illegal_argument_exception, reason=bar]"\n      }\n    },\n    {\n      "type":"exception",\n      "reason":"Elasticsearch exception [type=exception, reason=boo]",\n      "caused_by":{\n        "type":"exception",\n        "reason":"Elasticsearch exception [type=illegal_argument_exception, reason=far]"\n      }\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Get users',
      description:
        'Get information about users in the native realm and built-in users.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      operationId: 'security-get-user-1',
      responses: { '200': SecurityGetUser200Response },
    }),
    validator(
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
  .get(
    '/_security/user/_privileges',
    describeRoute({
      tags: ['security'],
      summary: 'Get user privileges',
      description:
        'Get the security privileges for the logged in user.\nAll users can use this API, but only to determine their own privileges.\nTo check the privileges of other users, you must use the run as feature.\nTo check whether a user has a specific list of privileges, use the has privileges API.',
      operationId: 'security-get-user-privileges',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    applications: Schema.Array(SecurityTypesApplicationPrivilegesSchema),
                    cluster: Schema.Array(Schema.String),
                    remote_cluster: Schema.optionalKey(
                      Schema.Array(SecurityTypesRemoteClusterPrivilegesSchema),
                    ),
                    global: Schema.Array(SecurityTypesGlobalPrivilegeSchema),
                    indices: Schema.Array(SecurityTypesUserIndicesPrivilegesSchema),
                    remote_indices: Schema.optionalKey(
                      Schema.Array(SecurityTypesRemoteUserIndicesPrivilegesSchema),
                    ),
                    run_as: Schema.Array(Schema.String),
                  }),
                ),
              ),
              examples: {
                SecurityGetUserPrivilegesResponseExample1: {
                  description: 'A successful response from `GET /_security/user/_privileges`.',
                  value:
                    '{\n  "cluster" : [\n    "all"\n  ],\n  "global" : [ ],\n  "indices" : [\n    {\n      "names" : [\n        "*"\n      ],\n      "privileges" : [\n        "all"\n      ],\n      "allow_restricted_indices" : true\n    }\n  ],\n  "applications" : [\n    {\n      "application" : "*",\n      "privileges" : [\n        "*"\n      ],\n      "resources" : [\n        "*"\n      ]\n    }\n  ],\n  "run_as" : [\n    "*"\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/profile/:uid',
    describeRoute({
      tags: ['security'],
      summary: 'Get a user profile',
      description:
        "Get a user's profile using the unique profile ID.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n",
      operationId: 'security-get-user-profile',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    profiles: Schema.Array(SecurityTypesUserProfileWithMetadataSchema).annotate({
                      description:
                        'A successful call returns the JSON representation of the user profile and its internal versioning numbers.\nThe API returns an empty object if no profile document is found for the provided `uid`.\nThe content of the data field is not returned by default to avoid deserializing a potential large payload.',
                    }),
                    errors: Schema.optionalKey(SecurityGetUserProfileGetUserProfileErrorsSchema),
                  }),
                ),
              ),
              examples: {
                GetUserProfileResponseExample1: {
                  summary: 'Profile details for a UUID',
                  description:
                    'A successful response from `GET /_security/profile/u_79HkWkwmnBH5gqFKwoxggWPjEBOur1zLPXQPEl1VBW0_0`. By default, no content is returned in the `data` field.\n',
                  value:
                    '{\n  "profiles": [\n    {\n      "uid": "u_79HkWkwmnBH5gqFKwoxggWPjEBOur1zLPXQPEl1VBW0_0",\n      "enabled": true,\n      "last_synchronized": 1642650651037,\n      "user": {\n        "username": "jacknich",\n        "roles": [\n          "admin", "other_role1"\n        ],\n        "realm_name": "native",\n        "full_name": "Jack Nicholson",\n        "email": "jacknich@example.com"\n      },\n      "labels": {\n        "direction": "north"\n      },\n      "data": {}, \n      "_doc": {\n        "_primary_term": 88,\n        "_seq_no": 66\n      }\n    }\n  ]\n}',
                },
                GetUserProfileResponseExample2: {
                  summary: 'Profile details for a UUID and data key',
                  description:
                    'A successful response from `GET /_security/profile/u_79HkWkwmnBH5gqFKwoxggWPjEBOur1zLPXQPEl1VBW0_0?data=app1.key1`.\n',
                  value:
                    '{\n  "profiles": [\n    {\n      "uid": "u_79HkWkwmnBH5gqFKwoxggWPjEBOur1zLPXQPEl1VBW0_0",\n      "enabled": true,\n      "last_synchronized": 1642650651037,\n      "user": {\n        "username": "jacknich",\n        "roles": [\n          "admin", "other_role1"\n        ],\n        "realm_name": "native",\n        "full_name": "Jack Nicholson",\n        "email": "jacknich@example.com"\n      },\n      "labels": {\n        "direction": "north"\n      },\n      "data": {\n        "app1": {\n          "key1": "value1"\n        }\n      },\n      "_doc": {\n        "_primary_term": 88,\n        "_seq_no": 66\n      }\n    }\n  ]\n}',
                },
                GetUserProfileResponseExample3: {
                  summary: 'Profile details with errors',
                  description:
                    'A response that contains errors that occurred while retrieving user profiles.\n',
                  value:
                    '{\n  "profiles": [],\n  "errors": {\n    "count": 1,\n    "details": {\n      "u_FmxQt3gr1BBH5wpnz9HkouPj3Q710XkOgg1PWkwLPBW_5": {\n        "type": "resource_not_found_exception",\n        "reason": "profile document not found"\n      }\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Grant an API key',
      description:
        'Create an API key on behalf of another user.\nThis API is similar to the create API keys API, however it creates the API key for a user that is different than the user that runs the API.\nThe caller must have authentication credentials for the user on whose behalf the API key will be created.\nIt is not possible to use this API to create an API key without that user\'s credentials.\nThe supported user authentication credential types are:\n\n* username and password\n* Elasticsearch access tokens\n* JWTs\n* service account tokens of user-managed service accounts\n\nThe user, for whom the authentication credentials is provided, can optionally "run as" (impersonate) another user.\nIn this case, the API key will be created on behalf of the impersonated user.\nRun as is not supported with the `_user_managed_service_account` grant type.\n\nThis API is intended be used by applications that need to create and manage API keys for end users, but cannot guarantee that those users have permission to create API keys on their own behalf.\nThe API keys are created by the Elasticsearch API key service, which is automatically enabled.\n\nA successful grant API key API call returns a JSON structure that contains the API key, its unique id, and its name.\nIf applicable, it also returns expiration information for the API key in milliseconds.\n\nBy default, API keys never expire. You can specify expiration information when you create the API keys.\n\n## Required authorization\n\n* Cluster privileges: `grant_api_key`\n',
      operationId: 'security-grant-api-key',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    api_key: Schema.String,
                    id: TypesIdSchema,
                    name: TypesNameSchema,
                    expiration: Schema.optionalKey(TypesEpochTimeUnitMillisSchema),
                    encoded: Schema.String,
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Check user privileges',
      description:
        'Determine whether the specified user has a specified list of privileges.\nAll users can use this API, but only to determine their own privileges.\nTo check the privileges of other users, you must use the run as feature.',
      externalDocs: {
        description: 'About Elasticsearch privileges',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/security-privileges',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-has-privileges.html',
      },
      operationId: 'security-has-privileges',
      responses: { '200': SecurityHasPrivileges200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Check user privileges',
      description:
        'Determine whether the specified user has a specified list of privileges.\nAll users can use this API, but only to determine their own privileges.\nTo check the privileges of other users, you must use the run as feature.',
      externalDocs: {
        description: 'About Elasticsearch privileges',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/security-privileges',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-has-privileges.html',
      },
      operationId: 'security-has-privileges-1',
      responses: { '200': SecurityHasPrivileges200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Check user privileges',
      description:
        'Determine whether the specified user has a specified list of privileges.\nAll users can use this API, but only to determine their own privileges.\nTo check the privileges of other users, you must use the run as feature.',
      externalDocs: {
        description: 'About Elasticsearch privileges',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/security-privileges',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-has-privileges.html',
      },
      operationId: 'security-has-privileges-2',
      responses: { '200': SecurityHasPrivileges200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: TypesNameSchema }))),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Check user privileges',
      description:
        'Determine whether the specified user has a specified list of privileges.\nAll users can use this API, but only to determine their own privileges.\nTo check the privileges of other users, you must use the run as feature.',
      externalDocs: {
        description: 'About Elasticsearch privileges',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/security-privileges',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-has-privileges.html',
      },
      operationId: 'security-has-privileges-3',
      responses: { '200': SecurityHasPrivileges200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: TypesNameSchema }))),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Check user profile privileges',
      description:
        "Determine whether the users associated with the specified user profile IDs have all the requested privileges.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions. Individual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n",
      externalDocs: {
        description: 'Learn more about user profiles',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/user-profiles',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-has-privileges-user-profile.html',
      },
      operationId: 'security-has-privileges-user-profile',
      responses: { '200': SecurityHasPrivilegesUserProfile200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Check user profile privileges',
      description:
        "Determine whether the users associated with the specified user profile IDs have all the requested privileges.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions. Individual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n",
      externalDocs: {
        description: 'Learn more about user profiles',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/user-profiles',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-has-privileges-user-profile.html',
      },
      operationId: 'security-has-privileges-user-profile-1',
      responses: { '200': SecurityHasPrivilegesUserProfile200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Authenticate OpenID Connect',
      description:
        'Exchange an OpenID Connect authentication response message for an Elasticsearch internal access token and refresh token that can be subsequently used for authentication.\n\nElasticsearch exposes all the necessary OpenID Connect related functionality with the OpenID Connect APIs.\nThese APIs are used internally by Kibana in order to provide OpenID Connect based authentication, but can also be used by other, custom web applications or other clients.',
      operationId: 'security-oidc-authenticate',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    access_token: Schema.String.annotate({
                      description: 'The Elasticsearch access token.',
                    }),
                    expires_in: Schema.Number.annotate({
                      description: 'The duration (in seconds) of the tokens.',
                    }),
                    refresh_token: Schema.String.annotate({
                      description: 'The Elasticsearch refresh token.',
                    }),
                    type: Schema.String.annotate({ description: 'The type of token.' }),
                  }),
                ),
              ),
              examples: {
                OidcAuthenticateResponseExample1: {
                  description:
                    'A successful response from `POST /_security/oidc/authenticate`. It contains the access and refresh tokens that were generated, the token duration (in seconds), and the type.\n',
                  value:
                    '{\n  "access_token" : "dGhpcyBpcyBub3QgYSByZWFsIHRva2VuIGJ1dCBpdCBpcyBvbmx5IHRlc3QgZGF0YS4gZG8gbm90IHRyeSB0byByZWFkIHRva2VuIQ==",\n  "type" : "Bearer",\n  "expires_in" : 1200,\n  "refresh_token": "vLBPvmAB6KvwvJZr27cS"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Logout of OpenID Connect',
      description:
        'Invalidate an access token and a refresh token that were generated as a response to the `/_security/oidc/authenticate` API.\n\nIf the OpenID Connect authentication realm in Elasticsearch is accordingly configured, the response to this call will contain a URI pointing to the end session endpoint of the OpenID Connect Provider in order to perform single logout.\n\nElasticsearch exposes all the necessary OpenID Connect related functionality with the OpenID Connect APIs.\nThese APIs are used internally by Kibana in order to provide OpenID Connect based authentication, but can also be used by other, custom web applications or other clients.',
      operationId: 'security-oidc-logout',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    redirect: Schema.String.annotate({
                      description:
                        'A URI that points to the end session endpoint of the OpenID Connect Provider with all the parameters of the logout request as HTTP GET parameters.',
                    }),
                  }),
                ),
              ),
              examples: {
                OidcLogoutResponseExample1: {
                  description:
                    'A successful response from `POST /_security/oidc/logout`, which contains the URI pointing to the End Session Endpoint of the OpenID Connect Provider with all the parameters of the Logout Request as HTTP GET parameters.',
                  value:
                    '{\n  "redirect" : "https://op-provider.org/logout?id_token_hint=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c&post_logout_redirect_uri=http%3A%2F%2Foidc-kibana.elastic.co%2Floggedout&state=lGYK0EcSLjqH6pkT5EVZjC6eIW5YCGgywj2sxROO"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Prepare OpenID connect authentication',
      description:
        'Create an oAuth 2.0 authentication request as a URL string based on the configuration of the OpenID Connect authentication realm in Elasticsearch.\n\nThe response of this API is a URL pointing to the Authorization Endpoint of the configured OpenID Connect Provider, which can be used to redirect the browser of the user in order to continue the authentication process.\n\nElasticsearch exposes all the necessary OpenID Connect related functionality with the OpenID Connect APIs.\nThese APIs are used internally by Kibana in order to provide OpenID Connect based authentication, but can also be used by other, custom web applications or other clients.',
      operationId: 'security-oidc-prepare-authentication',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    nonce: Schema.String,
                    realm: Schema.String,
                    redirect: Schema.String.annotate({
                      description:
                        'A URI that points to the authorization endpoint of the OpenID Connect Provider with all the parameters of the authentication request as HTTP GET parameters.',
                    }),
                    state: Schema.String,
                  }),
                ),
              ),
              examples: {
                OidcPrepareAuthenticationResponseExample1: {
                  description:
                    'A successful response from `POST /_security/oidc/prepare`. It contains the URI pointing to the Authorization Endpoint of the OpenID Connect Provider with all the parameters of the Authentication Request as HTTP GET parameters.\n',
                  value:
                    '{\n  "redirect" : "http://127.0.0.1:8080/c2id-login?scope=openid&response_type=id_token&redirect_uri=https%3A%2F%2Fmy.fantastic.rp%2Fcb&state=4dbrihtIAt3wBTwo6DxK-vdk-sSyDBV8Yf0AjdkdT5I&nonce=WaBPH0KqPVdG5HHdSxPRjfoZbXMCicm5v1OiAj0DUFM&client_id=elasticsearch-rp",\n  "state" : "4dbrihtIAt3wBTwo6DxK-vdk-sSyDBV8Yf0AjdkdT5I",\n  "nonce" : "WaBPH0KqPVdG5HHdSxPRjfoZbXMCicm5v1OiAj0DUFM",\n  "realm" : "oidc1"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Find API keys with a query',
      description:
        'Get a paginated list of API keys and their information.\nYou can optionally filter the results with a query.\n\nTo use this API, you must have at least the `manage_own_api_key` or the `read_security` cluster privileges.\nIf you have only the `manage_own_api_key` privilege, this API returns only the API keys that you own.\nIf you have the `read_security`, `manage_api_key`, or greater privileges (including `manage_security`), this API returns all API keys regardless of ownership.\nRefer to the linked documentation for examples of how to find API keys:\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`,`read_security`\n',
      externalDocs: {
        description: 'About query API key information',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/query-api-keys',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-query-api-key.html',
      },
      operationId: 'security-query-api-keys',
      responses: { '200': SecurityQueryApiKeys200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Find API keys with a query',
      description:
        'Get a paginated list of API keys and their information.\nYou can optionally filter the results with a query.\n\nTo use this API, you must have at least the `manage_own_api_key` or the `read_security` cluster privileges.\nIf you have only the `manage_own_api_key` privilege, this API returns only the API keys that you own.\nIf you have the `read_security`, `manage_api_key`, or greater privileges (including `manage_security`), this API returns all API keys regardless of ownership.\nRefer to the linked documentation for examples of how to find API keys:\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`,`read_security`\n',
      externalDocs: {
        description: 'About query API key information',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/query-api-keys',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-query-api-key.html',
      },
      operationId: 'security-query-api-keys-1',
      responses: { '200': SecurityQueryApiKeys200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Find roles with a query',
      description:
        'Get roles in a paginated manner.\nThe role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe query roles API does not retrieve roles that are defined in roles files, nor built-in ones.\nYou can optionally filter the results with a query.\nAlso, the results can be paginated and sorted.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      operationId: 'security-query-role',
      responses: { '200': SecurityQueryRole200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Find roles with a query',
      description:
        'Get roles in a paginated manner.\nThe role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe query roles API does not retrieve roles that are defined in roles files, nor built-in ones.\nYou can optionally filter the results with a query.\nAlso, the results can be paginated and sorted.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      operationId: 'security-query-role-1',
      responses: { '200': SecurityQueryRole200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Find users with a query',
      description:
        'Get information for users in a paginated manner.\nYou can optionally filter the results with a query.\n\nNOTE: As opposed to the get user API, built-in users are excluded from the result.\nThis API is only for native users.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      operationId: 'security-query-user',
      responses: { '200': SecurityQueryUser200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Find users with a query',
      description:
        'Get information for users in a paginated manner.\nYou can optionally filter the results with a query.\n\nNOTE: As opposed to the get user API, built-in users are excluded from the result.\nThis API is only for native users.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
      operationId: 'security-query-user-1',
      responses: { '200': SecurityQueryUser200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Authenticate SAML',
      description:
        'Submit a SAML response message to Elasticsearch for consumption.\n\nNOTE: This API is intended for use by custom web applications other than Kibana.\nIf you are using Kibana, refer to the documentation for configuring SAML single-sign-on on the Elastic Stack.\n\nThe SAML message that is submitted can be:\n\n* A response to a SAML authentication request that was previously created using the SAML prepare authentication API.\n* An unsolicited SAML message in the case of an IdP-initiated single sign-on (SSO) flow.\n\nIn either case, the SAML message needs to be a base64 encoded XML document with a root element of `<Response>`.\n\nAfter successful validation, Elasticsearch responds with an Elasticsearch internal access token and refresh token that can be subsequently used for authentication.\nThis API endpoint essentially exchanges SAML responses that indicate successful authentication in the IdP for Elasticsearch access and refresh tokens, which can be used for authentication against Elasticsearch.',
      externalDocs: {
        description: 'More about SAML authentication',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/saml',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-saml-authenticate.html',
      },
      operationId: 'security-saml-authenticate',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    access_token: Schema.String.annotate({
                      description: 'The access token that was generated by Elasticsearch.',
                    }),
                    username: Schema.String.annotate({
                      description: "The authenticated user's name.",
                    }),
                    expires_in: Schema.Number.annotate({
                      description: 'The amount of time (in seconds) left until the token expires.',
                    }),
                    refresh_token: Schema.String.annotate({
                      description: 'The refresh token that was generated by Elasticsearch.',
                    }),
                    realm: Schema.String.annotate({
                      description: 'The name of the realm where the user was authenticated.',
                    }),
                    in_response_to: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The id of the request that initiated the authentication process.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                SamlAuthenticateResponseExample1: {
                  description: 'A successful response from `POST /_security/saml/authenticate`.',
                  value:
                    '{\n  "access_token" : "46ToAxZVaXVVZTVKOVF5YU04ZFJVUDVSZlV3",\n  "username" : "Bearer",\n  "expires_in" : 1200,\n  "refresh_token": "mJdXLtmvTUSpoLwMvdBt_w",\n  "realm": "saml1",\n  "in_response_to": "4fee3b046395c4e751011e97f8900b5273d56685"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Logout of SAML completely',
      description:
        'Verifies the logout response sent from the SAML IdP.\n\nNOTE: This API is intended for use by custom web applications other than Kibana.\nIf you are using Kibana, refer to the documentation for configuring SAML single-sign-on on the Elastic Stack.\n\nThe SAML IdP may send a logout response back to the SP after handling the SP-initiated SAML Single Logout.\nThis API verifies the response by ensuring the content is relevant and validating its signature.\nAn empty response is returned if the verification process is successful.\nThe response can be sent by the IdP with either the HTTP-Redirect or the HTTP-Post binding.\nThe caller of this API must prepare the request accordingly so that this API can handle either of them.',
      externalDocs: {
        description: 'More about SAML authentication',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/saml',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-saml-complete-logout.html',
      },
      operationId: 'security-saml-complete-logout',
      responses: { '200': { description: '', content: { 'application/json': {} } } },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Invalidate SAML',
      description:
        'Submit a SAML LogoutRequest message to Elasticsearch for consumption.\n\nNOTE: This API is intended for use by custom web applications other than Kibana.\nIf you are using Kibana, refer to the documentation for configuring SAML single-sign-on on the Elastic Stack.\n\nThe logout request comes from the SAML IdP during an IdP initiated Single Logout.\nThe custom web application can use this API to have Elasticsearch process the `LogoutRequest`.\nAfter successful validation of the request, Elasticsearch invalidates the access token and refresh token that corresponds to that specific SAML principal and provides a URL that contains a SAML LogoutResponse message.\nThus the user can be redirected back to their IdP.',
      externalDocs: {
        description: 'More about SAML authentication',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/saml',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-saml-invalidate.html',
      },
      operationId: 'security-saml-invalidate',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    invalidated: Schema.Number.annotate({
                      description:
                        'The number of tokens that were invalidated as part of this logout.',
                    }),
                    realm: Schema.String.annotate({
                      description:
                        'The realm name of the SAML realm in Elasticsearch that authenticated the user.',
                    }),
                    redirect: Schema.String.annotate({
                      description:
                        'A SAML logout response as a parameter so that the user can be redirected back to the SAML IdP.',
                    }),
                  }),
                ),
              ),
              examples: {
                SamlInvalidateResponseExample1: {
                  description: 'A successful response from `POST /_security/saml/invalidate`.',
                  value:
                    '{\n  "redirect" : "https://my-idp.org/logout/SAMLResponse=....",\n  "invalidated" : 2,\n  "realm" : "saml1"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Logout of SAML',
      description:
        'Submits a request to invalidate an access token and refresh token.\n\nNOTE: This API is intended for use by custom web applications other than Kibana.\nIf you are using Kibana, refer to the documentation for configuring SAML single-sign-on on the Elastic Stack.\n\nThis API invalidates the tokens that were generated for a user by the SAML authenticate API.\nIf the SAML realm in Elasticsearch is configured accordingly and the SAML IdP supports this, the Elasticsearch response contains a URL to redirect the user to the IdP that contains a SAML logout request (starting an SP-initiated SAML Single Logout).',
      externalDocs: {
        description: 'More about SAML authentication',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/saml',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-saml-logout.html',
      },
      operationId: 'security-saml-logout',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    redirect: Schema.String.annotate({
                      description:
                        'A URL that contains a SAML logout request as a parameter.\nYou can use this URL to be redirected back to the SAML IdP and to initiate Single Logout.',
                    }),
                  }),
                ),
              ),
              examples: {
                SamlLogoutResponseExample1: {
                  description: 'A successful response from `POST /_security/saml/logout`.',
                  value: '{\n  "redirect" : "https://my-idp.org/logout/SAMLRequest=...."\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Prepare SAML authentication',
      description:
        'Create a SAML authentication request (`<AuthnRequest>`) as a URL string based on the configuration of the respective SAML realm in Elasticsearch.\n\nNOTE: This API is intended for use by custom web applications other than Kibana.\nIf you are using Kibana, refer to the documentation for configuring SAML single-sign-on on the Elastic Stack.\n\nThis API returns a URL pointing to the SAML Identity Provider.\nYou can use the URL to redirect the browser of the user in order to continue the authentication process.\nThe URL includes a single parameter named `SAMLRequest`, which contains a SAML Authentication request that is deflated and Base64 encoded.\nIf the configuration dictates that SAML authentication requests should be signed, the URL has two extra parameters named `SigAlg` and `Signature`.\nThese parameters contain the algorithm used for the signature and the signature value itself.\nIt also returns a random string that uniquely identifies this SAML Authentication request.\nThe caller of this API needs to store this identifier as it needs to be used in a following step of the authentication process.',
      externalDocs: {
        description: 'More about SAML authentication',
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/saml',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-saml-prepare-authentication.html',
      },
      operationId: 'security-saml-prepare-authentication',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: TypesIdSchema.annotate({
                      description:
                        'A unique identifier for the SAML Request to be stored by the caller of the API.',
                    }),
                    realm: Schema.String.annotate({
                      description:
                        'The name of the Elasticsearch realm that was used to construct the authentication request.',
                    }),
                    redirect: Schema.String.annotate({
                      description: 'The URL to redirect the user to.',
                    }),
                  }),
                ),
              ),
              examples: {
                SAmlPrepareAuthenticationResponseExample1: {
                  description: 'A successful response from `POST /_security/saml/prepare`.',
                  value:
                    '{\n  "redirect": "https://my-idp.org/login?SAMLRequest=fVJdc6IwFP0rmbwDgUKLGbFDtc462%2B06FX3Yl50rBJsKCZsbrPbXL6J22hdfk%2FNx7zl3eL%2BvK7ITBqVWCfVdRolQuS6k2iR0mU2dmN6Phgh1FTQ8be2rehH%2FWoGWdESF%2FPST0NYorgElcgW1QG5zvkh%2FPfHAZbwx2upcV5SkiMLYzmqsFba1MAthdjIXy5enhL5a23DPOyo6W7kGBa7cwhZ2gO7G8OiW%2BR400kORt0bag7fzezAlk24eqcD2OxxlsNN5O3MdsW9c6CZnbq7rntF4d3s0D7BaHTZhIWN52P%2BcjiuGRbDU6cdj%2BEjJbJLQv4N4ADdhxBiEZbQuWclY4Q8iABbCXczCdSiKMAC%2FgyO2YqbQgrIJDZg%2FcFjsMD%2Fzb3gUcBa5sR%2F9oWR%2BzuJBqlPG14Jbn0DIf2TZ3Jn%2FXmSUrC5ddQB6bob37uZrJdeF4dIDHV3iuhb70Ptq83kOz53ubDLXlcwPJK0q%2FT42AqxIaAkVCkqm2tRgr49yfJGFU%2FZQ3hy3QyuUpd7obPv97kb%2FAQ%3D%3D"}",\n  "realm": "saml1",\n  "id": "_989a34500a4f5bf0f00d195aa04a7804b4ed42a1"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Create SAML service provider metadata',
      description:
        'Generate SAML metadata for a SAML 2.0 Service Provider.\n\nThe SAML 2.0 specification provides a mechanism for Service Providers to describe their capabilities and configuration using a metadata file.\nThis API generates Service Provider metadata based on the configuration of a SAML realm in Elasticsearch.',
      operationId: 'security-saml-service-provider-metadata',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    metadata: Schema.String.annotate({
                      description:
                        "An XML string that contains a SAML Service Provider's metadata for the realm.",
                    }),
                  }),
                ),
              ),
              examples: {
                SamlServiceProviderMetadataResponseExample1: {
                  description:
                    'A successful response from `POST /_security/profile/u_P_0BMHgaOK3p7k-PFWUCbw9dQ-UFjt01oWJ_Dp2PmPc_0/_data`, which indicates that the request is acknowledged.\n',
                  value:
                    '{\n"metadata": """<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://<kibana_url>"><md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol"><md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect" Location="https://<kibana_url>/logout"/><md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://<kibana_url>/api/security/saml/callback" index="1" isDefault="true"/></md:SPSSODescriptor></md:EntityDescriptor>"""\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm_name: TypesNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_security/profile/_suggest',
    describeRoute({
      tags: ['security'],
      summary: 'Suggest a user profile',
      description:
        "Get suggestions for user profiles that match specified search criteria.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n",
      operationId: 'security-suggest-user-profiles',
      responses: { '200': SecuritySuggestUserProfiles200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Suggest a user profile',
      description:
        "Get suggestions for user profiles that match specified search criteria.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n",
      operationId: 'security-suggest-user-profiles-1',
      responses: { '200': SecuritySuggestUserProfiles200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Update an API key',
      description:
        "Update attributes of an existing API key.\nThis API supports updates to an API key's access scope, expiration, and metadata.\n\nTo use this API, you must have at least the `manage_own_api_key` cluster privilege.\nUsers can only update API keys that they created or that were granted to them.\nTo update another user’s API key, use the `run_as` feature to submit a request on behalf of another user.\n\nIMPORTANT: It's not possible to use an API key as the authentication credential for this API. The owner user’s credentials are required.\n\nUse this API to update API keys created by the create API key or grant API Key APIs.\nIf you need to apply the same update to many API keys, you can use the bulk update API keys API to reduce overhead.\nIt's not possible to update expired API keys or API keys that have been invalidated by the invalidate API key API.\n\nThe access scope of an API key is derived from the `role_descriptors` you specify in the request and a snapshot of the owner user's permissions at the time of the request.\nThe snapshot of the owner's permissions is updated automatically on every call.\n\nIMPORTANT: If you don't specify `role_descriptors` in the request, a call to this API might still change the API key's access scope.\nThis change can occur if the owner user's permissions have changed since the API key was created or last modified.\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`\n",
      operationId: 'security-update-api-key',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    updated: Schema.Boolean.annotate({
                      description:
                        "If `true`, the API key was updated.\nIf `false`, the API key didn't change because no change was detected.",
                    }),
                  }),
                ),
              ),
              examples: {
                UpdateApiKeyResponseExample1: {
                  summary: 'Update role and metadata',
                  description:
                    "A successful response from `PUT /_security/api_key/VuaCfGcBCdbkQm-e5aOx`. The API key's effective permissions after the update will be the intersection of the supplied role descriptors and the owner user's permissions.\n",
                  value: '{\n  "updated": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Update a cross-cluster API key',
      description:
        "Update the attributes of an existing cross-cluster API key, which is used for API key based remote cluster access.\n\nTo use this API, you must have at least the `manage_security` cluster privilege.\nUsers can only update API keys that they created.\nTo update another user's API key, use the `run_as` feature to submit a request on behalf of another user.\n\nIMPORTANT: It's not possible to use an API key as the authentication credential for this API.\nTo update an API key, the owner user's credentials are required.\n\nIt's not possible to update expired API keys, or API keys that have been invalidated by the invalidate API key API.\n\nThis API supports updates to an API key's access scope, metadata, and expiration.\nThe owner user's information, such as the `username` and `realm`, is also updated automatically on every call.\n\nNOTE: This API cannot update REST API keys, which should be updated by either the update API key or bulk update API keys API.\n\nTo learn more about how to use this API, refer to the [Update cross cluter API key API examples page](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/update-cc-api-key-examples).\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n",
      externalDocs: {
        description: 'About adding remote clusters',
        url: 'https://www.elastic.co/docs/deploy-manage/remote-clusters/remote-clusters-api-key',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/security-api-update-cross-cluster-api-key.html',
      },
      operationId: 'security-update-cross-cluster-api-key',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    updated: Schema.Boolean.annotate({
                      description:
                        'If `true`, the API key was updated.\nIf `false`, the API key didn’t change because no change was detected.',
                    }),
                  }),
                ),
              ),
              examples: {
                UpdateCrossClusterApiKeyResponseExample1: {
                  description:
                    'A successful response from `PUT /_security/cross_cluster/api_key/VuaCfGcBCdbkQm-e5aOx` that indicates that the API key was updated.\n',
                  value: '{\n  "updated": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Update user profile data',
      description:
        "Update specific data for the user profile that is associated with a unique ID.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nTo use this API, you must have one of the following privileges:\n\n* The `manage_user_profile` cluster privilege.\n* The `update_profile_data` global privilege for the namespaces that are referenced in the request.\n\nThis API updates the `labels` and `data` fields of an existing user profile document with JSON objects.\nNew keys and their values are added to the profile document and conflicting keys are replaced by data that's included in the request.\n\nFor both labels and data, content is namespaced by the top-level fields.\nThe `update_profile_data` global privilege grants privileges for updating only the allowed namespaces.\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
      operationId: 'security-update-user-profile-data',
      responses: { '200': SecurityUpdateUserProfileData200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['security'],
      summary: 'Update user profile data',
      description:
        "Update specific data for the user profile that is associated with a unique ID.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nTo use this API, you must have one of the following privileges:\n\n* The `manage_user_profile` cluster privilege.\n* The `update_profile_data` global privilege for the namespaces that are referenced in the request.\n\nThis API updates the `labels` and `data` fields of an existing user profile document with JSON objects.\nNew keys and their values are added to the profile document and conflicting keys are replaced by data that's included in the request.\n\nFor both labels and data, content is namespaced by the top-level fields.\nThe `update_profile_data` global privilege grants privileges for updating only the allowed namespaces.\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
      operationId: 'security-update-user-profile-data-1',
      responses: { '200': SecurityUpdateUserProfileData200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: SecurityTypesUserProfileIdSchema })),
    ),
    validator(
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
    validator(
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
