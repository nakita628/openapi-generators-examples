import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const LogicSchema = type("'POSITIVE' | 'NEGATIVE'")

export type Logic = typeof LogicSchema.infer

export const DecisionStrategySchema = type("'AFFIRMATIVE' | 'UNANIMOUS' | 'CONSENSUS'")

export type DecisionStrategy = typeof DecisionStrategySchema.infer

export const ResourceOwnerRepresentationSchema = type({ 'id?': 'string', 'name?': 'string' })

export type ResourceOwnerRepresentation = typeof ResourceOwnerRepresentationSchema.infer

export const ResourceRepresentationSchema = scope({
  ResourceOwnerRepresentationSchema: ResourceOwnerRepresentationSchema,
  LogicSchema: LogicSchema,
  DecisionStrategySchema: DecisionStrategySchema,
  ScopeRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'iconUri?': 'string',
    'policies?': 'PolicyRepresentationSchema[]',
    'resources?': 'ResourceRepresentationSchema[]',
    'displayName?': 'string',
  },
  ResourceRepresentationSchema: {
    '_id?': 'string',
    'name?': 'string',
    'uris?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'type?': 'string',
    'scopes?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'icon_uri?': 'string',
    'owner?': 'ResourceOwnerRepresentationSchema',
    'ownerManagedAccess?': 'boolean',
    'displayName?': 'string',
    'attributes?': { '[string]': 'string[]' },
    'uri?': 'string',
    'scopesUma?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
  },
  PolicyRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'description?': 'string',
    'type?': 'string',
    'policies?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'resources?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'scopes?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'logic?': 'LogicSchema',
    'decisionStrategy?': 'DecisionStrategySchema',
    'owner?': 'string',
    'resourceType?': 'string',
    'resourcesData?': [
      'ResourceRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'scopesData?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'config?': { '[string]': 'string' },
  },
}).export().ResourceRepresentationSchema

export type ResourceRepresentation = typeof ResourceRepresentationSchema.infer

export const ScopeRepresentationSchema = scope({
  ResourceOwnerRepresentationSchema: ResourceOwnerRepresentationSchema,
  LogicSchema: LogicSchema,
  DecisionStrategySchema: DecisionStrategySchema,
  ScopeRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'iconUri?': 'string',
    'policies?': 'PolicyRepresentationSchema[]',
    'resources?': 'ResourceRepresentationSchema[]',
    'displayName?': 'string',
  },
  ResourceRepresentationSchema: {
    '_id?': 'string',
    'name?': 'string',
    'uris?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'type?': 'string',
    'scopes?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'icon_uri?': 'string',
    'owner?': 'ResourceOwnerRepresentationSchema',
    'ownerManagedAccess?': 'boolean',
    'displayName?': 'string',
    'attributes?': { '[string]': 'string[]' },
    'uri?': 'string',
    'scopesUma?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
  },
  PolicyRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'description?': 'string',
    'type?': 'string',
    'policies?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'resources?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'scopes?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'logic?': 'LogicSchema',
    'decisionStrategy?': 'DecisionStrategySchema',
    'owner?': 'string',
    'resourceType?': 'string',
    'resourcesData?': [
      'ResourceRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'scopesData?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'config?': { '[string]': 'string' },
  },
}).export().ScopeRepresentationSchema

export type ScopeRepresentation = typeof ScopeRepresentationSchema.infer

export const PolicyRepresentationSchema = scope({
  ResourceOwnerRepresentationSchema: ResourceOwnerRepresentationSchema,
  LogicSchema: LogicSchema,
  DecisionStrategySchema: DecisionStrategySchema,
  ScopeRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'iconUri?': 'string',
    'policies?': 'PolicyRepresentationSchema[]',
    'resources?': 'ResourceRepresentationSchema[]',
    'displayName?': 'string',
  },
  ResourceRepresentationSchema: {
    '_id?': 'string',
    'name?': 'string',
    'uris?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'type?': 'string',
    'scopes?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'icon_uri?': 'string',
    'owner?': 'ResourceOwnerRepresentationSchema',
    'ownerManagedAccess?': 'boolean',
    'displayName?': 'string',
    'attributes?': { '[string]': 'string[]' },
    'uri?': 'string',
    'scopesUma?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
  },
  PolicyRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'description?': 'string',
    'type?': 'string',
    'policies?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'resources?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'scopes?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'logic?': 'LogicSchema',
    'decisionStrategy?': 'DecisionStrategySchema',
    'owner?': 'string',
    'resourceType?': 'string',
    'resourcesData?': [
      'ResourceRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'scopesData?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'config?': { '[string]': 'string' },
  },
}).export().PolicyRepresentationSchema

export type PolicyRepresentation = typeof PolicyRepresentationSchema.infer

export const AbstractPolicyRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'type?': 'string',
  'policies?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'resources?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'logic?': LogicSchema,
  'decisionStrategy?': DecisionStrategySchema,
  'owner?': 'string',
  'resourceType?': 'string',
  'resourcesData?': type(ResourceRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'scopesData?': type(ScopeRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type AbstractPolicyRepresentation = typeof AbstractPolicyRepresentationSchema.infer

export const AccessSchema = type({
  'roles?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'verify_caller?': 'boolean',
})

export type Access = typeof AccessSchema.infer

export const PermissionSchema = type({
  'rsid?': 'string',
  'rsname?': 'string',
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'claims?': type({
    '[string]': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ),
  }),
})

export type Permission = typeof PermissionSchema.infer

export const AuthorizationSchema = type({ 'permissions?': type(PermissionSchema).array() })

export type Authorization = typeof AuthorizationSchema.infer

export const ConfirmationSchema = type({
  'x5t#S256?': 'string',
  'jkt?': 'string',
  'kc-jkt-type?': 'string',
})

export type Confirmation = typeof ConfirmationSchema.infer

export const AuthorizationDetailsJSONRepresentationSchema = type({
  'type?': 'string',
  'locations?': 'string[]',
  'actions?': 'string[]',
  'datatypes?': 'string[]',
  'identifier?': 'string',
  'privileges?': 'string[]',
  'customData?': type({ '[string]': 'unknown' }),
})

export type AuthorizationDetailsJSONRepresentation =
  typeof AuthorizationDetailsJSONRepresentationSchema.infer

export const AccessTokenSchema = type({
  'jti?': 'string',
  'exp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'nbf?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'iat?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'iss?': 'string',
  'sub?': 'string',
  'typ?': 'string',
  'azp?': 'string',
  'otherClaims?': type({ '[string]': 'unknown' }),
  'nonce?': 'string',
  'auth_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sid?': 'string',
  'at_hash?': 'string',
  'c_hash?': 'string',
  'name?': 'string',
  'given_name?': 'string',
  'family_name?': 'string',
  'middle_name?': 'string',
  'nickname?': 'string',
  'preferred_username?': 'string',
  'profile?': 'string',
  'picture?': 'string',
  'website?': 'string',
  'email?': 'string',
  'email_verified?': 'boolean',
  'gender?': 'string',
  'birthdate?': 'string',
  'zoneinfo?': 'string',
  'locale?': 'string',
  'phone_number?': 'string',
  'phone_number_verified?': 'boolean',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'claims_locales?': 'string',
  'acr?': 'string',
  's_hash?': 'string',
  'trusted-certs?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'allowed-origins?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'realm_access?': AccessSchema,
  'resource_access?': type({ '[string]': AccessSchema }),
  'authorization?': AuthorizationSchema,
  'cnf?': ConfirmationSchema,
  'scope?': 'string',
  'authorization_details?': type(AuthorizationDetailsJSONRepresentationSchema).array(),
})

export type AccessToken = typeof AccessTokenSchema.infer

export const AuthDetailsRepresentationSchema = type({
  'realmId?': 'string',
  'clientId?': 'string',
  'userId?': 'string',
  'ipAddress?': 'string',
})

export type AuthDetailsRepresentation = typeof AuthDetailsRepresentationSchema.infer

export const AdminEventRepresentationSchema = type({
  'id?': 'string',
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'realmId?': 'string',
  'authDetails?': AuthDetailsRepresentationSchema,
  'operationType?': 'string',
  'resourceType?': 'string',
  'resourcePath?': 'string',
  'representation?': 'string',
  'error?': 'string',
  'details?': type({ '[string]': 'string' }),
})

export type AdminEventRepresentation = typeof AdminEventRepresentationSchema.infer

export const ProtocolMapperRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'protocol?': 'string',
  'protocolMapper?': 'string',
  'consentRequired?': 'boolean',
  'consentText?': 'string',
  'config?': type({ '[string]': 'string' }),
})

export type ProtocolMapperRepresentation = typeof ProtocolMapperRepresentationSchema.infer

export const PolicyEnforcementModeSchema = type("'ENFORCING' | 'PERMISSIVE' | 'DISABLED'")

export type PolicyEnforcementMode = typeof PolicyEnforcementModeSchema.infer

export const ResourceTypeSchema = type({
  'type?': 'string',
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'scopeAliases?': type({
    '[string]': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ),
  }),
  'groupType?': 'string',
})

export type ResourceType = typeof ResourceTypeSchema.infer

export const AuthorizationSchemaSchema = type({
  'resourceTypes?': type({ '[string]': ResourceTypeSchema }),
})

export type AuthorizationSchema = typeof AuthorizationSchemaSchema.infer

export const ResourceServerRepresentationSchema = type({
  'id?': 'string',
  'clientId?': 'string',
  'name?': 'string',
  'allowRemoteResourceManagement?': 'boolean',
  'policyEnforcementMode?': PolicyEnforcementModeSchema,
  'resources?': type(ResourceRepresentationSchema).array(),
  'policies?': type(PolicyRepresentationSchema).array(),
  'scopes?': type(ScopeRepresentationSchema).array(),
  'decisionStrategy?': DecisionStrategySchema,
  'authorizationSchema?': AuthorizationSchemaSchema,
})

export type ResourceServerRepresentation = typeof ResourceServerRepresentationSchema.infer

export const ClaimRepresentationSchema = type({
  'name?': 'boolean',
  'username?': 'boolean',
  'profile?': 'boolean',
  'picture?': 'boolean',
  'website?': 'boolean',
  'email?': 'boolean',
  'gender?': 'boolean',
  'locale?': 'boolean',
  'address?': 'boolean',
  'phone?': 'boolean',
})

export type ClaimRepresentation = typeof ClaimRepresentationSchema.infer

