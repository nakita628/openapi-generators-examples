import { t } from 'elysia'

export const LogicSchema = t.UnionEnum(['POSITIVE', 'NEGATIVE'], { default: undefined })

export const DecisionStrategySchema = t.UnionEnum(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS'], {
  default: undefined,
})

export const ResourceOwnerRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

const PolicyRepresentationModule = t.Module({
  PolicyRepresentation: t.Object({
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    type: t.Optional(t.String()),
    policies: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    resources: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    scopes: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    logic: t.Optional(LogicSchema),
    decisionStrategy: t.Optional(DecisionStrategySchema),
    owner: t.Optional(t.String()),
    resourceType: t.Optional(t.String()),
    resourcesData: t.Optional(t.Array(t.Ref('ResourceRepresentation'), { uniqueItems: true })),
    scopesData: t.Optional(t.Array(t.Ref('ScopeRepresentation'), { uniqueItems: true })),
    config: t.Optional(t.Record(t.String(), t.String())),
  }),
  ScopeRepresentation: t.Object({
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    iconUri: t.Optional(t.String()),
    policies: t.Optional(t.Array(t.Ref('PolicyRepresentation'))),
    resources: t.Optional(t.Array(t.Ref('ResourceRepresentation'))),
    displayName: t.Optional(t.String()),
  }),
  ResourceRepresentation: t.Object({
    _id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    uris: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    type: t.Optional(t.String()),
    scopes: t.Optional(t.Array(t.Ref('ScopeRepresentation'), { uniqueItems: true })),
    icon_uri: t.Optional(t.String()),
    owner: t.ReadonlyOptional(ResourceOwnerRepresentationSchema),
    ownerManagedAccess: t.Optional(t.Boolean()),
    displayName: t.Optional(t.String()),
    attributes: t.Optional(t.Record(t.String(), t.Array(t.String()))),
    uri: t.Optional(t.String({ writeOnly: true, deprecated: true })),
    scopesUma: t.Optional(t.Array(t.Ref('ScopeRepresentation'), { uniqueItems: true })),
  }),
})

export const PolicyRepresentationSchema = PolicyRepresentationModule.Import('PolicyRepresentation')

export const ScopeRepresentationSchema = PolicyRepresentationModule.Import('ScopeRepresentation')

export const ResourceRepresentationSchema =
  PolicyRepresentationModule.Import('ResourceRepresentation')

export const AbstractPolicyRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  type: t.Optional(t.String()),
  policies: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  resources: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  scopes: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  logic: t.Optional(LogicSchema),
  decisionStrategy: t.Optional(DecisionStrategySchema),
  owner: t.Optional(t.String()),
  resourceType: t.Optional(t.String()),
  resourcesData: t.Optional(t.Array(ResourceRepresentationSchema, { uniqueItems: true })),
  scopesData: t.Optional(t.Array(ScopeRepresentationSchema, { uniqueItems: true })),
})

export const AccessSchema = t.Object({
  roles: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  verify_caller: t.Optional(t.Boolean()),
})

export const PermissionSchema = t.Object({
  rsid: t.Optional(t.String()),
  rsname: t.Optional(t.String()),
  scopes: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  claims: t.Optional(t.Record(t.String(), t.Array(t.String(), { uniqueItems: true }))),
})

export const AuthorizationSchema = t.Object({ permissions: t.Optional(t.Array(PermissionSchema)) })

export const ConfirmationSchema = t.Object({
  'x5t#S256': t.Optional(t.String()),
  jkt: t.Optional(t.String()),
  'kc-jkt-type': t.Optional(t.String()),
})

export const AuthorizationDetailsJSONRepresentationSchema = t.Object({
  type: t.Optional(t.String()),
  locations: t.Optional(t.Array(t.String())),
  actions: t.Optional(t.Array(t.String())),
  datatypes: t.Optional(t.Array(t.String())),
  identifier: t.Optional(t.String()),
  privileges: t.Optional(t.Array(t.String())),
  customData: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const AccessTokenSchema = t.Object({
  jti: t.Optional(t.String()),
  exp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  nbf: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  iat: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  iss: t.Optional(t.String()),
  sub: t.Optional(t.String()),
  typ: t.Optional(t.String()),
  azp: t.Optional(t.String()),
  otherClaims: t.Optional(t.Record(t.String(), t.Unknown())),
  nonce: t.Optional(t.String()),
  auth_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sid: t.Optional(t.String()),
  at_hash: t.Optional(t.String()),
  c_hash: t.Optional(t.String()),
  name: t.Optional(t.String()),
  given_name: t.Optional(t.String()),
  family_name: t.Optional(t.String()),
  middle_name: t.Optional(t.String()),
  nickname: t.Optional(t.String()),
  preferred_username: t.Optional(t.String()),
  profile: t.Optional(t.String()),
  picture: t.Optional(t.String()),
  website: t.Optional(t.String()),
  email: t.Optional(t.String()),
  email_verified: t.Optional(t.Boolean()),
  gender: t.Optional(t.String()),
  birthdate: t.Optional(t.String()),
  zoneinfo: t.Optional(t.String()),
  locale: t.Optional(t.String()),
  phone_number: t.Optional(t.String()),
  phone_number_verified: t.Optional(t.Boolean()),
  updated_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  claims_locales: t.Optional(t.String()),
  acr: t.Optional(t.String()),
  s_hash: t.Optional(t.String()),
  'trusted-certs': t.Optional(t.Array(t.String(), { uniqueItems: true })),
  'allowed-origins': t.Optional(t.Array(t.String(), { uniqueItems: true })),
  realm_access: t.Optional(AccessSchema),
  resource_access: t.Optional(t.Record(t.String(), AccessSchema, { writeOnly: true })),
  authorization: t.Optional(AuthorizationSchema),
  cnf: t.Optional(ConfirmationSchema),
  scope: t.Optional(t.String()),
  authorization_details: t.Optional(t.Array(AuthorizationDetailsJSONRepresentationSchema)),
})

export const AuthDetailsRepresentationSchema = t.Object({
  realmId: t.Optional(t.String()),
  clientId: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  ipAddress: t.Optional(t.String()),
})

export const AdminEventRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  realmId: t.Optional(t.String()),
  authDetails: t.Optional(AuthDetailsRepresentationSchema),
  operationType: t.Optional(t.String()),
  resourceType: t.Optional(t.String()),
  resourcePath: t.Optional(t.String()),
  representation: t.Optional(t.String()),
  error: t.Optional(t.String()),
  details: t.Optional(t.Record(t.String(), t.String())),
})

export const ProtocolMapperRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  protocol: t.Optional(t.String()),
  protocolMapper: t.Optional(t.String()),
  consentRequired: t.Optional(t.Boolean({ deprecated: true })),
  consentText: t.Optional(t.String({ deprecated: true })),
  config: t.Optional(t.Record(t.String(), t.String())),
})

export const PolicyEnforcementModeSchema = t.UnionEnum(['ENFORCING', 'PERMISSIVE', 'DISABLED'], {
  default: undefined,
})

