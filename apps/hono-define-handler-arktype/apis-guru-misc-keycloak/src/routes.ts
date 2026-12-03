import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AddressClaimSetSchema = type({
  'country?': 'string',
  'formatted?': 'string',
  'locality?': 'string',
  'postal_code?': 'string',
  'region?': 'string',
  'street_address?': 'string',
})

export type AddressClaimSet = typeof AddressClaimSetSchema.infer

export const PermissionSchema = type({
  'claims?': 'unknown',
  'rsid?': 'string',
  'rsname?': 'string',
  'scopes?': 'string[]',
})

export type Permission = typeof PermissionSchema.infer

export const AccessTokenAuthorizationSchema = type({
  'permissions?': type(PermissionSchema).array(),
})

export type AccessTokenAuthorization = typeof AccessTokenAuthorizationSchema.infer

export const AccessTokenCertConfSchema = type({ 'x5t#S256?': 'string' })

export type AccessTokenCertConf = typeof AccessTokenCertConfSchema.infer

export const AccessTokenAccessSchema = type({ 'roles?': 'string[]', 'verify_caller?': 'boolean' })

export type AccessTokenAccess = typeof AccessTokenAccessSchema.infer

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

export type AccessToken = typeof AccessTokenSchema.infer

export const AuthDetailsRepresentationSchema = type({
  'clientId?': 'string',
  'ipAddress?': 'string',
  'realmId?': 'string',
  'userId?': 'string',
})

export type AuthDetailsRepresentation = typeof AuthDetailsRepresentationSchema.infer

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

export type AdminEventRepresentation = typeof AdminEventRepresentationSchema.infer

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

export type AuthenticationExecutionExportRepresentation =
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

export type AuthenticationExecutionInfoRepresentation =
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

export type AuthenticationExecutionRepresentation =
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

export type AuthenticationFlowRepresentation = typeof AuthenticationFlowRepresentationSchema.infer

export const ConfigPropertyRepresentationSchema = type({
  'defaultValue?': type({}),
  'helpText?': 'string',
  'label?': 'string',
  'name?': 'string',
  'options?': 'string[]',
  'secret?': 'boolean',
  'type?': 'string',
})

export type ConfigPropertyRepresentation = typeof ConfigPropertyRepresentationSchema.infer

export const AuthenticatorConfigInfoRepresentationSchema = type({
  'helpText?': 'string',
  'name?': 'string',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
  'providerId?': 'string',
})

export type AuthenticatorConfigInfoRepresentation =
  typeof AuthenticatorConfigInfoRepresentationSchema.infer

export const AuthenticatorConfigRepresentationSchema = type({
  'alias?': 'string',
  'config?': 'unknown',
  'id?': 'string',
})

export type AuthenticatorConfigRepresentation = typeof AuthenticatorConfigRepresentationSchema.infer

export const CertificateRepresentationSchema = type({
  'certificate?': 'string',
  'kid?': 'string',
  'privateKey?': 'string',
  'publicKey?': 'string',
})

export type CertificateRepresentation = typeof CertificateRepresentationSchema.infer

export const ClientInitialAccessCreatePresentationSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ClientInitialAccessCreatePresentation =
  typeof ClientInitialAccessCreatePresentationSchema.infer

export const ClientInitialAccessPresentationSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string',
  'remainingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timestamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'token?': 'string',
})

export type ClientInitialAccessPresentation = typeof ClientInitialAccessPresentationSchema.infer

export const RoleRepresentationCompositesSchema = type({
  'client?': 'unknown',
  'realm?': 'string[]',
})

export type RoleRepresentationComposites = typeof RoleRepresentationCompositesSchema.infer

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

export type RoleRepresentation = typeof RoleRepresentationSchema.infer

export const ClientMappingsRepresentationSchema = type({
  'client?': 'string',
  'id?': 'string',
  'mappings?': type(RoleRepresentationSchema).array(),
})

export type ClientMappingsRepresentation = typeof ClientMappingsRepresentationSchema.infer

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

export type PolicyRepresentation = typeof PolicyRepresentationSchema.infer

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

export type ResourceRepresentation = typeof ResourceRepresentationSchema.infer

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