export const ApplicationRepresentationSchema = type({
  'id?': 'string',
  'clientId?': 'string',
  'description?': 'string',
  'type?': 'string',
  'rootUrl?': 'string',
  'adminUrl?': 'string',
  'baseUrl?': 'string',
  'surrogateAuthRequired?': 'boolean',
  'enabled?': 'boolean',
  'alwaysDisplayInConsole?': 'boolean',
  'clientAuthenticatorType?': 'string',
  'secret?': 'string',
  'registrationAccessToken?': 'string',
  'defaultRoles?': 'string[]',
  'redirectUris?': 'string[]',
  'webOrigins?': 'string[]',
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bearerOnly?': 'boolean',
  'consentRequired?': 'boolean',
  'standardFlowEnabled?': 'boolean',
  'implicitFlowEnabled?': 'boolean',
  'directAccessGrantsEnabled?': 'boolean',
  'serviceAccountsEnabled?': 'boolean',
  'authorizationServicesEnabled?': 'boolean',
  'directGrantsOnly?': 'boolean',
  'publicClient?': 'boolean',
  'frontchannelLogout?': 'boolean',
  'protocol?': 'string',
  'attributes?': type({ '[string]': 'string' }),
  'authenticationFlowBindingOverrides?': type({ '[string]': 'string' }),
  'fullScopeAllowed?': 'boolean',
  'nodeReRegistrationTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'registeredNodes?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
  'clientTemplate?': 'string',
  'useTemplateConfig?': 'boolean',
  'useTemplateScope?': 'boolean',
  'useTemplateMappers?': 'boolean',
  'defaultClientScopes?': 'string[]',
  'optionalClientScopes?': 'string[]',
  'authorizationSettings?': ResourceServerRepresentationSchema,
  'access?': type({ '[string]': 'boolean' }),
  'origin?': 'string',
  'name?': 'string',
  'claims?': ClaimRepresentationSchema,
})

export type ApplicationRepresentation = typeof ApplicationRepresentationSchema.infer

export const AuthenticationExecutionExportRepresentationSchema = type({
  'authenticatorConfig?': 'string',
  'authenticator?': 'string',
  'authenticatorFlow?': 'boolean',
  'requirement?': 'string',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'autheticatorFlow?': 'boolean',
  'flowAlias?': 'string',
  'userSetupAllowed?': 'boolean',
})

export type AuthenticationExecutionExportRepresentation =
  typeof AuthenticationExecutionExportRepresentationSchema.infer

export const AuthenticationExecutionInfoRepresentationSchema = type({
  'id?': 'string',
  'requirement?': 'string',
  'displayName?': 'string',
  'alias?': 'string',
  'description?': 'string',
  'requirementChoices?': 'string[]',
  'configurable?': 'boolean',
  'authenticationFlow?': 'boolean',
  'providerId?': 'string',
  'authenticationConfig?': 'string',
  'flowId?': 'string',
  'level?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type AuthenticationExecutionInfoRepresentation =
  typeof AuthenticationExecutionInfoRepresentationSchema.infer

export const AuthenticationExecutionRepresentationSchema = type({
  'authenticatorConfig?': 'string',
  'authenticator?': 'string',
  'authenticatorFlow?': 'boolean',
  'requirement?': 'string',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'autheticatorFlow?': 'boolean',
  'id?': 'string',
  'flowId?': 'string',
  'parentFlow?': 'string',
})

export type AuthenticationExecutionRepresentation =
  typeof AuthenticationExecutionRepresentationSchema.infer

export const AuthenticationFlowRepresentationSchema = type({
  'id?': 'string',
  'alias?': 'string',
  'description?': 'string',
  'providerId?': 'string',
  'topLevel?': 'boolean',
  'builtIn?': 'boolean',
  'authenticationExecutions?': type(AuthenticationExecutionExportRepresentationSchema).array(),
})

export type AuthenticationFlowRepresentation = typeof AuthenticationFlowRepresentationSchema.infer

export const ConfigPropertyRepresentationSchema = type({
  'name?': 'string',
  'label?': 'string',
  'helpText?': 'string',
  'type?': 'string',
  'defaultValue?': 'unknown',
  'options?': 'string[]',
  'secret?': 'boolean',
  'required?': 'boolean',
  'readOnly?': 'boolean',
})

export type ConfigPropertyRepresentation = typeof ConfigPropertyRepresentationSchema.infer

export const AuthenticatorConfigInfoRepresentationSchema = type({
  'name?': 'string',
  'providerId?': 'string',
  'helpText?': 'string',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
})

export type AuthenticatorConfigInfoRepresentation =
  typeof AuthenticatorConfigInfoRepresentationSchema.infer

export const AuthenticatorConfigRepresentationSchema = type({
  'id?': 'string',
  'alias?': 'string',
  'config?': type({ '[string]': 'string' }),
})

export type AuthenticatorConfigRepresentation = typeof AuthenticatorConfigRepresentationSchema.infer

export const BruteForceStrategySchema = type("'LINEAR' | 'MULTIPLE'")

export type BruteForceStrategy = typeof BruteForceStrategySchema.infer

export const CertificateRepresentationSchema = type({
  'privateKey?': 'string',
  'publicKey?': 'string',
  'certificate?': 'string',
  'kid?': 'string',
  'jwks?': 'string',
})

export type CertificateRepresentation = typeof CertificateRepresentationSchema.infer

export const ClientInitialAccessCreatePresentationSchema = type({
  'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webOrigins?': 'string[]',
})

export type ClientInitialAccessCreatePresentation =
  typeof ClientInitialAccessCreatePresentationSchema.infer

export const ClientInitialAccessPresentationSchema = type({
  'id?': 'string',
  'token?': 'string',
  'timestamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'remainingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ClientInitialAccessPresentation = typeof ClientInitialAccessPresentationSchema.infer

export const CompositesSchema = type({
  'realm?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'client?': type({ '[string]': 'string[]' }),
  'application?': type({ '[string]': 'string[]' }),
})

export type Composites = typeof CompositesSchema.infer

export const RoleRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'scopeParamRequired?': 'boolean',
  'composite?': 'boolean',
  'composites?': CompositesSchema,
  'clientRole?': 'boolean',
  'containerId?': 'string',
  'attributes?': type({ '[string]': 'string[]' }),
})

export type RoleRepresentation = typeof RoleRepresentationSchema.infer

export const ClientMappingsRepresentationSchema = type({
  'id?': 'string',
  'client?': 'string',
  'mappings?': type(RoleRepresentationSchema).array(),
})

export type ClientMappingsRepresentation = typeof ClientMappingsRepresentationSchema.infer

export const RawJsonValueSchema = type({ 'value?': 'unknown', 'empty?': 'boolean' })

export type RawJsonValue = typeof RawJsonValueSchema.infer

export const ClientPolicyConditionRepresentationSchema = type({
  'condition?': 'string',
  'configuration?': RawJsonValueSchema.describe('Configuration settings as a JSON object'),
})

export type ClientPolicyConditionRepresentation =
  typeof ClientPolicyConditionRepresentationSchema.infer

export const ClientPolicyRepresentationSchema = type({
  'name?': 'string',
  'description?': 'string',
  'enabled?': 'boolean',
  'mode?': 'string',
  'conditions?': type(ClientPolicyConditionRepresentationSchema).array(),
  'profiles?': 'string[]',
})

export type ClientPolicyRepresentation = typeof ClientPolicyRepresentationSchema.infer

export const ClientPoliciesRepresentationSchema = type({
  'policies?': type(ClientPolicyRepresentationSchema).array(),
  'globalPolicies?': type(ClientPolicyRepresentationSchema).array(),
})

export type ClientPoliciesRepresentation = typeof ClientPoliciesRepresentationSchema.infer

export const ClientPolicyExecutorRepresentationSchema = type({
  'executor?': 'string',
  'configuration?': RawJsonValueSchema.describe('Configuration settings as a JSON object'),
})

export type ClientPolicyExecutorRepresentation =
  typeof ClientPolicyExecutorRepresentationSchema.infer

export const ClientProfileRepresentationSchema = type({
  'name?': 'string',
  'description?': 'string',
  'executors?': type(ClientPolicyExecutorRepresentationSchema).array(),
})

export type ClientProfileRepresentation = typeof ClientProfileRepresentationSchema.infer

export const ClientProfilesRepresentationSchema = type({
  'profiles?': type(ClientProfileRepresentationSchema).array(),
  'globalProfiles?': type(ClientProfileRepresentationSchema).array(),
})

export type ClientProfilesRepresentation = typeof ClientProfilesRepresentationSchema.infer

export const ClientRepresentationSchema = type({
  'id?': 'string',
  'clientId?': 'string',
  'name?': 'string',
  'description?': 'string',
  'type?': 'string',
  'rootUrl?': 'string',
  'adminUrl?': 'string',
  'baseUrl?': 'string',
  'surrogateAuthRequired?': 'boolean',
  'enabled?': 'boolean',
  'alwaysDisplayInConsole?': 'boolean',
  'clientAuthenticatorType?': 'string',
  'secret?': 'string',
  'registrationAccessToken?': 'string',
  'defaultRoles?': 'string[]',
  'redirectUris?': 'string[]',
  'webOrigins?': 'string[]',
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bearerOnly?': 'boolean',
  'consentRequired?': 'boolean',
  'standardFlowEnabled?': 'boolean',
  'implicitFlowEnabled?': 'boolean',
  'directAccessGrantsEnabled?': 'boolean',
  'serviceAccountsEnabled?': 'boolean',
  'authorizationServicesEnabled?': 'boolean',
  'directGrantsOnly?': 'boolean',
  'publicClient?': 'boolean',
  'frontchannelLogout?': 'boolean',
  'protocol?': 'string',
  'attributes?': type({ '[string]': 'string' }),
  'authenticationFlowBindingOverrides?': type({ '[string]': 'string' }),
  'fullScopeAllowed?': 'boolean',
  'nodeReRegistrationTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'registeredNodes?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
  'clientTemplate?': 'string',
  'useTemplateConfig?': 'boolean',
  'useTemplateScope?': 'boolean',
  'useTemplateMappers?': 'boolean',
  'defaultClientScopes?': 'string[]',
  'optionalClientScopes?': 'string[]',
  'authorizationSettings?': ResourceServerRepresentationSchema,
  'access?': type({ '[string]': 'boolean' }),
  'origin?': 'string',
})

export type ClientRepresentation = typeof ClientRepresentationSchema.infer

export const ClientScopeRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'protocol?': 'string',
  'attributes?': type({ '[string]': 'string' }),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
})

export type ClientScopeRepresentation = typeof ClientScopeRepresentationSchema.infer