export const ResourceTypeSchema = t.Object({
  type: t.Optional(t.String()),
  scopes: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  scopeAliases: t.Optional(t.Record(t.String(), t.Array(t.String(), { uniqueItems: true }))),
  groupType: t.Optional(t.String()),
})

export const AuthorizationSchemaSchema = t.Object({
  resourceTypes: t.Optional(t.Record(t.String(), ResourceTypeSchema)),
})

export const ResourceServerRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  clientId: t.Optional(t.String()),
  name: t.Optional(t.String()),
  allowRemoteResourceManagement: t.Optional(t.Boolean()),
  policyEnforcementMode: t.Optional(PolicyEnforcementModeSchema),
  resources: t.Optional(t.Array(ResourceRepresentationSchema)),
  policies: t.Optional(t.Array(PolicyRepresentationSchema)),
  scopes: t.Optional(t.Array(ScopeRepresentationSchema)),
  decisionStrategy: t.Optional(DecisionStrategySchema),
  authorizationSchema: t.Optional(AuthorizationSchemaSchema),
})

export const ClaimRepresentationSchema = t.Object({
  name: t.Optional(t.Boolean()),
  username: t.Optional(t.Boolean()),
  profile: t.Optional(t.Boolean()),
  picture: t.Optional(t.Boolean()),
  website: t.Optional(t.Boolean()),
  email: t.Optional(t.Boolean()),
  gender: t.Optional(t.Boolean()),
  locale: t.Optional(t.Boolean()),
  address: t.Optional(t.Boolean()),
  phone: t.Optional(t.Boolean()),
})

export const ApplicationRepresentationSchema = t.Object(
  {
    id: t.Optional(t.String()),
    clientId: t.Optional(t.String()),
    description: t.Optional(t.String()),
    type: t.Optional(t.String()),
    rootUrl: t.Optional(t.String()),
    adminUrl: t.Optional(t.String()),
    baseUrl: t.Optional(t.String()),
    surrogateAuthRequired: t.Optional(t.Boolean()),
    enabled: t.Optional(t.Boolean()),
    alwaysDisplayInConsole: t.Optional(t.Boolean()),
    clientAuthenticatorType: t.Optional(t.String()),
    secret: t.Optional(t.String()),
    registrationAccessToken: t.Optional(t.String()),
    defaultRoles: t.Optional(t.Array(t.String(), { deprecated: true })),
    redirectUris: t.Optional(t.Array(t.String())),
    webOrigins: t.Optional(t.Array(t.String())),
    notBefore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bearerOnly: t.Optional(t.Boolean()),
    consentRequired: t.Optional(t.Boolean()),
    standardFlowEnabled: t.Optional(t.Boolean()),
    implicitFlowEnabled: t.Optional(t.Boolean()),
    directAccessGrantsEnabled: t.Optional(t.Boolean()),
    serviceAccountsEnabled: t.Optional(t.Boolean()),
    authorizationServicesEnabled: t.Optional(t.Boolean()),
    directGrantsOnly: t.Optional(t.Boolean({ deprecated: true })),
    publicClient: t.Optional(t.Boolean()),
    frontchannelLogout: t.Optional(t.Boolean()),
    protocol: t.Optional(t.String()),
    attributes: t.Optional(t.Record(t.String(), t.String())),
    authenticationFlowBindingOverrides: t.Optional(t.Record(t.String(), t.String())),
    fullScopeAllowed: t.Optional(t.Boolean()),
    nodeReRegistrationTimeout: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    registeredNodes: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    ),
    protocolMappers: t.Optional(t.Array(ProtocolMapperRepresentationSchema)),
    clientTemplate: t.Optional(t.String({ deprecated: true })),
    useTemplateConfig: t.Optional(t.Boolean({ deprecated: true })),
    useTemplateScope: t.Optional(t.Boolean({ deprecated: true })),
    useTemplateMappers: t.Optional(t.Boolean({ deprecated: true })),
    defaultClientScopes: t.Optional(t.Array(t.String())),
    optionalClientScopes: t.Optional(t.Array(t.String())),
    authorizationSettings: t.Optional(ResourceServerRepresentationSchema),
    access: t.Optional(t.Record(t.String(), t.Boolean())),
    origin: t.Optional(t.String()),
    name: t.Optional(t.String()),
    claims: t.Optional(ClaimRepresentationSchema),
  },
  { deprecated: true },
)

export const AuthenticationExecutionExportRepresentationSchema = t.Object({
  authenticatorConfig: t.Optional(t.String()),
  authenticator: t.Optional(t.String()),
  authenticatorFlow: t.Optional(t.Boolean()),
  requirement: t.Optional(t.String()),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  autheticatorFlow: t.Optional(t.Boolean({ deprecated: true })),
  flowAlias: t.Optional(t.String()),
  userSetupAllowed: t.Optional(t.Boolean()),
})

export const AuthenticationExecutionInfoRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  requirement: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  alias: t.Optional(t.String()),
  description: t.Optional(t.String()),
  requirementChoices: t.Optional(t.Array(t.String())),
  configurable: t.Optional(t.Boolean()),
  authenticationFlow: t.Optional(t.Boolean()),
  providerId: t.Optional(t.String()),
  authenticationConfig: t.Optional(t.String()),
  flowId: t.Optional(t.String()),
  level: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  index: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const AuthenticationExecutionRepresentationSchema = t.Object({
  authenticatorConfig: t.Optional(t.String()),
  authenticator: t.Optional(t.String()),
  authenticatorFlow: t.Optional(t.Boolean()),
  requirement: t.Optional(t.String()),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  autheticatorFlow: t.Optional(t.Boolean({ deprecated: true })),
  id: t.Optional(t.String()),
  flowId: t.Optional(t.String()),
  parentFlow: t.Optional(t.String()),
})

export const AuthenticationFlowRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  alias: t.Optional(t.String()),
  description: t.Optional(t.String()),
  providerId: t.Optional(t.String()),
  topLevel: t.Optional(t.Boolean()),
  builtIn: t.Optional(t.Boolean()),
  authenticationExecutions: t.Optional(t.Array(AuthenticationExecutionExportRepresentationSchema)),
})

export const ConfigPropertyRepresentationSchema = t.Object({
  name: t.Optional(t.String()),
  label: t.Optional(t.String()),
  helpText: t.Optional(t.String()),
  type: t.Optional(t.String()),
  defaultValue: t.Optional(t.Unknown()),
  options: t.Optional(t.Array(t.String())),
  secret: t.Optional(t.Boolean()),
  required: t.Optional(t.Boolean()),
  readOnly: t.Optional(t.Boolean()),
})

export const AuthenticatorConfigInfoRepresentationSchema = t.Object({
  name: t.Optional(t.String()),
  providerId: t.Optional(t.String()),
  helpText: t.Optional(t.String()),
  properties: t.Optional(t.Array(ConfigPropertyRepresentationSchema)),
})

export const AuthenticatorConfigRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  alias: t.Optional(t.String()),
  config: t.Optional(t.Record(t.String(), t.String())),
})

export const BruteForceStrategySchema = t.UnionEnum(['LINEAR', 'MULTIPLE'], { default: undefined })