export type ScopeRepresentation = typeof ScopeRepresentationSchema.infer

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

export type ResourceServerRepresentation = typeof ResourceServerRepresentationSchema.infer

export const ProtocolMapperRepresentationSchema = type({
  'config?': 'unknown',
  'id?': 'string',
  'name?': 'string',
  'protocol?': 'string',
  'protocolMapper?': 'string',
})

export type ProtocolMapperRepresentation = typeof ProtocolMapperRepresentationSchema.infer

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

export type ClientRepresentation = typeof ClientRepresentationSchema.infer

export const ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema = type({
  'containerId?': 'string',
  'containerName?': 'string',
  'containerType?': 'string',
  'mapperId?': 'string',
  'mapperName?': 'string',
  'protocolMapper?': 'string',
})

export type ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentation =
  typeof ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema.infer

export const ClientScopeRepresentationSchema = type({
  'attributes?': 'unknown',
  'description?': 'string',
  'id?': 'string',
  'name?': 'string',
  'protocol?': 'string',
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
})

export type ClientScopeRepresentation = typeof ClientScopeRepresentationSchema.infer

export const MultivaluedHashMapSchema = type({
  'empty?': 'boolean',
  'loadFactor?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'threshold?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MultivaluedHashMap = typeof MultivaluedHashMapSchema.infer

export const ComponentExportRepresentationSchema = type({
  'config?': MultivaluedHashMapSchema,
  'id?': 'string',
  'name?': 'string',
  'providerId?': 'string',
  'subComponents?': MultivaluedHashMapSchema,
  'subType?': 'string',
})

export type ComponentExportRepresentation = typeof ComponentExportRepresentationSchema.infer

export const ComponentRepresentationSchema = type({
  'config?': MultivaluedHashMapSchema,
  'id?': 'string',
  'name?': 'string',
  'parentId?': 'string',
  'providerId?': 'string',
  'providerType?': 'string',
  'subType?': 'string',
})

export type ComponentRepresentation = typeof ComponentRepresentationSchema.infer

export const ComponentTypeRepresentationSchema = type({
  'helpText?': 'string',
  'id?': 'string',
  'metadata?': 'unknown',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
})

export type ComponentTypeRepresentation = typeof ComponentTypeRepresentationSchema.infer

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

export type CredentialRepresentation = typeof CredentialRepresentationSchema.infer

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

export type EventRepresentation = typeof EventRepresentationSchema.infer

export const FederatedIdentityRepresentationSchema = type({
  'identityProvider?': 'string',
  'userId?': 'string',
  'userName?': 'string',
})

export type FederatedIdentityRepresentation = typeof FederatedIdentityRepresentationSchema.infer

export const GlobalRequestResultSchema = type({
  'failedRequests?': 'string[]',
  'successRequests?': 'string[]',
})

export type GlobalRequestResult = typeof GlobalRequestResultSchema.infer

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

export type GroupRepresentation = typeof GroupRepresentationSchema.infer

export const IdentityProviderMapperRepresentationSchema = type({
  'config?': 'unknown',
  'id?': 'string',
  'identityProviderAlias?': 'string',
  'identityProviderMapper?': 'string',
  'name?': 'string',
})

export type IdentityProviderMapperRepresentation =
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

export type IdentityProviderRepresentation = typeof IdentityProviderRepresentationSchema.infer

export const KeyStoreConfigSchema = type({
  'format?': 'string',
  'keyAlias?': 'string',
  'keyPassword?': 'string',
  'realmAlias?': 'string',
  'realmCertificate?': 'boolean',
  'storePassword?': 'string',
})

export type KeyStoreConfig = typeof KeyStoreConfigSchema.infer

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

export type KeysMetadataRepresentationKeyMetadataRepresentation =
  typeof KeysMetadataRepresentationKeyMetadataRepresentationSchema.infer

export const KeysMetadataRepresentationSchema = type({
  'active?': 'unknown',
  'keys?': type(KeysMetadataRepresentationKeyMetadataRepresentationSchema).array(),
})

export type KeysMetadataRepresentation = typeof KeysMetadataRepresentationSchema.infer

export const ManagementPermissionReferenceSchema = type({
  'enabled?': 'boolean',
  'resource?': 'string',
  'scopePermissions?': 'unknown',
})

export type ManagementPermissionReference = typeof ManagementPermissionReferenceSchema.infer

export const MappingsRepresentationSchema = type({
  'clientMappings?': 'unknown',
  'realmMappings?': type(RoleRepresentationSchema).array(),
})

export type MappingsRepresentation = typeof MappingsRepresentationSchema.infer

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

export type MemoryInfoRepresentation = typeof MemoryInfoRepresentationSchema.infer

export const RolesRepresentationSchema = type({
  'client?': 'unknown',
  'realm?': type(RoleRepresentationSchema).array(),
})

export type RolesRepresentation = typeof RolesRepresentationSchema.infer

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

export type UserConsentRepresentation = typeof UserConsentRepresentationSchema.infer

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

export type UserRepresentation = typeof UserRepresentationSchema.infer

export const PartialImportRepresentationSchema = type({
  'clients?': type(ClientRepresentationSchema).array(),
  'groups?': type(GroupRepresentationSchema).array(),
  'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
  'ifResourceExists?': 'string',
  'policy?': "'SKIP' | 'OVERWRITE' | 'FAIL'",
  'roles?': RolesRepresentationSchema,
  'users?': type(UserRepresentationSchema).array(),
})

export type PartialImportRepresentation = typeof PartialImportRepresentationSchema.infer

export const PasswordPolicyTypeRepresentationSchema = type({
  'configType?': 'string',
  'defaultValue?': 'string',
  'displayName?': 'string',
  'id?': 'string',
  'multipleSupported?': 'boolean',
})

export type PasswordPolicyTypeRepresentation = typeof PasswordPolicyTypeRepresentationSchema.infer

export const ProfileInfoRepresentationSchema = type({
  'disabledFeatures?': 'string[]',
  'experimentalFeatures?': 'string[]',
  'name?': 'string',
  'previewFeatures?': 'string[]',
})

export type ProfileInfoRepresentation = typeof ProfileInfoRepresentationSchema.infer

export const ProviderRepresentationSchema = type({
  'operationalInfo?': 'unknown',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ProviderRepresentation = typeof ProviderRepresentationSchema.infer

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

export type RealmEventsConfigRepresentation = typeof RealmEventsConfigRepresentationSchema.infer

export const RequiredActionProviderRepresentationSchema = type({
  'alias?': 'string',
  'config?': 'unknown',
  'defaultAction?': 'boolean',
  'enabled?': 'boolean',
  'name?': 'string',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'providerId?': 'string',
})

export type RequiredActionProviderRepresentation =
  typeof RequiredActionProviderRepresentationSchema.infer

export const ScopeMappingRepresentationSchema = type({
  'client?': 'string',
  'clientScope?': 'string',
  'roles?': 'string[]',
  'self?': 'string',
})

export type ScopeMappingRepresentation = typeof ScopeMappingRepresentationSchema.infer

export const UserFederationMapperRepresentationSchema = type({
  'config?': 'unknown',
  'federationMapperType?': 'string',
  'federationProviderDisplayName?': 'string',
  'id?': 'string',
  'name?': 'string',
})

export type UserFederationMapperRepresentation =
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

export type UserFederationProviderRepresentation =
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

export type RealmRepresentation = typeof RealmRepresentationSchema.infer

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

export type SystemInfoRepresentation = typeof SystemInfoRepresentationSchema.infer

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

export type ServerInfoRepresentation = typeof ServerInfoRepresentationSchema.infer

export const SpiInfoRepresentationSchema = type({ 'internal?': 'boolean', 'providers?': 'unknown' })

export type SpiInfoRepresentation = typeof SpiInfoRepresentationSchema.infer

export const SynchronizationResultSchema = type({
  'added?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'failed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ignored?': 'boolean',
  'removed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': 'string',
  'updated?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type SynchronizationResult = typeof SynchronizationResultSchema.infer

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

export type TestLdapConnectionRepresentation = typeof TestLdapConnectionRepresentationSchema.infer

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

export type UserSessionRepresentation = typeof UserSessionRepresentationSchema.infer

export const AccessTokenSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getHandler = defineHandler({
  response: { '~standard': ServerInfoRepresentationSchema['~standard'] },
})

export const postHandler = defineHandler({
  json: { '~standard': RealmRepresentationSchema['~standard'] },
})

export const getIdNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': RealmRepresentationSchema['~standard'] },
})

export const putRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': RealmRepresentationSchema['~standard'] },
})

export const deleteRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const getRealmAdminEventsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'authClient?': 'string',
      'authIpAddress?': 'string',
      'authRealm?': 'string',
      'authUser?': 'string',
      'dateFrom?': 'string',
      'dateTo?': 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'operationTypes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'resourcePath?': 'string',
      'resourceTypes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(AdminEventRepresentationSchema).array()['~standard'] },
})