export const ClientTemplateRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'protocol?': 'string',
  'fullScopeAllowed?': 'boolean',
  'bearerOnly?': 'boolean',
  'consentRequired?': 'boolean',
  'standardFlowEnabled?': 'boolean',
  'implicitFlowEnabled?': 'boolean',
  'directAccessGrantsEnabled?': 'boolean',
  'serviceAccountsEnabled?': 'boolean',
  'publicClient?': 'boolean',
  'frontchannelLogout?': 'boolean',
  'attributes?': type({ '[string]': 'string' }),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
})

export type ClientTemplateRepresentation = typeof ClientTemplateRepresentationSchema.infer

export const PropertyConfigSchema = type({ 'applicable?': 'boolean', 'value?': 'unknown' })

export type PropertyConfig = typeof PropertyConfigSchema.infer

export const ClientTypeRepresentationSchema = type({
  'name?': 'string',
  'provider?': 'string',
  'parent?': 'string',
  'config?': type({ '[string]': PropertyConfigSchema }),
})

export type ClientTypeRepresentation = typeof ClientTypeRepresentationSchema.infer

export const ClientTypesRepresentationSchema = type({
  'client-types?': type(ClientTypeRepresentationSchema).array(),
  'global-client-types?': type(ClientTypeRepresentationSchema).array(),
})

export type ClientTypesRepresentation = typeof ClientTypesRepresentationSchema.infer

export const MultivaluedHashMapStringStringSchema = type({ '[string]': 'string[]' })

export type MultivaluedHashMapStringString = typeof MultivaluedHashMapStringStringSchema.infer

export const ComponentExportRepresentationSchema = scope({
  MultivaluedHashMapStringStringSchema: MultivaluedHashMapStringStringSchema,
  MultivaluedHashMapStringComponentExportRepresentationSchema: {
    '[string]': 'ComponentExportRepresentationSchema[]',
  },
  ComponentExportRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'providerId?': 'string',
    'subType?': 'string',
    'subComponents?': 'MultivaluedHashMapStringComponentExportRepresentationSchema',
    'config?': 'MultivaluedHashMapStringStringSchema',
  },
}).export().ComponentExportRepresentationSchema

export type ComponentExportRepresentation = typeof ComponentExportRepresentationSchema.infer

export const MultivaluedHashMapStringComponentExportRepresentationSchema = scope({
  MultivaluedHashMapStringStringSchema: MultivaluedHashMapStringStringSchema,
  MultivaluedHashMapStringComponentExportRepresentationSchema: {
    '[string]': 'ComponentExportRepresentationSchema[]',
  },
  ComponentExportRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'providerId?': 'string',
    'subType?': 'string',
    'subComponents?': 'MultivaluedHashMapStringComponentExportRepresentationSchema',
    'config?': 'MultivaluedHashMapStringStringSchema',
  },
}).export().MultivaluedHashMapStringComponentExportRepresentationSchema

export type MultivaluedHashMapStringComponentExportRepresentation =
  typeof MultivaluedHashMapStringComponentExportRepresentationSchema.infer

export const ComponentRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'providerId?': 'string',
  'providerType?': 'string',
  'parentId?': 'string',
  'subType?': 'string',
  'config?': MultivaluedHashMapStringStringSchema,
})

export type ComponentRepresentation = typeof ComponentRepresentationSchema.infer

export const ComponentTypeRepresentationSchema = type({
  'id?': 'string',
  'helpText?': 'string',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
  'clientProperties?': type(ConfigPropertyRepresentationSchema).array(),
  'metadata?': type({ '[string]': 'unknown' }),
})

export type ComponentTypeRepresentation = typeof ComponentTypeRepresentationSchema.infer

export const CredentialRepresentationSchema = type({
  'id?': 'string',
  'type?': 'string',
  'userLabel?': 'string',
  'createdDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'secretData?': 'string',
  'credentialData?': 'string',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'string',
  'temporary?': 'boolean',
  'device?': 'string',
  'hashedSaltedValue?': 'string',
  'salt?': 'string',
  'hashIterations?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'counter?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'algorithm?': 'string',
  'digits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'period?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'config?': MultivaluedHashMapStringStringSchema,
  'federationLink?': 'string',
})

export type CredentialRepresentation = typeof CredentialRepresentationSchema.infer

export const DecisionEffectSchema = type("'PERMIT' | 'DENY'")

export type DecisionEffect = typeof DecisionEffectSchema.infer

export const ErrorRepresentationSchema = scope({
  ErrorRepresentationSchema: {
    'field?': 'string',
    'errorMessage?': 'string',
    'params?': 'unknown[]',
    'errors?': 'ErrorRepresentationSchema[]',
  },
}).export().ErrorRepresentationSchema

export type ErrorRepresentation = typeof ErrorRepresentationSchema.infer

export const PolicyResultRepresentationSchema = scope({
  PolicyRepresentationSchema: PolicyRepresentationSchema,
  DecisionEffectSchema: DecisionEffectSchema,
  PolicyResultRepresentationSchema: {
    'policy?': 'PolicyRepresentationSchema',
    'status?': 'DecisionEffectSchema',
    'associatedPolicies?': 'PolicyResultRepresentationSchema[]',
    'scopes?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'resourceType?': 'string',
  },
}).export().PolicyResultRepresentationSchema

export type PolicyResultRepresentation = typeof PolicyResultRepresentationSchema.infer

export const EvaluationResultRepresentationSchema = type({
  'resource?': ResourceRepresentationSchema,
  'scopes?': type(ScopeRepresentationSchema).array(),
  'policies?': type(PolicyResultRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'status?': DecisionEffectSchema,
  'allowedScopes?': type(ScopeRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'deniedScopes?': type(ScopeRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type EvaluationResultRepresentation = typeof EvaluationResultRepresentationSchema.infer

export const EventRepresentationSchema = type({
  'id?': 'string',
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': 'string',
  'realmId?': 'string',
  'clientId?': 'string',
  'userId?': 'string',
  'sessionId?': 'string',
  'ipAddress?': 'string',
  'error?': 'string',
  'details?': type({ '[string]': 'string' }),
})

export type EventRepresentation = typeof EventRepresentationSchema.infer

export const FederatedIdentityRepresentationSchema = type({
  'identityProvider?': 'string',
  'userId?': 'string',
  'userName?': 'string',
})

export type FederatedIdentityRepresentation = typeof FederatedIdentityRepresentationSchema.infer

export const GlobalRequestResultSchema = type({
  'successRequests?': 'string[]',
  'failedRequests?': 'string[]',
})

export type GlobalRequestResult = typeof GlobalRequestResultSchema.infer

export const GroupRepresentationSchema = scope({
  GroupRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'description?': 'string',
    'path?': 'string',
    'parentId?': 'string',
    'subGroupCount?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'subGroups?': 'GroupRepresentationSchema[]',
    'attributes?': { '[string]': 'string[]' },
    'realmRoles?': 'string[]',
    'clientRoles?': { '[string]': 'string[]' },
    'access?': { '[string]': 'boolean' },
  },
}).export().GroupRepresentationSchema

export type GroupRepresentation = typeof GroupRepresentationSchema.infer

export const IDTokenSchema = type({
  'jti?': 'string',
  'exp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'nbf?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'iat?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'iss?': 'string',
  'sub?': 'string',
  'typ?': 'string',
  'azp?': 'string',
  'otherClaims?': type({ '[string]': 'unknown' }),
  'nonce?': 'string',
  'auth_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sid?': 'string',
  'at_hash?': 'string',
  'c_hash?': 'string',
  'name?': 'string',
  'given_name?': 'string',
  'family_name?': 'string',
  'middle_name?': 'string',
  'nickname?': 'string',
  'preferred_username?': 'string',
  'profile?': 'string',
  'picture?': 'string',
  'website?': 'string',
  'email?': 'string',
  'email_verified?': 'boolean',
  'gender?': 'string',
  'birthdate?': 'string',
  'zoneinfo?': 'string',
  'locale?': 'string',
  'phone_number?': 'string',
  'phone_number_verified?': 'boolean',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'claims_locales?': 'string',
  'acr?': 'string',
  's_hash?': 'string',
})

export type IDToken = typeof IDTokenSchema.infer

export const IdentityProviderMapperRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'identityProviderAlias?': 'string',
  'identityProviderMapper?': 'string',
  'config?': type({ '[string]': 'string' }),
})

export type IdentityProviderMapperRepresentation =
  typeof IdentityProviderMapperRepresentationSchema.infer

export const IdentityProviderMapperTypeRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'category?': 'string',
  'helpText?': 'string',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
})

export type IdentityProviderMapperTypeRepresentation =
  typeof IdentityProviderMapperTypeRepresentationSchema.infer

export const OrganizationIdentityProviderLinkRepresentationSchema = type({
  'organizationId?': 'string',
  'autoMembership?': 'boolean',
  'membershipType?': 'string',
})

export type OrganizationIdentityProviderLinkRepresentation =
  typeof OrganizationIdentityProviderLinkRepresentationSchema.infer

export const IdentityProviderRepresentationSchema = type({
  'alias?': 'string',
  'displayName?': 'string',
  'internalId?': 'string',
  'providerId?': 'string',
  'enabled?': 'boolean',
  'updateProfileFirstLoginMode?': 'string',
  'trustEmail?': 'boolean',
  'storeToken?': 'boolean',
  'addReadTokenRoleOnCreate?': 'boolean',
  'authenticateByDefault?': 'boolean',
  'linkOnly?': 'boolean',
  'hideOnLogin?': 'boolean',
  'firstBrokerLoginFlowAlias?': 'string',
  'postBrokerLoginFlowAlias?': 'string',
  'organizationLinks?': type(OrganizationIdentityProviderLinkRepresentationSchema).array(),
  'config?': type({ '[string]': 'string' }),
  'types?': 'string[]',
  'updateProfileFirstLogin?': 'boolean',
  'organizationId?': 'string',
})

export type IdentityProviderRepresentation = typeof IdentityProviderRepresentationSchema.infer

export const IssuedVerifiableCredentialRepresentationSchema = type({
  'id?': 'string',
  'userId?': 'string',
  'credentialType?': 'string',
  'issuedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'expiresAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'clientId?': 'string',
  'clientName?': 'string',
  'clientBaseUrl?': 'string',
  'revision?': 'string',
})

export type IssuedVerifiableCredentialRepresentation =
  typeof IssuedVerifiableCredentialRepresentationSchema.infer

export const KeyUseSchema = type("'SIG' | 'ENC' | 'JWT_SVID'")

export type KeyUse = typeof KeyUseSchema.infer

