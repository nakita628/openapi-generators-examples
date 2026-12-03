import { type, scope } from 'arktype'

export const AddressClaimSetSchema = type({
  'country?': 'string',
  'formatted?': 'string',
  'locality?': 'string',
  'postal_code?': 'string',
  'region?': 'string',
  'street_address?': 'string',
})

export type AddressClaimSetSchema = typeof AddressClaimSetSchema.infer

export const PermissionSchema = type({
  'claims?': 'unknown',
  'rsid?': 'string',
  'rsname?': 'string',
  'scopes?': 'string[]',
})

export type PermissionSchema = typeof PermissionSchema.infer

export const AccessTokenAuthorizationSchema = type({
  'permissions?': type(PermissionSchema).array(),
})

export type AccessTokenAuthorizationSchema = typeof AccessTokenAuthorizationSchema.infer

export const AccessTokenCertConfSchema = type({ 'x5t#S256?': 'string' })

export type AccessTokenCertConfSchema = typeof AccessTokenCertConfSchema.infer

export const AccessTokenAccessSchema = type({ 'roles?': 'string[]', 'verify_caller?': 'boolean' })

export type AccessTokenAccessSchema = typeof AccessTokenAccessSchema.infer

export const AccessTokenSchema = type({
  'acr?': 'string',
  'address?': AddressClaimSetSchema,
  'allowed-origins?': 'string[]',
  'at_hash?': 'string',
  'auth_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'authorization?': AccessTokenAuthorizationSchema,
  'azp?': 'string',
  'birthdate?': 'string',
  'c_hash?': 'string',
  'category?': "'INTERNAL' | 'ACCESS' | 'ID' | 'ADMIN' | 'USERINFO'",
  'claims_locales?': 'string',
  'cnf?': AccessTokenCertConfSchema,
  'email?': 'string',
  'email_verified?': 'boolean',
  'exp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'family_name?': 'string',
  'gender?': 'string',
  'given_name?': 'string',
  'iat?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'iss?': 'string',
  'jti?': 'string',
  'locale?': 'string',
  'middle_name?': 'string',
  'name?': 'string',
  'nbf?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'nickname?': 'string',
  'nonce?': 'string',
  'otherClaims?': 'unknown',
  'phone_number?': 'string',
  'phone_number_verified?': 'boolean',
  'picture?': 'string',
  'preferred_username?': 'string',
  'profile?': 'string',
  'realm_access?': AccessTokenAccessSchema,
  's_hash?': 'string',
  'scope?': 'string',
  'session_state?': 'string',
  'sub?': 'string',
  'trusted-certs?': 'string[]',
  'typ?': 'string',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'website?': 'string',
  'zoneinfo?': 'string',
})

export type AccessTokenSchema = typeof AccessTokenSchema.infer

export const AuthDetailsRepresentationSchema = type({
  'clientId?': 'string',
  'ipAddress?': 'string',
  'realmId?': 'string',
  'userId?': 'string',
})

export type AuthDetailsRepresentationSchema = typeof AuthDetailsRepresentationSchema.infer