export const CertificateRepresentationSchema = t.Object({
  privateKey: t.Optional(t.String()),
  publicKey: t.Optional(t.String()),
  certificate: t.Optional(t.String()),
  kid: t.Optional(t.String()),
  jwks: t.Optional(t.String()),
})

export const ClientInitialAccessCreatePresentationSchema = t.Object({
  expiration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  webOrigins: t.Optional(t.Array(t.String())),
})

export const ClientInitialAccessPresentationSchema = t.Object({
  id: t.Optional(t.String()),
  token: t.Optional(t.String()),
  timestamp: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  expiration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  remainingCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const CompositesSchema = t.Object({
  realm: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  client: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  application: t.Optional(t.Record(t.String(), t.Array(t.String()), { deprecated: true })),
})

export const RoleRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  scopeParamRequired: t.Optional(t.Boolean({ deprecated: true })),
  composite: t.Optional(t.Boolean()),
  composites: t.Optional(CompositesSchema),
  clientRole: t.Optional(t.Boolean()),
  containerId: t.Optional(t.String()),
  attributes: t.Optional(t.Record(t.String(), t.Array(t.String()))),
})

export const ClientMappingsRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  client: t.Optional(t.String()),
  mappings: t.Optional(t.Array(RoleRepresentationSchema)),
})

export const RawJsonValueSchema = t.Object({
  value: t.Optional(t.Unknown()),
  empty: t.Optional(t.Boolean()),
})

export const ClientPolicyConditionRepresentationSchema = t.Object({
  condition: t.Optional(t.String()),
  configuration: t.Optional(RawJsonValueSchema),
})

export const ClientPolicyRepresentationSchema = t.Object({
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  mode: t.Optional(t.String()),
  conditions: t.Optional(t.Array(ClientPolicyConditionRepresentationSchema)),
  profiles: t.Optional(t.Array(t.String())),
})

export const ClientPoliciesRepresentationSchema = t.Object({
  policies: t.Optional(t.Array(ClientPolicyRepresentationSchema)),
  globalPolicies: t.Optional(t.Array(ClientPolicyRepresentationSchema)),
})

export const ClientPolicyExecutorRepresentationSchema = t.Object({
  executor: t.Optional(t.String()),
  configuration: t.Optional(RawJsonValueSchema),
})

export const ClientProfileRepresentationSchema = t.Object({
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  executors: t.Optional(t.Array(ClientPolicyExecutorRepresentationSchema)),
})

export const ClientProfilesRepresentationSchema = t.Object({
  profiles: t.Optional(t.Array(ClientProfileRepresentationSchema)),
  globalProfiles: t.Optional(t.Array(ClientProfileRepresentationSchema)),
})

export const ClientRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  clientId: t.Optional(t.String()),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  type: t.Optional(t.String()),
  rootUrl: t.Optional(t.String()),
  adminUrl: t.Optional(t.String()),
  baseUrl: t.Optional(t.String()),
  surrogateAuthRequired: t.Optional(t.Boolean()),
  enabled: t.Optional(t.Boolean()),
  alwaysDisplayInConsole: t.Optional(t.Boolean()),
  clientAuthenticatorType: t.Optional(t.String()),
  secret: t.Optional(t.String()),
  registrationAccessToken: t.Optional(t.String()),
  defaultRoles: t.Optional(t.Array(t.String(), { deprecated: true })),
  redirectUris: t.Optional(t.Array(t.String())),
  webOrigins: t.Optional(t.Array(t.String())),
  notBefore: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  bearerOnly: t.Optional(t.Boolean()),
  consentRequired: t.Optional(t.Boolean()),
  standardFlowEnabled: t.Optional(t.Boolean()),
  implicitFlowEnabled: t.Optional(t.Boolean()),
  directAccessGrantsEnabled: t.Optional(t.Boolean()),
  serviceAccountsEnabled: t.Optional(t.Boolean()),
  authorizationServicesEnabled: t.Optional(t.Boolean()),
  directGrantsOnly: t.Optional(t.Boolean({ deprecated: true })),
  publicClient: t.Optional(t.Boolean()),
  frontchannelLogout: t.Optional(t.Boolean()),
  protocol: t.Optional(t.String()),
  attributes: t.Optional(t.Record(t.String(), t.String())),
  authenticationFlowBindingOverrides: t.Optional(t.Record(t.String(), t.String())),
  fullScopeAllowed: t.Optional(t.Boolean()),
  nodeReRegistrationTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  registeredNodes: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  protocolMappers: t.Optional(t.Array(ProtocolMapperRepresentationSchema)),
  clientTemplate: t.Optional(t.String({ deprecated: true })),
  useTemplateConfig: t.Optional(t.Boolean({ deprecated: true })),
  useTemplateScope: t.Optional(t.Boolean({ deprecated: true })),
  useTemplateMappers: t.Optional(t.Boolean({ deprecated: true })),
  defaultClientScopes: t.Optional(t.Array(t.String())),
  optionalClientScopes: t.Optional(t.Array(t.String())),
  authorizationSettings: t.Optional(ResourceServerRepresentationSchema),
  access: t.Optional(t.Record(t.String(), t.Boolean())),
  origin: t.Optional(t.String()),
})

export const ClientScopeRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  protocol: t.Optional(t.String()),
  attributes: t.Optional(t.Record(t.String(), t.String())),
  protocolMappers: t.Optional(t.Array(ProtocolMapperRepresentationSchema)),
})

export const ClientTemplateRepresentationSchema = t.Object(
  {
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    protocol: t.Optional(t.String()),
    fullScopeAllowed: t.Optional(t.Boolean()),
    bearerOnly: t.Optional(t.Boolean()),
    consentRequired: t.Optional(t.Boolean()),
    standardFlowEnabled: t.Optional(t.Boolean()),
    implicitFlowEnabled: t.Optional(t.Boolean()),
    directAccessGrantsEnabled: t.Optional(t.Boolean()),
    serviceAccountsEnabled: t.Optional(t.Boolean()),
    publicClient: t.Optional(t.Boolean()),
    frontchannelLogout: t.Optional(t.Boolean()),
    attributes: t.Optional(t.Record(t.String(), t.String())),
    protocolMappers: t.Optional(t.Array(ProtocolMapperRepresentationSchema)),
  },
  { deprecated: true },
)

export const PropertyConfigSchema = t.Object({
  applicable: t.Optional(t.Boolean()),
  value: t.Optional(t.Unknown()),
})

export const ClientTypeRepresentationSchema = t.Object({
  name: t.Optional(t.String()),
  provider: t.Optional(t.String()),
  parent: t.Optional(t.String()),
  config: t.Optional(t.Record(t.String(), PropertyConfigSchema)),
})

export const ClientTypesRepresentationSchema = t.Object({
  'client-types': t.Optional(t.Array(ClientTypeRepresentationSchema)),
  'global-client-types': t.Optional(t.Array(ClientTypeRepresentationSchema)),
})

export const MultivaluedHashMapStringStringSchema = t.Record(t.String(), t.Array(t.String()))