export const KeyMetadataRepresentationSchema = type({
  'providerId?': 'string',
  'providerPriority?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'kid?': 'string',
  'status?': 'string',
  'type?': 'string',
  'algorithm?': 'string',
  'publicKey?': 'string',
  'certificate?': 'string',
  'use?': KeyUseSchema,
  'validTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type KeyMetadataRepresentation = typeof KeyMetadataRepresentationSchema.infer

export const KeyStoreConfigSchema = type({
  'realmCertificate?': 'boolean',
  'storePassword?': 'string',
  'keyPassword?': 'string',
  'keyAlias?': 'string',
  'realmAlias?': 'string',
  'format?': 'string',
  'keySize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'validity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type KeyStoreConfig = typeof KeyStoreConfigSchema.infer

export const KeysMetadataRepresentationSchema = type({
  'active?': type({ '[string]': 'string' }),
  'keys?': type(KeyMetadataRepresentationSchema).array(),
})

export type KeysMetadataRepresentation = typeof KeysMetadataRepresentationSchema.infer

export const ManagementPermissionReferenceSchema = type({
  'enabled?': 'boolean',
  'resource?': 'string',
  'scopePermissions?': type({ '[string]': 'string' }),
})

export type ManagementPermissionReference = typeof ManagementPermissionReferenceSchema.infer

export const MappingsRepresentationSchema = type({
  'realmMappings?': type(RoleRepresentationSchema).array(),
  'clientMappings?': type({ '[string]': ClientMappingsRepresentationSchema }),
})

export type MappingsRepresentation = typeof MappingsRepresentationSchema.infer

export const UserProfileAttributeMetadataSchema = type({
  'name?': 'string',
  'displayName?': 'string',
  'required?': 'boolean',
  'readOnly?': 'boolean',
  'annotations?': type({ '[string]': 'unknown' }),
  'validators?': type({ '[string]': type({ '[string]': 'unknown' }) }),
  'group?': 'string',
  'multivalued?': 'boolean',
  'defaultValue?': 'string',
})

export type UserProfileAttributeMetadata = typeof UserProfileAttributeMetadataSchema.infer

export const UserProfileAttributeGroupMetadataSchema = type({
  'name?': 'string',
  'displayHeader?': 'string',
  'displayDescription?': 'string',
  'annotations?': type({ '[string]': 'unknown' }),
})

export type UserProfileAttributeGroupMetadata = typeof UserProfileAttributeGroupMetadataSchema.infer

export const UserProfileMetadataSchema = type({
  'attributes?': type(UserProfileAttributeMetadataSchema).array(),
  'groups?': type(UserProfileAttributeGroupMetadataSchema).array(),
})

export type UserProfileMetadata = typeof UserProfileMetadataSchema.infer

export const UserConsentRepresentationSchema = type({
  'clientId?': 'string',
  'grantedClientScopes?': 'string[]',
  'createdDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastUpdatedDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'grantedRealmRoles?': 'string[]',
})

export type UserConsentRepresentation = typeof UserConsentRepresentationSchema.infer

export const UserVerifiableCredentialRepresentationSchema = type({
  'credentialScopeName?': 'string',
  'credentialConfigurationId?': 'string',
  'revision?': 'string',
  'createdDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updatedDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'userAttributes?': type({ '[string]': 'string[]' }),
})

export type UserVerifiableCredentialRepresentation =
  typeof UserVerifiableCredentialRepresentationSchema.infer

export const SocialLinkRepresentationSchema = type({
  'socialProvider?': 'string',
  'socialUserId?': 'string',
  'socialUsername?': 'string',
})

export type SocialLinkRepresentation = typeof SocialLinkRepresentationSchema.infer

export const MembershipTypeSchema = type("'UNMANAGED' | 'MANAGED'")

export type MembershipType = typeof MembershipTypeSchema.infer

export const MemberRepresentationSchema = type({
  'id?': 'string',
  'username?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'email?': 'string',
  'emailVerified?': 'boolean',
  'attributes?': type({ '[string]': 'string[]' }),
  'userProfileMetadata?': UserProfileMetadataSchema,
  'enabled?': 'boolean',
  'self?': 'string',
  'origin?': 'string',
  'createdTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totp?': 'boolean',
  'federationLink?': 'string',
  'serviceAccountClientId?': 'string',
  'credentials?': type(CredentialRepresentationSchema).array(),
  'disableableCredentialTypes?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'requiredActions?': 'string[]',
  'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
  'realmRoles?': 'string[]',
  'clientRoles?': type({ '[string]': 'string[]' }),
  'clientConsents?': type(UserConsentRepresentationSchema).array(),
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'verifiableCredentials?': type(UserVerifiableCredentialRepresentationSchema).array(),
  'issuedVerifiableCredentials?': type(IssuedVerifiableCredentialRepresentationSchema).array(),
  'applicationRoles?': type({ '[string]': 'string[]' }),
  'socialLinks?': type(SocialLinkRepresentationSchema).array(),
  'groups?': 'string[]',
  'access?': type({ '[string]': 'boolean' }),
  'membershipType?': MembershipTypeSchema,
})

export type MemberRepresentation = typeof MemberRepresentationSchema.infer

export const OAuthClientRepresentationSchema = type({
  'id?': 'string',
  'clientId?': 'string',
  'description?': 'string',
  'type?': 'string',
  'rootUrl?': 'string',
  'adminUrl?': 'string',
  'baseUrl?': 'string',
  'surrogateAuthRequired?': 'boolean',
  'enabled?': 'boolean',
  'alwaysDisplayInConsole?': 'boolean',
  'clientAuthenticatorType?': 'string',
  'secret?': 'string',
  'registrationAccessToken?': 'string',
  'defaultRoles?': 'string[]',
  'redirectUris?': 'string[]',
  'webOrigins?': 'string[]',
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bearerOnly?': 'boolean',
  'consentRequired?': 'boolean',
  'standardFlowEnabled?': 'boolean',
  'implicitFlowEnabled?': 'boolean',
  'directAccessGrantsEnabled?': 'boolean',
  'serviceAccountsEnabled?': 'boolean',
  'authorizationServicesEnabled?': 'boolean',
  'directGrantsOnly?': 'boolean',
  'publicClient?': 'boolean',
  'frontchannelLogout?': 'boolean',
  'protocol?': 'string',
  'attributes?': type({ '[string]': 'string' }),
  'authenticationFlowBindingOverrides?': type({ '[string]': 'string' }),
  'fullScopeAllowed?': 'boolean',
  'nodeReRegistrationTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'registeredNodes?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
  'clientTemplate?': 'string',
  'useTemplateConfig?': 'boolean',
  'useTemplateScope?': 'boolean',
  'useTemplateMappers?': 'boolean',
  'defaultClientScopes?': 'string[]',
  'optionalClientScopes?': 'string[]',
  'authorizationSettings?': ResourceServerRepresentationSchema,
  'access?': type({ '[string]': 'boolean' }),
  'origin?': 'string',
  'name?': 'string',
  'claims?': ClaimRepresentationSchema,
})

export type OAuthClientRepresentation = typeof OAuthClientRepresentationSchema.infer

export const OrganizationDomainRepresentationSchema = type({
  'name?': 'string',
  'verified?': 'boolean',
  'identityProviderAlias?': 'string',
  'autoRedirect?': 'boolean',
})

export type OrganizationDomainRepresentation = typeof OrganizationDomainRepresentationSchema.infer

export const StatusSchema = type("'PENDING' | 'EXPIRED'")

export type Status = typeof StatusSchema.infer

export const OrganizationInvitationRepresentationSchema = type({
  'id?': 'string',
  'organizationId?': 'string',
  'email?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'sentDate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'expiresAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': StatusSchema,
  'inviteLink?': 'string',
})

export type OrganizationInvitationRepresentation =
  typeof OrganizationInvitationRepresentationSchema.infer

export const OrganizationRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'alias?': 'string',
  'enabled?': 'boolean',
  'description?': 'string',
  'redirectUrl?': 'string',
  'attributes?': type({ '[string]': 'string[]' }),
  'domains?': type(OrganizationDomainRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'members?': type(MemberRepresentationSchema).array(),
  'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
  'groups?': type(GroupRepresentationSchema).array(),
})

export type OrganizationRepresentation = typeof OrganizationRepresentationSchema.infer

export const PolicyEvaluationRequestSchema = type({
  'context?': type({ '[string]': type({ '[string]': 'string' }) }),
  'resources?': type(ResourceRepresentationSchema).array(),
  'resourceType?': 'string',
  'clientId?': 'string',
  'userId?': 'string',
  'roleIds?': 'string[]',
  'entitlements?': 'boolean',
})

export type PolicyEvaluationRequest = typeof PolicyEvaluationRequestSchema.infer

export const PolicyEvaluationResponseSchema = type({
  'results?': type(EvaluationResultRepresentationSchema).array(),
  'entitlements?': 'boolean',
  'status?': DecisionEffectSchema,
  'rpt?': AccessTokenSchema,
})

export type PolicyEvaluationResponse = typeof PolicyEvaluationResponseSchema.infer

export const PolicyProviderRepresentationSchema = type({
  'type?': 'string',
  'name?': 'string',
  'group?': 'string',
  'description?': 'string',
  'code?': 'string',
})

export type PolicyProviderRepresentation = typeof PolicyProviderRepresentationSchema.infer

export const ProtocolMapperEvaluationRepresentationSchema = type({
  'mapperId?': 'string',
  'mapperName?': 'string',
  'containerId?': 'string',
  'containerName?': 'string',
  'containerType?': 'string',
  'protocolMapper?': 'string',
})

export type ProtocolMapperEvaluationRepresentation =
  typeof ProtocolMapperEvaluationRepresentationSchema.infer

export const PublishedRealmRepresentationSchema = type({
  'realm?': 'string',
  'public_key?': 'string',
  'token-service?': 'string',
  'account-service?': 'string',
  'tokens-not-before?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PublishedRealmRepresentation = typeof PublishedRealmRepresentationSchema.infer

export const RealmEventsConfigRepresentationSchema = type({
  'eventsEnabled?': 'boolean',
  'eventsExpiration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'eventsListeners?': 'string[]',
  'enabledEventTypes?': 'string[]',
  'adminEventsEnabled?': 'boolean',
  'adminEventsDetailsEnabled?': 'boolean',
})

export type RealmEventsConfigRepresentation = typeof RealmEventsConfigRepresentationSchema.infer

export const RolesRepresentationSchema = type({
  'realm?': type(RoleRepresentationSchema).array(),
  'client?': type({ '[string]': type(RoleRepresentationSchema).array() }),
  'application?': type({ '[string]': type(RoleRepresentationSchema).array() }),
})

export type RolesRepresentation = typeof RolesRepresentationSchema.infer

export const UserRepresentationSchema = type({
  'id?': 'string',
  'username?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'email?': 'string',
  'emailVerified?': 'boolean',
  'attributes?': type({ '[string]': 'string[]' }),
  'userProfileMetadata?': UserProfileMetadataSchema,
  'enabled?': 'boolean',
  'self?': 'string',
  'origin?': 'string',
  'createdTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totp?': 'boolean',
  'federationLink?': 'string',
  'serviceAccountClientId?': 'string',
  'credentials?': type(CredentialRepresentationSchema).array(),
  'disableableCredentialTypes?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'requiredActions?': 'string[]',
  'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
  'realmRoles?': 'string[]',
  'clientRoles?': type({ '[string]': 'string[]' }),
  'clientConsents?': type(UserConsentRepresentationSchema).array(),
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'verifiableCredentials?': type(UserVerifiableCredentialRepresentationSchema).array(),
  'issuedVerifiableCredentials?': type(IssuedVerifiableCredentialRepresentationSchema).array(),
  'applicationRoles?': type({ '[string]': 'string[]' }),
  'socialLinks?': type(SocialLinkRepresentationSchema).array(),
  'groups?': 'string[]',
  'access?': type({ '[string]': 'boolean' }),
})

export type UserRepresentation = typeof UserRepresentationSchema.infer

export const ScopeMappingRepresentationSchema = type({
  'self?': 'string',
  'client?': 'string',
  'clientTemplate?': 'string',
  'clientScope?': 'string',
  'roles?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type ScopeMappingRepresentation = typeof ScopeMappingRepresentationSchema.infer

export const UserFederationProviderRepresentationSchema = type({
  'id?': 'string',
  'displayName?': 'string',
  'providerName?': 'string',
  'config?': type({ '[string]': 'string' }),
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fullSyncPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'changedSyncPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastSync?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type UserFederationProviderRepresentation =
  typeof UserFederationProviderRepresentationSchema.infer

export const UserFederationMapperRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'federationProviderDisplayName?': 'string',
  'federationMapperType?': 'string',
  'config?': type({ '[string]': 'string' }),
})

export type UserFederationMapperRepresentation =
  typeof UserFederationMapperRepresentationSchema.infer

export const RequiredActionProviderRepresentationSchema = type({
  'alias?': 'string',
  'name?': 'string',
  'providerId?': 'string',
  'enabled?': 'boolean',
  'defaultAction?': 'boolean',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'config?': type({ '[string]': 'string' }),
})

export type RequiredActionProviderRepresentation =
  typeof RequiredActionProviderRepresentationSchema.infer

export const RealmRepresentationSchema = type({
  'id?': 'string',
  'realm?': 'string',
  'displayName?': 'string',
  'displayNameHtml?': 'string',
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'defaultSignatureAlgorithm?': 'string',
  'revokeRefreshToken?': 'boolean',
  'refreshTokenMaxReuse?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessTokenLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessTokenLifespanForImplicitFlow?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ssoSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ssoSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ssoSessionIdleTimeoutRememberMe?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ssoSessionMaxLifespanRememberMe?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offlineSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offlineSessionMaxLifespanEnabled?': 'boolean',
  'offlineSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clientSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clientSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clientOfflineSessionIdleTimeout?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clientOfflineSessionMaxLifespan?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessCodeLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessCodeLifespanUserAction?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessCodeLifespanLogin?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'actionTokenGeneratedByAdminLifespan?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'actionTokenGeneratedByUserLifespan?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'oauth2DeviceCodeLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'oauth2DevicePollingInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enabled?': 'boolean',
  'sslRequired?': 'string',
  'passwordCredentialGrantAllowed?': 'boolean',
  'registrationAllowed?': 'boolean',
  'registrationEmailAsUsername?': 'boolean',
  'rememberMe?': 'boolean',
  'verifyEmail?': 'boolean',
  'loginWithEmailAllowed?': 'boolean',
  'duplicateEmailsAllowed?': 'boolean',
  'resetPasswordAllowed?': 'boolean',
  'editUsernameAllowed?': 'boolean',
  'userCacheEnabled?': 'boolean',
  'realmCacheEnabled?': 'boolean',
  'bruteForceProtected?': 'boolean',
  'permanentLockout?': 'boolean',
  'maxTemporaryLockouts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bruteForceStrategy?': BruteForceStrategySchema,
  'maxFailureWaitSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minimumQuickLoginWaitSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'waitIncrementSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'quickLoginCheckMilliSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxDeltaTimeSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'failureFactor?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxSecondaryAuthFailures?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'privateKey?': 'string',
  'publicKey?': 'string',
  'certificate?': 'string',
  'codeSecret?': 'string',
  'roles?': RolesRepresentationSchema,
  'groups?': type(GroupRepresentationSchema).array(),
  'defaultRoles?': 'string[]',
  'defaultRole?': RoleRepresentationSchema,
  'adminPermissionsClient?': ClientRepresentationSchema,
  'defaultGroups?': 'string[]',
  'requiredCredentials?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'passwordPolicy?': 'string',
  'otpPolicyType?': 'string',
  'otpPolicyAlgorithm?': 'string',
  'otpPolicyInitialCounter?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyDigits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyLookAheadWindow?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyCodeReusable?': 'boolean',
  'otpSupportedApplications?': 'string[]',
  'localizationTexts?': type({ '[string]': type({ '[string]': 'string' }) }),
  'webAuthnPolicyRpEntityName?': 'string',
  'webAuthnPolicySignatureAlgorithms?': 'string[]',
  'webAuthnPolicyRpId?': 'string',
  'webAuthnPolicyAttestationConveyancePreference?': 'string',
  'webAuthnPolicyAuthenticatorAttachment?': 'string',
  'webAuthnPolicyRequireResidentKey?': 'string',
  'webAuthnPolicyResidentKey?': 'string',
  'webAuthnPolicyUserVerificationRequirement?': 'string',
  'webAuthnPolicyCreateTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webAuthnPolicyAvoidSameAuthenticatorRegister?': 'boolean',
  'webAuthnPolicyAcceptableAaguids?': 'string[]',
  'webAuthnPolicyExtraOrigins?': 'string[]',
  'webAuthnPolicyPasswordlessRpEntityName?': 'string',
  'webAuthnPolicyPasswordlessSignatureAlgorithms?': 'string[]',
  'webAuthnPolicyPasswordlessRpId?': 'string',
  'webAuthnPolicyPasswordlessAttestationConveyancePreference?': 'string',
  'webAuthnPolicyPasswordlessAuthenticatorAttachment?': 'string',
  'webAuthnPolicyPasswordlessRequireResidentKey?': 'string',
  'webAuthnPolicyPasswordlessResidentKey?': 'string',
  'webAuthnPolicyPasswordlessUserVerificationRequirement?': 'string',
  'webAuthnPolicyPasswordlessCreateTimeout?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister?': 'boolean',
  'webAuthnPolicyPasswordlessAcceptableAaguids?': 'string[]',
  'webAuthnPolicyPasswordlessExtraOrigins?': 'string[]',
  'webAuthnPolicyPasswordlessPasskeysEnabled?': 'boolean',
  'webAuthnPolicyPasswordlessMediation?': 'string',
  'clientProfiles?': ClientProfilesRepresentationSchema,
  'clientPolicies?': ClientPoliciesRepresentationSchema,
  'users?': type(UserRepresentationSchema).array(),
  'federatedUsers?': type(UserRepresentationSchema).array(),
  'scopeMappings?': type(ScopeMappingRepresentationSchema).array(),
  'clientScopeMappings?': type({ '[string]': type(ScopeMappingRepresentationSchema).array() }),
  'clients?': type(ClientRepresentationSchema).array(),
  'clientScopes?': type(ClientScopeRepresentationSchema).array(),
  'defaultDefaultClientScopes?': 'string[]',
  'defaultOptionalClientScopes?': 'string[]',
  'browserSecurityHeaders?': type({ '[string]': 'string' }),
  'smtpServer?': type({ '[string]': 'string' }),
  'userFederationProviders?': type(UserFederationProviderRepresentationSchema).array(),
  'userFederationMappers?': type(UserFederationMapperRepresentationSchema).array(),
  'loginTheme?': 'string',
  'accountTheme?': 'string',
  'adminTheme?': 'string',
  'emailTheme?': 'string',
  'eventsEnabled?': 'boolean',
  'eventsExpiration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'eventsListeners?': 'string[]',
  'enabledEventTypes?': 'string[]',
  'adminEventsEnabled?': 'boolean',
  'adminEventsDetailsEnabled?': 'boolean',
  'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
  'identityProviderMappers?': type(IdentityProviderMapperRepresentationSchema).array(),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
  'components?': MultivaluedHashMapStringComponentExportRepresentationSchema,
  'internationalizationEnabled?': 'boolean',
  'supportedLocales?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'defaultLocale?': 'string',
  'authenticationFlows?': type(AuthenticationFlowRepresentationSchema).array(),
  'authenticatorConfig?': type(AuthenticatorConfigRepresentationSchema).array(),
  'requiredActions?': type(RequiredActionProviderRepresentationSchema).array(),
  'browserFlow?': 'string',
  'registrationFlow?': 'string',
  'directGrantFlow?': 'string',
  'resetCredentialsFlow?': 'string',
  'clientAuthenticationFlow?': 'string',
  'dockerAuthenticationFlow?': 'string',
  'firstBrokerLoginFlow?': 'string',
  'attributes?': type({ '[string]': 'string' }),
  'keycloakVersion?': 'string',
  'userManagedAccessAllowed?': 'boolean',
  'organizationsEnabled?': 'boolean',
  'organizations?': type(OrganizationRepresentationSchema).array(),
  'verifiableCredentialsEnabled?': 'boolean',
  'adminPermissionsEnabled?': 'boolean',
  'social?': 'boolean',
  'updateProfileOnInitialSocialLogin?': 'boolean',
  'socialProviders?': type({ '[string]': 'string' }),
  'applicationScopeMappings?': type({ '[string]': type(ScopeMappingRepresentationSchema).array() }),
  'applications?': type(ApplicationRepresentationSchema).array(),
  'oauthClients?': type(OAuthClientRepresentationSchema).array(),
  'clientTemplates?': type(ClientTemplateRepresentationSchema).array(),
  'scimApiEnabled?': 'boolean',
})

export type RealmRepresentation = typeof RealmRepresentationSchema.infer

export const RequiredActionConfigInfoRepresentationSchema = type({
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
})

export type RequiredActionConfigInfoRepresentation =
  typeof RequiredActionConfigInfoRepresentationSchema.infer

export const RequiredActionConfigRepresentationSchema = type({
  'config?': type({ '[string]': 'string' }),
})

export type RequiredActionConfigRepresentation =
  typeof RequiredActionConfigRepresentationSchema.infer

export const SamlExampleResponseSchema = type({ 'samlResponse?': 'string' })

export type SamlExampleResponse = typeof SamlExampleResponseSchema.infer

export const StepExecutionStatusSchema = type("'COMPLETED' | 'PENDING'")

export type StepExecutionStatus = typeof StepExecutionStatusSchema.infer

export const UPAttributeRequiredSchema = type({
  'roles?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type UPAttributeRequired = typeof UPAttributeRequiredSchema.infer

export const UPAttributePermissionsSchema = type({
  'view?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'edit?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type UPAttributePermissions = typeof UPAttributePermissionsSchema.infer

export const UPAttributeSelectorSchema = type({
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type UPAttributeSelector = typeof UPAttributeSelectorSchema.infer

export const UPAttributeSchema = type({
  'name?': 'string',
  'displayName?': 'string',
  'validations?': type({ '[string]': type({ '[string]': 'unknown' }) }),
  'annotations?': type({ '[string]': 'unknown' }),
  'required?': UPAttributeRequiredSchema,
  'permissions?': UPAttributePermissionsSchema,
  'selector?': UPAttributeSelectorSchema,
  'group?': 'string',
  'multivalued?': 'boolean',
  'defaultValue?': 'string',
})

export type UPAttribute = typeof UPAttributeSchema.infer

export const UPGroupSchema = type({
  'name?': 'string',
  'displayHeader?': 'string',
  'displayDescription?': 'string',
  'annotations?': type({ '[string]': 'unknown' }),
})

export type UPGroup = typeof UPGroupSchema.infer

export const UnmanagedAttributePolicySchema = type("'ENABLED' | 'ADMIN_VIEW' | 'ADMIN_EDIT'")

export type UnmanagedAttributePolicy = typeof UnmanagedAttributePolicySchema.infer

export const UPConfigSchema = type({
  'attributes?': type(UPAttributeSchema).array(),
  'groups?': type(UPGroupSchema).array(),
  'unmanagedAttributePolicy?': UnmanagedAttributePolicySchema,
})

export type UPConfig = typeof UPConfigSchema.infer

export const UserSessionRepresentationSchema = type({
  'id?': 'string',
  'username?': 'string',
  'userId?': 'string',
  'ipAddress?': 'string',
  'start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastAccess?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rememberMe?': 'boolean',
  'clients?': type({ '[string]': 'string' }),
  'transientUser?': 'boolean',
})

export type UserSessionRepresentation = typeof UserSessionRepresentationSchema.infer

export const VerifiableCredentialOfferActionConfigSchema = type({
  'credentialConfigurationId?': 'string',
  'clientId?': 'string',
  'preAuthorized?': 'boolean',
})

export type VerifiableCredentialOfferActionConfig =
  typeof VerifiableCredentialOfferActionConfigSchema.infer

export const WorkflowConcurrencyRepresentationSchema = type({
  'cancel-in-progress?': 'string',
  'restart-in-progress?': 'string',
})

export type WorkflowConcurrencyRepresentation = typeof WorkflowConcurrencyRepresentationSchema.infer

export const WorkflowScheduleRepresentationSchema = type({
  'after?': 'string',
  'batch-size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type WorkflowScheduleRepresentation = typeof WorkflowScheduleRepresentationSchema.infer

export const WorkflowStepRepresentationSchema = type({
  'uses?': 'string',
  'after?': 'string',
  'scheduled-at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'status?': StepExecutionStatusSchema,
  'id?': 'string',
  'config?': MultivaluedHashMapStringStringSchema,
})

export type WorkflowStepRepresentation = typeof WorkflowStepRepresentationSchema.infer

export const WorkflowStateRepresentationSchema = type({ 'errors?': 'string[]' })

export type WorkflowStateRepresentation = typeof WorkflowStateRepresentationSchema.infer

export const WorkflowRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'enabled?': 'boolean',
  'on?': 'string',
  'schedule?': WorkflowScheduleRepresentationSchema,
  'concurrency?': WorkflowConcurrencyRepresentationSchema,
  'if?': 'string',
  'steps?': type(WorkflowStepRepresentationSchema).array(),
  'state?': WorkflowStateRepresentationSchema,
  'with?': MultivaluedHashMapStringStringSchema,
  'cancelInProgress?': 'string',
  'restartInProgress?': 'string',
})

export type WorkflowRepresentation = typeof WorkflowRepresentationSchema.infer

export const getAdminRealmsHandler = defineHandler({
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(RealmRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsHandler = defineHandler({
  json: { '~standard': type('File')['~standard'] },
})

export const getAdminRealmsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': RealmRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': RealmRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const getAdminRealmsRealmAdminEventsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'authClient?': 'string',
      'authIpAddress?': 'string',
      'authRealm?': 'string',
      'authUser?': 'string',
      'dateFrom?': 'string',
      'dateTo?': 'string',
      'direction?': 'string',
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

export const deleteAdminRealmsRealmAdminEventsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const deleteAdminRealmsRealmAttackDetectionBruteForceUsersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const getAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', userId: 'string' })['~standard'] },
  response: { '~standard': type({ '[string]': 'unknown' })['~standard'] },
})

export const deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', userId: 'string' })['~standard'] },
})

export const getAdminRealmsRealmAuthenticationAuthenticatorProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(type({ '[string]': 'unknown' })).array()['~standard'] },
})

export const getAdminRealmsRealmAuthenticationClientAuthenticatorProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(type({ '[string]': 'unknown' })).array()['~standard'] },
})

export const postAdminRealmsRealmAuthenticationConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': AuthenticatorConfigRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmAuthenticationConfigDescriptionProviderIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', providerId: 'string' })['~standard'] },
  response: { '~standard': AuthenticatorConfigInfoRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': AuthenticatorConfigRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': AuthenticatorConfigRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const postAdminRealmsRealmAuthenticationExecutionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': AuthenticationExecutionRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', executionId: 'string' })['~standard'] },
  response: { '~standard': AuthenticationExecutionRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', executionId: 'string' })['~standard'] },
})

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', executionId: 'string' })['~standard'] },
  json: { '~standard': AuthenticatorConfigRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', executionId: 'string', id: 'string' })['~standard'],
  },
  response: { '~standard': AuthenticatorConfigRepresentationSchema['~standard'] },
})

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', executionId: 'string' })['~standard'] },
  })

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', executionId: 'string' })['~standard'] },
  })

