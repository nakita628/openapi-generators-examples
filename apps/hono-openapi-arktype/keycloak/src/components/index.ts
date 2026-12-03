import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const LogicSchema = type("'POSITIVE' | 'NEGATIVE'").configure({ ref: 'Logic' })

export type Logic = typeof LogicSchema.infer

export const DecisionStrategySchema = type("'AFFIRMATIVE' | 'UNANIMOUS' | 'CONSENSUS'").configure({
  ref: 'DecisionStrategy',
})

export type DecisionStrategy = typeof DecisionStrategySchema.infer

export const ResourceOwnerRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
}).configure({ ref: 'ResourceOwnerRepresentation' })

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
})
  .export()
  .ResourceRepresentationSchema.configure({ ref: 'ResourceRepresentation' })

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
})
  .export()
  .ScopeRepresentationSchema.configure({ ref: 'ScopeRepresentation' })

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
})
  .export()
  .PolicyRepresentationSchema.configure({ ref: 'PolicyRepresentation' })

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
}).configure({ ref: 'AbstractPolicyRepresentation' })

export type AbstractPolicyRepresentation = typeof AbstractPolicyRepresentationSchema.infer

export const AccessSchema = type({
  'roles?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'verify_caller?': 'boolean',
}).configure({ ref: 'Access' })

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
}).configure({ ref: 'Permission' })

export type Permission = typeof PermissionSchema.infer

export const AuthorizationSchema = type({
  'permissions?': type(PermissionSchema).array(),
}).configure({ ref: 'Authorization' })

export type Authorization = typeof AuthorizationSchema.infer

export const ConfirmationSchema = type({
  'x5t#S256?': 'string',
  'jkt?': 'string',
  'kc-jkt-type?': 'string',
}).configure({ ref: 'Confirmation' })

export type Confirmation = typeof ConfirmationSchema.infer

export const AuthorizationDetailsJSONRepresentationSchema = type({
  'type?': 'string',
  'locations?': 'string[]',
  'actions?': 'string[]',
  'datatypes?': 'string[]',
  'identifier?': 'string',
  'privileges?': 'string[]',
  'customData?': type({ '[string]': 'unknown' }),
}).configure({ ref: 'AuthorizationDetailsJSONRepresentation' })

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
}).configure({ ref: 'AccessToken' })

export type AccessToken = typeof AccessTokenSchema.infer

export const AuthDetailsRepresentationSchema = type({
  'realmId?': 'string',
  'clientId?': 'string',
  'userId?': 'string',
  'ipAddress?': 'string',
}).configure({ ref: 'AuthDetailsRepresentation' })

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
}).configure({ ref: 'AdminEventRepresentation' })

export type AdminEventRepresentation = typeof AdminEventRepresentationSchema.infer

export const ProtocolMapperRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'protocol?': 'string',
  'protocolMapper?': 'string',
  'consentRequired?': 'boolean',
  'consentText?': 'string',
  'config?': type({ '[string]': 'string' }),
}).configure({ ref: 'ProtocolMapperRepresentation' })

export type ProtocolMapperRepresentation = typeof ProtocolMapperRepresentationSchema.infer

export const PolicyEnforcementModeSchema = type(
  "'ENFORCING' | 'PERMISSIVE' | 'DISABLED'",
).configure({ ref: 'PolicyEnforcementMode' })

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
}).configure({ ref: 'ResourceType' })

export type ResourceType = typeof ResourceTypeSchema.infer

export const AuthorizationSchemaSchema = type({
  'resourceTypes?': type({ '[string]': ResourceTypeSchema }),
}).configure({ ref: 'AuthorizationSchema' })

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
}).configure({ ref: 'ResourceServerRepresentation' })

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
}).configure({ ref: 'ClaimRepresentation' })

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
}).configure({ ref: 'ApplicationRepresentation' })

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
}).configure({ ref: 'AuthenticationExecutionExportRepresentation' })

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
}).configure({ ref: 'AuthenticationExecutionInfoRepresentation' })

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
}).configure({ ref: 'AuthenticationExecutionRepresentation' })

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
}).configure({ ref: 'AuthenticationFlowRepresentation' })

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
}).configure({ ref: 'ConfigPropertyRepresentation' })

export type ConfigPropertyRepresentation = typeof ConfigPropertyRepresentationSchema.infer

