import { Type, type Static } from 'typebox'

export const LogicSchema = Type.Union([Type.Literal('POSITIVE'), Type.Literal('NEGATIVE')], {
  ref: 'Logic',
})

export type Logic = Static<typeof LogicSchema>

export const DecisionStrategySchema = Type.Union(
  [Type.Literal('AFFIRMATIVE'), Type.Literal('UNANIMOUS'), Type.Literal('CONSENSUS')],
  { ref: 'DecisionStrategy' },
)

export type DecisionStrategy = Static<typeof DecisionStrategySchema>

export const ResourceOwnerRepresentationSchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'ResourceOwnerRepresentation' },
)

export type ResourceOwnerRepresentation = Static<typeof ResourceOwnerRepresentationSchema>

export const ResourceRepresentationSchema = Type.Cyclic(
  {
    ScopeRepresentationSchema: Type.Object({
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      iconUri: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.Ref('PolicyRepresentationSchema'))),
      resources: Type.Optional(Type.Array(Type.Ref('ResourceRepresentationSchema'))),
      displayName: Type.Optional(Type.String()),
    }),
    PolicyRepresentationSchema: Type.Object({
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      description: Type.Optional(Type.String()),
      type: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      resources: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      scopes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      logic: Type.Optional(LogicSchema),
      decisionStrategy: Type.Optional(DecisionStrategySchema),
      owner: Type.Optional(Type.String()),
      resourceType: Type.Optional(Type.String()),
      resourcesData: Type.Optional(
        Type.Array(Type.Ref('ResourceRepresentationSchema'), { uniqueItems: true }),
      ),
      scopesData: Type.Optional(
        Type.Array(Type.Ref('ScopeRepresentationSchema'), { uniqueItems: true }),
      ),
      config: Type.Optional(Type.Record(Type.String(), Type.String())),
    }),
    ResourceRepresentationSchema: Type.Object({
      _id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      uris: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      type: Type.Optional(Type.String()),
      scopes: Type.Optional(
        Type.Array(Type.Ref('ScopeRepresentationSchema'), { uniqueItems: true }),
      ),
      icon_uri: Type.Optional(Type.String()),
      owner: Type.Optional(ResourceOwnerRepresentationSchema),
      ownerManagedAccess: Type.Optional(Type.Boolean()),
      displayName: Type.Optional(Type.String()),
      attributes: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
      uri: Type.Optional(Type.String({ deprecated: true, writeOnly: true })),
      scopesUma: Type.Optional(
        Type.Array(Type.Ref('ScopeRepresentationSchema'), { uniqueItems: true }),
      ),
    }),
  },
  'ResourceRepresentationSchema',
  { ref: 'ResourceRepresentation' },
)

export type ResourceRepresentation = Static<typeof ResourceRepresentationSchema>

export const ScopeRepresentationSchema = Type.Cyclic(
  {
    ResourceRepresentationSchema: Type.Object({
      _id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      uris: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      type: Type.Optional(Type.String()),
      scopes: Type.Optional(
        Type.Array(Type.Ref('ScopeRepresentationSchema'), { uniqueItems: true }),
      ),
      icon_uri: Type.Optional(Type.String()),
      owner: Type.Optional(ResourceOwnerRepresentationSchema),
      ownerManagedAccess: Type.Optional(Type.Boolean()),
      displayName: Type.Optional(Type.String()),
      attributes: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
      uri: Type.Optional(Type.String({ deprecated: true, writeOnly: true })),
      scopesUma: Type.Optional(
        Type.Array(Type.Ref('ScopeRepresentationSchema'), { uniqueItems: true }),
      ),
    }),
    PolicyRepresentationSchema: Type.Object({
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      description: Type.Optional(Type.String()),
      type: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      resources: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      scopes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      logic: Type.Optional(LogicSchema),
      decisionStrategy: Type.Optional(DecisionStrategySchema),
      owner: Type.Optional(Type.String()),
      resourceType: Type.Optional(Type.String()),
      resourcesData: Type.Optional(
        Type.Array(Type.Ref('ResourceRepresentationSchema'), { uniqueItems: true }),
      ),
      scopesData: Type.Optional(
        Type.Array(Type.Ref('ScopeRepresentationSchema'), { uniqueItems: true }),
      ),
      config: Type.Optional(Type.Record(Type.String(), Type.String())),
    }),
    ScopeRepresentationSchema: Type.Object({
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      iconUri: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.Ref('PolicyRepresentationSchema'))),
      resources: Type.Optional(Type.Array(Type.Ref('ResourceRepresentationSchema'))),
      displayName: Type.Optional(Type.String()),
    }),
  },
  'ScopeRepresentationSchema',
  { ref: 'ScopeRepresentation' },
)

export type ScopeRepresentation = Static<typeof ScopeRepresentationSchema>

export const PolicyRepresentationSchema = Type.Cyclic(
  {
    ScopeRepresentationSchema: Type.Object({
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      iconUri: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.Ref('PolicyRepresentationSchema'))),
      resources: Type.Optional(Type.Array(Type.Ref('ResourceRepresentationSchema'))),
      displayName: Type.Optional(Type.String()),
    }),
    ResourceRepresentationSchema: Type.Object({
      _id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      uris: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      type: Type.Optional(Type.String()),
      scopes: Type.Optional(
        Type.Array(Type.Ref('ScopeRepresentationSchema'), { uniqueItems: true }),
      ),
      icon_uri: Type.Optional(Type.String()),
      owner: Type.Optional(ResourceOwnerRepresentationSchema),
      ownerManagedAccess: Type.Optional(Type.Boolean()),
      displayName: Type.Optional(Type.String()),
      attributes: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
      uri: Type.Optional(Type.String({ deprecated: true, writeOnly: true })),
      scopesUma: Type.Optional(
        Type.Array(Type.Ref('ScopeRepresentationSchema'), { uniqueItems: true }),
      ),
    }),
    PolicyRepresentationSchema: Type.Object({
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      description: Type.Optional(Type.String()),
      type: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      resources: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      scopes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      logic: Type.Optional(LogicSchema),
      decisionStrategy: Type.Optional(DecisionStrategySchema),
      owner: Type.Optional(Type.String()),
      resourceType: Type.Optional(Type.String()),
      resourcesData: Type.Optional(
        Type.Array(Type.Ref('ResourceRepresentationSchema'), { uniqueItems: true }),
      ),
      scopesData: Type.Optional(
        Type.Array(Type.Ref('ScopeRepresentationSchema'), { uniqueItems: true }),
      ),
      config: Type.Optional(Type.Record(Type.String(), Type.String())),
    }),
  },
  'PolicyRepresentationSchema',
  { ref: 'PolicyRepresentation' },
)

export type PolicyRepresentation = Static<typeof PolicyRepresentationSchema>

export const AbstractPolicyRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    policies: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    resources: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    scopes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    logic: Type.Optional(LogicSchema),
    decisionStrategy: Type.Optional(DecisionStrategySchema),
    owner: Type.Optional(Type.String()),
    resourceType: Type.Optional(Type.String()),
    resourcesData: Type.Optional(Type.Array(ResourceRepresentationSchema, { uniqueItems: true })),
    scopesData: Type.Optional(Type.Array(ScopeRepresentationSchema, { uniqueItems: true })),
  },
  { ref: 'AbstractPolicyRepresentation' },
)

export type AbstractPolicyRepresentation = Static<typeof AbstractPolicyRepresentationSchema>

export const AccessSchema = Type.Object(
  {
    roles: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    verify_caller: Type.Optional(Type.Boolean()),
  },
  { ref: 'Access' },
)

export type Access = Static<typeof AccessSchema>

export const PermissionSchema = Type.Object(
  {
    rsid: Type.Optional(Type.String()),
    rsname: Type.Optional(Type.String()),
    scopes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    claims: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String(), { uniqueItems: true })),
    ),
  },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const AuthorizationSchema = Type.Object(
  { permissions: Type.Optional(Type.Array(PermissionSchema)) },
  { ref: 'Authorization' },
)

export type Authorization = Static<typeof AuthorizationSchema>

export const ConfirmationSchema = Type.Object(
  {
    'x5t#S256': Type.Optional(Type.String()),
    jkt: Type.Optional(Type.String()),
    'kc-jkt-type': Type.Optional(Type.String()),
  },
  { ref: 'Confirmation' },
)

export type Confirmation = Static<typeof ConfirmationSchema>

export const AuthorizationDetailsJSONRepresentationSchema = Type.Object(
  {
    type: Type.Optional(Type.String()),
    locations: Type.Optional(Type.Array(Type.String())),
    actions: Type.Optional(Type.Array(Type.String())),
    datatypes: Type.Optional(Type.Array(Type.String())),
    identifier: Type.Optional(Type.String()),
    privileges: Type.Optional(Type.Array(Type.String())),
    customData: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'AuthorizationDetailsJSONRepresentation' },
)

export type AuthorizationDetailsJSONRepresentation = Static<
  typeof AuthorizationDetailsJSONRepresentationSchema
>