export const getAdminRealmsRealmAuthenticationFlowsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(AuthenticationFlowRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmAuthenticationFlowsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': AuthenticationFlowRepresentationSchema['~standard'] },
})

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', flowAlias: 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', flowAlias: 'string' })['~standard'] },
  response: {
    '~standard': type(AuthenticationExecutionInfoRepresentationSchema).array()['~standard'],
  },
})

export const putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', flowAlias: 'string' })['~standard'] },
  json: { '~standard': AuthenticationExecutionInfoRepresentationSchema['~standard'] },
})

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', flowAlias: 'string' })['~standard'] },
    json: { '~standard': type({ '[string]': 'unknown' })['~standard'] },
  })

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', flowAlias: 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': 'unknown' })['~standard'] },
})

export const getAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': AuthenticationFlowRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': AuthenticationFlowRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const getAdminRealmsRealmAuthenticationFormActionProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(type({ '[string]': 'unknown' })).array()['~standard'] },
})

export const getAdminRealmsRealmAuthenticationFormProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(type({ '[string]': 'unknown' })).array()['~standard'] },
})

export const getAdminRealmsRealmAuthenticationPerClientConfigDescriptionHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: {
    '~standard': type({ '[string]': type(ConfigPropertyRepresentationSchema).array() })[
      '~standard'
    ],
  },
})