export const AuthenticatorConfigInfoRepresentationSchema = type({
  'name?': 'string',
  'providerId?': 'string',
  'helpText?': 'string',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
}).configure({ ref: 'AuthenticatorConfigInfoRepresentation' })

export type AuthenticatorConfigInfoRepresentation =
  typeof AuthenticatorConfigInfoRepresentationSchema.infer

export const AuthenticatorConfigRepresentationSchema = type({
  'id?': 'string',
  'alias?': 'string',
  'config?': type({ '[string]': 'string' }),
}).configure({ ref: 'AuthenticatorConfigRepresentation' })

export type AuthenticatorConfigRepresentation = typeof AuthenticatorConfigRepresentationSchema.infer

export const BruteForceStrategySchema = type("'LINEAR' | 'MULTIPLE'").configure({
  ref: 'BruteForceStrategy',
})

export type BruteForceStrategy = typeof BruteForceStrategySchema.infer

export const CertificateRepresentationSchema = type({
  'privateKey?': 'string',
  'publicKey?': 'string',
  'certificate?': 'string',
  'kid?': 'string',
  'jwks?': 'string',
}).configure({ ref: 'CertificateRepresentation' })

export type CertificateRepresentation = typeof CertificateRepresentationSchema.infer

export const ClientInitialAccessCreatePresentationSchema = type({
  'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webOrigins?': 'string[]',
}).configure({ ref: 'ClientInitialAccessCreatePresentation' })

export type ClientInitialAccessCreatePresentation =
  typeof ClientInitialAccessCreatePresentationSchema.infer

export const ClientInitialAccessPresentationSchema = type({
  'id?': 'string',
  'token?': 'string',
  'timestamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'remainingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ClientInitialAccessPresentation' })

export type ClientInitialAccessPresentation = typeof ClientInitialAccessPresentationSchema.infer

export const CompositesSchema = type({
  'realm?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'client?': type({ '[string]': 'string[]' }),
  'application?': type({ '[string]': 'string[]' }),
}).configure({ ref: 'Composites' })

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
}).configure({ ref: 'RoleRepresentation' })

export type RoleRepresentation = typeof RoleRepresentationSchema.infer

export const ClientMappingsRepresentationSchema = type({
  'id?': 'string',
  'client?': 'string',
  'mappings?': type(RoleRepresentationSchema).array(),
}).configure({ ref: 'ClientMappingsRepresentation' })

export type ClientMappingsRepresentation = typeof ClientMappingsRepresentationSchema.infer

export const RawJsonValueSchema = type({ 'value?': 'unknown', 'empty?': 'boolean' }).configure({
  ref: 'RawJsonValue',
})

export type RawJsonValue = typeof RawJsonValueSchema.infer

export const ClientPolicyConditionRepresentationSchema = type({
  'condition?': 'string',
  'configuration?': RawJsonValueSchema.describe('Configuration settings as a JSON object'),
}).configure({ ref: 'ClientPolicyConditionRepresentation' })

export type ClientPolicyConditionRepresentation =
  typeof ClientPolicyConditionRepresentationSchema.infer

export const ClientPolicyRepresentationSchema = type({
  'name?': 'string',
  'description?': 'string',
  'enabled?': 'boolean',
  'mode?': 'string',
  'conditions?': type(ClientPolicyConditionRepresentationSchema).array(),
  'profiles?': 'string[]',
}).configure({ ref: 'ClientPolicyRepresentation' })

export type ClientPolicyRepresentation = typeof ClientPolicyRepresentationSchema.infer

export const ClientPoliciesRepresentationSchema = type({
  'policies?': type(ClientPolicyRepresentationSchema).array(),
  'globalPolicies?': type(ClientPolicyRepresentationSchema).array(),
}).configure({ ref: 'ClientPoliciesRepresentation' })

export type ClientPoliciesRepresentation = typeof ClientPoliciesRepresentationSchema.infer

export const ClientPolicyExecutorRepresentationSchema = type({
  'executor?': 'string',
  'configuration?': RawJsonValueSchema.describe('Configuration settings as a JSON object'),
}).configure({ ref: 'ClientPolicyExecutorRepresentation' })

export type ClientPolicyExecutorRepresentation =
  typeof ClientPolicyExecutorRepresentationSchema.infer