export const AdminEventRepresentationSchema = type({
  'authDetails?': AuthDetailsRepresentationSchema,
  'error?': 'string',
  'operationType?': 'string',
  'realmId?': 'string',
  'representation?': 'string',
  'resourcePath?': 'string',
  'resourceType?': 'string',
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AdminEventRepresentationSchema = typeof AdminEventRepresentationSchema.infer

export const AuthenticationExecutionExportRepresentationSchema = type({
  'authenticator?': 'string',
  'authenticatorConfig?': 'string',
  'authenticatorFlow?': 'boolean',
  'autheticatorFlow?': 'boolean',
  'flowAlias?': 'string',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'requirement?': 'string',
  'userSetupAllowed?': 'boolean',
})

export type AuthenticationExecutionExportRepresentationSchema =
  typeof AuthenticationExecutionExportRepresentationSchema.infer

export const AuthenticationExecutionInfoRepresentationSchema = type({
  'alias?': 'string',
  'authenticationConfig?': 'string',
  'authenticationFlow?': 'boolean',
  'configurable?': 'boolean',
  'displayName?': 'string',
  'flowId?': 'string',
  'id?': 'string',
  'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'level?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'providerId?': 'string',
  'requirement?': 'string',
  'requirementChoices?': 'string[]',
})

export type AuthenticationExecutionInfoRepresentationSchema =
  typeof AuthenticationExecutionInfoRepresentationSchema.infer

export const AuthenticationExecutionRepresentationSchema = type({
  'authenticator?': 'string',
  'authenticatorConfig?': 'string',
  'authenticatorFlow?': 'boolean',
  'autheticatorFlow?': 'boolean',
  'flowId?': 'string',
  'id?': 'string',
  'parentFlow?': 'string',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'requirement?': 'string',
})

export type AuthenticationExecutionRepresentationSchema =
  typeof AuthenticationExecutionRepresentationSchema.infer

export const AuthenticationFlowRepresentationSchema = type({
  'alias?': 'string',
  'authenticationExecutions?': type(AuthenticationExecutionExportRepresentationSchema).array(),
  'builtIn?': 'boolean',
  'description?': 'string',
  'id?': 'string',
  'providerId?': 'string',
  'topLevel?': 'boolean',
})

export type AuthenticationFlowRepresentationSchema =
  typeof AuthenticationFlowRepresentationSchema.infer

export const ConfigPropertyRepresentationSchema = type({
  'defaultValue?': type({}),
  'helpText?': 'string',
  'label?': 'string',
  'name?': 'string',
  'options?': 'string[]',
  'secret?': 'boolean',
  'type?': 'string',
})

export type ConfigPropertyRepresentationSchema = typeof ConfigPropertyRepresentationSchema.infer

export const AuthenticatorConfigInfoRepresentationSchema = type({
  'helpText?': 'string',
  'name?': 'string',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
  'providerId?': 'string',
})

export type AuthenticatorConfigInfoRepresentationSchema =
  typeof AuthenticatorConfigInfoRepresentationSchema.infer

export const AuthenticatorConfigRepresentationSchema = type({
  'alias?': 'string',
  'config?': 'unknown',
  'id?': 'string',
})

export type AuthenticatorConfigRepresentationSchema =
  typeof AuthenticatorConfigRepresentationSchema.infer

export const CertificateRepresentationSchema = type({
  'certificate?': 'string',
  'kid?': 'string',
  'privateKey?': 'string',
  'publicKey?': 'string',
})

export type CertificateRepresentationSchema = typeof CertificateRepresentationSchema.infer

export const ClientInitialAccessCreatePresentationSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ClientInitialAccessCreatePresentationSchema =
  typeof ClientInitialAccessCreatePresentationSchema.infer

export const ClientInitialAccessPresentationSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string',
  'remainingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timestamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'token?': 'string',
})

export type ClientInitialAccessPresentationSchema =
  typeof ClientInitialAccessPresentationSchema.infer

export const RoleRepresentationCompositesSchema = type({
  'client?': 'unknown',
  'realm?': 'string[]',
})

export type RoleRepresentationCompositesSchema = typeof RoleRepresentationCompositesSchema.infer

export const RoleRepresentationSchema = type({
  'attributes?': 'unknown',
  'clientRole?': 'boolean',
  'composite?': 'boolean',
  'composites?': RoleRepresentationCompositesSchema,
  'containerId?': 'string',
  'description?': 'string',
  'id?': 'string',
  'name?': 'string',
})

export type RoleRepresentationSchema = typeof RoleRepresentationSchema.infer

export const ClientMappingsRepresentationSchema = type({
  'client?': 'string',
  'id?': 'string',
  'mappings?': type(RoleRepresentationSchema).array(),
})

export type ClientMappingsRepresentationSchema = typeof ClientMappingsRepresentationSchema.infer