export const postAdminRealmsRealmAuthenticationRegisterRequiredActionHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const getAdminRealmsRealmAuthenticationRequiredActionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(RequiredActionProviderRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  response: { '~standard': RequiredActionProviderRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  json: { '~standard': RequiredActionProviderRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  response: { '~standard': RequiredActionConfigRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  json: { '~standard': RequiredActionConfigRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescriptionHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
    response: { '~standard': RequiredActionConfigInfoRepresentationSchema['~standard'] },
  })

export const postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriorityHandler =
  defineHandler({ param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] } })

export const postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriorityHandler =
  defineHandler({ param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] } })

export const getAdminRealmsRealmAuthenticationUnregisteredRequiredActionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(type({ '[string]': 'string' })).array()['~standard'] },
})

export const postAdminRealmsRealmClientDescriptionConverterHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': ClientRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientPoliciesPoliciesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include-global-policies?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ClientPoliciesRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmClientPoliciesPoliciesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ClientPoliciesRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientPoliciesProfilesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include-global-profiles?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ClientProfilesRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmClientPoliciesProfilesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ClientProfilesRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientRegistrationPolicyProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(ComponentTypeRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(ClientScopeRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ClientScopeRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
  response: { '~standard': ClientScopeRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
  json: { '~standard': ClientScopeRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
})

export const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModelsHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    json: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    response: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
  })

export const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    json: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
  })

export const putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
  })

export const deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })[
        '~standard'
      ],
    },
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', protocol: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
  response: { '~standard': MappingsRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler = defineHandler(
  {
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  },
)

export const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailableHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmCompositeHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientSessionStatsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(type({ '[string]': 'string' })).array()['~standard'] },
})

export const getAdminRealmsRealmClientTemplatesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(ClientScopeRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmClientTemplatesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ClientScopeRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
  response: { '~standard': ClientScopeRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
  json: { '~standard': ClientScopeRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
})

export const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModelsHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    json: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    response: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    json: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
  })