export const ClientProfileRepresentationSchema = type({
  'name?': 'string',
  'description?': 'string',
  'executors?': type(ClientPolicyExecutorRepresentationSchema).array(),
}).configure({ ref: 'ClientProfileRepresentation' })

export type ClientProfileRepresentation = typeof ClientProfileRepresentationSchema.infer

export const ClientProfilesRepresentationSchema = type({
  'profiles?': type(ClientProfileRepresentationSchema).array(),
  'globalProfiles?': type(ClientProfileRepresentationSchema).array(),
}).configure({ ref: 'ClientProfilesRepresentation' })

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
}).configure({ ref: 'ClientRepresentation' })

export type ClientRepresentation = typeof ClientRepresentationSchema.infer

export const ClientScopeRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'protocol?': 'string',
  'attributes?': type({ '[string]': 'string' }),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
}).configure({ ref: 'ClientScopeRepresentation' })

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
}).configure({ ref: 'ClientTemplateRepresentation' })

export type ClientTemplateRepresentation = typeof ClientTemplateRepresentationSchema.infer

export const PropertyConfigSchema = type({
  'applicable?': 'boolean',
  'value?': 'unknown',
}).configure({ ref: 'PropertyConfig' })

export type PropertyConfig = typeof PropertyConfigSchema.infer

export const ClientTypeRepresentationSchema = type({
  'name?': 'string',
  'provider?': 'string',
  'parent?': 'string',
  'config?': type({ '[string]': PropertyConfigSchema }),
}).configure({ ref: 'ClientTypeRepresentation' })

export type ClientTypeRepresentation = typeof ClientTypeRepresentationSchema.infer

export const ClientTypesRepresentationSchema = type({
  'client-types?': type(ClientTypeRepresentationSchema).array(),
  'global-client-types?': type(ClientTypeRepresentationSchema).array(),
}).configure({ ref: 'ClientTypesRepresentation' })

export type ClientTypesRepresentation = typeof ClientTypesRepresentationSchema.infer

export const MultivaluedHashMapStringStringSchema = type({ '[string]': 'string[]' }).configure({
  ref: 'MultivaluedHashMapStringString',
})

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
})
  .export()
  .ComponentExportRepresentationSchema.configure({ ref: 'ComponentExportRepresentation' })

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
})
  .export()
  .MultivaluedHashMapStringComponentExportRepresentationSchema.configure({
    ref: 'MultivaluedHashMapStringComponentExportRepresentation',
  })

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
}).configure({ ref: 'ComponentRepresentation' })

export type ComponentRepresentation = typeof ComponentRepresentationSchema.infer

export const ComponentTypeRepresentationSchema = type({
  'id?': 'string',
  'helpText?': 'string',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
  'clientProperties?': type(ConfigPropertyRepresentationSchema).array(),
  'metadata?': type({ '[string]': 'unknown' }),
}).configure({ ref: 'ComponentTypeRepresentation' })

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
}).configure({ ref: 'CredentialRepresentation' })

export type CredentialRepresentation = typeof CredentialRepresentationSchema.infer

export const DecisionEffectSchema = type("'PERMIT' | 'DENY'").configure({ ref: 'DecisionEffect' })

export type DecisionEffect = typeof DecisionEffectSchema.infer

export const ErrorRepresentationSchema = scope({
  ErrorRepresentationSchema: {
    'field?': 'string',
    'errorMessage?': 'string',
    'params?': 'unknown[]',
    'errors?': 'ErrorRepresentationSchema[]',
  },
})
  .export()
  .ErrorRepresentationSchema.configure({ ref: 'ErrorRepresentation' })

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
})
  .export()
  .PolicyResultRepresentationSchema.configure({ ref: 'PolicyResultRepresentation' })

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
}).configure({ ref: 'EvaluationResultRepresentation' })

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
}).configure({ ref: 'EventRepresentation' })

export type EventRepresentation = typeof EventRepresentationSchema.infer

export const FederatedIdentityRepresentationSchema = type({
  'identityProvider?': 'string',
  'userId?': 'string',
  'userName?': 'string',
}).configure({ ref: 'FederatedIdentityRepresentation' })

export type FederatedIdentityRepresentation = typeof FederatedIdentityRepresentationSchema.infer