export const AccessTokenSchema = Type.Object(
  {
    jti: Type.Optional(Type.String()),
    exp: Type.Optional(Type.Integer()),
    nbf: Type.Optional(Type.Integer()),
    iat: Type.Optional(Type.Integer()),
    iss: Type.Optional(Type.String()),
    sub: Type.Optional(Type.String()),
    typ: Type.Optional(Type.String()),
    azp: Type.Optional(Type.String()),
    otherClaims: Type.Optional(Type.Record(Type.String(), Type.Any())),
    nonce: Type.Optional(Type.String()),
    auth_time: Type.Optional(Type.Integer()),
    sid: Type.Optional(Type.String()),
    at_hash: Type.Optional(Type.String()),
    c_hash: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    given_name: Type.Optional(Type.String()),
    family_name: Type.Optional(Type.String()),
    middle_name: Type.Optional(Type.String()),
    nickname: Type.Optional(Type.String()),
    preferred_username: Type.Optional(Type.String()),
    profile: Type.Optional(Type.String()),
    picture: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    email_verified: Type.Optional(Type.Boolean()),
    gender: Type.Optional(Type.String()),
    birthdate: Type.Optional(Type.String()),
    zoneinfo: Type.Optional(Type.String()),
    locale: Type.Optional(Type.String()),
    phone_number: Type.Optional(Type.String()),
    phone_number_verified: Type.Optional(Type.Boolean()),
    updated_at: Type.Optional(Type.Integer()),
    claims_locales: Type.Optional(Type.String()),
    acr: Type.Optional(Type.String()),
    s_hash: Type.Optional(Type.String()),
    'trusted-certs': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    'allowed-origins': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    realm_access: Type.Optional(AccessSchema),
    resource_access: Type.Optional(Type.Record(Type.String(), AccessSchema, { writeOnly: true })),
    authorization: Type.Optional(AuthorizationSchema),
    cnf: Type.Optional(ConfirmationSchema),
    scope: Type.Optional(Type.String()),
    authorization_details: Type.Optional(Type.Array(AuthorizationDetailsJSONRepresentationSchema)),
  },
  { ref: 'AccessToken' },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = Type.Object(
  {
    realmId: Type.Optional(Type.String()),
    clientId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
  },
  { ref: 'AuthDetailsRepresentation' },
)

export type AuthDetailsRepresentation = Static<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    time: Type.Optional(Type.Integer()),
    realmId: Type.Optional(Type.String()),
    authDetails: Type.Optional(AuthDetailsRepresentationSchema),
    operationType: Type.Optional(Type.String()),
    resourceType: Type.Optional(Type.String()),
    resourcePath: Type.Optional(Type.String()),
    representation: Type.Optional(Type.String()),
    error: Type.Optional(Type.String()),
    details: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'AdminEventRepresentation' },
)

export type AdminEventRepresentation = Static<typeof AdminEventRepresentationSchema>

export const ProtocolMapperRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    protocol: Type.Optional(Type.String()),
    protocolMapper: Type.Optional(Type.String()),
    consentRequired: Type.Optional(Type.Boolean({ deprecated: true })),
    consentText: Type.Optional(Type.String({ deprecated: true })),
    config: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'ProtocolMapperRepresentation' },
)

export type ProtocolMapperRepresentation = Static<typeof ProtocolMapperRepresentationSchema>

export const PolicyEnforcementModeSchema = Type.Union(
  [Type.Literal('ENFORCING'), Type.Literal('PERMISSIVE'), Type.Literal('DISABLED')],
  { ref: 'PolicyEnforcementMode' },
)

export type PolicyEnforcementMode = Static<typeof PolicyEnforcementModeSchema>

export const ResourceTypeSchema = Type.Object(
  {
    type: Type.Optional(Type.String()),
    scopes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    scopeAliases: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String(), { uniqueItems: true })),
    ),
    groupType: Type.Optional(Type.String()),
  },
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const AuthorizationSchemaSchema = Type.Object(
  { resourceTypes: Type.Optional(Type.Record(Type.String(), ResourceTypeSchema)) },
  { ref: 'AuthorizationSchema' },
)

export type AuthorizationSchema = Static<typeof AuthorizationSchemaSchema>

export const ResourceServerRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    clientId: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    allowRemoteResourceManagement: Type.Optional(Type.Boolean()),
    policyEnforcementMode: Type.Optional(PolicyEnforcementModeSchema),
    resources: Type.Optional(Type.Array(ResourceRepresentationSchema)),
    policies: Type.Optional(Type.Array(PolicyRepresentationSchema)),
    scopes: Type.Optional(Type.Array(ScopeRepresentationSchema)),
    decisionStrategy: Type.Optional(DecisionStrategySchema),
    authorizationSchema: Type.Optional(AuthorizationSchemaSchema),
  },
  { ref: 'ResourceServerRepresentation' },
)

export type ResourceServerRepresentation = Static<typeof ResourceServerRepresentationSchema>

export const ClaimRepresentationSchema = Type.Object(
  {
    name: Type.Optional(Type.Boolean()),
    username: Type.Optional(Type.Boolean()),
    profile: Type.Optional(Type.Boolean()),
    picture: Type.Optional(Type.Boolean()),
    website: Type.Optional(Type.Boolean()),
    email: Type.Optional(Type.Boolean()),
    gender: Type.Optional(Type.Boolean()),
    locale: Type.Optional(Type.Boolean()),
    address: Type.Optional(Type.Boolean()),
    phone: Type.Optional(Type.Boolean()),
  },
  { ref: 'ClaimRepresentation' },
)

export type ClaimRepresentation = Static<typeof ClaimRepresentationSchema>

export const ApplicationRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    clientId: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    rootUrl: Type.Optional(Type.String()),
    adminUrl: Type.Optional(Type.String()),
    baseUrl: Type.Optional(Type.String()),
    surrogateAuthRequired: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
    alwaysDisplayInConsole: Type.Optional(Type.Boolean()),
    clientAuthenticatorType: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    registrationAccessToken: Type.Optional(Type.String()),
    defaultRoles: Type.Optional(Type.Array(Type.String(), { deprecated: true })),
    redirectUris: Type.Optional(Type.Array(Type.String())),
    webOrigins: Type.Optional(Type.Array(Type.String())),
    notBefore: Type.Optional(Type.Integer()),
    bearerOnly: Type.Optional(Type.Boolean()),
    consentRequired: Type.Optional(Type.Boolean()),
    standardFlowEnabled: Type.Optional(Type.Boolean()),
    implicitFlowEnabled: Type.Optional(Type.Boolean()),
    directAccessGrantsEnabled: Type.Optional(Type.Boolean()),
    serviceAccountsEnabled: Type.Optional(Type.Boolean()),
    authorizationServicesEnabled: Type.Optional(Type.Boolean()),
    directGrantsOnly: Type.Optional(Type.Boolean({ deprecated: true })),
    publicClient: Type.Optional(Type.Boolean()),
    frontchannelLogout: Type.Optional(Type.Boolean()),
    protocol: Type.Optional(Type.String()),
    attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    authenticationFlowBindingOverrides: Type.Optional(Type.Record(Type.String(), Type.String())),
    fullScopeAllowed: Type.Optional(Type.Boolean()),
    nodeReRegistrationTimeout: Type.Optional(Type.Integer()),
    registeredNodes: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    protocolMappers: Type.Optional(Type.Array(ProtocolMapperRepresentationSchema)),
    clientTemplate: Type.Optional(Type.String({ deprecated: true })),
    useTemplateConfig: Type.Optional(Type.Boolean({ deprecated: true })),
    useTemplateScope: Type.Optional(Type.Boolean({ deprecated: true })),
    useTemplateMappers: Type.Optional(Type.Boolean({ deprecated: true })),
    defaultClientScopes: Type.Optional(Type.Array(Type.String())),
    optionalClientScopes: Type.Optional(Type.Array(Type.String())),
    authorizationSettings: Type.Optional(ResourceServerRepresentationSchema),
    access: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    origin: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    claims: Type.Optional(ClaimRepresentationSchema),
  },
  { ref: 'ApplicationRepresentation', deprecated: true },
)

export type ApplicationRepresentation = Static<typeof ApplicationRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = Type.Object(
  {
    authenticatorConfig: Type.Optional(Type.String()),
    authenticator: Type.Optional(Type.String()),
    authenticatorFlow: Type.Optional(Type.Boolean()),
    requirement: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    autheticatorFlow: Type.Optional(Type.Boolean({ deprecated: true })),
    flowAlias: Type.Optional(Type.String()),
    userSetupAllowed: Type.Optional(Type.Boolean()),
  },
  { ref: 'AuthenticationExecutionExportRepresentation' },
)

export type AuthenticationExecutionExportRepresentation = Static<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    requirement: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    alias: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    requirementChoices: Type.Optional(Type.Array(Type.String())),
    configurable: Type.Optional(Type.Boolean()),
    authenticationFlow: Type.Optional(Type.Boolean()),
    providerId: Type.Optional(Type.String()),
    authenticationConfig: Type.Optional(Type.String()),
    flowId: Type.Optional(Type.String()),
    level: Type.Optional(Type.Integer()),
    index: Type.Optional(Type.Integer()),
    priority: Type.Optional(Type.Integer()),
  },
  { ref: 'AuthenticationExecutionInfoRepresentation' },
)

export type AuthenticationExecutionInfoRepresentation = Static<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = Type.Object(
  {
    authenticatorConfig: Type.Optional(Type.String()),
    authenticator: Type.Optional(Type.String()),
    authenticatorFlow: Type.Optional(Type.Boolean()),
    requirement: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    autheticatorFlow: Type.Optional(Type.Boolean({ deprecated: true })),
    id: Type.Optional(Type.String()),
    flowId: Type.Optional(Type.String()),
    parentFlow: Type.Optional(Type.String()),
  },
  { ref: 'AuthenticationExecutionRepresentation' },
)

export type AuthenticationExecutionRepresentation = Static<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    alias: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    providerId: Type.Optional(Type.String()),
    topLevel: Type.Optional(Type.Boolean()),
    builtIn: Type.Optional(Type.Boolean()),
    authenticationExecutions: Type.Optional(
      Type.Array(AuthenticationExecutionExportRepresentationSchema),
    ),
  },
  { ref: 'AuthenticationFlowRepresentation' },
)

export type AuthenticationFlowRepresentation = Static<typeof AuthenticationFlowRepresentationSchema>

export const ConfigPropertyRepresentationSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    helpText: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Any()),
    options: Type.Optional(Type.Array(Type.String())),
    secret: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
    readOnly: Type.Optional(Type.Boolean()),
  },
  { ref: 'ConfigPropertyRepresentation' },
)