export const putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })[
        '~standard'
      ],
    },
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', protocol: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
  response: { '~standard': MappingsRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailableHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmCompositeHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-scope-id': 'string' })['~standard'] },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientTypesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': ClientTypesRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmClientTypesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ClientTypesRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientsHandler = defineHandler({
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
      'q?': 'string',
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

export const postAdminRealmsRealmClientsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ClientRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientsInitialAccessHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(ClientInitialAccessPresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmClientsInitialAccessHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ClientInitialAccessCreatePresentationSchema['~standard'] },
  response: { '~standard': ClientInitialAccessCreatePresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmClientsInitialAccessIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': ClientRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': ClientRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': ResourceServerRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': ResourceServerRepresentationSchema['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerImportHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': ResourceServerRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: {
      '~standard': type({
        'fields?': 'string',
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
        'name?': 'string',
        'owner?': 'string',
        'permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'policyId?': 'string',
        'resource?': 'string',
        'resourceType?': 'string',
        'scope?': 'string',
        'type?': 'string',
      })['~standard'],
    },
    response: { '~standard': type(AbstractPolicyRepresentationSchema).array()['~standard'] },
  })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    json: { '~standard': type('string')['~standard'] },
  })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluateHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    json: { '~standard': PolicyEvaluationRequestSchema['~standard'] },
    response: { '~standard': PolicyEvaluationResponseSchema['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProvidersHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    response: { '~standard': type(PolicyProviderRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearchHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: { '~standard': type({ 'fields?': 'string', 'name?': 'string' })['~standard'] },
    response: { '~standard': AbstractPolicyRepresentationSchema['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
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
      'name?': 'string',
      'owner?': 'string',
      'permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'policyId?': 'string',
      'resource?': 'string',
      'resourceType?': 'string',
      'scope?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AbstractPolicyRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluateHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    json: { '~standard': PolicyEvaluationRequestSchema['~standard'] },
    response: { '~standard': PolicyEvaluationResponseSchema['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProvidersHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    response: { '~standard': type(PolicyProviderRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearchHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: { '~standard': type({ 'fields?': 'string', 'name?': 'string' })['~standard'] },
    response: { '~standard': AbstractPolicyRepresentationSchema['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler = defineHandler(
  {
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: {
      '~standard': type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      })['~standard'],
    },
    response: { '~standard': type(ResourceRepresentationSchema).array()['~standard'] },
  },
)

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: {
      '~standard': type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      })['~standard'],
    },
    json: { '~standard': ResourceRepresentationSchema['~standard'] },
    response: { '~standard': ResourceRepresentationSchema['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearchHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: {
      '~standard': type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      })['~standard'],
    },
    response: { '~standard': ResourceRepresentationSchema['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      })['~standard'],
    },
    response: { '~standard': ResourceRepresentationSchema['~standard'] },
  })

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      })['~standard'],
    },
    json: { '~standard': ResourceRepresentationSchema['~standard'] },
  })

export const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      })['~standard'],
    },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributesHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      })['~standard'],
    },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissionsHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      })['~standard'],
    },
    response: { '~standard': type(PolicyRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopesHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      })['~standard'],
    },
    response: { '~standard': type(ScopeRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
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
      'name?': 'string',
      'scopeId?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ScopeRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': ScopeRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearchHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: { '~standard': type({ 'name?': 'string' })['~standard'] },
    response: { '~standard': type(ScopeRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': ScopeRepresentationSchema['~standard'] },
  })

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': ScopeRepresentationSchema['~standard'] },
  })

export const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' })[
        '~standard'
      ],
    },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissionsHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(PolicyRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResourcesHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(ResourceRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettingsHandler = defineHandler(
  {
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    response: { '~standard': ResourceServerRepresentationSchema['~standard'] },
  },
)

export const getAdminRealmsRealmClientsClientUuidCertificatesAttrHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })['~standard'],
  },
  response: { '~standard': CertificateRepresentationSchema['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrDownloadHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })['~standard'],
  },
  json: { '~standard': KeyStoreConfigSchema['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })['~standard'],
  },
  response: { '~standard': CertificateRepresentationSchema['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownloadHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })['~standard'],
    },
    json: { '~standard': KeyStoreConfigSchema['~standard'] },
  })

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })['~standard'],
  },
  response: { '~standard': CertificateRepresentationSchema['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificateHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })['~standard'],
    },
    response: { '~standard': CertificateRepresentationSchema['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidClientSecretHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': CredentialRepresentationSchema['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidClientSecretHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': CredentialRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': CredentialRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidDefaultClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': type(ClientScopeRepresentationSchema).array()['~standard'] },
})

export const putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' })[
        '~standard'
      ],
    },
  })

export const deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' })[
        '~standard'
      ],
    },
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessTokenHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: {
      '~standard': type({ 'audience?': 'string', 'scope?': 'string', 'userId?': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': AccessTokenSchema['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdTokenHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: {
      '~standard': type({ 'audience?': 'string', 'scope?': 'string', 'userId?': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': IDTokenSchema['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponseHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: {
      '~standard': type({ 'audience?': 'string', 'scope?': 'string', 'userId?': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': SamlExampleResponseSchema['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfoHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: { '~standard': type({ 'scope?': 'string', 'userId?': 'string' })['~standard'] },
    response: { '~standard': type({})['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappersHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: { '~standard': type({ 'scope?': 'string' })['~standard'] },
    response: {
      '~standard': type(ProtocolMapperEvaluationRepresentationSchema).array()['~standard'],
    },
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', roleContainerId: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'scope?': 'string' })['~standard'] },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', roleContainerId: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'scope?': 'string' })['~standard'] },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', providerId: 'string' })[
        '~standard'
      ],
    },
  })

export const getAdminRealmsRealmClientsClientUuidManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putAdminRealmsRealmClientsClientUuidManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidNodesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const deleteAdminRealmsRealmClientsClientUuidNodesNodeHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', node: 'string' })['~standard'],
  },
})

export const getAdminRealmsRealmClientsClientUuidOfflineSessionCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getAdminRealmsRealmClientsClientUuidOfflineSessionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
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

export const getAdminRealmsRealmClientsClientUuidOptionalClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': type(ClientScopeRepresentationSchema).array()['~standard'] },
})

export const putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' })[
        '~standard'
      ],
    },
  })

export const deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' })[
        '~standard'
      ],
    },
  })

export const postAdminRealmsRealmClientsClientUuidProtocolMappersAddModelsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', id: 'string' })['~standard'],
  },
  response: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', id: 'string' })['~standard'],
  },
  json: { '~standard': ProtocolMapperRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', id: 'string' })['~standard'],
  },
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', protocol: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(ProtocolMapperRepresentationSchema).array()['~standard'] },
  })

export const postAdminRealmsRealmClientsClientUuidPushRevocationHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': GlobalRequestResultSchema['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidRegistrationAccessTokenHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': ClientRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidRolesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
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

export const postAdminRealmsRealmClientsClientUuidRolesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })[
      '~standard'
    ],
  },
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuidHandler =
  defineHandler({
    param: {
      '~standard': type({
        realm: 'string',
        'client-uuid': 'string',
        'role-name': 'string',
        targetClientUuid: 'string',
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealmHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameGroupsHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })[
      '~standard'
    ],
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

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  })

export const putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
    response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameUsersHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })[
      '~standard'
    ],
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
  response: { '~standard': type(UserRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': MappingsRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'client-uuid': 'string', client: 'string' })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler = defineHandler(
  {
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', client: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  },
)

export const deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', client: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', client: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'client-uuid': 'string', client: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailableHandler = defineHandler(
  {
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  },
)

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmCompositeHandler = defineHandler(
  {
    param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  },
)

export const getAdminRealmsRealmClientsClientUuidServiceAccountUserHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': UserRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidSessionCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getAdminRealmsRealmClientsClientUuidTestNodesAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
  response: { '~standard': GlobalRequestResultSchema['~standard'] },
})

export const getAdminRealmsRealmClientsClientUuidUserSessionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'client-uuid': 'string' })['~standard'] },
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

export const getAdminRealmsRealmComponentsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'parent?': 'string',
      'providerId?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ComponentRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmComponentsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ComponentRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ComponentRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': ComponentRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const getAdminRealmsRealmComponentsIdSubComponentTypesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'type?': 'string' })['~standard'] },
  response: { '~standard': type(ComponentTypeRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmCredentialRegistratorsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getAdminRealmsRealmDefaultDefaultClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(ClientScopeRepresentationSchema).array()['~standard'] },
})

export const putAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', clientScopeId: 'string' })['~standard'] },
})

export const deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', clientScopeId: 'string' })['~standard'] },
})

export const getAdminRealmsRealmDefaultGroupsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
})

export const putAdminRealmsRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', groupId: 'string' })['~standard'] },
})

export const deleteAdminRealmsRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', groupId: 'string' })['~standard'] },
})

export const getAdminRealmsRealmDefaultOptionalClientScopesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type(ClientScopeRepresentationSchema).array()['~standard'] },
})

export const putAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', clientScopeId: 'string' })['~standard'] },
})

export const deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', clientScopeId: 'string' })['~standard'] },
})

export const getAdminRealmsRealmEventsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'client?': 'string',
      'dateFrom?': 'string',
      'dateTo?': 'string',
      'direction?': 'string',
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

export const deleteAdminRealmsRealmEventsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
})

export const getAdminRealmsRealmEventsConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': RealmEventsConfigRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmEventsConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': RealmEventsConfigRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmGroupByPathPathHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', path: type('string').and(/.*/) })['~standard'] },
  response: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmGroupsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'populateHierarchy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': 'string',
      'search?': 'string',
      'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmGroupsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmGroupsCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'search?': 'string',
      'top?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  response: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  json: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
})

export const getAdminRealmsRealmGroupsGroupIdChildrenHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmGroupsGroupIdChildrenHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  json: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const getAdminRealmsRealmGroupsGroupIdMembersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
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

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  response: { '~standard': MappingsRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'group-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmIdentityProviderImportConfigHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': 'unknown' })['~standard'] },
  response: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const getAdminRealmsRealmIdentityProviderInstancesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'capability?': 'string',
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
      'realmOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(IdentityProviderRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmIdentityProviderInstancesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': IdentityProviderRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  response: { '~standard': IdentityProviderRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  json: { '~standard': IdentityProviderRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasExportHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': 'string' })['~standard'] },
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
    response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  })

export const putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
    json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
    response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  })

export const getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  response: { '~standard': type(IdentityProviderMapperRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  json: { '~standard': IdentityProviderMapperRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string', id: 'string' })['~standard'] },
  response: { '~standard': IdentityProviderMapperRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string', id: 'string' })['~standard'] },
  json: { '~standard': IdentityProviderMapperRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string', id: 'string' })['~standard'] },
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeysHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', alias: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getAdminRealmsRealmIdentityProviderProvidersProviderIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', provider_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postAdminRealmsRealmIdentityProviderUploadCertificateHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': CertificateRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmKeysHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': KeysMetadataRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmLocalizationHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', locale: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'useRealmDefaultLocaleFallback?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const postAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', locale: 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const deleteAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', locale: 'string' })['~standard'] },
})