export const GlobalRequestResultSchema = type({
  'successRequests?': 'string[]',
  'failedRequests?': 'string[]',
}).configure({ ref: 'GlobalRequestResult' })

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
})
  .export()
  .GroupRepresentationSchema.configure({ ref: 'GroupRepresentation' })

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
}).configure({ ref: 'IDToken' })

export type IDToken = typeof IDTokenSchema.infer

export const IdentityProviderMapperRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'identityProviderAlias?': 'string',
  'identityProviderMapper?': 'string',
  'config?': type({ '[string]': 'string' }),
}).configure({ ref: 'IdentityProviderMapperRepresentation' })

export type IdentityProviderMapperRepresentation =
  typeof IdentityProviderMapperRepresentationSchema.infer

export const IdentityProviderMapperTypeRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'category?': 'string',
  'helpText?': 'string',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
}).configure({ ref: 'IdentityProviderMapperTypeRepresentation' })

export type IdentityProviderMapperTypeRepresentation =
  typeof IdentityProviderMapperTypeRepresentationSchema.infer

export const OrganizationIdentityProviderLinkRepresentationSchema = type({
  'organizationId?': 'string',
  'autoMembership?': 'boolean',
  'membershipType?': 'string',
}).configure({ ref: 'OrganizationIdentityProviderLinkRepresentation' })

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
}).configure({ ref: 'IdentityProviderRepresentation' })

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
}).configure({ ref: 'IssuedVerifiableCredentialRepresentation' })

export type IssuedVerifiableCredentialRepresentation =
  typeof IssuedVerifiableCredentialRepresentationSchema.infer

export const KeyUseSchema = type("'SIG' | 'ENC' | 'JWT_SVID'").configure({ ref: 'KeyUse' })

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
}).configure({ ref: 'KeyMetadataRepresentation' })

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
}).configure({ ref: 'KeyStoreConfig' })

export type KeyStoreConfig = typeof KeyStoreConfigSchema.infer

export const KeysMetadataRepresentationSchema = type({
  'active?': type({ '[string]': 'string' }),
  'keys?': type(KeyMetadataRepresentationSchema).array(),
}).configure({ ref: 'KeysMetadataRepresentation' })

export type KeysMetadataRepresentation = typeof KeysMetadataRepresentationSchema.infer

export const ManagementPermissionReferenceSchema = type({
  'enabled?': 'boolean',
  'resource?': 'string',
  'scopePermissions?': type({ '[string]': 'string' }),
}).configure({ ref: 'ManagementPermissionReference' })

export type ManagementPermissionReference = typeof ManagementPermissionReferenceSchema.infer

export const MappingsRepresentationSchema = type({
  'realmMappings?': type(RoleRepresentationSchema).array(),
  'clientMappings?': type({ '[string]': ClientMappingsRepresentationSchema }),
}).configure({ ref: 'MappingsRepresentation' })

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
}).configure({ ref: 'UserProfileAttributeMetadata' })

export type UserProfileAttributeMetadata = typeof UserProfileAttributeMetadataSchema.infer

export const UserProfileAttributeGroupMetadataSchema = type({
  'name?': 'string',
  'displayHeader?': 'string',
  'displayDescription?': 'string',
  'annotations?': type({ '[string]': 'unknown' }),
}).configure({ ref: 'UserProfileAttributeGroupMetadata' })

export type UserProfileAttributeGroupMetadata = typeof UserProfileAttributeGroupMetadataSchema.infer

export const UserProfileMetadataSchema = type({
  'attributes?': type(UserProfileAttributeMetadataSchema).array(),
  'groups?': type(UserProfileAttributeGroupMetadataSchema).array(),
}).configure({ ref: 'UserProfileMetadata' })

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
}).configure({ ref: 'UserConsentRepresentation' })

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
}).configure({ ref: 'UserVerifiableCredentialRepresentation' })

export type UserVerifiableCredentialRepresentation =
  typeof UserVerifiableCredentialRepresentationSchema.infer

export const SocialLinkRepresentationSchema = type({
  'socialProvider?': 'string',
  'socialUserId?': 'string',
  'socialUsername?': 'string',
}).configure({ ref: 'SocialLinkRepresentation' })

export type SocialLinkRepresentation = typeof SocialLinkRepresentationSchema.infer