export type ConfigPropertyRepresentation = Static<typeof ConfigPropertyRepresentationSchema>

export const AuthenticatorConfigInfoRepresentationSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    providerId: Type.Optional(Type.String()),
    helpText: Type.Optional(Type.String()),
    properties: Type.Optional(Type.Array(ConfigPropertyRepresentationSchema)),
  },
  { ref: 'AuthenticatorConfigInfoRepresentation' },
)

export type AuthenticatorConfigInfoRepresentation = Static<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    alias: Type.Optional(Type.String()),
    config: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'AuthenticatorConfigRepresentation' },
)

export type AuthenticatorConfigRepresentation = Static<
  typeof AuthenticatorConfigRepresentationSchema
>

export const BruteForceStrategySchema = Type.Union(
  [Type.Literal('LINEAR'), Type.Literal('MULTIPLE')],
  { ref: 'BruteForceStrategy' },
)

export type BruteForceStrategy = Static<typeof BruteForceStrategySchema>

export const CertificateRepresentationSchema = Type.Object(
  {
    privateKey: Type.Optional(Type.String()),
    publicKey: Type.Optional(Type.String()),
    certificate: Type.Optional(Type.String()),
    kid: Type.Optional(Type.String()),
    jwks: Type.Optional(Type.String()),
  },
  { ref: 'CertificateRepresentation' },
)

export type CertificateRepresentation = Static<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = Type.Object(
  {
    expiration: Type.Optional(Type.Integer()),
    count: Type.Optional(Type.Integer()),
    webOrigins: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ClientInitialAccessCreatePresentation' },
)

export type ClientInitialAccessCreatePresentation = Static<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Integer()),
    expiration: Type.Optional(Type.Integer()),
    count: Type.Optional(Type.Integer()),
    remainingCount: Type.Optional(Type.Integer()),
  },
  { ref: 'ClientInitialAccessPresentation' },
)

export type ClientInitialAccessPresentation = Static<typeof ClientInitialAccessPresentationSchema>

export const CompositesSchema = Type.Object(
  {
    realm: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    client: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    application: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), { deprecated: true }),
    ),
  },
  { ref: 'Composites' },
)

export type Composites = Static<typeof CompositesSchema>

export const RoleRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    scopeParamRequired: Type.Optional(Type.Boolean({ deprecated: true })),
    composite: Type.Optional(Type.Boolean()),
    composites: Type.Optional(CompositesSchema),
    clientRole: Type.Optional(Type.Boolean()),
    containerId: Type.Optional(Type.String()),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
  },
  { ref: 'RoleRepresentation' },
)

export type RoleRepresentation = Static<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    client: Type.Optional(Type.String()),
    mappings: Type.Optional(Type.Array(RoleRepresentationSchema)),
  },
  { ref: 'ClientMappingsRepresentation' },
)

export type ClientMappingsRepresentation = Static<typeof ClientMappingsRepresentationSchema>

export const RawJsonValueSchema = Type.Object(
  { value: Type.Optional(Type.Any()), empty: Type.Optional(Type.Boolean()) },
  { ref: 'RawJsonValue' },
)

export type RawJsonValue = Static<typeof RawJsonValueSchema>

export const ClientPolicyConditionRepresentationSchema = Type.Object(
  { condition: Type.Optional(Type.String()), configuration: Type.Optional(RawJsonValueSchema) },
  { ref: 'ClientPolicyConditionRepresentation' },
)

export type ClientPolicyConditionRepresentation = Static<
  typeof ClientPolicyConditionRepresentationSchema
>

export const ClientPolicyRepresentationSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    mode: Type.Optional(Type.String()),
    conditions: Type.Optional(Type.Array(ClientPolicyConditionRepresentationSchema)),
    profiles: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ClientPolicyRepresentation' },
)

export type ClientPolicyRepresentation = Static<typeof ClientPolicyRepresentationSchema>

export const ClientPoliciesRepresentationSchema = Type.Object(
  {
    policies: Type.Optional(Type.Array(ClientPolicyRepresentationSchema)),
    globalPolicies: Type.Optional(Type.Array(ClientPolicyRepresentationSchema)),
  },
  { ref: 'ClientPoliciesRepresentation' },
)

export type ClientPoliciesRepresentation = Static<typeof ClientPoliciesRepresentationSchema>

export const ClientPolicyExecutorRepresentationSchema = Type.Object(
  { executor: Type.Optional(Type.String()), configuration: Type.Optional(RawJsonValueSchema) },
  { ref: 'ClientPolicyExecutorRepresentation' },
)

export type ClientPolicyExecutorRepresentation = Static<
  typeof ClientPolicyExecutorRepresentationSchema
>

export const ClientProfileRepresentationSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    executors: Type.Optional(Type.Array(ClientPolicyExecutorRepresentationSchema)),
  },
  { ref: 'ClientProfileRepresentation' },
)

export type ClientProfileRepresentation = Static<typeof ClientProfileRepresentationSchema>

export const ClientProfilesRepresentationSchema = Type.Object(
  {
    profiles: Type.Optional(Type.Array(ClientProfileRepresentationSchema)),
    globalProfiles: Type.Optional(Type.Array(ClientProfileRepresentationSchema)),
  },
  { ref: 'ClientProfilesRepresentation' },
)

export type ClientProfilesRepresentation = Static<typeof ClientProfilesRepresentationSchema>

export const ClientRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    clientId: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    rootUrl: Type.Optional(Type.String()),
    adminUrl: Type.Optional(Type.String()),
    baseUrl: Type.Optional(Type.String()),
    surrogateAuthRequired: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
    alwaysDisplayInConsole: Type.Optional(Type.Boolean()),
    clientAuthenticatorType: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    registrationAccessToken: Type.Optional(Type.String()),
    defaultRoles: Type.Optional(Type.Array(Type.String(), { deprecated: true })),
    redirectUris: Type.Optional(Type.Array(Type.String())),
    webOrigins: Type.Optional(Type.Array(Type.String())),
    notBefore: Type.Optional(Type.Integer()),
    bearerOnly: Type.Optional(Type.Boolean()),
    consentRequired: Type.Optional(Type.Boolean()),
    standardFlowEnabled: Type.Optional(Type.Boolean()),
    implicitFlowEnabled: Type.Optional(Type.Boolean()),
    directAccessGrantsEnabled: Type.Optional(Type.Boolean()),
    serviceAccountsEnabled: Type.Optional(Type.Boolean()),
    authorizationServicesEnabled: Type.Optional(Type.Boolean()),
    directGrantsOnly: Type.Optional(Type.Boolean({ deprecated: true })),
    publicClient: Type.Optional(Type.Boolean()),
    frontchannelLogout: Type.Optional(Type.Boolean()),
    protocol: Type.Optional(Type.String()),
    attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    authenticationFlowBindingOverrides: Type.Optional(Type.Record(Type.String(), Type.String())),
    fullScopeAllowed: Type.Optional(Type.Boolean()),
    nodeReRegistrationTimeout: Type.Optional(Type.Integer()),
    registeredNodes: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    protocolMappers: Type.Optional(Type.Array(ProtocolMapperRepresentationSchema)),
    clientTemplate: Type.Optional(Type.String({ deprecated: true })),
    useTemplateConfig: Type.Optional(Type.Boolean({ deprecated: true })),
    useTemplateScope: Type.Optional(Type.Boolean({ deprecated: true })),
    useTemplateMappers: Type.Optional(Type.Boolean({ deprecated: true })),
    defaultClientScopes: Type.Optional(Type.Array(Type.String())),
    optionalClientScopes: Type.Optional(Type.Array(Type.String())),
    authorizationSettings: Type.Optional(ResourceServerRepresentationSchema),
    access: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    origin: Type.Optional(Type.String()),
  },
  { ref: 'ClientRepresentation' },
)

export type ClientRepresentation = Static<typeof ClientRepresentationSchema>

export const ClientScopeRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    protocol: Type.Optional(Type.String()),
    attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    protocolMappers: Type.Optional(Type.Array(ProtocolMapperRepresentationSchema)),
  },
  { ref: 'ClientScopeRepresentation' },
)

export type ClientScopeRepresentation = Static<typeof ClientScopeRepresentationSchema>

export const ClientTemplateRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    protocol: Type.Optional(Type.String()),
    fullScopeAllowed: Type.Optional(Type.Boolean()),
    bearerOnly: Type.Optional(Type.Boolean()),
    consentRequired: Type.Optional(Type.Boolean()),
    standardFlowEnabled: Type.Optional(Type.Boolean()),
    implicitFlowEnabled: Type.Optional(Type.Boolean()),
    directAccessGrantsEnabled: Type.Optional(Type.Boolean()),
    serviceAccountsEnabled: Type.Optional(Type.Boolean()),
    publicClient: Type.Optional(Type.Boolean()),
    frontchannelLogout: Type.Optional(Type.Boolean()),
    attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    protocolMappers: Type.Optional(Type.Array(ProtocolMapperRepresentationSchema)),
  },
  { ref: 'ClientTemplateRepresentation', deprecated: true },
)

export type ClientTemplateRepresentation = Static<typeof ClientTemplateRepresentationSchema>

export const PropertyConfigSchema = Type.Object(
  { applicable: Type.Optional(Type.Boolean()), value: Type.Optional(Type.Any()) },
  { ref: 'PropertyConfig' },
)

export type PropertyConfig = Static<typeof PropertyConfigSchema>

export const ClientTypeRepresentationSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
    parent: Type.Optional(Type.String()),
    config: Type.Optional(Type.Record(Type.String(), PropertyConfigSchema)),
  },
  { ref: 'ClientTypeRepresentation' },
)

export type ClientTypeRepresentation = Static<typeof ClientTypeRepresentationSchema>