export const getAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', key: 'string', locale: 'string' })['~standard'] },
})

export const putAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', key: 'string', locale: 'string' })['~standard'] },
})

export const deleteAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', key: 'string', locale: 'string' })['~standard'] },
})

export const postAdminRealmsRealmLogoutAllHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': GlobalRequestResultSchema['~standard'] },
})

export const getAdminRealmsRealmOrganizationsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'identityProvider?': 'string',
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'q?': 'string',
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(OrganizationRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmOrganizationsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': OrganizationRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmOrganizationsCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'identityProvider?': 'string',
      'q?': 'string',
      'search?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )['~standard'],
  },
})

export const getAdminRealmsRealmOrganizationsMembersMemberIdOrganizationsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'member-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(OrganizationRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
  response: { '~standard': OrganizationRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
  json: { '~standard': OrganizationRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'populateHierarchy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': 'string',
      'search?': 'string',
      'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmOrganizationsOrgIdGroupsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
  json: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPathHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', path: type('string').and(/.*/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
  },
  json: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
  },
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
  },
  json: { '~standard': GroupRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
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
  response: { '~standard': type(MemberRepresentationSchema).array()['~standard'] },
})

export const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        userId: 'string',
      })['~standard'],
    },
  },
)

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        userId: 'string',
      })['~standard'],
    },
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
  },
  response: { '~standard': MappingsRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'client-id': 'string',
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'client-id': 'string',
      })['~standard'],
    },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'client-id': 'string',
      })['~standard'],
    },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: {
      '~standard': type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'client-id': 'string',
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: {
      '~standard': type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'client-id': 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
    },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
    },
    json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailableHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmCompositeHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
  response: { '~standard': type(IdentityProviderRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
})

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', alias: 'string' })['~standard'],
  },
  response: { '~standard': IdentityProviderRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', alias: 'string' })['~standard'],
  },
  json: { '~standard': OrganizationIdentityProviderLinkRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', alias: 'string' })['~standard'],
  },
})

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroupsHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'org-id': 'string', alias: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'q?': 'string',
        'search?': 'string',
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmOrganizationsOrgIdInvitationsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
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
      'status?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(OrganizationInvitationRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string', id: 'string' })['~standard'] },
  response: { '~standard': OrganizationInvitationRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string', id: 'string' })['~standard'] },
})

export const postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResendHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string', id: 'string' })['~standard'] },
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'membershipType?': 'string',
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MemberRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmOrganizationsOrgIdMembersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
  response: {
    '~standard': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )['~standard'],
  },
})

export const postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserHandler = defineHandler(
  {
    param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
    form: { '~standard': type({ 'id?': 'string' })['~standard'] },
  },
)

export const postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'org-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'client_id?': 'string' })['~standard'] },
  form: {
    '~standard': type({ 'email?': 'string', 'firstName?': 'string', 'lastName?': 'string' })[
      '~standard'
    ],
  },
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' })['~standard'],
  },
  response: { '~standard': MemberRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' })['~standard'],
  },
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroupsHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' })['~standard'],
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
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(GroupRepresentationSchema).array()['~standard'] },
})

export const putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipTypeHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': MembershipTypeSchema['~standard'] },
  })

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizationsHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': type(OrganizationRepresentationSchema).array()['~standard'] },
  })

export const postAdminRealmsRealmPartialExportHandler = defineHandler({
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

export const postAdminRealmsRealmPartialImportHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': type('File')['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postAdminRealmsRealmPushRevocationHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': GlobalRequestResultSchema['~standard'] },
})

export const getAdminRealmsRealmRolesHandler = defineHandler({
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

export const postAdminRealmsRealmRolesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  response: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  json: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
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
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuidHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', clientUuid: 'string', 'role-id': 'string' })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-id': 'string' })['~standard'] },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const getAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  response: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  json: { '~standard': RoleRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
})

export const getAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuidHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'role-name': 'string', targetClientUuid: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmRolesRoleNameCompositesRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmRolesRoleNameGroupsHandler = defineHandler({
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

export const getAdminRealmsRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putAdminRealmsRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'role-name': 'string' })['~standard'] },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const getAdminRealmsRealmRolesRoleNameUsersHandler = defineHandler({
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
  response: { '~standard': type(UserRepresentationSchema).array()['~standard'] },
})

export const deleteAdminRealmsRealmSessionsSessionHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', session: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'isOffline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postAdminRealmsRealmTestSMTPConnectionHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  form: { '~standard': type({ 'config?': 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const getAdminRealmsRealmUsersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAfter?': 'string',
      'createdBefore?': 'string',
      'email?': 'string',
      'emailVerified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'firstName?': 'string',
      'idpAlias?': 'string',
      'idpUserId?': 'string',
      'lastName?': 'string',
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'q?': 'string',
      'search?': 'string',
      'username?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmUsersHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': UserRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmUsersManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const putAdminRealmsRealmUsersManagementPermissionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
  response: { '~standard': ManagementPermissionReferenceSchema['~standard'] },
})

export const getAdminRealmsRealmUsersCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'createdAfter?': 'string',
      'createdBefore?': 'string',
      'email?': 'string',
      'emailVerified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'firstName?': 'string',
      'idpAlias?': 'string',
      'idpUserId?': 'string',
      'lastName?': 'string',
      'q?': 'string',
      'search?': 'string',
      'username?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getAdminRealmsRealmUsersProfileHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': UPConfigSchema['~standard'] },
})

export const putAdminRealmsRealmUsersProfileHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': UPConfigSchema['~standard'] },
  response: { '~standard': UPConfigSchema['~standard'] },
})

export const getAdminRealmsRealmUsersProfileMetadataHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  response: { '~standard': UserProfileMetadataSchema['~standard'] },
})

export const getAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'userProfileMetadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': UserRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  json: { '~standard': UserRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
})

export const getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypesHandler =
  defineHandler({
    param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
    response: { '~standard': type('string[]')['~standard'] },
  })

export const getAdminRealmsRealmUsersUserIdConsentsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  response: { '~standard': type(type({ '[string]': 'unknown' })).array()['~standard'] },
})

export const deleteAdminRealmsRealmUsersUserIdConsentsClientHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'user-id': 'string', client: 'string' })['~standard'],
  },
})

export const getAdminRealmsRealmUsersUserIdCredentialsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  response: { '~standard': type(CredentialRepresentationSchema).array()['~standard'] },
})

export const deleteAdminRealmsRealmUsersUserIdCredentialsCredentialIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'user-id': 'string', credentialId: 'string' })[
      '~standard'
    ],
  },
})

export const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        realm: 'string',
        'user-id': 'string',
        credentialId: 'string',
        newPreviousCredentialId: 'string',
      })['~standard'],
    },
  })

export const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirstHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'user-id': 'string', credentialId: 'string' })[
        '~standard'
      ],
    },
  })

export const putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'user-id': 'string', credentialId: 'string' })[
      '~standard'
    ],
  },
})

export const putAdminRealmsRealmUsersUserIdDisableCredentialTypesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
})

export const putAdminRealmsRealmUsersUserIdExecuteActionsEmailHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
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

export const getAdminRealmsRealmUsersUserIdFederatedIdentityHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  response: { '~standard': type(FederatedIdentityRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'user-id': 'string', provider: 'string' })['~standard'],
  },
  json: { '~standard': FederatedIdentityRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'user-id': 'string', provider: 'string' })['~standard'],
  },
})

export const getAdminRealmsRealmUsersUserIdGroupsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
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

export const getAdminRealmsRealmUsersUserIdGroupsCountHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'search?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const putAdminRealmsRealmUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'user-id': 'string', groupId: 'string' })['~standard'],
  },
})

export const deleteAdminRealmsRealmUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'user-id': 'string', groupId: 'string' })['~standard'],
  },
})

export const postAdminRealmsRealmUsersUserIdImpersonationHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  response: { '~standard': type({ '[string]': 'unknown' })['~standard'] },
})

export const postAdminRealmsRealmUsersUserIdLogoutHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
})

export const getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuidHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'user-id': 'string', clientUuid: 'string' })['~standard'],
  },
  response: { '~standard': type(UserSessionRepresentationSchema).array()['~standard'] },
})

export const putAdminRealmsRealmUsersUserIdResetPasswordHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  json: { '~standard': CredentialRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmUsersUserIdResetPasswordEmailHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  query: { '~standard': type({ 'client_id?': 'string', 'redirect_uri?': 'string' })['~standard'] },
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  response: { '~standard': MappingsRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' })['~standard'],
  },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' })['~standard'],
  },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: {
      '~standard': type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
  })

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const postAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const deleteAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  json: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(RoleRepresentationSchema).array()['~standard'] },
})

export const putAdminRealmsRealmUsersUserIdSendVerifyEmailHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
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
})

export const getAdminRealmsRealmUsersUserIdSessionsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  response: { '~standard': type(UserSessionRepresentationSchema).array()['~standard'] },
})

export const getAdminRealmsRealmUsersUserIdUnmanagedAttributesHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'user-id': 'string' })['~standard'] },
  response: { '~standard': type({ '[string]': 'string[]' })['~standard'] },
})

export const getAdminRealmsRealmWorkflowsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  response: { '~standard': WorkflowRepresentationSchema['~standard'] },
})

export const postAdminRealmsRealmWorkflowsHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  json: { '~standard': WorkflowRepresentationSchema['~standard'] },
})

export const postAdminRealmsRealmWorkflowsMigrateHandler = defineHandler({
  param: { '~standard': type({ realm: 'string' })['~standard'] },
  query: { '~standard': type({ 'from?': 'string', 'to?': 'string' })['~standard'] },
})

export const getAdminRealmsRealmWorkflowsScheduledResourceIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', 'resource-id': 'string' })['~standard'] },
  response: { '~standard': WorkflowRepresentationSchema['~standard'] },
})

export const getAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': WorkflowRepresentationSchema['~standard'] },
})

export const putAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
  json: { '~standard': WorkflowRepresentationSchema['~standard'] },
})

export const deleteAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: { '~standard': type({ realm: 'string', id: 'string' })['~standard'] },
})

export const postAdminRealmsRealmWorkflowsIdActivateTypeResourceIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', resourceId: 'string', type: type({}) })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'notBefore?': 'string' })['~standard'] },
})

export const postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceIdHandler = defineHandler({
  param: {
    '~standard': type({ realm: 'string', id: 'string', resourceId: 'string', type: type({}) })[
      '~standard'
    ],
  },
})