export const MembershipTypeSchema = type("'UNMANAGED' | 'MANAGED'").configure({
  ref: 'MembershipType',
})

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
}).configure({ ref: 'MemberRepresentation' })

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
}).configure({ ref: 'OAuthClientRepresentation' })

export type OAuthClientRepresentation = typeof OAuthClientRepresentationSchema.infer

export const OrganizationDomainRepresentationSchema = type({
  'name?': 'string',
  'verified?': 'boolean',
  'identityProviderAlias?': 'string',
  'autoRedirect?': 'boolean',
}).configure({ ref: 'OrganizationDomainRepresentation' })

export type OrganizationDomainRepresentation = typeof OrganizationDomainRepresentationSchema.infer

export const StatusSchema = type("'PENDING' | 'EXPIRED'").configure({ ref: 'Status' })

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
}).configure({ ref: 'OrganizationInvitationRepresentation' })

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
}).configure({ ref: 'OrganizationRepresentation' })

export type OrganizationRepresentation = typeof OrganizationRepresentationSchema.infer

export const PolicyEvaluationRequestSchema = type({
  'context?': type({ '[string]': type({ '[string]': 'string' }) }),
  'resources?': type(ResourceRepresentationSchema).array(),
  'resourceType?': 'string',
  'clientId?': 'string',
  'userId?': 'string',
  'roleIds?': 'string[]',
  'entitlements?': 'boolean',
}).configure({ ref: 'PolicyEvaluationRequest' })

export type PolicyEvaluationRequest = typeof PolicyEvaluationRequestSchema.infer

export const PolicyEvaluationResponseSchema = type({
  'results?': type(EvaluationResultRepresentationSchema).array(),
  'entitlements?': 'boolean',
  'status?': DecisionEffectSchema,
  'rpt?': AccessTokenSchema,
}).configure({ ref: 'PolicyEvaluationResponse' })

export type PolicyEvaluationResponse = typeof PolicyEvaluationResponseSchema.infer

export const PolicyProviderRepresentationSchema = type({
  'type?': 'string',
  'name?': 'string',
  'group?': 'string',
  'description?': 'string',
  'code?': 'string',
}).configure({ ref: 'PolicyProviderRepresentation' })

export type PolicyProviderRepresentation = typeof PolicyProviderRepresentationSchema.infer

export const ProtocolMapperEvaluationRepresentationSchema = type({
  'mapperId?': 'string',
  'mapperName?': 'string',
  'containerId?': 'string',
  'containerName?': 'string',
  'containerType?': 'string',
  'protocolMapper?': 'string',
}).configure({ ref: 'ProtocolMapperEvaluationRepresentation' })

export type ProtocolMapperEvaluationRepresentation =
  typeof ProtocolMapperEvaluationRepresentationSchema.infer

export const PublishedRealmRepresentationSchema = type({
  'realm?': 'string',
  'public_key?': 'string',
  'token-service?': 'string',
  'account-service?': 'string',
  'tokens-not-before?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PublishedRealmRepresentation' })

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
}).configure({ ref: 'RealmEventsConfigRepresentation' })

export type RealmEventsConfigRepresentation = typeof RealmEventsConfigRepresentationSchema.infer

export const RolesRepresentationSchema = type({
  'realm?': type(RoleRepresentationSchema).array(),
  'client?': type({ '[string]': type(RoleRepresentationSchema).array() }),
  'application?': type({ '[string]': type(RoleRepresentationSchema).array() }),
}).configure({ ref: 'RolesRepresentation' })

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
}).configure({ ref: 'UserRepresentation' })

export type UserRepresentation = typeof UserRepresentationSchema.infer

export const ScopeMappingRepresentationSchema = type({
  'self?': 'string',
  'client?': 'string',
  'clientTemplate?': 'string',
  'clientScope?': 'string',
  'roles?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).configure({ ref: 'ScopeMappingRepresentation' })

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
}).configure({ ref: 'UserFederationProviderRepresentation' })

export type UserFederationProviderRepresentation =
  typeof UserFederationProviderRepresentationSchema.infer