export const ClientTypesRepresentationSchema = Type.Object(
  {
    'client-types': Type.Optional(Type.Array(ClientTypeRepresentationSchema)),
    'global-client-types': Type.Optional(Type.Array(ClientTypeRepresentationSchema)),
  },
  { ref: 'ClientTypesRepresentation' },
)

export type ClientTypesRepresentation = Static<typeof ClientTypesRepresentationSchema>

export const MultivaluedHashMapStringStringSchema = Type.Record(
  Type.String(),
  Type.Array(Type.String()),
  { ref: 'MultivaluedHashMapStringString' },
)

export type MultivaluedHashMapStringString = Static<typeof MultivaluedHashMapStringStringSchema>

export const ComponentExportRepresentationSchema = Type.Cyclic(
  {
    MultivaluedHashMapStringComponentExportRepresentationSchema: Type.Record(
      Type.String(),
      Type.Array(Type.Ref('ComponentExportRepresentationSchema')),
    ),
    ComponentExportRepresentationSchema: Type.Object({
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      providerId: Type.Optional(Type.String()),
      subType: Type.Optional(Type.String()),
      subComponents: Type.Optional(
        Type.Ref('MultivaluedHashMapStringComponentExportRepresentationSchema'),
      ),
      config: Type.Optional(MultivaluedHashMapStringStringSchema),
    }),
  },
  'ComponentExportRepresentationSchema',
  { ref: 'ComponentExportRepresentation' },
)

export type ComponentExportRepresentation = Static<typeof ComponentExportRepresentationSchema>

export const MultivaluedHashMapStringComponentExportRepresentationSchema = Type.Cyclic(
  {
    ComponentExportRepresentationSchema: Type.Object({
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      providerId: Type.Optional(Type.String()),
      subType: Type.Optional(Type.String()),
      subComponents: Type.Optional(
        Type.Ref('MultivaluedHashMapStringComponentExportRepresentationSchema'),
      ),
      config: Type.Optional(MultivaluedHashMapStringStringSchema),
    }),
    MultivaluedHashMapStringComponentExportRepresentationSchema: Type.Record(
      Type.String(),
      Type.Array(Type.Ref('ComponentExportRepresentationSchema')),
    ),
  },
  'MultivaluedHashMapStringComponentExportRepresentationSchema',
  { ref: 'MultivaluedHashMapStringComponentExportRepresentation' },
)

export type MultivaluedHashMapStringComponentExportRepresentation = Static<
  typeof MultivaluedHashMapStringComponentExportRepresentationSchema
>

export const ComponentRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    providerId: Type.Optional(Type.String()),
    providerType: Type.Optional(Type.String()),
    parentId: Type.Optional(Type.String()),
    subType: Type.Optional(Type.String()),
    config: Type.Optional(MultivaluedHashMapStringStringSchema),
  },
  { ref: 'ComponentRepresentation' },
)

export type ComponentRepresentation = Static<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    helpText: Type.Optional(Type.String()),
    properties: Type.Optional(Type.Array(ConfigPropertyRepresentationSchema)),
    clientProperties: Type.Optional(Type.Array(ConfigPropertyRepresentationSchema)),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'ComponentTypeRepresentation' },
)

export type ComponentTypeRepresentation = Static<typeof ComponentTypeRepresentationSchema>

export const CredentialRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    userLabel: Type.Optional(Type.String()),
    createdDate: Type.Optional(Type.Integer()),
    secretData: Type.Optional(Type.String()),
    credentialData: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    value: Type.Optional(Type.String()),
    temporary: Type.Optional(Type.Boolean()),
    device: Type.Optional(Type.String({ deprecated: true })),
    hashedSaltedValue: Type.Optional(Type.String({ deprecated: true })),
    salt: Type.Optional(Type.String({ deprecated: true })),
    hashIterations: Type.Optional(Type.Integer({ deprecated: true })),
    counter: Type.Optional(Type.Integer({ deprecated: true })),
    algorithm: Type.Optional(Type.String({ deprecated: true })),
    digits: Type.Optional(Type.Integer({ deprecated: true })),
    period: Type.Optional(Type.Integer({ deprecated: true })),
    config: Type.Optional(MultivaluedHashMapStringStringSchema),
    federationLink: Type.Optional(Type.String()),
  },
  { ref: 'CredentialRepresentation' },
)

export type CredentialRepresentation = Static<typeof CredentialRepresentationSchema>

export const DecisionEffectSchema = Type.Union([Type.Literal('PERMIT'), Type.Literal('DENY')], {
  ref: 'DecisionEffect',
})

export type DecisionEffect = Static<typeof DecisionEffectSchema>

export const ErrorRepresentationSchema = Type.Cyclic(
  {
    ErrorRepresentationSchema: Type.Object({
      field: Type.Optional(Type.String()),
      errorMessage: Type.Optional(Type.String()),
      params: Type.Optional(Type.Array(Type.Any())),
      errors: Type.Optional(Type.Array(Type.Ref('ErrorRepresentationSchema'))),
    }),
  },
  'ErrorRepresentationSchema',
  { ref: 'ErrorRepresentation' },
)

export type ErrorRepresentation = Static<typeof ErrorRepresentationSchema>

export const PolicyResultRepresentationSchema = Type.Cyclic(
  {
    PolicyResultRepresentationSchema: Type.Object({
      policy: Type.Optional(PolicyRepresentationSchema),
      status: Type.Optional(DecisionEffectSchema),
      associatedPolicies: Type.Optional(Type.Array(Type.Ref('PolicyResultRepresentationSchema'))),
      scopes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      resourceType: Type.Optional(Type.String()),
    }),
  },
  'PolicyResultRepresentationSchema',
  { ref: 'PolicyResultRepresentation' },
)

export type PolicyResultRepresentation = Static<typeof PolicyResultRepresentationSchema>

export const EvaluationResultRepresentationSchema = Type.Object(
  {
    resource: Type.Optional(ResourceRepresentationSchema),
    scopes: Type.Optional(Type.Array(ScopeRepresentationSchema)),
    policies: Type.Optional(Type.Array(PolicyResultRepresentationSchema, { uniqueItems: true })),
    status: Type.Optional(DecisionEffectSchema),
    allowedScopes: Type.Optional(Type.Array(ScopeRepresentationSchema, { uniqueItems: true })),
    deniedScopes: Type.Optional(Type.Array(ScopeRepresentationSchema, { uniqueItems: true })),
  },
  { ref: 'EvaluationResultRepresentation' },
)

export type EvaluationResultRepresentation = Static<typeof EvaluationResultRepresentationSchema>

export const EventRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    time: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
    realmId: Type.Optional(Type.String()),
    clientId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    sessionId: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
    error: Type.Optional(Type.String()),
    details: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'EventRepresentation' },
)

export type EventRepresentation = Static<typeof EventRepresentationSchema>

export const FederatedIdentityRepresentationSchema = Type.Object(
  {
    identityProvider: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userName: Type.Optional(Type.String()),
  },
  { ref: 'FederatedIdentityRepresentation' },
)

export type FederatedIdentityRepresentation = Static<typeof FederatedIdentityRepresentationSchema>

export const GlobalRequestResultSchema = Type.Object(
  {
    successRequests: Type.Optional(Type.Array(Type.String())),
    failedRequests: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'GlobalRequestResult' },
)

export type GlobalRequestResult = Static<typeof GlobalRequestResultSchema>

export const GroupRepresentationSchema = Type.Cyclic(
  {
    GroupRepresentationSchema: Type.Object({
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      description: Type.Optional(Type.String()),
      path: Type.Optional(Type.String()),
      parentId: Type.Optional(Type.String()),
      subGroupCount: Type.Optional(Type.Integer()),
      subGroups: Type.Optional(Type.Array(Type.Ref('GroupRepresentationSchema'))),
      attributes: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
      realmRoles: Type.Optional(Type.Array(Type.String())),
      clientRoles: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
      access: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    }),
  },
  'GroupRepresentationSchema',
  { ref: 'GroupRepresentation' },
)

export type GroupRepresentation = Static<typeof GroupRepresentationSchema>

export const IDTokenSchema = Type.Object(
  {
    jti: Type.Optional(Type.String()),
    exp: Type.Optional(Type.Integer()),
    nbf: Type.Optional(Type.Integer()),
    iat: Type.Optional(Type.Integer()),
    iss: Type.Optional(Type.String()),
    sub: Type.Optional(Type.String()),
    typ: Type.Optional(Type.String()),
    azp: Type.Optional(Type.String()),
    otherClaims: Type.Optional(Type.Record(Type.String(), Type.Any())),
    nonce: Type.Optional(Type.String()),
    auth_time: Type.Optional(Type.Integer()),
    sid: Type.Optional(Type.String()),
    at_hash: Type.Optional(Type.String()),
    c_hash: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    given_name: Type.Optional(Type.String()),
    family_name: Type.Optional(Type.String()),
    middle_name: Type.Optional(Type.String()),
    nickname: Type.Optional(Type.String()),
    preferred_username: Type.Optional(Type.String()),
    profile: Type.Optional(Type.String()),
    picture: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    email_verified: Type.Optional(Type.Boolean()),
    gender: Type.Optional(Type.String()),
    birthdate: Type.Optional(Type.String()),
    zoneinfo: Type.Optional(Type.String()),
    locale: Type.Optional(Type.String()),
    phone_number: Type.Optional(Type.String()),
    phone_number_verified: Type.Optional(Type.Boolean()),
    updated_at: Type.Optional(Type.Integer()),
    claims_locales: Type.Optional(Type.String()),
    acr: Type.Optional(Type.String()),
    s_hash: Type.Optional(Type.String()),
  },
  { ref: 'IDToken' },
)

export type IDToken = Static<typeof IDTokenSchema>

export const IdentityProviderMapperRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    identityProviderAlias: Type.Optional(Type.String()),
    identityProviderMapper: Type.Optional(Type.String()),
    config: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'IdentityProviderMapperRepresentation' },
)