export const PolicyRepresentationSchema = scope({
  ScopeRepresentationSchema: {
    'displayName?': 'string',
    'iconUri?': 'string',
    'id?': 'string',
    'name?': 'string',
    'policies?': 'PolicyRepresentationSchema[]',
    'resources?': 'ResourceRepresentationSchema[]',
  },
  ResourceRepresentationSchema: {
    'attributes?': 'unknown',
    'displayName?': 'string',
    'icon_uri?': 'string',
    'id?': 'string',
    'name?': 'string',
    'ownerManagedAccess?': 'boolean',
    'scopes?': 'ScopeRepresentationSchema[]',
    'type?': 'string',
    'uris?': 'string[]',
  },
  PolicyRepresentationSchema: {
    'config?': 'unknown',
    'decisionStrategy?': "'AFFIRMATIVE' | 'UNANIMOUS' | 'CONSENSUS'",
    'description?': 'string',
    'id?': 'string',
    'logic?': "'POSITIVE' | 'NEGATIVE'",
    'name?': 'string',
    'owner?': 'string',
    'policies?': 'string[]',
    'resources?': 'string[]',
    'resourcesData?': 'ResourceRepresentationSchema[]',
    'scopes?': 'string[]',
    'scopesData?': 'ScopeRepresentationSchema[]',
    'type?': 'string',
  },
}).export().PolicyRepresentationSchema

export type PolicyRepresentationSchema = typeof PolicyRepresentationSchema.infer

export const ResourceRepresentationSchema = scope({
  ScopeRepresentationSchema: {
    'displayName?': 'string',
    'iconUri?': 'string',
    'id?': 'string',
    'name?': 'string',
    'policies?': 'PolicyRepresentationSchema[]',
    'resources?': 'ResourceRepresentationSchema[]',
  },
  ResourceRepresentationSchema: {
    'attributes?': 'unknown',
    'displayName?': 'string',
    'icon_uri?': 'string',
    'id?': 'string',
    'name?': 'string',
    'ownerManagedAccess?': 'boolean',
    'scopes?': 'ScopeRepresentationSchema[]',
    'type?': 'string',
    'uris?': 'string[]',
  },
  PolicyRepresentationSchema: {
    'config?': 'unknown',
    'decisionStrategy?': "'AFFIRMATIVE' | 'UNANIMOUS' | 'CONSENSUS'",
    'description?': 'string',
    'id?': 'string',
    'logic?': "'POSITIVE' | 'NEGATIVE'",
    'name?': 'string',
    'owner?': 'string',
    'policies?': 'string[]',
    'resources?': 'string[]',
    'resourcesData?': 'ResourceRepresentationSchema[]',
    'scopes?': 'string[]',
    'scopesData?': 'ScopeRepresentationSchema[]',
    'type?': 'string',
  },
}).export().ResourceRepresentationSchema

export type ResourceRepresentationSchema = typeof ResourceRepresentationSchema.infer

export const ScopeRepresentationSchema = scope({
  ScopeRepresentationSchema: {
    'displayName?': 'string',
    'iconUri?': 'string',
    'id?': 'string',
    'name?': 'string',
    'policies?': 'PolicyRepresentationSchema[]',
    'resources?': 'ResourceRepresentationSchema[]',
  },
  ResourceRepresentationSchema: {
    'attributes?': 'unknown',
    'displayName?': 'string',
    'icon_uri?': 'string',
    'id?': 'string',
    'name?': 'string',
    'ownerManagedAccess?': 'boolean',
    'scopes?': 'ScopeRepresentationSchema[]',
    'type?': 'string',
    'uris?': 'string[]',
  },
  PolicyRepresentationSchema: {
    'config?': 'unknown',
    'decisionStrategy?': "'AFFIRMATIVE' | 'UNANIMOUS' | 'CONSENSUS'",
    'description?': 'string',
    'id?': 'string',
    'logic?': "'POSITIVE' | 'NEGATIVE'",
    'name?': 'string',
    'owner?': 'string',
    'policies?': 'string[]',
    'resources?': 'string[]',
    'resourcesData?': 'ResourceRepresentationSchema[]',
    'scopes?': 'string[]',
    'scopesData?': 'ScopeRepresentationSchema[]',
    'type?': 'string',
  },
}).export().ScopeRepresentationSchema

export type ScopeRepresentationSchema = typeof ScopeRepresentationSchema.infer

export const ResourceServerRepresentationSchema = type({
  'allowRemoteResourceManagement?': 'boolean',
  'clientId?': 'string',
  'decisionStrategy?': "'AFFIRMATIVE' | 'UNANIMOUS' | 'CONSENSUS'",
  'id?': 'string',
  'name?': 'string',
  'policies?': type(PolicyRepresentationSchema).array(),
  'policyEnforcementMode?': "'ENFORCING' | 'PERMISSIVE' | 'DISABLED'",
  'resources?': type(ResourceRepresentationSchema).array(),
  'scopes?': type(ScopeRepresentationSchema).array(),
})