export const UserFederationMapperRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'federationProviderDisplayName?': 'string',
  'federationMapperType?': 'string',
  'config?': type({ '[string]': 'string' }),
}).configure({ ref: 'UserFederationMapperRepresentation' })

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
}).configure({ ref: 'RequiredActionProviderRepresentation' })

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
}).configure({ ref: 'RealmRepresentation' })

export type RealmRepresentation = typeof RealmRepresentationSchema.infer

export const RequiredActionConfigInfoRepresentationSchema = type({
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
}).configure({ ref: 'RequiredActionConfigInfoRepresentation' })

export type RequiredActionConfigInfoRepresentation =
  typeof RequiredActionConfigInfoRepresentationSchema.infer

export const RequiredActionConfigRepresentationSchema = type({
  'config?': type({ '[string]': 'string' }),
}).configure({ ref: 'RequiredActionConfigRepresentation' })

export type RequiredActionConfigRepresentation =
  typeof RequiredActionConfigRepresentationSchema.infer

export const SamlExampleResponseSchema = type({ 'samlResponse?': 'string' }).configure({
  ref: 'SamlExampleResponse',
})

export type SamlExampleResponse = typeof SamlExampleResponseSchema.infer

export const StepExecutionStatusSchema = type("'COMPLETED' | 'PENDING'").configure({
  ref: 'StepExecutionStatus',
})

export type StepExecutionStatus = typeof StepExecutionStatusSchema.infer

export const UPAttributeRequiredSchema = type({
  'roles?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).configure({ ref: 'UPAttributeRequired' })

export type UPAttributeRequired = typeof UPAttributeRequiredSchema.infer

export const UPAttributePermissionsSchema = type({
  'view?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'edit?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).configure({ ref: 'UPAttributePermissions' })

export type UPAttributePermissions = typeof UPAttributePermissionsSchema.infer

export const UPAttributeSelectorSchema = type({
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).configure({ ref: 'UPAttributeSelector' })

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
}).configure({ ref: 'UPAttribute' })

export type UPAttribute = typeof UPAttributeSchema.infer

export const UPGroupSchema = type({
  'name?': 'string',
  'displayHeader?': 'string',
  'displayDescription?': 'string',
  'annotations?': type({ '[string]': 'unknown' }),
}).configure({ ref: 'UPGroup' })

export type UPGroup = typeof UPGroupSchema.infer

export const UnmanagedAttributePolicySchema = type(
  "'ENABLED' | 'ADMIN_VIEW' | 'ADMIN_EDIT'",
).configure({ ref: 'UnmanagedAttributePolicy' })

export type UnmanagedAttributePolicy = typeof UnmanagedAttributePolicySchema.infer

export const UPConfigSchema = type({
  'attributes?': type(UPAttributeSchema).array(),
  'groups?': type(UPGroupSchema).array(),
  'unmanagedAttributePolicy?': UnmanagedAttributePolicySchema,
}).configure({ ref: 'UPConfig' })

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
}).configure({ ref: 'UserSessionRepresentation' })

export type UserSessionRepresentation = typeof UserSessionRepresentationSchema.infer

export const VerifiableCredentialOfferActionConfigSchema = type({
  'credentialConfigurationId?': 'string',
  'clientId?': 'string',
  'preAuthorized?': 'boolean',
}).configure({ ref: 'VerifiableCredentialOfferActionConfig' })

export type VerifiableCredentialOfferActionConfig =
  typeof VerifiableCredentialOfferActionConfigSchema.infer

export const WorkflowConcurrencyRepresentationSchema = type({
  'cancel-in-progress?': 'string',
  'restart-in-progress?': 'string',
}).configure({ ref: 'WorkflowConcurrencyRepresentation' })

export type WorkflowConcurrencyRepresentation = typeof WorkflowConcurrencyRepresentationSchema.infer

export const WorkflowScheduleRepresentationSchema = type({
  'after?': 'string',
  'batch-size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'WorkflowScheduleRepresentation' })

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
}).configure({ ref: 'WorkflowStepRepresentation' })

export type WorkflowStepRepresentation = typeof WorkflowStepRepresentationSchema.infer

export const WorkflowStateRepresentationSchema = type({ 'errors?': 'string[]' }).configure({
  ref: 'WorkflowStateRepresentation',
})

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
}).configure({ ref: 'WorkflowRepresentation' })

export type WorkflowRepresentation = typeof WorkflowRepresentationSchema.infer