export type IdentityProviderMapperRepresentation = Static<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderMapperTypeRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    category: Type.Optional(Type.String()),
    helpText: Type.Optional(Type.String()),
    properties: Type.Optional(Type.Array(ConfigPropertyRepresentationSchema)),
  },
  { ref: 'IdentityProviderMapperTypeRepresentation' },
)

export type IdentityProviderMapperTypeRepresentation = Static<
  typeof IdentityProviderMapperTypeRepresentationSchema
>

export const OrganizationIdentityProviderLinkRepresentationSchema = Type.Object(
  {
    organizationId: Type.Optional(Type.String()),
    autoMembership: Type.Optional(Type.Boolean()),
    membershipType: Type.Optional(Type.String()),
  },
  { ref: 'OrganizationIdentityProviderLinkRepresentation' },
)

export type OrganizationIdentityProviderLinkRepresentation = Static<
  typeof OrganizationIdentityProviderLinkRepresentationSchema
>

export const IdentityProviderRepresentationSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    internalId: Type.Optional(Type.String()),
    providerId: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    updateProfileFirstLoginMode: Type.Optional(Type.String({ deprecated: true })),
    trustEmail: Type.Optional(Type.Boolean()),
    storeToken: Type.Optional(Type.Boolean()),
    addReadTokenRoleOnCreate: Type.Optional(Type.Boolean()),
    authenticateByDefault: Type.Optional(Type.Boolean()),
    linkOnly: Type.Optional(Type.Boolean()),
    hideOnLogin: Type.Optional(Type.Boolean()),
    firstBrokerLoginFlowAlias: Type.Optional(Type.String()),
    postBrokerLoginFlowAlias: Type.Optional(Type.String()),
    organizationLinks: Type.Optional(
      Type.Array(OrganizationIdentityProviderLinkRepresentationSchema),
    ),
    config: Type.Optional(Type.Record(Type.String(), Type.String())),
    types: Type.Optional(Type.Array(Type.String())),
    updateProfileFirstLogin: Type.Optional(Type.Boolean({ deprecated: true })),
    organizationId: Type.Optional(Type.String({ deprecated: true, writeOnly: true })),
  },
  { ref: 'IdentityProviderRepresentation' },
)

export type IdentityProviderRepresentation = Static<typeof IdentityProviderRepresentationSchema>

export const IssuedVerifiableCredentialRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    credentialType: Type.Optional(Type.String()),
    issuedAt: Type.Optional(Type.Integer()),
    expiresAt: Type.Optional(Type.Integer()),
    clientId: Type.Optional(Type.String()),
    clientName: Type.Optional(Type.String()),
    clientBaseUrl: Type.Optional(Type.String()),
    revision: Type.Optional(Type.String()),
  },
  { ref: 'IssuedVerifiableCredentialRepresentation' },
)

export type IssuedVerifiableCredentialRepresentation = Static<
  typeof IssuedVerifiableCredentialRepresentationSchema
>

export const KeyUseSchema = Type.Union(
  [Type.Literal('SIG'), Type.Literal('ENC'), Type.Literal('JWT_SVID')],
  { ref: 'KeyUse' },
)

export type KeyUse = Static<typeof KeyUseSchema>

export const KeyMetadataRepresentationSchema = Type.Object(
  {
    providerId: Type.Optional(Type.String()),
    providerPriority: Type.Optional(Type.Integer()),
    kid: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    algorithm: Type.Optional(Type.String()),
    publicKey: Type.Optional(Type.String()),
    certificate: Type.Optional(Type.String()),
    use: Type.Optional(KeyUseSchema),
    validTo: Type.Optional(Type.Integer()),
  },
  { ref: 'KeyMetadataRepresentation' },
)

export type KeyMetadataRepresentation = Static<typeof KeyMetadataRepresentationSchema>

export const KeyStoreConfigSchema = Type.Object(
  {
    realmCertificate: Type.Optional(Type.Boolean()),
    storePassword: Type.Optional(Type.String()),
    keyPassword: Type.Optional(Type.String()),
    keyAlias: Type.Optional(Type.String()),
    realmAlias: Type.Optional(Type.String()),
    format: Type.Optional(Type.String()),
    keySize: Type.Optional(Type.Integer()),
    validity: Type.Optional(Type.Integer()),
  },
  { ref: 'KeyStoreConfig' },
)

export type KeyStoreConfig = Static<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationSchema = Type.Object(
  {
    active: Type.Optional(Type.Record(Type.String(), Type.String())),
    keys: Type.Optional(Type.Array(KeyMetadataRepresentationSchema)),
  },
  { ref: 'KeysMetadataRepresentation' },
)

export type KeysMetadataRepresentation = Static<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    resource: Type.Optional(Type.String()),
    scopePermissions: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'ManagementPermissionReference' },
)

export type ManagementPermissionReference = Static<typeof ManagementPermissionReferenceSchema>

export const MappingsRepresentationSchema = Type.Object(
  {
    realmMappings: Type.Optional(Type.Array(RoleRepresentationSchema)),
    clientMappings: Type.Optional(Type.Record(Type.String(), ClientMappingsRepresentationSchema)),
  },
  { ref: 'MappingsRepresentation' },
)

export type MappingsRepresentation = Static<typeof MappingsRepresentationSchema>

export const UserProfileAttributeMetadataSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    required: Type.Optional(Type.Boolean()),
    readOnly: Type.Optional(Type.Boolean()),
    annotations: Type.Optional(Type.Record(Type.String(), Type.Any())),
    validators: Type.Optional(Type.Record(Type.String(), Type.Record(Type.String(), Type.Any()))),
    group: Type.Optional(Type.String()),
    multivalued: Type.Optional(Type.Boolean()),
    defaultValue: Type.Optional(Type.String()),
  },
  { ref: 'UserProfileAttributeMetadata' },
)

export type UserProfileAttributeMetadata = Static<typeof UserProfileAttributeMetadataSchema>

export const UserProfileAttributeGroupMetadataSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    displayHeader: Type.Optional(Type.String()),
    displayDescription: Type.Optional(Type.String()),
    annotations: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'UserProfileAttributeGroupMetadata' },
)

export type UserProfileAttributeGroupMetadata = Static<
  typeof UserProfileAttributeGroupMetadataSchema
>

export const UserProfileMetadataSchema = Type.Object(
  {
    attributes: Type.Optional(Type.Array(UserProfileAttributeMetadataSchema)),
    groups: Type.Optional(Type.Array(UserProfileAttributeGroupMetadataSchema)),
  },
  { ref: 'UserProfileMetadata' },
)

export type UserProfileMetadata = Static<typeof UserProfileMetadataSchema>

export const UserConsentRepresentationSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String()),
    grantedClientScopes: Type.Optional(Type.Array(Type.String())),
    createdDate: Type.Optional(Type.Integer()),
    lastUpdatedDate: Type.Optional(Type.Integer()),
    grantedRealmRoles: Type.Optional(Type.Array(Type.String(), { deprecated: true })),
  },
  { ref: 'UserConsentRepresentation' },
)

export type UserConsentRepresentation = Static<typeof UserConsentRepresentationSchema>

export const UserVerifiableCredentialRepresentationSchema = Type.Object(
  {
    credentialScopeName: Type.Optional(Type.String()),
    credentialConfigurationId: Type.Optional(Type.String()),
    revision: Type.Optional(Type.String()),
    createdDate: Type.Optional(Type.Integer()),
    updatedDate: Type.Optional(Type.Integer()),
    userAttributes: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
  },
  { ref: 'UserVerifiableCredentialRepresentation' },
)

export type UserVerifiableCredentialRepresentation = Static<
  typeof UserVerifiableCredentialRepresentationSchema
>

export const SocialLinkRepresentationSchema = Type.Object(
  {
    socialProvider: Type.Optional(Type.String()),
    socialUserId: Type.Optional(Type.String()),
    socialUsername: Type.Optional(Type.String()),
  },
  { ref: 'SocialLinkRepresentation' },
)

export type SocialLinkRepresentation = Static<typeof SocialLinkRepresentationSchema>

export const MembershipTypeSchema = Type.Union(
  [Type.Literal('UNMANAGED'), Type.Literal('MANAGED')],
  { ref: 'MembershipType' },
)

export type MembershipType = Static<typeof MembershipTypeSchema>

export const MemberRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    emailVerified: Type.Optional(Type.Boolean()),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    userProfileMetadata: Type.Optional(UserProfileMetadataSchema),
    enabled: Type.Optional(Type.Boolean()),
    self: Type.Optional(Type.String()),
    origin: Type.Optional(Type.String()),
    createdTimestamp: Type.Optional(Type.Integer()),
    totp: Type.Optional(Type.Boolean()),
    federationLink: Type.Optional(Type.String()),
    serviceAccountClientId: Type.Optional(Type.String()),
    credentials: Type.Optional(Type.Array(CredentialRepresentationSchema)),
    disableableCredentialTypes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    requiredActions: Type.Optional(Type.Array(Type.String())),
    federatedIdentities: Type.Optional(Type.Array(FederatedIdentityRepresentationSchema)),
    realmRoles: Type.Optional(Type.Array(Type.String())),
    clientRoles: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    clientConsents: Type.Optional(Type.Array(UserConsentRepresentationSchema)),
    notBefore: Type.Optional(Type.Integer()),
    verifiableCredentials: Type.Optional(Type.Array(UserVerifiableCredentialRepresentationSchema)),
    issuedVerifiableCredentials: Type.Optional(
      Type.Array(IssuedVerifiableCredentialRepresentationSchema),
    ),
    applicationRoles: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), { deprecated: true }),
    ),
    socialLinks: Type.Optional(Type.Array(SocialLinkRepresentationSchema, { deprecated: true })),
    groups: Type.Optional(Type.Array(Type.String())),
    access: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    membershipType: Type.Optional(MembershipTypeSchema),
  },
  { ref: 'MemberRepresentation' },
)