export type ResourceServerRepresentationSchema = typeof ResourceServerRepresentationSchema.infer

export const ProtocolMapperRepresentationSchema = type({
  'config?': 'unknown',
  'id?': 'string',
  'name?': 'string',
  'protocol?': 'string',
  'protocolMapper?': 'string',
})

export type ProtocolMapperRepresentationSchema = typeof ProtocolMapperRepresentationSchema.infer

export const ClientRepresentationSchema = type({
  'access?': 'unknown',
  'adminUrl?': 'string',
  'alwaysDisplayInConsole?': 'boolean',
  'attributes?': 'unknown',
  'authenticationFlowBindingOverrides?': 'unknown',
  'authorizationServicesEnabled?': 'boolean',
  'authorizationSettings?': ResourceServerRepresentationSchema,
  'baseUrl?': 'string',
  'bearerOnly?': 'boolean',
  'clientAuthenticatorType?': 'string',
  'clientId?': 'string',
  'consentRequired?': 'boolean',
  'defaultClientScopes?': 'string[]',
  'defaultRoles?': 'string[]',
  'description?': 'string',
  'directAccessGrantsEnabled?': 'boolean',
  'enabled?': 'boolean',
  'frontchannelLogout?': 'boolean',
  'fullScopeAllowed?': 'boolean',
  'id?': 'string',
  'implicitFlowEnabled?': 'boolean',
  'name?': 'string',
  'nodeReRegistrationTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'optionalClientScopes?': 'string[]',
  'origin?': 'string',
  'protocol?': 'string',
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
  'publicClient?': 'boolean',
  'redirectUris?': 'string[]',
  'registeredNodes?': 'unknown',
  'registrationAccessToken?': 'string',
  'rootUrl?': 'string',
  'secret?': 'string',
  'serviceAccountsEnabled?': 'boolean',
  'standardFlowEnabled?': 'boolean',
  'surrogateAuthRequired?': 'boolean',
  'webOrigins?': 'string[]',
})

export type ClientRepresentationSchema = typeof ClientRepresentationSchema.infer

export const ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema = type({
  'containerId?': 'string',
  'containerName?': 'string',
  'containerType?': 'string',
  'mapperId?': 'string',
  'mapperName?': 'string',
  'protocolMapper?': 'string',
})

export type ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema =
  typeof ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema.infer

export const ClientScopeRepresentationSchema = type({
  'attributes?': 'unknown',
  'description?': 'string',
  'id?': 'string',
  'name?': 'string',
  'protocol?': 'string',
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
})

export type ClientScopeRepresentationSchema = typeof ClientScopeRepresentationSchema.infer