export const ComponentExportRepresentationSchema = t.Recursive((Self) =>
  t.Object({
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    providerId: t.Optional(t.String()),
    subType: t.Optional(t.String()),
    subComponents: t.Optional(t.Record(t.String(), t.Array(Self))),
    config: t.Optional(MultivaluedHashMapStringStringSchema),
  }),
)

export const MultivaluedHashMapStringComponentExportRepresentationSchema = t.Record(
  t.String(),
  t.Array(ComponentExportRepresentationSchema),
)

export const ComponentRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  providerId: t.Optional(t.String()),
  providerType: t.Optional(t.String()),
  parentId: t.Optional(t.String()),
  subType: t.Optional(t.String()),
  config: t.Optional(MultivaluedHashMapStringStringSchema),
})

export const ComponentTypeRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  helpText: t.Optional(t.String()),
  properties: t.Optional(t.Array(ConfigPropertyRepresentationSchema)),
  clientProperties: t.Optional(t.Array(ConfigPropertyRepresentationSchema)),
  metadata: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const CredentialRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  type: t.Optional(t.String()),
  userLabel: t.Optional(t.String()),
  createdDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  secretData: t.Optional(t.String()),
  credentialData: t.Optional(t.String()),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  value: t.Optional(t.String()),
  temporary: t.Optional(t.Boolean()),
  device: t.Optional(t.String({ deprecated: true })),
  hashedSaltedValue: t.Optional(t.String({ deprecated: true })),
  salt: t.Optional(t.String({ deprecated: true })),
  hashIterations: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, deprecated: true }),
  ),
  counter: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, deprecated: true }),
  ),
  algorithm: t.Optional(t.String({ deprecated: true })),
  digits: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, deprecated: true }),
  ),
  period: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, deprecated: true }),
  ),
  config: t.Optional(MultivaluedHashMapStringStringSchema),
  federationLink: t.Optional(t.String()),
})

export const DecisionEffectSchema = t.UnionEnum(['PERMIT', 'DENY'], { default: undefined })

export const ErrorRepresentationSchema = t.Recursive((Self) =>
  t.Object({
    field: t.Optional(t.String()),
    errorMessage: t.Optional(t.String()),
    params: t.Optional(t.Array(t.Unknown())),
    errors: t.Optional(t.Array(Self)),
  }),
)

export const PolicyResultRepresentationSchema = t.Recursive((Self) =>
  t.Object({
    policy: t.Optional(PolicyRepresentationSchema),
    status: t.Optional(DecisionEffectSchema),
    associatedPolicies: t.Optional(t.Array(Self)),
    scopes: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    resourceType: t.Optional(t.String()),
  }),
)

export const EvaluationResultRepresentationSchema = t.Object({
  resource: t.Optional(ResourceRepresentationSchema),
  scopes: t.Optional(t.Array(ScopeRepresentationSchema)),
  policies: t.Optional(t.Array(PolicyResultRepresentationSchema, { uniqueItems: true })),
  status: t.Optional(DecisionEffectSchema),
  allowedScopes: t.Optional(t.Array(ScopeRepresentationSchema, { uniqueItems: true })),
  deniedScopes: t.Optional(t.Array(ScopeRepresentationSchema, { uniqueItems: true })),
})

export const EventRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
  realmId: t.Optional(t.String()),
  clientId: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  sessionId: t.Optional(t.String()),
  ipAddress: t.Optional(t.String()),
  error: t.Optional(t.String()),
  details: t.Optional(t.Record(t.String(), t.String())),
})

export const FederatedIdentityRepresentationSchema = t.Object({
  identityProvider: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userName: t.Optional(t.String()),
})

export const GlobalRequestResultSchema = t.Object({
  successRequests: t.Optional(t.Array(t.String())),
  failedRequests: t.Optional(t.Array(t.String())),
})

export const GroupRepresentationSchema = t.Recursive((Self) =>
  t.Object({
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    path: t.Optional(t.String()),
    parentId: t.Optional(t.String()),
    subGroupCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    subGroups: t.Optional(t.Array(Self)),
    attributes: t.Optional(t.Record(t.String(), t.Array(t.String()))),
    realmRoles: t.Optional(t.Array(t.String())),
    clientRoles: t.Optional(t.Record(t.String(), t.Array(t.String()))),
    access: t.Optional(t.Record(t.String(), t.Boolean())),
  }),
)

export const IDTokenSchema = t.Object({
  jti: t.Optional(t.String()),
  exp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  nbf: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  iat: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  iss: t.Optional(t.String()),
  sub: t.Optional(t.String()),
  typ: t.Optional(t.String()),
  azp: t.Optional(t.String()),
  otherClaims: t.Optional(t.Record(t.String(), t.Unknown())),
  nonce: t.Optional(t.String()),
  auth_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sid: t.Optional(t.String()),
  at_hash: t.Optional(t.String()),
  c_hash: t.Optional(t.String()),
  name: t.Optional(t.String()),
  given_name: t.Optional(t.String()),
  family_name: t.Optional(t.String()),
  middle_name: t.Optional(t.String()),
  nickname: t.Optional(t.String()),
  preferred_username: t.Optional(t.String()),
  profile: t.Optional(t.String()),
  picture: t.Optional(t.String()),
  website: t.Optional(t.String()),
  email: t.Optional(t.String()),
  email_verified: t.Optional(t.Boolean()),
  gender: t.Optional(t.String()),
  birthdate: t.Optional(t.String()),
  zoneinfo: t.Optional(t.String()),
  locale: t.Optional(t.String()),
  phone_number: t.Optional(t.String()),
  phone_number_verified: t.Optional(t.Boolean()),
  updated_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  claims_locales: t.Optional(t.String()),
  acr: t.Optional(t.String()),
  s_hash: t.Optional(t.String()),
})

export const IdentityProviderMapperRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  identityProviderAlias: t.Optional(t.String()),
  identityProviderMapper: t.Optional(t.String()),
  config: t.Optional(t.Record(t.String(), t.String())),
})

export const IdentityProviderMapperTypeRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  category: t.Optional(t.String()),
  helpText: t.Optional(t.String()),
  properties: t.Optional(t.Array(ConfigPropertyRepresentationSchema)),
})

export const OrganizationIdentityProviderLinkRepresentationSchema = t.Object({
  organizationId: t.Optional(t.String()),
  autoMembership: t.Optional(t.Boolean()),
  membershipType: t.Optional(t.String()),
})

export const IdentityProviderRepresentationSchema = t.Object({
  alias: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  internalId: t.Optional(t.String()),
  providerId: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  updateProfileFirstLoginMode: t.Optional(t.String({ deprecated: true })),
  trustEmail: t.Optional(t.Boolean()),
  storeToken: t.Optional(t.Boolean()),
  addReadTokenRoleOnCreate: t.Optional(t.Boolean()),
  authenticateByDefault: t.Optional(t.Boolean()),
  linkOnly: t.Optional(t.Boolean()),
  hideOnLogin: t.Optional(t.Boolean()),
  firstBrokerLoginFlowAlias: t.Optional(t.String()),
  postBrokerLoginFlowAlias: t.Optional(t.String()),
  organizationLinks: t.Optional(t.Array(OrganizationIdentityProviderLinkRepresentationSchema)),
  config: t.Optional(t.Record(t.String(), t.String())),
  types: t.Optional(t.Array(t.String())),
  updateProfileFirstLogin: t.Optional(t.Boolean({ deprecated: true })),
  organizationId: t.Optional(t.String({ writeOnly: true, deprecated: true })),
})

export const IssuedVerifiableCredentialRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  credentialType: t.Optional(t.String()),
  issuedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  expiresAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  clientId: t.Optional(t.String()),
  clientName: t.Optional(t.String()),
  clientBaseUrl: t.Optional(t.String()),
  revision: t.Optional(t.String()),
})

export const KeyUseSchema = t.UnionEnum(['SIG', 'ENC', 'JWT_SVID'], { default: undefined })

export const KeyMetadataRepresentationSchema = t.Object({
  providerId: t.Optional(t.String()),
  providerPriority: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  kid: t.Optional(t.String()),
  status: t.Optional(t.String()),
  type: t.Optional(t.String()),
  algorithm: t.Optional(t.String()),
  publicKey: t.Optional(t.String()),
  certificate: t.Optional(t.String()),
  use: t.Optional(KeyUseSchema),
  validTo: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const KeyStoreConfigSchema = t.Object({
  realmCertificate: t.Optional(t.Boolean()),
  storePassword: t.Optional(t.String()),
  keyPassword: t.Optional(t.String()),
  keyAlias: t.Optional(t.String()),
  realmAlias: t.Optional(t.String()),
  format: t.Optional(t.String()),
  keySize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  validity: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const KeysMetadataRepresentationSchema = t.Object({
  active: t.Optional(t.Record(t.String(), t.String())),
  keys: t.Optional(t.Array(KeyMetadataRepresentationSchema)),
})

export const ManagementPermissionReferenceSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  resource: t.Optional(t.String()),
  scopePermissions: t.Optional(t.Record(t.String(), t.String())),
})

export const MappingsRepresentationSchema = t.Object({
  realmMappings: t.Optional(t.Array(RoleRepresentationSchema)),
  clientMappings: t.Optional(t.Record(t.String(), ClientMappingsRepresentationSchema)),
})

export const UserProfileAttributeMetadataSchema = t.Object({
  name: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  required: t.Optional(t.Boolean()),
  readOnly: t.Optional(t.Boolean()),
  annotations: t.Optional(t.Record(t.String(), t.Unknown())),
  validators: t.Optional(t.Record(t.String(), t.Record(t.String(), t.Unknown()))),
  group: t.Optional(t.String()),
  multivalued: t.Optional(t.Boolean()),
  defaultValue: t.Optional(t.String()),
})

export const UserProfileAttributeGroupMetadataSchema = t.Object({
  name: t.Optional(t.String()),
  displayHeader: t.Optional(t.String()),
  displayDescription: t.Optional(t.String()),
  annotations: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const UserProfileMetadataSchema = t.Object({
  attributes: t.Optional(t.Array(UserProfileAttributeMetadataSchema)),
  groups: t.Optional(t.Array(UserProfileAttributeGroupMetadataSchema)),
})

export const UserConsentRepresentationSchema = t.Object({
  clientId: t.Optional(t.String()),
  grantedClientScopes: t.Optional(t.Array(t.String())),
  createdDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastUpdatedDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  grantedRealmRoles: t.Optional(t.Array(t.String(), { deprecated: true })),
})

export const UserVerifiableCredentialRepresentationSchema = t.Object({
  credentialScopeName: t.Optional(t.String()),
  credentialConfigurationId: t.Optional(t.String()),
  revision: t.Optional(t.String()),
  createdDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  updatedDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  userAttributes: t.Optional(t.Record(t.String(), t.Array(t.String()))),
})

export const SocialLinkRepresentationSchema = t.Object({
  socialProvider: t.Optional(t.String()),
  socialUserId: t.Optional(t.String()),
  socialUsername: t.Optional(t.String()),
})

export const MembershipTypeSchema = t.UnionEnum(['UNMANAGED', 'MANAGED'], { default: undefined })

export const MemberRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  username: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  email: t.Optional(t.String()),
  emailVerified: t.Optional(t.Boolean()),
  attributes: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  userProfileMetadata: t.Optional(UserProfileMetadataSchema),
  enabled: t.Optional(t.Boolean()),
  self: t.Optional(t.String()),
  origin: t.Optional(t.String()),
  createdTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totp: t.Optional(t.Boolean()),
  federationLink: t.Optional(t.String()),
  serviceAccountClientId: t.Optional(t.String()),
  credentials: t.Optional(t.Array(CredentialRepresentationSchema)),
  disableableCredentialTypes: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  requiredActions: t.Optional(t.Array(t.String())),
  federatedIdentities: t.Optional(t.Array(FederatedIdentityRepresentationSchema)),
  realmRoles: t.Optional(t.Array(t.String())),
  clientRoles: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  clientConsents: t.Optional(t.Array(UserConsentRepresentationSchema)),
  notBefore: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  verifiableCredentials: t.Optional(t.Array(UserVerifiableCredentialRepresentationSchema)),
  issuedVerifiableCredentials: t.Optional(t.Array(IssuedVerifiableCredentialRepresentationSchema)),
  applicationRoles: t.Optional(t.Record(t.String(), t.Array(t.String()), { deprecated: true })),
  socialLinks: t.Optional(t.Array(SocialLinkRepresentationSchema, { deprecated: true })),
  groups: t.Optional(t.Array(t.String())),
  access: t.Optional(t.Record(t.String(), t.Boolean())),
  membershipType: t.Optional(MembershipTypeSchema),
})

export const OAuthClientRepresentationSchema = t.Object(
  {
    id: t.Optional(t.String()),
    clientId: t.Optional(t.String()),
    description: t.Optional(t.String()),
    type: t.Optional(t.String()),
    rootUrl: t.Optional(t.String()),
    adminUrl: t.Optional(t.String()),
    baseUrl: t.Optional(t.String()),
    surrogateAuthRequired: t.Optional(t.Boolean()),
    enabled: t.Optional(t.Boolean()),
    alwaysDisplayInConsole: t.Optional(t.Boolean()),
    clientAuthenticatorType: t.Optional(t.String()),
    secret: t.Optional(t.String()),
    registrationAccessToken: t.Optional(t.String()),
    defaultRoles: t.Optional(t.Array(t.String(), { deprecated: true })),
    redirectUris: t.Optional(t.Array(t.String())),
    webOrigins: t.Optional(t.Array(t.String())),
    notBefore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bearerOnly: t.Optional(t.Boolean()),
    consentRequired: t.Optional(t.Boolean()),
    standardFlowEnabled: t.Optional(t.Boolean()),
    implicitFlowEnabled: t.Optional(t.Boolean()),
    directAccessGrantsEnabled: t.Optional(t.Boolean()),
    serviceAccountsEnabled: t.Optional(t.Boolean()),
    authorizationServicesEnabled: t.Optional(t.Boolean()),
    directGrantsOnly: t.Optional(t.Boolean({ deprecated: true })),
    publicClient: t.Optional(t.Boolean()),
    frontchannelLogout: t.Optional(t.Boolean()),
    protocol: t.Optional(t.String()),
    attributes: t.Optional(t.Record(t.String(), t.String())),
    authenticationFlowBindingOverrides: t.Optional(t.Record(t.String(), t.String())),
    fullScopeAllowed: t.Optional(t.Boolean()),
    nodeReRegistrationTimeout: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    registeredNodes: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    ),
    protocolMappers: t.Optional(t.Array(ProtocolMapperRepresentationSchema)),
    clientTemplate: t.Optional(t.String({ deprecated: true })),
    useTemplateConfig: t.Optional(t.Boolean({ deprecated: true })),
    useTemplateScope: t.Optional(t.Boolean({ deprecated: true })),
    useTemplateMappers: t.Optional(t.Boolean({ deprecated: true })),
    defaultClientScopes: t.Optional(t.Array(t.String())),
    optionalClientScopes: t.Optional(t.Array(t.String())),
    authorizationSettings: t.Optional(ResourceServerRepresentationSchema),
    access: t.Optional(t.Record(t.String(), t.Boolean())),
    origin: t.Optional(t.String()),
    name: t.Optional(t.String()),
    claims: t.Optional(ClaimRepresentationSchema),
  },
  { deprecated: true },
)

export const OrganizationDomainRepresentationSchema = t.Object({
  name: t.Optional(t.String()),
  verified: t.Optional(t.Boolean()),
  identityProviderAlias: t.Optional(t.String()),
  autoRedirect: t.Optional(t.Boolean()),
})

export const StatusSchema = t.UnionEnum(['PENDING', 'EXPIRED'], { default: undefined })

export const OrganizationInvitationRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  organizationId: t.Optional(t.String()),
  email: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  sentDate: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  expiresAt: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  status: t.Optional(StatusSchema),
  inviteLink: t.Optional(t.String({ deprecated: true })),
})