export type MemberRepresentation = Static<typeof MemberRepresentationSchema>

export const OAuthClientRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    clientId: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    rootUrl: Type.Optional(Type.String()),
    adminUrl: Type.Optional(Type.String()),
    baseUrl: Type.Optional(Type.String()),
    surrogateAuthRequired: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
    alwaysDisplayInConsole: Type.Optional(Type.Boolean()),
    clientAuthenticatorType: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    registrationAccessToken: Type.Optional(Type.String()),
    defaultRoles: Type.Optional(Type.Array(Type.String(), { deprecated: true })),
    redirectUris: Type.Optional(Type.Array(Type.String())),
    webOrigins: Type.Optional(Type.Array(Type.String())),
    notBefore: Type.Optional(Type.Integer()),
    bearerOnly: Type.Optional(Type.Boolean()),
    consentRequired: Type.Optional(Type.Boolean()),
    standardFlowEnabled: Type.Optional(Type.Boolean()),
    implicitFlowEnabled: Type.Optional(Type.Boolean()),
    directAccessGrantsEnabled: Type.Optional(Type.Boolean()),
    serviceAccountsEnabled: Type.Optional(Type.Boolean()),
    authorizationServicesEnabled: Type.Optional(Type.Boolean()),
    directGrantsOnly: Type.Optional(Type.Boolean({ deprecated: true })),
    publicClient: Type.Optional(Type.Boolean()),
    frontchannelLogout: Type.Optional(Type.Boolean()),
    protocol: Type.Optional(Type.String()),
    attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    authenticationFlowBindingOverrides: Type.Optional(Type.Record(Type.String(), Type.String())),
    fullScopeAllowed: Type.Optional(Type.Boolean()),
    nodeReRegistrationTimeout: Type.Optional(Type.Integer()),
    registeredNodes: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    protocolMappers: Type.Optional(Type.Array(ProtocolMapperRepresentationSchema)),
    clientTemplate: Type.Optional(Type.String({ deprecated: true })),
    useTemplateConfig: Type.Optional(Type.Boolean({ deprecated: true })),
    useTemplateScope: Type.Optional(Type.Boolean({ deprecated: true })),
    useTemplateMappers: Type.Optional(Type.Boolean({ deprecated: true })),
    defaultClientScopes: Type.Optional(Type.Array(Type.String())),
    optionalClientScopes: Type.Optional(Type.Array(Type.String())),
    authorizationSettings: Type.Optional(ResourceServerRepresentationSchema),
    access: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    origin: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    claims: Type.Optional(ClaimRepresentationSchema),
  },
  { ref: 'OAuthClientRepresentation', deprecated: true },
)

export type OAuthClientRepresentation = Static<typeof OAuthClientRepresentationSchema>

export const OrganizationDomainRepresentationSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    verified: Type.Optional(Type.Boolean()),
    identityProviderAlias: Type.Optional(Type.String()),
    autoRedirect: Type.Optional(Type.Boolean()),
  },
  { ref: 'OrganizationDomainRepresentation' },
)

export type OrganizationDomainRepresentation = Static<typeof OrganizationDomainRepresentationSchema>

export const StatusSchema = Type.Union([Type.Literal('PENDING'), Type.Literal('EXPIRED')], {
  ref: 'Status',
})

export type Status = Static<typeof StatusSchema>

export const OrganizationInvitationRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    organizationId: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    sentDate: Type.Optional(Type.Integer()),
    expiresAt: Type.Optional(Type.Integer()),
    status: Type.Optional(StatusSchema),
    inviteLink: Type.Optional(Type.String({ deprecated: true })),
  },
  { ref: 'OrganizationInvitationRepresentation' },
)

export type OrganizationInvitationRepresentation = Static<
  typeof OrganizationInvitationRepresentationSchema
>

export const OrganizationRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    alias: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.String()),
    redirectUrl: Type.Optional(Type.String()),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    domains: Type.Optional(
      Type.Array(OrganizationDomainRepresentationSchema, { uniqueItems: true }),
    ),
    members: Type.Optional(Type.Array(MemberRepresentationSchema)),
    identityProviders: Type.Optional(Type.Array(IdentityProviderRepresentationSchema)),
    groups: Type.Optional(Type.Array(GroupRepresentationSchema)),
  },
  { ref: 'OrganizationRepresentation' },
)

export type OrganizationRepresentation = Static<typeof OrganizationRepresentationSchema>

export const PolicyEvaluationRequestSchema = Type.Object(
  {
    context: Type.Optional(Type.Record(Type.String(), Type.Record(Type.String(), Type.String()))),
    resources: Type.Optional(Type.Array(ResourceRepresentationSchema)),
    resourceType: Type.Optional(Type.String()),
    clientId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    roleIds: Type.Optional(Type.Array(Type.String())),
    entitlements: Type.Optional(Type.Boolean()),
  },
  { ref: 'PolicyEvaluationRequest' },
)

export type PolicyEvaluationRequest = Static<typeof PolicyEvaluationRequestSchema>

export const PolicyEvaluationResponseSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(EvaluationResultRepresentationSchema)),
    entitlements: Type.Optional(Type.Boolean()),
    status: Type.Optional(DecisionEffectSchema),
    rpt: Type.Optional(AccessTokenSchema),
  },
  { ref: 'PolicyEvaluationResponse' },
)

export type PolicyEvaluationResponse = Static<typeof PolicyEvaluationResponseSchema>

export const PolicyProviderRepresentationSchema = Type.Object(
  {
    type: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    group: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
  },
  { ref: 'PolicyProviderRepresentation' },
)

export type PolicyProviderRepresentation = Static<typeof PolicyProviderRepresentationSchema>

export const ProtocolMapperEvaluationRepresentationSchema = Type.Object(
  {
    mapperId: Type.Optional(Type.String()),
    mapperName: Type.Optional(Type.String()),
    containerId: Type.Optional(Type.String()),
    containerName: Type.Optional(Type.String()),
    containerType: Type.Optional(Type.String()),
    protocolMapper: Type.Optional(Type.String()),
  },
  { ref: 'ProtocolMapperEvaluationRepresentation' },
)

export type ProtocolMapperEvaluationRepresentation = Static<
  typeof ProtocolMapperEvaluationRepresentationSchema
>

export const PublishedRealmRepresentationSchema = Type.Object(
  {
    realm: Type.Optional(Type.String()),
    public_key: Type.Optional(Type.String()),
    'token-service': Type.Optional(Type.String()),
    'account-service': Type.Optional(Type.String()),
    'tokens-not-before': Type.Optional(Type.Integer()),
  },
  { ref: 'PublishedRealmRepresentation' },
)

export type PublishedRealmRepresentation = Static<typeof PublishedRealmRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = Type.Object(
  {
    eventsEnabled: Type.Optional(Type.Boolean()),
    eventsExpiration: Type.Optional(Type.Integer()),
    eventsListeners: Type.Optional(Type.Array(Type.String())),
    enabledEventTypes: Type.Optional(Type.Array(Type.String())),
    adminEventsEnabled: Type.Optional(Type.Boolean()),
    adminEventsDetailsEnabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'RealmEventsConfigRepresentation' },
)

export type RealmEventsConfigRepresentation = Static<typeof RealmEventsConfigRepresentationSchema>

export const RolesRepresentationSchema = Type.Object(
  {
    realm: Type.Optional(Type.Array(RoleRepresentationSchema)),
    client: Type.Optional(Type.Record(Type.String(), Type.Array(RoleRepresentationSchema))),
    application: Type.Optional(
      Type.Record(Type.String(), Type.Array(RoleRepresentationSchema), { deprecated: true }),
    ),
  },
  { ref: 'RolesRepresentation' },
)

export type RolesRepresentation = Static<typeof RolesRepresentationSchema>

export const UserRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    emailVerified: Type.Optional(Type.Boolean()),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    userProfileMetadata: Type.Optional(UserProfileMetadataSchema),
    enabled: Type.Optional(Type.Boolean()),
    self: Type.Optional(Type.String()),
    origin: Type.Optional(Type.String()),
    createdTimestamp: Type.Optional(Type.Integer()),
    totp: Type.Optional(Type.Boolean()),
    federationLink: Type.Optional(Type.String()),
    serviceAccountClientId: Type.Optional(Type.String()),
    credentials: Type.Optional(Type.Array(CredentialRepresentationSchema)),
    disableableCredentialTypes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    requiredActions: Type.Optional(Type.Array(Type.String())),
    federatedIdentities: Type.Optional(Type.Array(FederatedIdentityRepresentationSchema)),
    realmRoles: Type.Optional(Type.Array(Type.String())),
    clientRoles: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    clientConsents: Type.Optional(Type.Array(UserConsentRepresentationSchema)),
    notBefore: Type.Optional(Type.Integer()),
    verifiableCredentials: Type.Optional(Type.Array(UserVerifiableCredentialRepresentationSchema)),
    issuedVerifiableCredentials: Type.Optional(
      Type.Array(IssuedVerifiableCredentialRepresentationSchema),
    ),
    applicationRoles: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), { deprecated: true }),
    ),
    socialLinks: Type.Optional(Type.Array(SocialLinkRepresentationSchema, { deprecated: true })),
    groups: Type.Optional(Type.Array(Type.String())),
    access: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
  },
  { ref: 'UserRepresentation' },
)

export type UserRepresentation = Static<typeof UserRepresentationSchema>

export const ScopeMappingRepresentationSchema = Type.Object(
  {
    self: Type.Optional(Type.String()),
    client: Type.Optional(Type.String()),
    clientTemplate: Type.Optional(Type.String({ deprecated: true })),
    clientScope: Type.Optional(Type.String()),
    roles: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
  },
  { ref: 'ScopeMappingRepresentation' },
)