export const deleteRealmAdminEventsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const deleteRealmAttackDetectionBruteForceUsersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const getRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', userId: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', userId: 'string' })['~standard'] },
})

export const getRealmAuthenticationAuthenticatorProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const getRealmAuthenticationClientAuthenticatorProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const getRealmAuthenticationConfigDescriptionProviderIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', providerId: 'string' })['~standard'] },
  response: { '~standard': AuthenticatorConfigInfoRepresentationSchema['~standard'] },
})

export const getRealmAuthenticationConfigIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': AuthenticatorConfigRepresentationSchema['~standard'] },
})

export const putRealmAuthenticationConfigIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': AuthenticatorConfigRepresentationSchema['~standard'] },
})

export const deleteRealmAuthenticationConfigIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const postRealmAuthenticationExecutionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': AuthenticationExecutionRepresentationSchema['~standard'] },
})

export const getRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', executionId: 'string' })['~standard'] },
})

export const deleteRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', executionId: 'string' })['~standard'] },
})

export const postRealmAuthenticationExecutionsExecutionIdConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', executionId: 'string' })['~standard'] },
  json: { '~standard': AuthenticatorConfigRepresentationSchema['~standard'] },
})

export const postRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', executionId: 'string' })['~standard'] },
})

export const postRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', executionId: 'string' })['~standard'] },
})

export const getRealmAuthenticationFlowsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(AuthenticationFlowRepresentationSchema).array()['~standard'] },
})

export const postRealmAuthenticationFlowsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': AuthenticationFlowRepresentationSchema['~standard'] },
})

export const postRealmAuthenticationFlowsFlowAliasCopyHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', flowAlias: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
})

export const getRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', flowAlias: 'string' })['~standard'] },
})

export const putRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', flowAlias: 'string' })['~standard'] },
  json: { '~standard': AuthenticationExecutionInfoRepresentationSchema['~standard'] },
})

export const postRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', flowAlias: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
})

export const postRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', flowAlias: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
})

export const getRealmAuthenticationFlowsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': AuthenticationFlowRepresentationSchema['~standard'] },
})

export const putRealmAuthenticationFlowsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': AuthenticationFlowRepresentationSchema['~standard'] },
})

export const deleteRealmAuthenticationFlowsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const getRealmAuthenticationFormActionProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const getRealmAuthenticationFormProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const getRealmAuthenticationPerClientConfigDescriptionHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRealmAuthenticationRegisterRequiredActionHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
})

export const getRealmAuthenticationRequiredActionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(RequiredActionProviderRepresentationSchema).array()['~standard'] },
})

export const getRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  response: { '~standard': RequiredActionProviderRepresentationSchema['~standard'] },
})

export const putRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  json: { '~standard': RequiredActionProviderRepresentationSchema['~standard'] },
})

export const deleteRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
})

export const postRealmAuthenticationRequiredActionsAliasLowerPriorityHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
})

export const postRealmAuthenticationRequiredActionsAliasRaisePriorityHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
})

export const getRealmAuthenticationUnregisteredRequiredActionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const postRealmClearKeysCacheHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const postRealmClearRealmCacheHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const postRealmClearUserCacheHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const postRealmClientDescriptionConverterHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': ClientRepresentationSchema['~standard'] },
})

export const getRealmClientRegistrationPolicyProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(ComponentTypeRepresentationSchema).array()['~standard'] },
})