export const OrganizationRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  alias: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  description: t.Optional(t.String()),
  redirectUrl: t.Optional(t.String()),
  attributes: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  domains: t.Optional(t.Array(OrganizationDomainRepresentationSchema, { uniqueItems: true })),
  members: t.Optional(t.Array(MemberRepresentationSchema)),
  identityProviders: t.Optional(t.Array(IdentityProviderRepresentationSchema)),
  groups: t.Optional(t.Array(GroupRepresentationSchema)),
})

export const PolicyEvaluationRequestSchema = t.Object({
  context: t.Optional(t.Record(t.String(), t.Record(t.String(), t.String()))),
  resources: t.Optional(t.Array(ResourceRepresentationSchema)),
  resourceType: t.Optional(t.String()),
  clientId: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  roleIds: t.Optional(t.Array(t.String())),
  entitlements: t.Optional(t.Boolean()),
})

export const PolicyEvaluationResponseSchema = t.Object({
  results: t.Optional(t.Array(EvaluationResultRepresentationSchema)),
  entitlements: t.Optional(t.Boolean()),
  status: t.Optional(DecisionEffectSchema),
  rpt: t.Optional(AccessTokenSchema),
})

export const PolicyProviderRepresentationSchema = t.Object({
  type: t.Optional(t.String()),
  name: t.Optional(t.String()),
  group: t.Optional(t.String()),
  description: t.Optional(t.String()),
  code: t.Optional(t.String()),
})

export const ProtocolMapperEvaluationRepresentationSchema = t.Object({
  mapperId: t.Optional(t.String()),
  mapperName: t.Optional(t.String()),
  containerId: t.Optional(t.String()),
  containerName: t.Optional(t.String()),
  containerType: t.Optional(t.String()),
  protocolMapper: t.Optional(t.String()),
})

export const PublishedRealmRepresentationSchema = t.Object({
  realm: t.Optional(t.String()),
  public_key: t.Optional(t.String()),
  'token-service': t.Optional(t.String()),
  'account-service': t.Optional(t.String()),
  'tokens-not-before': t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const RealmEventsConfigRepresentationSchema = t.Object({
  eventsEnabled: t.Optional(t.Boolean()),
  eventsExpiration: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  eventsListeners: t.Optional(t.Array(t.String())),
  enabledEventTypes: t.Optional(t.Array(t.String())),
  adminEventsEnabled: t.Optional(t.Boolean()),
  adminEventsDetailsEnabled: t.Optional(t.Boolean()),
})

export const RolesRepresentationSchema = t.Object({
  realm: t.Optional(t.Array(RoleRepresentationSchema)),
  client: t.Optional(t.Record(t.String(), t.Array(RoleRepresentationSchema))),
  application: t.Optional(
    t.Record(t.String(), t.Array(RoleRepresentationSchema), { deprecated: true }),
  ),
})

export const UserRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  username: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  email: t.Optional(t.String()),
  emailVerified: t.Optional(t.Boolean()),
  attributes: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  userProfileMetadata: t.Optional(UserProfileMetadataSchema),
  enabled: t.Optional(t.Boolean()),
  self: t.Optional(t.String()),
  origin: t.Optional(t.String()),
  createdTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totp: t.Optional(t.Boolean()),
  federationLink: t.Optional(t.String()),
  serviceAccountClientId: t.Optional(t.String()),
  credentials: t.Optional(t.Array(CredentialRepresentationSchema)),
  disableableCredentialTypes: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  requiredActions: t.Optional(t.Array(t.String())),
  federatedIdentities: t.Optional(t.Array(FederatedIdentityRepresentationSchema)),
  realmRoles: t.Optional(t.Array(t.String())),
  clientRoles: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  clientConsents: t.Optional(t.Array(UserConsentRepresentationSchema)),
  notBefore: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  verifiableCredentials: t.Optional(t.Array(UserVerifiableCredentialRepresentationSchema)),
  issuedVerifiableCredentials: t.Optional(t.Array(IssuedVerifiableCredentialRepresentationSchema)),
  applicationRoles: t.Optional(t.Record(t.String(), t.Array(t.String()), { deprecated: true })),
  socialLinks: t.Optional(t.Array(SocialLinkRepresentationSchema, { deprecated: true })),
  groups: t.Optional(t.Array(t.String())),
  access: t.Optional(t.Record(t.String(), t.Boolean())),
})

export const ScopeMappingRepresentationSchema = t.Object({
  self: t.Optional(t.String()),
  client: t.Optional(t.String()),
  clientTemplate: t.Optional(t.String({ deprecated: true })),
  clientScope: t.Optional(t.String()),
  roles: t.Optional(t.Array(t.String(), { uniqueItems: true })),
})

export const UserFederationProviderRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  providerName: t.Optional(t.String()),
  config: t.Optional(t.Record(t.String(), t.String())),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  fullSyncPeriod: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  changedSyncPeriod: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  lastSync: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const UserFederationMapperRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  federationProviderDisplayName: t.Optional(t.String()),
  federationMapperType: t.Optional(t.String()),
  config: t.Optional(t.Record(t.String(), t.String())),
})

export const RequiredActionProviderRepresentationSchema = t.Object({
  alias: t.Optional(t.String()),
  name: t.Optional(t.String()),
  providerId: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  defaultAction: t.Optional(t.Boolean()),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  config: t.Optional(t.Record(t.String(), t.String())),
})