export type ScopeMappingRepresentation = Static<typeof ScopeMappingRepresentationSchema>

export const UserFederationProviderRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    providerName: Type.Optional(Type.String()),
    config: Type.Optional(Type.Record(Type.String(), Type.String())),
    priority: Type.Optional(Type.Integer()),
    fullSyncPeriod: Type.Optional(Type.Integer()),
    changedSyncPeriod: Type.Optional(Type.Integer()),
    lastSync: Type.Optional(Type.Integer()),
  },
  { ref: 'UserFederationProviderRepresentation' },
)

export type UserFederationProviderRepresentation = Static<
  typeof UserFederationProviderRepresentationSchema
>

export const UserFederationMapperRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    federationProviderDisplayName: Type.Optional(Type.String()),
    federationMapperType: Type.Optional(Type.String()),
    config: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'UserFederationMapperRepresentation' },
)

export type UserFederationMapperRepresentation = Static<
  typeof UserFederationMapperRepresentationSchema
>

export const RequiredActionProviderRepresentationSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    providerId: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    defaultAction: Type.Optional(Type.Boolean()),
    priority: Type.Optional(Type.Integer()),
    config: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'RequiredActionProviderRepresentation' },
)

export type RequiredActionProviderRepresentation = Static<
  typeof RequiredActionProviderRepresentationSchema
>

export const RealmRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    realm: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    displayNameHtml: Type.Optional(Type.String()),
    notBefore: Type.Optional(Type.Integer()),
    defaultSignatureAlgorithm: Type.Optional(Type.String()),
    revokeRefreshToken: Type.Optional(Type.Boolean()),
    refreshTokenMaxReuse: Type.Optional(Type.Integer()),
    accessTokenLifespan: Type.Optional(Type.Integer()),
    accessTokenLifespanForImplicitFlow: Type.Optional(Type.Integer()),
    ssoSessionIdleTimeout: Type.Optional(Type.Integer()),
    ssoSessionMaxLifespan: Type.Optional(Type.Integer()),
    ssoSessionIdleTimeoutRememberMe: Type.Optional(Type.Integer()),
    ssoSessionMaxLifespanRememberMe: Type.Optional(Type.Integer()),
    offlineSessionIdleTimeout: Type.Optional(Type.Integer()),
    offlineSessionMaxLifespanEnabled: Type.Optional(Type.Boolean()),
    offlineSessionMaxLifespan: Type.Optional(Type.Integer()),
    clientSessionIdleTimeout: Type.Optional(Type.Integer()),
    clientSessionMaxLifespan: Type.Optional(Type.Integer()),
    clientOfflineSessionIdleTimeout: Type.Optional(Type.Integer()),
    clientOfflineSessionMaxLifespan: Type.Optional(Type.Integer()),
    accessCodeLifespan: Type.Optional(Type.Integer()),
    accessCodeLifespanUserAction: Type.Optional(Type.Integer()),
    accessCodeLifespanLogin: Type.Optional(Type.Integer()),
    actionTokenGeneratedByAdminLifespan: Type.Optional(Type.Integer()),
    actionTokenGeneratedByUserLifespan: Type.Optional(Type.Integer()),
    oauth2DeviceCodeLifespan: Type.Optional(Type.Integer()),
    oauth2DevicePollingInterval: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
    sslRequired: Type.Optional(Type.String()),
    passwordCredentialGrantAllowed: Type.Optional(Type.Boolean({ deprecated: true })),
    registrationAllowed: Type.Optional(Type.Boolean()),
    registrationEmailAsUsername: Type.Optional(Type.Boolean()),
    rememberMe: Type.Optional(Type.Boolean()),
    verifyEmail: Type.Optional(Type.Boolean()),
    loginWithEmailAllowed: Type.Optional(Type.Boolean()),
    duplicateEmailsAllowed: Type.Optional(Type.Boolean()),
    resetPasswordAllowed: Type.Optional(Type.Boolean()),
    editUsernameAllowed: Type.Optional(Type.Boolean()),
    userCacheEnabled: Type.Optional(Type.Boolean({ deprecated: true })),
    realmCacheEnabled: Type.Optional(Type.Boolean({ deprecated: true })),
    bruteForceProtected: Type.Optional(Type.Boolean()),
    permanentLockout: Type.Optional(Type.Boolean()),
    maxTemporaryLockouts: Type.Optional(Type.Integer()),
    bruteForceStrategy: Type.Optional(BruteForceStrategySchema),
    maxFailureWaitSeconds: Type.Optional(Type.Integer()),
    minimumQuickLoginWaitSeconds: Type.Optional(Type.Integer()),
    waitIncrementSeconds: Type.Optional(Type.Integer()),
    quickLoginCheckMilliSeconds: Type.Optional(Type.Integer()),
    maxDeltaTimeSeconds: Type.Optional(Type.Integer()),
    failureFactor: Type.Optional(Type.Integer()),
    maxSecondaryAuthFailures: Type.Optional(Type.Integer()),
    privateKey: Type.Optional(Type.String({ deprecated: true })),
    publicKey: Type.Optional(Type.String({ deprecated: true })),
    certificate: Type.Optional(Type.String({ deprecated: true })),
    codeSecret: Type.Optional(Type.String({ deprecated: true })),
    roles: Type.Optional(RolesRepresentationSchema),
    groups: Type.Optional(Type.Array(GroupRepresentationSchema)),
    defaultRoles: Type.Optional(Type.Array(Type.String(), { deprecated: true })),
    defaultRole: Type.Optional(RoleRepresentationSchema),
    adminPermissionsClient: Type.Optional(ClientRepresentationSchema),
    defaultGroups: Type.Optional(Type.Array(Type.String())),
    requiredCredentials: Type.Optional(
      Type.Array(Type.String(), { uniqueItems: true, deprecated: true }),
    ),
    passwordPolicy: Type.Optional(Type.String()),
    otpPolicyType: Type.Optional(Type.String()),
    otpPolicyAlgorithm: Type.Optional(Type.String()),
    otpPolicyInitialCounter: Type.Optional(Type.Integer()),
    otpPolicyDigits: Type.Optional(Type.Integer()),
    otpPolicyLookAheadWindow: Type.Optional(Type.Integer()),
    otpPolicyPeriod: Type.Optional(Type.Integer()),
    otpPolicyCodeReusable: Type.Optional(Type.Boolean()),
    otpSupportedApplications: Type.Optional(Type.Array(Type.String())),
    localizationTexts: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), Type.String())),
    ),
    webAuthnPolicyRpEntityName: Type.Optional(Type.String()),
    webAuthnPolicySignatureAlgorithms: Type.Optional(Type.Array(Type.String())),
    webAuthnPolicyRpId: Type.Optional(Type.String()),
    webAuthnPolicyAttestationConveyancePreference: Type.Optional(Type.String()),
    webAuthnPolicyAuthenticatorAttachment: Type.Optional(Type.String()),
    webAuthnPolicyRequireResidentKey: Type.Optional(Type.String()),
    webAuthnPolicyResidentKey: Type.Optional(Type.String()),
    webAuthnPolicyUserVerificationRequirement: Type.Optional(Type.String()),
    webAuthnPolicyCreateTimeout: Type.Optional(Type.Integer()),
    webAuthnPolicyAvoidSameAuthenticatorRegister: Type.Optional(Type.Boolean()),
    webAuthnPolicyAcceptableAaguids: Type.Optional(Type.Array(Type.String())),
    webAuthnPolicyExtraOrigins: Type.Optional(Type.Array(Type.String())),
    webAuthnPolicyPasswordlessRpEntityName: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessSignatureAlgorithms: Type.Optional(Type.Array(Type.String())),
    webAuthnPolicyPasswordlessRpId: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessAttestationConveyancePreference: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessAuthenticatorAttachment: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessRequireResidentKey: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessResidentKey: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessUserVerificationRequirement: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessCreateTimeout: Type.Optional(Type.Integer()),
    webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: Type.Optional(Type.Boolean()),
    webAuthnPolicyPasswordlessAcceptableAaguids: Type.Optional(Type.Array(Type.String())),
    webAuthnPolicyPasswordlessExtraOrigins: Type.Optional(Type.Array(Type.String())),
    webAuthnPolicyPasswordlessPasskeysEnabled: Type.Optional(Type.Boolean()),
    webAuthnPolicyPasswordlessMediation: Type.Optional(Type.String()),
    clientProfiles: Type.Optional(ClientProfilesRepresentationSchema),
    clientPolicies: Type.Optional(ClientPoliciesRepresentationSchema),
    users: Type.Optional(Type.Array(UserRepresentationSchema)),
    federatedUsers: Type.Optional(Type.Array(UserRepresentationSchema)),
    scopeMappings: Type.Optional(Type.Array(ScopeMappingRepresentationSchema)),
    clientScopeMappings: Type.Optional(
      Type.Record(Type.String(), Type.Array(ScopeMappingRepresentationSchema)),
    ),
    clients: Type.Optional(Type.Array(ClientRepresentationSchema)),
    clientScopes: Type.Optional(Type.Array(ClientScopeRepresentationSchema)),
    defaultDefaultClientScopes: Type.Optional(Type.Array(Type.String())),
    defaultOptionalClientScopes: Type.Optional(Type.Array(Type.String())),
    browserSecurityHeaders: Type.Optional(Type.Record(Type.String(), Type.String())),
    smtpServer: Type.Optional(Type.Record(Type.String(), Type.String())),
    userFederationProviders: Type.Optional(Type.Array(UserFederationProviderRepresentationSchema)),
    userFederationMappers: Type.Optional(Type.Array(UserFederationMapperRepresentationSchema)),
    loginTheme: Type.Optional(Type.String()),
    accountTheme: Type.Optional(Type.String()),
    adminTheme: Type.Optional(Type.String()),
    emailTheme: Type.Optional(Type.String()),
    eventsEnabled: Type.Optional(Type.Boolean()),
    eventsExpiration: Type.Optional(Type.Integer()),
    eventsListeners: Type.Optional(Type.Array(Type.String())),
    enabledEventTypes: Type.Optional(Type.Array(Type.String())),
    adminEventsEnabled: Type.Optional(Type.Boolean()),
    adminEventsDetailsEnabled: Type.Optional(Type.Boolean()),
    identityProviders: Type.Optional(Type.Array(IdentityProviderRepresentationSchema)),
    identityProviderMappers: Type.Optional(Type.Array(IdentityProviderMapperRepresentationSchema)),
    protocolMappers: Type.Optional(Type.Array(ProtocolMapperRepresentationSchema)),
    components: Type.Optional(MultivaluedHashMapStringComponentExportRepresentationSchema),
    internationalizationEnabled: Type.Optional(Type.Boolean()),
    supportedLocales: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    defaultLocale: Type.Optional(Type.String()),
    authenticationFlows: Type.Optional(Type.Array(AuthenticationFlowRepresentationSchema)),
    authenticatorConfig: Type.Optional(Type.Array(AuthenticatorConfigRepresentationSchema)),
    requiredActions: Type.Optional(Type.Array(RequiredActionProviderRepresentationSchema)),
    browserFlow: Type.Optional(Type.String()),
    registrationFlow: Type.Optional(Type.String()),
    directGrantFlow: Type.Optional(Type.String()),
    resetCredentialsFlow: Type.Optional(Type.String()),
    clientAuthenticationFlow: Type.Optional(Type.String()),
    dockerAuthenticationFlow: Type.Optional(Type.String()),
    firstBrokerLoginFlow: Type.Optional(Type.String()),
    attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    keycloakVersion: Type.Optional(Type.String()),
    userManagedAccessAllowed: Type.Optional(Type.Boolean()),
    organizationsEnabled: Type.Optional(Type.Boolean()),
    organizations: Type.Optional(Type.Array(OrganizationRepresentationSchema)),
    verifiableCredentialsEnabled: Type.Optional(Type.Boolean()),
    adminPermissionsEnabled: Type.Optional(Type.Boolean()),
    social: Type.Optional(Type.Boolean({ deprecated: true })),
    updateProfileOnInitialSocialLogin: Type.Optional(Type.Boolean({ deprecated: true })),
    socialProviders: Type.Optional(Type.Record(Type.String(), Type.String(), { deprecated: true })),
    applicationScopeMappings: Type.Optional(
      Type.Record(Type.String(), Type.Array(ScopeMappingRepresentationSchema), {
        deprecated: true,
      }),
    ),
    applications: Type.Optional(Type.Array(ApplicationRepresentationSchema, { deprecated: true })),
    oauthClients: Type.Optional(Type.Array(OAuthClientRepresentationSchema, { deprecated: true })),
    clientTemplates: Type.Optional(
      Type.Array(ClientTemplateRepresentationSchema, { deprecated: true }),
    ),
    scimApiEnabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'RealmRepresentation' },
)