export const getRealmClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(ClientScopeRepresentationSchema).array()['~standard'] },
})

export const postRealmClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ClientScopeRepresentationSchema['~standard'] },
})

export const getRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: { '~standard': type({ realm: 'string', id1: 'string', id2: 'string' })['~standard'] },
  response: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
})

export const putRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: { '~standard': type({ realm: 'string', id1: 'string', id2: 'string' })['~standard'] },
  json: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
})

export const deleteRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: { '~standard': type({ realm: 'string', id1: 'string', id2: 'string' })['~standard'] },
})

export const getRealmClientScopesIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ClientScopeRepresentationSchema['~standard'] },
})

export const putRealmClientScopesIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': ClientScopeRepresentationSchema['~standard'] },
})

export const deleteRealmClientScopesIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const postRealmClientScopesIdProtocolMappersAddModelsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
})

export const getRealmClientScopesIdProtocolMappersModelsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
})

export const postRealmClientScopesIdProtocolMappersModelsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
})

export const getRealmClientScopesIdProtocolMappersProtocolProtocolHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', protocol: 'string' })['~standard'] },
  response: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
})

export const getRealmClientScopesIdScopeMappingsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': MappingsRepresentationSchema['~standard'] },
})

export const getRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientScopesIdScopeMappingsClientsClientAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientScopesIdScopeMappingsClientsClientCompositeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientScopesIdScopeMappingsRealmAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientScopesIdScopeMappingsRealmCompositeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientSessionStatsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const getRealmClientsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'clientId?': 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'viewableOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ClientRepresentationSchema).array()['~standard'] },
})

export const postRealmClientsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ClientRepresentationSchema['~standard'] },
})

export const getRealmClientsInitialAccessHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(ClientInitialAccessPresentationSchema).array()['~standard'] },
})

export const postRealmClientsInitialAccessHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ClientInitialAccessCreatePresentationSchema['~standard'] },
  response: { '~standard': ClientInitialAccessPresentationSchema['~standard'] },
})

export const deleteRealmClientsInitialAccessIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const getRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: { '~standard': type({ realm: 'string', id1: 'string', id2: 'string' })['~standard'] },
  response: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
})

export const putRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: { '~standard': type({ realm: 'string', id1: 'string', id2: 'string' })['~standard'] },
  json: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
})

export const deleteRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: { '~standard': type({ realm: 'string', id1: 'string', id2: 'string' })['~standard'] },
})

export const getRealmClientsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ClientRepresentationSchema['~standard'] },
})

export const putRealmClientsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': ClientRepresentationSchema['~standard'] },
})

export const deleteRealmClientsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const getRealmClientsIdCertificatesAttrHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', attr: 'string' })['~standard'] },
  response: { '~standard': CertificateRepresentationSchema['~standard'] },
})

export const postRealmClientsIdCertificatesAttrDownloadHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', attr: 'string' })['~standard'] },
  json: { '~standard': KeyStoreConfigSchema['~standard'] },
})

export const postRealmClientsIdCertificatesAttrGenerateHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', attr: 'string' })['~standard'] },
  response: { '~standard': CertificateRepresentationSchema['~standard'] },
})

export const postRealmClientsIdCertificatesAttrGenerateAndDownloadHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', attr: 'string' })['~standard'] },
  json: { '~standard': KeyStoreConfigSchema['~standard'] },
})

export const postRealmClientsIdCertificatesAttrUploadHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', attr: 'string' })['~standard'] },
  response: { '~standard': CertificateRepresentationSchema['~standard'] },
})

export const postRealmClientsIdCertificatesAttrUploadCertificateHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', attr: 'string' })['~standard'] },
  response: { '~standard': CertificateRepresentationSchema['~standard'] },
})

export const getRealmClientsIdClientSecretHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': CredentialRepresentationSchema['~standard'] },
})

export const postRealmClientsIdClientSecretHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': CredentialRepresentationSchema['~standard'] },
})

export const getRealmClientsIdDefaultClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(ClientScopeRepresentationSchema).array()['~standard'] },
})

export const putRealmClientsIdDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', clientScopeId: 'string' })['~standard'],
  },
})