export const RealmRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  realm: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  displayNameHtml: t.Optional(t.String()),
  notBefore: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  defaultSignatureAlgorithm: t.Optional(t.String()),
  revokeRefreshToken: t.Optional(t.Boolean()),
  refreshTokenMaxReuse: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  accessTokenLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  accessTokenLifespanForImplicitFlow: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ssoSessionIdleTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ssoSessionMaxLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ssoSessionIdleTimeoutRememberMe: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ssoSessionMaxLifespanRememberMe: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  offlineSessionIdleTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  offlineSessionMaxLifespanEnabled: t.Optional(t.Boolean()),
  offlineSessionMaxLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  clientSessionIdleTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  clientSessionMaxLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  clientOfflineSessionIdleTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  clientOfflineSessionMaxLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  accessCodeLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  accessCodeLifespanUserAction: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  accessCodeLifespanLogin: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  actionTokenGeneratedByAdminLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  actionTokenGeneratedByUserLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  oauth2DeviceCodeLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  oauth2DevicePollingInterval: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  enabled: t.Optional(t.Boolean()),
  sslRequired: t.Optional(t.String()),
  passwordCredentialGrantAllowed: t.Optional(t.Boolean({ deprecated: true })),
  registrationAllowed: t.Optional(t.Boolean()),
  registrationEmailAsUsername: t.Optional(t.Boolean()),
  rememberMe: t.Optional(t.Boolean()),
  verifyEmail: t.Optional(t.Boolean()),
  loginWithEmailAllowed: t.Optional(t.Boolean()),
  duplicateEmailsAllowed: t.Optional(t.Boolean()),
  resetPasswordAllowed: t.Optional(t.Boolean()),
  editUsernameAllowed: t.Optional(t.Boolean()),
  userCacheEnabled: t.Optional(t.Boolean({ deprecated: true })),
  realmCacheEnabled: t.Optional(t.Boolean({ deprecated: true })),
  bruteForceProtected: t.Optional(t.Boolean()),
  permanentLockout: t.Optional(t.Boolean()),
  maxTemporaryLockouts: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  bruteForceStrategy: t.Optional(BruteForceStrategySchema),
  maxFailureWaitSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  minimumQuickLoginWaitSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  waitIncrementSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  quickLoginCheckMilliSeconds: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  maxDeltaTimeSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  failureFactor: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  maxSecondaryAuthFailures: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  privateKey: t.Optional(t.String({ deprecated: true })),
  publicKey: t.Optional(t.String({ deprecated: true })),
  certificate: t.Optional(t.String({ deprecated: true })),
  codeSecret: t.Optional(t.String({ deprecated: true })),
  roles: t.Optional(RolesRepresentationSchema),
  groups: t.Optional(t.Array(GroupRepresentationSchema)),
  defaultRoles: t.Optional(t.Array(t.String(), { deprecated: true })),
  defaultRole: t.Optional(RoleRepresentationSchema),
  adminPermissionsClient: t.Optional(ClientRepresentationSchema),
  defaultGroups: t.Optional(t.Array(t.String())),
  requiredCredentials: t.Optional(t.Array(t.String(), { uniqueItems: true, deprecated: true })),
  passwordPolicy: t.Optional(t.String()),
  otpPolicyType: t.Optional(t.String()),
  otpPolicyAlgorithm: t.Optional(t.String()),
  otpPolicyInitialCounter: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  otpPolicyDigits: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  otpPolicyLookAheadWindow: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  otpPolicyPeriod: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  otpPolicyCodeReusable: t.Optional(t.Boolean()),
  otpSupportedApplications: t.Optional(t.Array(t.String())),
  localizationTexts: t.Optional(t.Record(t.String(), t.Record(t.String(), t.String()))),
  webAuthnPolicyRpEntityName: t.Optional(t.String()),
  webAuthnPolicySignatureAlgorithms: t.Optional(t.Array(t.String())),
  webAuthnPolicyRpId: t.Optional(t.String()),
  webAuthnPolicyAttestationConveyancePreference: t.Optional(t.String()),
  webAuthnPolicyAuthenticatorAttachment: t.Optional(t.String()),
  webAuthnPolicyRequireResidentKey: t.Optional(t.String()),
  webAuthnPolicyResidentKey: t.Optional(t.String()),
  webAuthnPolicyUserVerificationRequirement: t.Optional(t.String()),
  webAuthnPolicyCreateTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  webAuthnPolicyAvoidSameAuthenticatorRegister: t.Optional(t.Boolean()),
  webAuthnPolicyAcceptableAaguids: t.Optional(t.Array(t.String())),
  webAuthnPolicyExtraOrigins: t.Optional(t.Array(t.String())),
  webAuthnPolicyPasswordlessRpEntityName: t.Optional(t.String()),
  webAuthnPolicyPasswordlessSignatureAlgorithms: t.Optional(t.Array(t.String())),
  webAuthnPolicyPasswordlessRpId: t.Optional(t.String()),
  webAuthnPolicyPasswordlessAttestationConveyancePreference: t.Optional(t.String()),
  webAuthnPolicyPasswordlessAuthenticatorAttachment: t.Optional(t.String()),
  webAuthnPolicyPasswordlessRequireResidentKey: t.Optional(t.String()),
  webAuthnPolicyPasswordlessResidentKey: t.Optional(t.String()),
  webAuthnPolicyPasswordlessUserVerificationRequirement: t.Optional(t.String()),
  webAuthnPolicyPasswordlessCreateTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: t.Optional(t.Boolean()),
  webAuthnPolicyPasswordlessAcceptableAaguids: t.Optional(t.Array(t.String())),
  webAuthnPolicyPasswordlessExtraOrigins: t.Optional(t.Array(t.String())),
  webAuthnPolicyPasswordlessPasskeysEnabled: t.Optional(t.Boolean()),
  webAuthnPolicyPasswordlessMediation: t.Optional(t.String()),
  clientProfiles: t.Optional(ClientProfilesRepresentationSchema),
  clientPolicies: t.Optional(ClientPoliciesRepresentationSchema),
  users: t.Optional(t.Array(UserRepresentationSchema)),
  federatedUsers: t.Optional(t.Array(UserRepresentationSchema)),
  scopeMappings: t.Optional(t.Array(ScopeMappingRepresentationSchema)),
  clientScopeMappings: t.Optional(t.Record(t.String(), t.Array(ScopeMappingRepresentationSchema))),
  clients: t.Optional(t.Array(ClientRepresentationSchema)),
  clientScopes: t.Optional(t.Array(ClientScopeRepresentationSchema)),
  defaultDefaultClientScopes: t.Optional(t.Array(t.String())),
  defaultOptionalClientScopes: t.Optional(t.Array(t.String())),
  browserSecurityHeaders: t.Optional(t.Record(t.String(), t.String())),
  smtpServer: t.Optional(t.Record(t.String(), t.String())),
  userFederationProviders: t.Optional(t.Array(UserFederationProviderRepresentationSchema)),
  userFederationMappers: t.Optional(t.Array(UserFederationMapperRepresentationSchema)),
  loginTheme: t.Optional(t.String()),
  accountTheme: t.Optional(t.String()),
  adminTheme: t.Optional(t.String()),
  emailTheme: t.Optional(t.String()),
  eventsEnabled: t.Optional(t.Boolean()),
  eventsExpiration: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  eventsListeners: t.Optional(t.Array(t.String())),
  enabledEventTypes: t.Optional(t.Array(t.String())),
  adminEventsEnabled: t.Optional(t.Boolean()),
  adminEventsDetailsEnabled: t.Optional(t.Boolean()),
  identityProviders: t.Optional(t.Array(IdentityProviderRepresentationSchema)),
  identityProviderMappers: t.Optional(t.Array(IdentityProviderMapperRepresentationSchema)),
  protocolMappers: t.Optional(t.Array(ProtocolMapperRepresentationSchema)),
  components: t.Optional(MultivaluedHashMapStringComponentExportRepresentationSchema),
  internationalizationEnabled: t.Optional(t.Boolean()),
  supportedLocales: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  defaultLocale: t.Optional(t.String()),
  authenticationFlows: t.Optional(t.Array(AuthenticationFlowRepresentationSchema)),
  authenticatorConfig: t.Optional(t.Array(AuthenticatorConfigRepresentationSchema)),
  requiredActions: t.Optional(t.Array(RequiredActionProviderRepresentationSchema)),
  browserFlow: t.Optional(t.String()),
  registrationFlow: t.Optional(t.String()),
  directGrantFlow: t.Optional(t.String()),
  resetCredentialsFlow: t.Optional(t.String()),
  clientAuthenticationFlow: t.Optional(t.String()),
  dockerAuthenticationFlow: t.Optional(t.String()),
  firstBrokerLoginFlow: t.Optional(t.String()),
  attributes: t.Optional(t.Record(t.String(), t.String())),
  keycloakVersion: t.Optional(t.String()),
  userManagedAccessAllowed: t.Optional(t.Boolean()),
  organizationsEnabled: t.Optional(t.Boolean()),
  organizations: t.Optional(t.Array(OrganizationRepresentationSchema)),
  verifiableCredentialsEnabled: t.Optional(t.Boolean()),
  adminPermissionsEnabled: t.Optional(t.Boolean()),
  social: t.Optional(t.Boolean({ deprecated: true })),
  updateProfileOnInitialSocialLogin: t.Optional(t.Boolean({ deprecated: true })),
  socialProviders: t.Optional(t.Record(t.String(), t.String(), { deprecated: true })),
  applicationScopeMappings: t.Optional(
    t.Record(t.String(), t.Array(ScopeMappingRepresentationSchema), { deprecated: true }),
  ),
  applications: t.Optional(t.Array(ApplicationRepresentationSchema, { deprecated: true })),
  oauthClients: t.Optional(t.Array(OAuthClientRepresentationSchema, { deprecated: true })),
  clientTemplates: t.Optional(t.Array(ClientTemplateRepresentationSchema, { deprecated: true })),
  scimApiEnabled: t.Optional(t.Boolean()),
})