export const MultivaluedHashMapSchema = type({
  'empty?': 'boolean',
  'loadFactor?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'threshold?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MultivaluedHashMapSchema = typeof MultivaluedHashMapSchema.infer

export const ComponentExportRepresentationSchema = type({
  'config?': MultivaluedHashMapSchema,
  'id?': 'string',
  'name?': 'string',
  'providerId?': 'string',
  'subComponents?': MultivaluedHashMapSchema,
  'subType?': 'string',
})

export type ComponentExportRepresentationSchema = typeof ComponentExportRepresentationSchema.infer

export const ComponentRepresentationSchema = type({
  'config?': MultivaluedHashMapSchema,
  'id?': 'string',
  'name?': 'string',
  'parentId?': 'string',
  'providerId?': 'string',
  'providerType?': 'string',
  'subType?': 'string',
})

export type ComponentRepresentationSchema = typeof ComponentRepresentationSchema.infer

export const ComponentTypeRepresentationSchema = type({
  'helpText?': 'string',
  'id?': 'string',
  'metadata?': 'unknown',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
})

export type ComponentTypeRepresentationSchema = typeof ComponentTypeRepresentationSchema.infer

export const CredentialRepresentationSchema = type({
  'createdDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'credentialData?': 'string',
  'id?': 'string',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'secretData?': 'string',
  'temporary?': 'boolean',
  'type?': 'string',
  'userLabel?': 'string',
  'value?': 'string',
})

export type CredentialRepresentationSchema = typeof CredentialRepresentationSchema.infer

export const EventRepresentationSchema = type({
  'clientId?': 'string',
  'details?': 'unknown',
  'error?': 'string',
  'ipAddress?': 'string',
  'realmId?': 'string',
  'sessionId?': 'string',
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': 'string',
  'userId?': 'string',
})

export type EventRepresentationSchema = typeof EventRepresentationSchema.infer

export const FederatedIdentityRepresentationSchema = type({
  'identityProvider?': 'string',
  'userId?': 'string',
  'userName?': 'string',
})

export type FederatedIdentityRepresentationSchema =
  typeof FederatedIdentityRepresentationSchema.infer

export const GlobalRequestResultSchema = type({
  'failedRequests?': 'string[]',
  'successRequests?': 'string[]',
})

export type GlobalRequestResultSchema = typeof GlobalRequestResultSchema.infer

export const GroupRepresentationSchema = scope({
  GroupRepresentationSchema: {
    'access?': 'unknown',
    'attributes?': 'unknown',
    'clientRoles?': 'unknown',
    'id?': 'string',
    'name?': 'string',
    'path?': 'string',
    'realmRoles?': 'string[]',
    'subGroups?': 'GroupRepresentationSchema[]',
  },
}).export().GroupRepresentationSchema

export type GroupRepresentationSchema = typeof GroupRepresentationSchema.infer

export const IdentityProviderMapperRepresentationSchema = type({
  'config?': 'unknown',
  'id?': 'string',
  'identityProviderAlias?': 'string',
  'identityProviderMapper?': 'string',
  'name?': 'string',
})

export type IdentityProviderMapperRepresentationSchema =
  typeof IdentityProviderMapperRepresentationSchema.infer

export const IdentityProviderRepresentationSchema = type({
  'addReadTokenRoleOnCreate?': 'boolean',
  'alias?': 'string',
  'config?': 'unknown',
  'displayName?': 'string',
  'enabled?': 'boolean',
  'firstBrokerLoginFlowAlias?': 'string',
  'internalId?': 'string',
  'linkOnly?': 'boolean',
  'postBrokerLoginFlowAlias?': 'string',
  'providerId?': 'string',
  'storeToken?': 'boolean',
  'trustEmail?': 'boolean',
})

export type IdentityProviderRepresentationSchema = typeof IdentityProviderRepresentationSchema.infer

export const KeyStoreConfigSchema = type({
  'format?': 'string',
  'keyAlias?': 'string',
  'keyPassword?': 'string',
  'realmAlias?': 'string',
  'realmCertificate?': 'boolean',
  'storePassword?': 'string',
})

export type KeyStoreConfigSchema = typeof KeyStoreConfigSchema.infer

export const KeysMetadataRepresentationKeyMetadataRepresentationSchema = type({
  'algorithm?': 'string',
  'certificate?': 'string',
  'kid?': 'string',
  'providerId?': 'string',
  'providerPriority?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'publicKey?': 'string',
  'status?': 'string',
  'type?': 'string',
})

export type KeysMetadataRepresentationKeyMetadataRepresentationSchema =
  typeof KeysMetadataRepresentationKeyMetadataRepresentationSchema.infer

export const KeysMetadataRepresentationSchema = type({
  'active?': 'unknown',
  'keys?': type(KeysMetadataRepresentationKeyMetadataRepresentationSchema).array(),
})

export type KeysMetadataRepresentationSchema = typeof KeysMetadataRepresentationSchema.infer

export const ManagementPermissionReferenceSchema = type({
  'enabled?': 'boolean',
  'resource?': 'string',
  'scopePermissions?': 'unknown',
})

export type ManagementPermissionReferenceSchema = typeof ManagementPermissionReferenceSchema.infer

export const MappingsRepresentationSchema = type({
  'clientMappings?': 'unknown',
  'realmMappings?': type(RoleRepresentationSchema).array(),
})

export type MappingsRepresentationSchema = typeof MappingsRepresentationSchema.infer

export const MemoryInfoRepresentationSchema = type({
  'free?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'freeFormated?': 'string',
  'freePercentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalFormated?': 'string',
  'used?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'usedFormated?': 'string',
})

export type MemoryInfoRepresentationSchema = typeof MemoryInfoRepresentationSchema.infer

export const RolesRepresentationSchema = type({
  'client?': 'unknown',
  'realm?': type(RoleRepresentationSchema).array(),
})

export type RolesRepresentationSchema = typeof RolesRepresentationSchema.infer

export const UserConsentRepresentationSchema = type({
  'clientId?': 'string',
  'createdDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'grantedClientScopes?': 'string[]',
  'lastUpdatedDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type UserConsentRepresentationSchema = typeof UserConsentRepresentationSchema.infer

export const UserRepresentationSchema = type({
  'access?': 'unknown',
  'attributes?': 'unknown',
  'clientConsents?': type(UserConsentRepresentationSchema).array(),
  'clientRoles?': 'unknown',
  'createdTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'credentials?': type(CredentialRepresentationSchema).array(),
  'disableableCredentialTypes?': 'string[]',
  'email?': 'string',
  'emailVerified?': 'boolean',
  'enabled?': 'boolean',
  'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
  'federationLink?': 'string',
  'firstName?': 'string',
  'groups?': 'string[]',
  'id?': 'string',
  'lastName?': 'string',
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'origin?': 'string',
  'realmRoles?': 'string[]',
  'requiredActions?': 'string[]',
  'self?': 'string',
  'serviceAccountClientId?': 'string',
  'username?': 'string',
})

export type UserRepresentationSchema = typeof UserRepresentationSchema.infer

export const PartialImportRepresentationSchema = type({
  'clients?': type(ClientRepresentationSchema).array(),
  'groups?': type(GroupRepresentationSchema).array(),
  'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
  'ifResourceExists?': 'string',
  'policy?': "'SKIP' | 'OVERWRITE' | 'FAIL'",
  'roles?': RolesRepresentationSchema,
  'users?': type(UserRepresentationSchema).array(),
})

export type PartialImportRepresentationSchema = typeof PartialImportRepresentationSchema.infer

export const PasswordPolicyTypeRepresentationSchema = type({
  'configType?': 'string',
  'defaultValue?': 'string',
  'displayName?': 'string',
  'id?': 'string',
  'multipleSupported?': 'boolean',
})

export type PasswordPolicyTypeRepresentationSchema =
  typeof PasswordPolicyTypeRepresentationSchema.infer

export const ProfileInfoRepresentationSchema = type({
  'disabledFeatures?': 'string[]',
  'experimentalFeatures?': 'string[]',
  'name?': 'string',
  'previewFeatures?': 'string[]',
})

export type ProfileInfoRepresentationSchema = typeof ProfileInfoRepresentationSchema.infer

export const ProviderRepresentationSchema = type({
  'operationalInfo?': 'unknown',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ProviderRepresentationSchema = typeof ProviderRepresentationSchema.infer

export const RealmEventsConfigRepresentationSchema = type({
  'adminEventsDetailsEnabled?': 'boolean',
  'adminEventsEnabled?': 'boolean',
  'enabledEventTypes?': 'string[]',
  'eventsEnabled?': 'boolean',
  'eventsExpiration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'eventsListeners?': 'string[]',
})

export type RealmEventsConfigRepresentationSchema =
  typeof RealmEventsConfigRepresentationSchema.infer

export const RequiredActionProviderRepresentationSchema = type({
  'alias?': 'string',
  'config?': 'unknown',
  'defaultAction?': 'boolean',
  'enabled?': 'boolean',
  'name?': 'string',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'providerId?': 'string',
})

export type RequiredActionProviderRepresentationSchema =
  typeof RequiredActionProviderRepresentationSchema.infer

export const ScopeMappingRepresentationSchema = type({
  'client?': 'string',
  'clientScope?': 'string',
  'roles?': 'string[]',
  'self?': 'string',
})

export type ScopeMappingRepresentationSchema = typeof ScopeMappingRepresentationSchema.infer

export const UserFederationMapperRepresentationSchema = type({
  'config?': 'unknown',
  'federationMapperType?': 'string',
  'federationProviderDisplayName?': 'string',
  'id?': 'string',
  'name?': 'string',
})

export type UserFederationMapperRepresentationSchema =
  typeof UserFederationMapperRepresentationSchema.infer

export const UserFederationProviderRepresentationSchema = type({
  'changedSyncPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'config?': 'unknown',
  'displayName?': 'string',
  'fullSyncPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string',
  'lastSync?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'providerName?': 'string',
})

export type UserFederationProviderRepresentationSchema =
  typeof UserFederationProviderRepresentationSchema.infer

export const RealmRepresentationSchema = type({
  'accessCodeLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessCodeLifespanLogin?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessCodeLifespanUserAction?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessTokenLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessTokenLifespanForImplicitFlow?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accountTheme?': 'string',
  'actionTokenGeneratedByAdminLifespan?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'actionTokenGeneratedByUserLifespan?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'adminEventsDetailsEnabled?': 'boolean',
  'adminEventsEnabled?': 'boolean',
  'adminTheme?': 'string',
  'attributes?': 'unknown',
  'authenticationFlows?': type(AuthenticationFlowRepresentationSchema).array(),
  'authenticatorConfig?': type(AuthenticatorConfigRepresentationSchema).array(),
  'browserFlow?': 'string',
  'browserSecurityHeaders?': 'unknown',
  'bruteForceProtected?': 'boolean',
  'clientAuthenticationFlow?': 'string',
  'clientScopeMappings?': 'unknown',
  'clientScopes?': type(ClientScopeRepresentationSchema).array(),
  'clientSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clientSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clients?': type(ClientRepresentationSchema).array(),
  'components?': MultivaluedHashMapSchema,
  'defaultDefaultClientScopes?': 'string[]',
  'defaultGroups?': 'string[]',
  'defaultLocale?': 'string',
  'defaultOptionalClientScopes?': 'string[]',
  'defaultRoles?': 'string[]',
  'defaultSignatureAlgorithm?': 'string',
  'directGrantFlow?': 'string',
  'displayName?': 'string',
  'displayNameHtml?': 'string',
  'dockerAuthenticationFlow?': 'string',
  'duplicateEmailsAllowed?': 'boolean',
  'editUsernameAllowed?': 'boolean',
  'emailTheme?': 'string',
  'enabled?': 'boolean',
  'enabledEventTypes?': 'string[]',
  'eventsEnabled?': 'boolean',
  'eventsExpiration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'eventsListeners?': 'string[]',
  'failureFactor?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'federatedUsers?': type(UserRepresentationSchema).array(),
  'groups?': type(GroupRepresentationSchema).array(),
  'id?': 'string',
  'identityProviderMappers?': type(IdentityProviderMapperRepresentationSchema).array(),
  'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
  'internationalizationEnabled?': 'boolean',
  'keycloakVersion?': 'string',
  'loginTheme?': 'string',
  'loginWithEmailAllowed?': 'boolean',
  'maxDeltaTimeSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxFailureWaitSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minimumQuickLoginWaitSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offlineSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offlineSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offlineSessionMaxLifespanEnabled?': 'boolean',
  'otpPolicyAlgorithm?': 'string',
  'otpPolicyDigits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyInitialCounter?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyLookAheadWindow?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyType?': 'string',
  'otpSupportedApplications?': 'string[]',
  'passwordPolicy?': 'string',
  'permanentLockout?': 'boolean',
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
  'quickLoginCheckMilliSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'realm?': 'string',
  'refreshTokenMaxReuse?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'registrationAllowed?': 'boolean',
  'registrationEmailAsUsername?': 'boolean',
  'registrationFlow?': 'string',
  'rememberMe?': 'boolean',
  'requiredActions?': type(RequiredActionProviderRepresentationSchema).array(),
  'resetCredentialsFlow?': 'string',
  'resetPasswordAllowed?': 'boolean',
  'revokeRefreshToken?': 'boolean',
  'roles?': RolesRepresentationSchema,
  'scopeMappings?': type(ScopeMappingRepresentationSchema).array(),
  'smtpServer?': 'unknown',
  'sslRequired?': 'string',
  'ssoSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ssoSessionIdleTimeoutRememberMe?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ssoSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ssoSessionMaxLifespanRememberMe?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'supportedLocales?': 'string[]',
  'userFederationMappers?': type(UserFederationMapperRepresentationSchema).array(),
  'userFederationProviders?': type(UserFederationProviderRepresentationSchema).array(),
  'userManagedAccessAllowed?': 'boolean',
  'users?': type(UserRepresentationSchema).array(),
  'verifyEmail?': 'boolean',
  'waitIncrementSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webAuthnPolicyAcceptableAaguids?': 'string[]',
  'webAuthnPolicyAttestationConveyancePreference?': 'string',
  'webAuthnPolicyAuthenticatorAttachment?': 'string',
  'webAuthnPolicyAvoidSameAuthenticatorRegister?': 'boolean',
  'webAuthnPolicyCreateTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webAuthnPolicyPasswordlessAcceptableAaguids?': 'string[]',
  'webAuthnPolicyPasswordlessAttestationConveyancePreference?': 'string',
  'webAuthnPolicyPasswordlessAuthenticatorAttachment?': 'string',
  'webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister?': 'boolean',
  'webAuthnPolicyPasswordlessCreateTimeout?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webAuthnPolicyPasswordlessRequireResidentKey?': 'string',
  'webAuthnPolicyPasswordlessRpEntityName?': 'string',
  'webAuthnPolicyPasswordlessRpId?': 'string',
  'webAuthnPolicyPasswordlessSignatureAlgorithms?': 'string[]',
  'webAuthnPolicyPasswordlessUserVerificationRequirement?': 'string',
  'webAuthnPolicyRequireResidentKey?': 'string',
  'webAuthnPolicyRpEntityName?': 'string',
  'webAuthnPolicyRpId?': 'string',
  'webAuthnPolicySignatureAlgorithms?': 'string[]',
  'webAuthnPolicyUserVerificationRequirement?': 'string',
})

export type RealmRepresentationSchema = typeof RealmRepresentationSchema.infer

export const SystemInfoRepresentationSchema = type({
  'fileEncoding?': 'string',
  'javaHome?': 'string',
  'javaRuntime?': 'string',
  'javaVendor?': 'string',
  'javaVersion?': 'string',
  'javaVm?': 'string',
  'javaVmVersion?': 'string',
  'osArchitecture?': 'string',
  'osName?': 'string',
  'osVersion?': 'string',
  'serverTime?': 'string',
  'uptime?': 'string',
  'uptimeMillis?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'userDir?': 'string',
  'userLocale?': 'string',
  'userName?': 'string',
  'userTimezone?': 'string',
  'version?': 'string',
})

export type SystemInfoRepresentationSchema = typeof SystemInfoRepresentationSchema.infer

export const ServerInfoRepresentationSchema = type({
  'builtinProtocolMappers?': 'unknown',
  'clientImporters?': 'unknown[]',
  'clientInstallations?': 'unknown',
  'componentTypes?': 'unknown',
  'enums?': 'unknown',
  'identityProviders?': 'unknown[]',
  'memoryInfo?': MemoryInfoRepresentationSchema,
  'passwordPolicies?': type(PasswordPolicyTypeRepresentationSchema).array(),
  'profileInfo?': ProfileInfoRepresentationSchema,
  'protocolMapperTypes?': 'unknown',
  'providers?': 'unknown',
  'socialProviders?': 'unknown[]',
  'systemInfo?': SystemInfoRepresentationSchema,
  'themes?': 'unknown',
})

export type ServerInfoRepresentationSchema = typeof ServerInfoRepresentationSchema.infer

export const SpiInfoRepresentationSchema = type({ 'internal?': 'boolean', 'providers?': 'unknown' })

export type SpiInfoRepresentationSchema = typeof SpiInfoRepresentationSchema.infer

export const SynchronizationResultSchema = type({
  'added?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'failed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ignored?': 'boolean',
  'removed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': 'string',
  'updated?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type SynchronizationResultSchema = typeof SynchronizationResultSchema.infer

export const TestLdapConnectionRepresentationSchema = type({
  'action?': 'string',
  'bindCredential?': 'string',
  'bindDn?': 'string',
  'componentId?': 'string',
  'connectionTimeout?': 'string',
  'connectionUrl?': 'string',
  'startTls?': 'string',
  'useTruststoreSpi?': 'string',
})

export type TestLdapConnectionRepresentationSchema =
  typeof TestLdapConnectionRepresentationSchema.infer

export const UserSessionRepresentationSchema = type({
  'clients?': 'unknown',
  'id?': 'string',
  'ipAddress?': 'string',
  'lastAccess?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'userId?': 'string',
  'username?': 'string',
})

export type UserSessionRepresentationSchema = typeof UserSessionRepresentationSchema.infer