export const deleteRealmClientsIdDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', clientScopeId: 'string' })['~standard'],
  },
})

export const getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'scope?': 'string', 'userId?': 'string' })['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const getRealmClientsIdEvaluateScopesProtocolMappersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'scope?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema,
    ).array()['~standard'],
  },
})

export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', id: 'string', roleContainerId: 'string' })['~standard'],
    },
    query: { '~standard': type({ 'scope?': 'string' })['~standard'] },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', id: 'string', roleContainerId: 'string' })['~standard'],
    },
    query: { '~standard': type({ 'scope?': 'string' })['~standard'] },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getRealmClientsIdInstallationProvidersProviderIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', providerId: 'string' })['~standard'],
  },
})

export const getRealmClientsIdManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putRealmClientsIdManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const postRealmClientsIdNodesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
})

export const deleteRealmClientsIdNodesNodeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', node: 'string' })['~standard'] },
})

export const getRealmClientsIdOfflineSessionCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRealmClientsIdOfflineSessionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserSessionRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdOptionalClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(ClientScopeRepresentationSchema).array()['~standard'] },
})

export const putRealmClientsIdOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', clientScopeId: 'string' })['~standard'],
  },
})

export const deleteRealmClientsIdOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', clientScopeId: 'string' })['~standard'],
  },
})

export const postRealmClientsIdProtocolMappersAddModelsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdProtocolMappersModelsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
})

export const postRealmClientsIdProtocolMappersModelsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
})

export const getRealmClientsIdProtocolMappersProtocolProtocolHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', protocol: 'string' })['~standard'] },
  response: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
})

export const postRealmClientsIdPushRevocationHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': GlobalRequestResultSchema['~standard'] },
})

export const postRealmClientsIdRegistrationAccessTokenHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ClientRepresentationSchema['~standard'] },
})

export const getRealmClientsIdRolesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmClientsIdRolesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const getRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string' })['~standard'],
  },
  response: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const putRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string' })['~standard'],
  },
  json: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const deleteRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string' })['~standard'],
  },
})

export const getRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string' })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string' })['~standard'],
  },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string' })['~standard'],
  },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdRolesRoleNameCompositesClientsClientHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string', client: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdRolesRoleNameCompositesRealmHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string' })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdRolesRoleNameGroupsHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string' })['~standard'],
  },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putRealmClientsIdRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string' })['~standard'],
  },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const getRealmClientsIdRolesRoleNameUsersHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', 'role-name': 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdScopeMappingsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': MappingsRepresentationSchema['~standard'] },
})

export const getRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdScopeMappingsClientsClientAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdScopeMappingsClientsClientCompositeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdScopeMappingsRealmAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdScopeMappingsRealmCompositeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmClientsIdServiceAccountUserHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': UserRepresentationSchema['~standard'] },
})

export const getRealmClientsIdSessionCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRealmClientsIdTestNodesAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': GlobalRequestResultSchema['~standard'] },
})

export const getRealmClientsIdUserSessionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserSessionRepresentationSchema).array()['~standard'] },
})

export const getRealmComponentsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'name?': 'string', 'parent?': 'string', 'type?': 'string' })['~standard'],
  },
  response: { '~standard': type(ComponentRepresentationSchema).array()['~standard'] },
})

export const postRealmComponentsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ComponentRepresentationSchema['~standard'] },
})

export const getRealmComponentsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ComponentRepresentationSchema['~standard'] },
})

export const putRealmComponentsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': ComponentRepresentationSchema['~standard'] },
})

export const deleteRealmComponentsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const getRealmComponentsIdSubComponentTypesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'type?': 'string' })['~standard'] },
  response: { '~standard': type(ComponentTypeRepresentationSchema).array()['~standard'] },
})

export const getRealmCredentialRegistratorsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getRealmDefaultDefaultClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(ClientScopeRepresentationSchema).array()['~standard'] },
})

export const putRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', clientScopeId: 'string' })['~standard'] },
})

export const deleteRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', clientScopeId: 'string' })['~standard'] },
})

export const getRealmDefaultGroupsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
})

export const putRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', groupId: 'string' })['~standard'] },
})