export const RequiredActionConfigInfoRepresentationSchema = t.Object({
  properties: t.Optional(t.Array(ConfigPropertyRepresentationSchema)),
})

export const RequiredActionConfigRepresentationSchema = t.Object({
  config: t.Optional(t.Record(t.String(), t.String())),
})

export const SamlExampleResponseSchema = t.Object({ samlResponse: t.Optional(t.String()) })

export const StepExecutionStatusSchema = t.UnionEnum(['COMPLETED', 'PENDING'], {
  default: undefined,
})

export const UPAttributeRequiredSchema = t.Object({
  roles: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  scopes: t.Optional(t.Array(t.String(), { uniqueItems: true })),
})

export const UPAttributePermissionsSchema = t.Object({
  view: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  edit: t.Optional(t.Array(t.String(), { uniqueItems: true })),
})

export const UPAttributeSelectorSchema = t.Object({
  scopes: t.Optional(t.Array(t.String(), { uniqueItems: true })),
})

export const UPAttributeSchema = t.Object({
  name: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  validations: t.Optional(t.Record(t.String(), t.Record(t.String(), t.Unknown()))),
  annotations: t.Optional(t.Record(t.String(), t.Unknown())),
  required: t.Optional(UPAttributeRequiredSchema),
  permissions: t.Optional(UPAttributePermissionsSchema),
  selector: t.Optional(UPAttributeSelectorSchema),
  group: t.Optional(t.String()),
  multivalued: t.Optional(t.Boolean()),
  defaultValue: t.Optional(t.String()),
})

export const UPGroupSchema = t.Object({
  name: t.Optional(t.String()),
  displayHeader: t.Optional(t.String()),
  displayDescription: t.Optional(t.String()),
  annotations: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const UnmanagedAttributePolicySchema = t.UnionEnum(['ENABLED', 'ADMIN_VIEW', 'ADMIN_EDIT'], {
  default: undefined,
})

export const UPConfigSchema = t.Object({
  attributes: t.Optional(t.Array(UPAttributeSchema)),
  groups: t.Optional(t.Array(UPGroupSchema)),
  unmanagedAttributePolicy: t.Optional(UnmanagedAttributePolicySchema),
})

export const UserSessionRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  username: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  ipAddress: t.Optional(t.String()),
  start: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastAccess: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  rememberMe: t.Optional(t.Boolean()),
  clients: t.Optional(t.Record(t.String(), t.String())),
  transientUser: t.Optional(t.Boolean()),
})

export const VerifiableCredentialOfferActionConfigSchema = t.Object({
  credentialConfigurationId: t.Optional(t.String()),
  clientId: t.Optional(t.String()),
  preAuthorized: t.Optional(t.Boolean()),
})

export const WorkflowConcurrencyRepresentationSchema = t.Object({
  'cancel-in-progress': t.Optional(t.String()),
  'restart-in-progress': t.Optional(t.String()),
})

export const WorkflowScheduleRepresentationSchema = t.Object({
  after: t.Optional(t.String()),
  'batch-size': t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const WorkflowStepRepresentationSchema = t.Object({
  uses: t.Optional(t.String()),
  after: t.Optional(t.String()),
  'scheduled-at': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: t.Optional(StepExecutionStatusSchema),
  id: t.Optional(t.String()),
  config: t.Optional(MultivaluedHashMapStringStringSchema),
})

export const WorkflowStateRepresentationSchema = t.Object({
  errors: t.Optional(t.Array(t.String())),
})

export const WorkflowRepresentationSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  on: t.Optional(t.String()),
  schedule: t.Optional(WorkflowScheduleRepresentationSchema),
  concurrency: t.Optional(WorkflowConcurrencyRepresentationSchema),
  if: t.Optional(t.String()),
  steps: t.Optional(t.Array(WorkflowStepRepresentationSchema)),
  state: t.Optional(WorkflowStateRepresentationSchema),
  with: t.Optional(MultivaluedHashMapStringStringSchema),
  cancelInProgress: t.Optional(t.String()),
  restartInProgress: t.Optional(t.String()),
})