export type RealmRepresentation = Static<typeof RealmRepresentationSchema>

export const RequiredActionConfigInfoRepresentationSchema = Type.Object(
  { properties: Type.Optional(Type.Array(ConfigPropertyRepresentationSchema)) },
  { ref: 'RequiredActionConfigInfoRepresentation' },
)

export type RequiredActionConfigInfoRepresentation = Static<
  typeof RequiredActionConfigInfoRepresentationSchema
>

export const RequiredActionConfigRepresentationSchema = Type.Object(
  { config: Type.Optional(Type.Record(Type.String(), Type.String())) },
  { ref: 'RequiredActionConfigRepresentation' },
)

export type RequiredActionConfigRepresentation = Static<
  typeof RequiredActionConfigRepresentationSchema
>

export const SamlExampleResponseSchema = Type.Object(
  { samlResponse: Type.Optional(Type.String()) },
  { ref: 'SamlExampleResponse' },
)

export type SamlExampleResponse = Static<typeof SamlExampleResponseSchema>

export const StepExecutionStatusSchema = Type.Union(
  [Type.Literal('COMPLETED'), Type.Literal('PENDING')],
  { ref: 'StepExecutionStatus' },
)

export type StepExecutionStatus = Static<typeof StepExecutionStatusSchema>

export const UPAttributeRequiredSchema = Type.Object(
  {
    roles: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    scopes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
  },
  { ref: 'UPAttributeRequired' },
)

export type UPAttributeRequired = Static<typeof UPAttributeRequiredSchema>

export const UPAttributePermissionsSchema = Type.Object(
  {
    view: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    edit: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
  },
  { ref: 'UPAttributePermissions' },
)

export type UPAttributePermissions = Static<typeof UPAttributePermissionsSchema>

export const UPAttributeSelectorSchema = Type.Object(
  { scopes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })) },
  { ref: 'UPAttributeSelector' },
)

export type UPAttributeSelector = Static<typeof UPAttributeSelectorSchema>

export const UPAttributeSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    validations: Type.Optional(Type.Record(Type.String(), Type.Record(Type.String(), Type.Any()))),
    annotations: Type.Optional(Type.Record(Type.String(), Type.Any())),
    required: Type.Optional(UPAttributeRequiredSchema),
    permissions: Type.Optional(UPAttributePermissionsSchema),
    selector: Type.Optional(UPAttributeSelectorSchema),
    group: Type.Optional(Type.String()),
    multivalued: Type.Optional(Type.Boolean()),
    defaultValue: Type.Optional(Type.String()),
  },
  { ref: 'UPAttribute' },
)

export type UPAttribute = Static<typeof UPAttributeSchema>

export const UPGroupSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    displayHeader: Type.Optional(Type.String()),
    displayDescription: Type.Optional(Type.String()),
    annotations: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'UPGroup' },
)

export type UPGroup = Static<typeof UPGroupSchema>

export const UnmanagedAttributePolicySchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('ADMIN_VIEW'), Type.Literal('ADMIN_EDIT')],
  { ref: 'UnmanagedAttributePolicy' },
)

export type UnmanagedAttributePolicy = Static<typeof UnmanagedAttributePolicySchema>

export const UPConfigSchema = Type.Object(
  {
    attributes: Type.Optional(Type.Array(UPAttributeSchema)),
    groups: Type.Optional(Type.Array(UPGroupSchema)),
    unmanagedAttributePolicy: Type.Optional(UnmanagedAttributePolicySchema),
  },
  { ref: 'UPConfig' },
)

export type UPConfig = Static<typeof UPConfigSchema>

export const UserSessionRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
    start: Type.Optional(Type.Integer()),
    lastAccess: Type.Optional(Type.Integer()),
    rememberMe: Type.Optional(Type.Boolean()),
    clients: Type.Optional(Type.Record(Type.String(), Type.String())),
    transientUser: Type.Optional(Type.Boolean()),
  },
  { ref: 'UserSessionRepresentation' },
)

export type UserSessionRepresentation = Static<typeof UserSessionRepresentationSchema>

export const VerifiableCredentialOfferActionConfigSchema = Type.Object(
  {
    credentialConfigurationId: Type.Optional(Type.String()),
    clientId: Type.Optional(Type.String()),
    preAuthorized: Type.Optional(Type.Boolean()),
  },
  { ref: 'VerifiableCredentialOfferActionConfig' },
)

export type VerifiableCredentialOfferActionConfig = Static<
  typeof VerifiableCredentialOfferActionConfigSchema
>

export const WorkflowConcurrencyRepresentationSchema = Type.Object(
  {
    'cancel-in-progress': Type.Optional(Type.String()),
    'restart-in-progress': Type.Optional(Type.String()),
  },
  { ref: 'WorkflowConcurrencyRepresentation' },
)

export type WorkflowConcurrencyRepresentation = Static<
  typeof WorkflowConcurrencyRepresentationSchema
>

export const WorkflowScheduleRepresentationSchema = Type.Object(
  { after: Type.Optional(Type.String()), 'batch-size': Type.Optional(Type.Integer()) },
  { ref: 'WorkflowScheduleRepresentation' },
)

export type WorkflowScheduleRepresentation = Static<typeof WorkflowScheduleRepresentationSchema>

export const WorkflowStepRepresentationSchema = Type.Object(
  {
    uses: Type.Optional(Type.String()),
    after: Type.Optional(Type.String()),
    'scheduled-at': Type.Optional(Type.Integer()),
    status: Type.Optional(StepExecutionStatusSchema),
    id: Type.Optional(Type.String()),
    config: Type.Optional(MultivaluedHashMapStringStringSchema),
  },
  { ref: 'WorkflowStepRepresentation' },
)

export type WorkflowStepRepresentation = Static<typeof WorkflowStepRepresentationSchema>

export const WorkflowStateRepresentationSchema = Type.Object(
  { errors: Type.Optional(Type.Array(Type.String())) },
  { ref: 'WorkflowStateRepresentation' },
)

export type WorkflowStateRepresentation = Static<typeof WorkflowStateRepresentationSchema>

export const WorkflowRepresentationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    on: Type.Optional(Type.String()),
    schedule: Type.Optional(WorkflowScheduleRepresentationSchema),
    concurrency: Type.Optional(WorkflowConcurrencyRepresentationSchema),
    if: Type.Optional(Type.String()),
    steps: Type.Optional(Type.Array(WorkflowStepRepresentationSchema)),
    state: Type.Optional(WorkflowStateRepresentationSchema),
    with: Type.Optional(MultivaluedHashMapStringStringSchema),
    cancelInProgress: Type.Optional(Type.String()),
    restartInProgress: Type.Optional(Type.String()),
  },
  { ref: 'WorkflowRepresentation' },
)

export type WorkflowRepresentation = Static<typeof WorkflowRepresentationSchema>