export const deleteRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', groupId: 'string' })['~standard'] },
})

export const getRealmDefaultOptionalClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(ClientScopeRepresentationSchema).array()['~standard'] },
})

export const putRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', clientScopeId: 'string' })['~standard'] },
})

export const deleteRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', clientScopeId: 'string' })['~standard'] },
})

export const getRealmEventsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'client?': 'string',
      'dateFrom?': 'string',
      'dateTo?': 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ipAddress?': 'string',
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'user?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(EventRepresentationSchema).array()['~standard'] },
})

export const deleteRealmEventsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const getRealmEventsConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': RealmEventsConfigRepresentationSchema['~standard'] },
})

export const putRealmEventsConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': RealmEventsConfigRepresentationSchema['~standard'] },
})

export const getRealmGroupByPathPathHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', path: 'string' })['~standard'] },
  response: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const getRealmGroupsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
})

export const postRealmGroupsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const getRealmGroupsCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'search?': 'string',
      'top?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRealmGroupsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const putRealmGroupsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const deleteRealmGroupsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const postRealmGroupsIdChildrenHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const getRealmGroupsIdManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putRealmGroupsIdManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const getRealmGroupsIdMembersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserRepresentationSchema).array()['~standard'] },
})

export const getRealmGroupsIdRoleMappingsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': MappingsRepresentationSchema['~standard'] },
})

export const getRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmGroupsIdRoleMappingsClientsClientAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmGroupsIdRoleMappingsClientsClientCompositeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmGroupsIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmGroupsIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmIdentityProviderImportConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRealmIdentityProviderInstancesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(IdentityProviderRepresentationSchema).array()['~standard'] },
})

export const postRealmIdentityProviderInstancesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': IdentityProviderRepresentationSchema['~standard'] },
})

export const getRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  response: { '~standard': IdentityProviderRepresentationSchema['~standard'] },
})

export const putRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  json: { '~standard': IdentityProviderRepresentationSchema['~standard'] },
})

export const deleteRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
})

export const getRealmIdentityProviderInstancesAliasExportHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': 'string' })['~standard'] },
})

export const getRealmIdentityProviderInstancesAliasManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putRealmIdentityProviderInstancesAliasManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const getRealmIdentityProviderInstancesAliasMapperTypesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
})

export const getRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  response: { '~standard': type(IdentityProviderMapperRepresentationSchema).array()['~standard'] },
})

export const postRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  json: { '~standard': IdentityProviderMapperRepresentationSchema['~standard'] },
})

export const getRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string', id: 'string' })['~standard'] },
  response: { '~standard': IdentityProviderMapperRepresentationSchema['~standard'] },
})

export const putRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string', id: 'string' })['~standard'] },
  json: { '~standard': IdentityProviderMapperRepresentationSchema['~standard'] },
})

export const deleteRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string', id: 'string' })['~standard'] },
})

export const getRealmIdentityProviderProvidersProviderIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', provider_id: 'string' })['~standard'] },
})

export const getRealmKeysHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': KeysMetadataRepresentationSchema['~standard'] },
})

export const postRealmLogoutAllHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const postRealmPartialExportHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'exportClients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exportGroupsAndRoles?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': RealmRepresentationSchema['~standard'] },
})

export const postRealmPartialImportHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': PartialImportRepresentationSchema['~standard'] },
})

export const postRealmPushRevocationHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const getRealmRolesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmRolesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const getRealmRolesByIdRoleIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  response: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const putRealmRolesByIdRoleIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  json: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const deleteRealmRolesByIdRoleIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
})

export const getRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmRolesByIdRoleIdCompositesClientsClientHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'role-id': 'string', client: 'string' })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmRolesByIdRoleIdCompositesRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const getRealmRolesRoleNameHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  response: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const putRealmRolesRoleNameHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  json: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const deleteRealmRolesRoleNameHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
})

export const getRealmRolesRoleNameCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmRolesRoleNameCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteRealmRolesRoleNameCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmRolesRoleNameCompositesClientsClientHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'role-name': 'string', client: 'string' })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmRolesRoleNameCompositesRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmRolesRoleNameGroupsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
})

export const getRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const getRealmRolesRoleNameUsersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserRepresentationSchema).array()['~standard'] },
})

export const deleteRealmSessionsSessionHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', session: 'string' })['~standard'] },
})

export const postRealmTestLDAPConnectionHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': TestLdapConnectionRepresentationSchema['~standard'] },
})

export const postRealmTestSMTPConnectionHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
})

export const getRealmUserStorageIdNameHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRealmUserStorageIdRemoveImportedUsersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const postRealmUserStorageIdSyncHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'action?': 'string' })['~standard'] },
  response: { '~standard': SynchronizationResultSchema['~standard'] },
})

export const postRealmUserStorageIdUnlinkUsersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const postRealmUserStorageParentIdMappersIdSyncHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', parentId: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'direction?': 'string' })['~standard'] },
  response: { '~standard': SynchronizationResultSchema['~standard'] },
})

export const getRealmUsersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'email?': 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'firstName?': 'string',
      'lastName?': 'string',
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': 'string',
      'username?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserRepresentationSchema).array()['~standard'] },
})

export const postRealmUsersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': UserRepresentationSchema['~standard'] },
})

export const getRealmUsersManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putRealmUsersManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const getRealmUsersCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'email?': 'string',
      'firstName?': 'string',
      'lastName?': 'string',
      'search?': 'string',
      'username?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getRealmUsersIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': UserRepresentationSchema['~standard'] },
})

export const putRealmUsersIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': UserRepresentationSchema['~standard'] },
})

export const deleteRealmUsersIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const getRealmUsersIdConfiguredUserStorageCredentialTypesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getRealmUsersIdConsentsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const deleteRealmUsersIdConsentsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
})

export const getRealmUsersIdCredentialsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(CredentialRepresentationSchema).array()['~standard'] },
})

export const deleteRealmUsersIdCredentialsCredentialIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', credentialId: 'string' })['~standard'],
  },
})

export const postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        realm: 'string',
        id: 'string',
        credentialId: 'string',
        newPreviousCredentialId: 'string',
      })['~standard'],
    },
  })

export const postRealmUsersIdCredentialsCredentialIdMoveToFirstHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', credentialId: 'string' })['~standard'],
  },
})

export const putRealmUsersIdCredentialsCredentialIdUserLabelHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', credentialId: 'string' })['~standard'],
  },
})

export const putRealmUsersIdDisableCredentialTypesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
})

export const putRealmUsersIdExecuteActionsEmailHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'client_id?': 'string',
      'lifespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'redirect_uri?': 'string',
    })['~standard'],
  },
  json: { '~standard': type('string[]')['~standard'] },
})

export const getRealmUsersIdFederatedIdentityHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(FederatedIdentityRepresentationSchema).array()['~standard'] },
})

export const postRealmUsersIdFederatedIdentityProviderHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', provider: 'string' })['~standard'] },
  json: { '~standard': FederatedIdentityRepresentationSchema['~standard'] },
})

export const deleteRealmUsersIdFederatedIdentityProviderHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', provider: 'string' })['~standard'] },
})

export const getRealmUsersIdGroupsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
})

export const getRealmUsersIdGroupsCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'search?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRealmUsersIdGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', groupId: 'string' })['~standard'] },
})

export const deleteRealmUsersIdGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', groupId: 'string' })['~standard'] },
})

export const postRealmUsersIdImpersonationHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRealmUsersIdLogoutHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const getRealmUsersIdOfflineSessionsClientIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': type(UserSessionRepresentationSchema).array()['~standard'] },
})

export const putRealmUsersIdResetPasswordHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': CredentialRepresentationSchema['~standard'] },
})

export const getRealmUsersIdRoleMappingsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': MappingsRepresentationSchema['~standard'] },
})

export const getRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmUsersIdRoleMappingsClientsClientAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmUsersIdRoleMappingsClientsClientCompositeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string', client: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmUsersIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getRealmUsersIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const putRealmUsersIdSendVerifyEmailHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'client_id?': 'string', 'redirect_uri?': 'string' })['~standard'] },
})

export const getRealmUsersIdSessionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(UserSessionRepresentationSchema).array()['~standard'] },
})
