import { Type, type Static } from 'typebox'

export const AddressClaimSetSchema = Type.Object(
  {
    country: Type.Optional(Type.String()),
    formatted: Type.Optional(Type.String()),
    locality: Type.Optional(Type.String()),
    postal_code: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
    street_address: Type.Optional(Type.String()),
  },
  { ref: 'AddressClaimSet' },
)

export type AddressClaimSet = Static<typeof AddressClaimSetSchema>

export const PermissionSchema = Type.Object(
  {
    claims: Type.Optional(Type.Any()),
    rsid: Type.Optional(Type.String()),
    rsname: Type.Optional(Type.String()),
    scopes: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const AccessTokenAuthorizationSchema = Type.Object(
  { permissions: Type.Optional(Type.Array(PermissionSchema)) },
  { ref: 'AccessToken-Authorization' },
)

export type AccessTokenAuthorization = Static<typeof AccessTokenAuthorizationSchema>

export const AccessTokenCertConfSchema = Type.Object(
  { 'x5t#S256': Type.Optional(Type.String()) },
  { ref: 'AccessToken-CertConf' },
)

export type AccessTokenCertConf = Static<typeof AccessTokenCertConfSchema>

export const AccessTokenAccessSchema = Type.Object(
  { roles: Type.Optional(Type.Array(Type.String())), verify_caller: Type.Optional(Type.Boolean()) },
  { ref: 'AccessToken-Access' },
)

export type AccessTokenAccess = Static<typeof AccessTokenAccessSchema>

export const AccessTokenSchema = Type.Object(
  {
    acr: Type.Optional(Type.String()),
    address: Type.Optional(AddressClaimSetSchema),
    'allowed-origins': Type.Optional(Type.Array(Type.String())),
    at_hash: Type.Optional(Type.String()),
    auth_time: Type.Optional(Type.Integer()),
    authorization: Type.Optional(AccessTokenAuthorizationSchema),
    azp: Type.Optional(Type.String()),
    birthdate: Type.Optional(Type.String()),
    c_hash: Type.Optional(Type.String()),
    category: Type.Optional(
      Type.Union([
        Type.Literal('INTERNAL'),
        Type.Literal('ACCESS'),
        Type.Literal('ID'),
        Type.Literal('ADMIN'),
        Type.Literal('USERINFO'),
      ]),
    ),
    claims_locales: Type.Optional(Type.String()),
    cnf: Type.Optional(AccessTokenCertConfSchema),
    email: Type.Optional(Type.String()),
    email_verified: Type.Optional(Type.Boolean()),
    exp: Type.Optional(Type.Integer()),
    family_name: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String()),
    given_name: Type.Optional(Type.String()),
    iat: Type.Optional(Type.Integer()),
    iss: Type.Optional(Type.String()),
    jti: Type.Optional(Type.String()),
    locale: Type.Optional(Type.String()),
    middle_name: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    nbf: Type.Optional(Type.Integer()),
    nickname: Type.Optional(Type.String()),
    nonce: Type.Optional(Type.String()),
    otherClaims: Type.Optional(Type.Any()),
    phone_number: Type.Optional(Type.String()),
    phone_number_verified: Type.Optional(Type.Boolean()),
    picture: Type.Optional(Type.String()),
    preferred_username: Type.Optional(Type.String()),
    profile: Type.Optional(Type.String()),
    realm_access: Type.Optional(AccessTokenAccessSchema),
    s_hash: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    session_state: Type.Optional(Type.String()),
    sub: Type.Optional(Type.String()),
    'trusted-certs': Type.Optional(Type.Array(Type.String())),
    typ: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.Integer()),
    website: Type.Optional(Type.String()),
    zoneinfo: Type.Optional(Type.String()),
  },
  { ref: 'AccessToken' },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
    realmId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
  },
  { ref: 'AuthDetailsRepresentation' },
)

export type AuthDetailsRepresentation = Static<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = Type.Object(
  {
    authDetails: Type.Optional(AuthDetailsRepresentationSchema),
    error: Type.Optional(Type.String()),
    operationType: Type.Optional(Type.String()),
    realmId: Type.Optional(Type.String()),
    representation: Type.Optional(Type.String()),
    resourcePath: Type.Optional(Type.String()),
    resourceType: Type.Optional(Type.String()),
    time: Type.Optional(Type.Integer()),
  },
  { ref: 'AdminEventRepresentation' },
)

export type AdminEventRepresentation = Static<typeof AdminEventRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = Type.Object(
  {
    authenticator: Type.Optional(Type.String()),
    authenticatorConfig: Type.Optional(Type.String()),
    authenticatorFlow: Type.Optional(Type.Boolean()),
    autheticatorFlow: Type.Optional(Type.Boolean()),
    flowAlias: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    requirement: Type.Optional(Type.String()),
    userSetupAllowed: Type.Optional(Type.Boolean()),
  },
  { ref: 'AuthenticationExecutionExportRepresentation' },
)

export type AuthenticationExecutionExportRepresentation = Static<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    authenticationConfig: Type.Optional(Type.String()),
    authenticationFlow: Type.Optional(Type.Boolean()),
    configurable: Type.Optional(Type.Boolean()),
    displayName: Type.Optional(Type.String()),
    flowId: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    level: Type.Optional(Type.Integer()),
    providerId: Type.Optional(Type.String()),
    requirement: Type.Optional(Type.String()),
    requirementChoices: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'AuthenticationExecutionInfoRepresentation' },
)

export type AuthenticationExecutionInfoRepresentation = Static<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = Type.Object(
  {
    authenticator: Type.Optional(Type.String()),
    authenticatorConfig: Type.Optional(Type.String()),
    authenticatorFlow: Type.Optional(Type.Boolean()),
    autheticatorFlow: Type.Optional(Type.Boolean()),
    flowId: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    parentFlow: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    requirement: Type.Optional(Type.String()),
  },
  { ref: 'AuthenticationExecutionRepresentation' },
)

export type AuthenticationExecutionRepresentation = Static<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    authenticationExecutions: Type.Optional(
      Type.Array(AuthenticationExecutionExportRepresentationSchema),
    ),
    builtIn: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    providerId: Type.Optional(Type.String()),
    topLevel: Type.Optional(Type.Boolean()),
  },
  { ref: 'AuthenticationFlowRepresentation' },
)

export type AuthenticationFlowRepresentation = Static<typeof AuthenticationFlowRepresentationSchema>

export const ConfigPropertyRepresentationSchema = Type.Object(
  {
    defaultValue: Type.Optional(Type.Object({})),
    helpText: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    options: Type.Optional(Type.Array(Type.String())),
    secret: Type.Optional(Type.Boolean()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'ConfigPropertyRepresentation' },
)

export type ConfigPropertyRepresentation = Static<typeof ConfigPropertyRepresentationSchema>

export const AuthenticatorConfigInfoRepresentationSchema = Type.Object(
  {
    helpText: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    properties: Type.Optional(Type.Array(ConfigPropertyRepresentationSchema)),
    providerId: Type.Optional(Type.String()),
  },
  { ref: 'AuthenticatorConfigInfoRepresentation' },
)

export type AuthenticatorConfigInfoRepresentation = Static<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    config: Type.Optional(Type.Any()),
    id: Type.Optional(Type.String()),
  },
  { ref: 'AuthenticatorConfigRepresentation' },
)

export type AuthenticatorConfigRepresentation = Static<
  typeof AuthenticatorConfigRepresentationSchema
>

export const CertificateRepresentationSchema = Type.Object(
  {
    certificate: Type.Optional(Type.String()),
    kid: Type.Optional(Type.String()),
    privateKey: Type.Optional(Type.String()),
    publicKey: Type.Optional(Type.String()),
  },
  { ref: 'CertificateRepresentation' },
)

export type CertificateRepresentation = Static<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = Type.Object(
  { count: Type.Optional(Type.Integer()), expiration: Type.Optional(Type.Integer()) },
  { ref: 'ClientInitialAccessCreatePresentation' },
)

export type ClientInitialAccessCreatePresentation = Static<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    expiration: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    remainingCount: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.Integer()),
    token: Type.Optional(Type.String()),
  },
  { ref: 'ClientInitialAccessPresentation' },
)

export type ClientInitialAccessPresentation = Static<typeof ClientInitialAccessPresentationSchema>

export const RoleRepresentationCompositesSchema = Type.Object(
  { client: Type.Optional(Type.Any()), realm: Type.Optional(Type.Array(Type.String())) },
  { ref: 'RoleRepresentation-Composites' },
)

export type RoleRepresentationComposites = Static<typeof RoleRepresentationCompositesSchema>

export const RoleRepresentationSchema = Type.Object(
  {
    attributes: Type.Optional(Type.Any()),
    clientRole: Type.Optional(Type.Boolean()),
    composite: Type.Optional(Type.Boolean()),
    composites: Type.Optional(RoleRepresentationCompositesSchema),
    containerId: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'RoleRepresentation' },
)

export type RoleRepresentation = Static<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = Type.Object(
  {
    client: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    mappings: Type.Optional(Type.Array(RoleRepresentationSchema)),
  },
  { ref: 'ClientMappingsRepresentation' },
)

export type ClientMappingsRepresentation = Static<typeof ClientMappingsRepresentationSchema>

export const PolicyRepresentationSchema = Type.Cyclic(
  {
    ScopeRepresentationSchema: Type.Object({
      displayName: Type.Optional(Type.String()),
      iconUri: Type.Optional(Type.String()),
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.Ref('PolicyRepresentationSchema'))),
      resources: Type.Optional(Type.Array(Type.Ref('ResourceRepresentationSchema'))),
    }),
    ResourceRepresentationSchema: Type.Object({
      attributes: Type.Optional(Type.Any()),
      displayName: Type.Optional(Type.String()),
      icon_uri: Type.Optional(Type.String()),
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      ownerManagedAccess: Type.Optional(Type.Boolean()),
      scopes: Type.Optional(Type.Array(Type.Ref('ScopeRepresentationSchema'))),
      type: Type.Optional(Type.String()),
      uris: Type.Optional(Type.Array(Type.String())),
    }),
    PolicyRepresentationSchema: Type.Object({
      config: Type.Optional(Type.Any()),
      decisionStrategy: Type.Optional(
        Type.Union([
          Type.Literal('AFFIRMATIVE'),
          Type.Literal('UNANIMOUS'),
          Type.Literal('CONSENSUS'),
        ]),
      ),
      description: Type.Optional(Type.String()),
      id: Type.Optional(Type.String()),
      logic: Type.Optional(Type.Union([Type.Literal('POSITIVE'), Type.Literal('NEGATIVE')])),
      name: Type.Optional(Type.String()),
      owner: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.String())),
      resources: Type.Optional(Type.Array(Type.String())),
      resourcesData: Type.Optional(Type.Array(Type.Ref('ResourceRepresentationSchema'))),
      scopes: Type.Optional(Type.Array(Type.String())),
      scopesData: Type.Optional(Type.Array(Type.Ref('ScopeRepresentationSchema'))),
      type: Type.Optional(Type.String()),
    }),
  },
  'PolicyRepresentationSchema',
  { ref: 'PolicyRepresentation' },
)

export type PolicyRepresentation = Static<typeof PolicyRepresentationSchema>

export const ResourceRepresentationSchema = Type.Cyclic(
  {
    ScopeRepresentationSchema: Type.Object({
      displayName: Type.Optional(Type.String()),
      iconUri: Type.Optional(Type.String()),
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.Ref('PolicyRepresentationSchema'))),
      resources: Type.Optional(Type.Array(Type.Ref('ResourceRepresentationSchema'))),
    }),
    PolicyRepresentationSchema: Type.Object({
      config: Type.Optional(Type.Any()),
      decisionStrategy: Type.Optional(
        Type.Union([
          Type.Literal('AFFIRMATIVE'),
          Type.Literal('UNANIMOUS'),
          Type.Literal('CONSENSUS'),
        ]),
      ),
      description: Type.Optional(Type.String()),
      id: Type.Optional(Type.String()),
      logic: Type.Optional(Type.Union([Type.Literal('POSITIVE'), Type.Literal('NEGATIVE')])),
      name: Type.Optional(Type.String()),
      owner: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.String())),
      resources: Type.Optional(Type.Array(Type.String())),
      resourcesData: Type.Optional(Type.Array(Type.Ref('ResourceRepresentationSchema'))),
      scopes: Type.Optional(Type.Array(Type.String())),
      scopesData: Type.Optional(Type.Array(Type.Ref('ScopeRepresentationSchema'))),
      type: Type.Optional(Type.String()),
    }),
    ResourceRepresentationSchema: Type.Object({
      attributes: Type.Optional(Type.Any()),
      displayName: Type.Optional(Type.String()),
      icon_uri: Type.Optional(Type.String()),
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      ownerManagedAccess: Type.Optional(Type.Boolean()),
      scopes: Type.Optional(Type.Array(Type.Ref('ScopeRepresentationSchema'))),
      type: Type.Optional(Type.String()),
      uris: Type.Optional(Type.Array(Type.String())),
    }),
  },
  'ResourceRepresentationSchema',
  { ref: 'ResourceRepresentation' },
)

export type ResourceRepresentation = Static<typeof ResourceRepresentationSchema>

export const ScopeRepresentationSchema = Type.Cyclic(
  {
    ResourceRepresentationSchema: Type.Object({
      attributes: Type.Optional(Type.Any()),
      displayName: Type.Optional(Type.String()),
      icon_uri: Type.Optional(Type.String()),
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      ownerManagedAccess: Type.Optional(Type.Boolean()),
      scopes: Type.Optional(Type.Array(Type.Ref('ScopeRepresentationSchema'))),
      type: Type.Optional(Type.String()),
      uris: Type.Optional(Type.Array(Type.String())),
    }),
    PolicyRepresentationSchema: Type.Object({
      config: Type.Optional(Type.Any()),
      decisionStrategy: Type.Optional(
        Type.Union([
          Type.Literal('AFFIRMATIVE'),
          Type.Literal('UNANIMOUS'),
          Type.Literal('CONSENSUS'),
        ]),
      ),
      description: Type.Optional(Type.String()),
      id: Type.Optional(Type.String()),
      logic: Type.Optional(Type.Union([Type.Literal('POSITIVE'), Type.Literal('NEGATIVE')])),
      name: Type.Optional(Type.String()),
      owner: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.String())),
      resources: Type.Optional(Type.Array(Type.String())),
      resourcesData: Type.Optional(Type.Array(Type.Ref('ResourceRepresentationSchema'))),
      scopes: Type.Optional(Type.Array(Type.String())),
      scopesData: Type.Optional(Type.Array(Type.Ref('ScopeRepresentationSchema'))),
      type: Type.Optional(Type.String()),
    }),
    ScopeRepresentationSchema: Type.Object({
      displayName: Type.Optional(Type.String()),
      iconUri: Type.Optional(Type.String()),
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      policies: Type.Optional(Type.Array(Type.Ref('PolicyRepresentationSchema'))),
      resources: Type.Optional(Type.Array(Type.Ref('ResourceRepresentationSchema'))),
    }),
  },
  'ScopeRepresentationSchema',
  { ref: 'ScopeRepresentation' },
)

export type ScopeRepresentation = Static<typeof ScopeRepresentationSchema>

export const ResourceServerRepresentationSchema = Type.Object(
  {
    allowRemoteResourceManagement: Type.Optional(Type.Boolean()),
    clientId: Type.Optional(Type.String()),
    decisionStrategy: Type.Optional(
      Type.Union([
        Type.Literal('AFFIRMATIVE'),
        Type.Literal('UNANIMOUS'),
        Type.Literal('CONSENSUS'),
      ]),
    ),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    policies: Type.Optional(Type.Array(PolicyRepresentationSchema)),
    policyEnforcementMode: Type.Optional(
      Type.Union([Type.Literal('ENFORCING'), Type.Literal('PERMISSIVE'), Type.Literal('DISABLED')]),
    ),
    resources: Type.Optional(Type.Array(ResourceRepresentationSchema)),
    scopes: Type.Optional(Type.Array(ScopeRepresentationSchema)),
  },
  { ref: 'ResourceServerRepresentation' },
)

export type ResourceServerRepresentation = Static<typeof ResourceServerRepresentationSchema>

export const ProtocolMapperRepresentationSchema = Type.Object(
  {
    config: Type.Optional(Type.Any()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    protocol: Type.Optional(Type.String()),
    protocolMapper: Type.Optional(Type.String()),
  },
  { ref: 'ProtocolMapperRepresentation' },
)

export type ProtocolMapperRepresentation = Static<typeof ProtocolMapperRepresentationSchema>

export const ClientRepresentationSchema = Type.Object(
  {
    access: Type.Optional(Type.Any()),
    adminUrl: Type.Optional(Type.String()),
    alwaysDisplayInConsole: Type.Optional(Type.Boolean()),
    attributes: Type.Optional(Type.Any()),
    authenticationFlowBindingOverrides: Type.Optional(Type.Any()),
    authorizationServicesEnabled: Type.Optional(Type.Boolean()),
    authorizationSettings: Type.Optional(ResourceServerRepresentationSchema),
    baseUrl: Type.Optional(Type.String()),
    bearerOnly: Type.Optional(Type.Boolean()),
    clientAuthenticatorType: Type.Optional(Type.String()),
    clientId: Type.Optional(Type.String()),
    consentRequired: Type.Optional(Type.Boolean()),
    defaultClientScopes: Type.Optional(Type.Array(Type.String())),
    defaultRoles: Type.Optional(Type.Array(Type.String())),
    description: Type.Optional(Type.String()),
    directAccessGrantsEnabled: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
    frontchannelLogout: Type.Optional(Type.Boolean()),
    fullScopeAllowed: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    implicitFlowEnabled: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    nodeReRegistrationTimeout: Type.Optional(Type.Integer()),
    notBefore: Type.Optional(Type.Integer()),
    optionalClientScopes: Type.Optional(Type.Array(Type.String())),
    origin: Type.Optional(Type.String()),
    protocol: Type.Optional(Type.String()),
    protocolMappers: Type.Optional(Type.Array(ProtocolMapperRepresentationSchema)),
    publicClient: Type.Optional(Type.Boolean()),
    redirectUris: Type.Optional(Type.Array(Type.String())),
    registeredNodes: Type.Optional(Type.Any()),
    registrationAccessToken: Type.Optional(Type.String()),
    rootUrl: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    serviceAccountsEnabled: Type.Optional(Type.Boolean()),
    standardFlowEnabled: Type.Optional(Type.Boolean()),
    surrogateAuthRequired: Type.Optional(Type.Boolean()),
    webOrigins: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ClientRepresentation' },
)

export type ClientRepresentation = Static<typeof ClientRepresentationSchema>

export const ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema = Type.Object(
  {
    containerId: Type.Optional(Type.String()),
    containerName: Type.Optional(Type.String()),
    containerType: Type.Optional(Type.String()),
    mapperId: Type.Optional(Type.String()),
    mapperName: Type.Optional(Type.String()),
    protocolMapper: Type.Optional(Type.String()),
  },
  { ref: 'ClientScopeEvaluateResource-ProtocolMapperEvaluationRepresentation' },
)

export type ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentation = Static<
  typeof ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema
>

export const ClientScopeRepresentationSchema = Type.Object(
  {
    attributes: Type.Optional(Type.Any()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    protocol: Type.Optional(Type.String()),
    protocolMappers: Type.Optional(Type.Array(ProtocolMapperRepresentationSchema)),
  },
  { ref: 'ClientScopeRepresentation' },
)

export type ClientScopeRepresentation = Static<typeof ClientScopeRepresentationSchema>

export const MultivaluedHashMapSchema = Type.Object(
  {
    empty: Type.Optional(Type.Boolean()),
    loadFactor: Type.Optional(Type.Number()),
    threshold: Type.Optional(Type.Integer()),
  },
  { ref: 'MultivaluedHashMap' },
)

export type MultivaluedHashMap = Static<typeof MultivaluedHashMapSchema>

export const ComponentExportRepresentationSchema = Type.Object(
  {
    config: Type.Optional(MultivaluedHashMapSchema),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    providerId: Type.Optional(Type.String()),
    subComponents: Type.Optional(MultivaluedHashMapSchema),
    subType: Type.Optional(Type.String()),
  },
  { ref: 'ComponentExportRepresentation' },
)

export type ComponentExportRepresentation = Static<typeof ComponentExportRepresentationSchema>

export const ComponentRepresentationSchema = Type.Object(
  {
    config: Type.Optional(MultivaluedHashMapSchema),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    parentId: Type.Optional(Type.String()),
    providerId: Type.Optional(Type.String()),
    providerType: Type.Optional(Type.String()),
    subType: Type.Optional(Type.String()),
  },
  { ref: 'ComponentRepresentation' },
)

export type ComponentRepresentation = Static<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = Type.Object(
  {
    helpText: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Any()),
    properties: Type.Optional(Type.Array(ConfigPropertyRepresentationSchema)),
  },
  { ref: 'ComponentTypeRepresentation' },
)

export type ComponentTypeRepresentation = Static<typeof ComponentTypeRepresentationSchema>

export const CredentialRepresentationSchema = Type.Object(
  {
    createdDate: Type.Optional(Type.Integer()),
    credentialData: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    secretData: Type.Optional(Type.String()),
    temporary: Type.Optional(Type.Boolean()),
    type: Type.Optional(Type.String()),
    userLabel: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'CredentialRepresentation' },
)

export type CredentialRepresentation = Static<typeof CredentialRepresentationSchema>

export const EventRepresentationSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String()),
    details: Type.Optional(Type.Any()),
    error: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
    realmId: Type.Optional(Type.String()),
    sessionId: Type.Optional(Type.String()),
    time: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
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
    failedRequests: Type.Optional(Type.Array(Type.String())),
    successRequests: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'GlobalRequestResult' },
)

export type GlobalRequestResult = Static<typeof GlobalRequestResultSchema>

export const GroupRepresentationSchema = Type.Cyclic(
  {
    GroupRepresentationSchema: Type.Object({
      access: Type.Optional(Type.Any()),
      attributes: Type.Optional(Type.Any()),
      clientRoles: Type.Optional(Type.Any()),
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      path: Type.Optional(Type.String()),
      realmRoles: Type.Optional(Type.Array(Type.String())),
      subGroups: Type.Optional(Type.Array(Type.Ref('GroupRepresentationSchema'))),
    }),
  },
  'GroupRepresentationSchema',
  { ref: 'GroupRepresentation' },
)

export type GroupRepresentation = Static<typeof GroupRepresentationSchema>

export const IdentityProviderMapperRepresentationSchema = Type.Object(
  {
    config: Type.Optional(Type.Any()),
    id: Type.Optional(Type.String()),
    identityProviderAlias: Type.Optional(Type.String()),
    identityProviderMapper: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'IdentityProviderMapperRepresentation' },
)

export type IdentityProviderMapperRepresentation = Static<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderRepresentationSchema = Type.Object(
  {
    addReadTokenRoleOnCreate: Type.Optional(Type.Boolean()),
    alias: Type.Optional(Type.String()),
    config: Type.Optional(Type.Any()),
    displayName: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    firstBrokerLoginFlowAlias: Type.Optional(Type.String()),
    internalId: Type.Optional(Type.String()),
    linkOnly: Type.Optional(Type.Boolean()),
    postBrokerLoginFlowAlias: Type.Optional(Type.String()),
    providerId: Type.Optional(Type.String()),
    storeToken: Type.Optional(Type.Boolean()),
    trustEmail: Type.Optional(Type.Boolean()),
  },
  { ref: 'IdentityProviderRepresentation' },
)

export type IdentityProviderRepresentation = Static<typeof IdentityProviderRepresentationSchema>

export const KeyStoreConfigSchema = Type.Object(
  {
    format: Type.Optional(Type.String()),
    keyAlias: Type.Optional(Type.String()),
    keyPassword: Type.Optional(Type.String()),
    realmAlias: Type.Optional(Type.String()),
    realmCertificate: Type.Optional(Type.Boolean()),
    storePassword: Type.Optional(Type.String()),
  },
  { ref: 'KeyStoreConfig' },
)

export type KeyStoreConfig = Static<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationKeyMetadataRepresentationSchema = Type.Object(
  {
    algorithm: Type.Optional(Type.String()),
    certificate: Type.Optional(Type.String()),
    kid: Type.Optional(Type.String()),
    providerId: Type.Optional(Type.String()),
    providerPriority: Type.Optional(Type.Integer()),
    publicKey: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'KeysMetadataRepresentation-KeyMetadataRepresentation' },
)

export type KeysMetadataRepresentationKeyMetadataRepresentation = Static<
  typeof KeysMetadataRepresentationKeyMetadataRepresentationSchema
>

export const KeysMetadataRepresentationSchema = Type.Object(
  {
    active: Type.Optional(Type.Any()),
    keys: Type.Optional(Type.Array(KeysMetadataRepresentationKeyMetadataRepresentationSchema)),
  },
  { ref: 'KeysMetadataRepresentation' },
)

export type KeysMetadataRepresentation = Static<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    resource: Type.Optional(Type.String()),
    scopePermissions: Type.Optional(Type.Any()),
  },
  { ref: 'ManagementPermissionReference' },
)

export type ManagementPermissionReference = Static<typeof ManagementPermissionReferenceSchema>

export const MappingsRepresentationSchema = Type.Object(
  {
    clientMappings: Type.Optional(Type.Any()),
    realmMappings: Type.Optional(Type.Array(RoleRepresentationSchema)),
  },
  { ref: 'MappingsRepresentation' },
)

export type MappingsRepresentation = Static<typeof MappingsRepresentationSchema>

export const MemoryInfoRepresentationSchema = Type.Object(
  {
    free: Type.Optional(Type.Integer()),
    freeFormated: Type.Optional(Type.String()),
    freePercentage: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    totalFormated: Type.Optional(Type.String()),
    used: Type.Optional(Type.Integer()),
    usedFormated: Type.Optional(Type.String()),
  },
  { ref: 'MemoryInfoRepresentation' },
)

export type MemoryInfoRepresentation = Static<typeof MemoryInfoRepresentationSchema>

export const RolesRepresentationSchema = Type.Object(
  { client: Type.Optional(Type.Any()), realm: Type.Optional(Type.Array(RoleRepresentationSchema)) },
  { ref: 'RolesRepresentation' },
)

export type RolesRepresentation = Static<typeof RolesRepresentationSchema>

export const UserConsentRepresentationSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String()),
    createdDate: Type.Optional(Type.Integer()),
    grantedClientScopes: Type.Optional(Type.Array(Type.String())),
    lastUpdatedDate: Type.Optional(Type.Integer()),
  },
  { ref: 'UserConsentRepresentation' },
)

export type UserConsentRepresentation = Static<typeof UserConsentRepresentationSchema>

export const UserRepresentationSchema = Type.Object(
  {
    access: Type.Optional(Type.Any()),
    attributes: Type.Optional(Type.Any()),
    clientConsents: Type.Optional(Type.Array(UserConsentRepresentationSchema)),
    clientRoles: Type.Optional(Type.Any()),
    createdTimestamp: Type.Optional(Type.Integer()),
    credentials: Type.Optional(Type.Array(CredentialRepresentationSchema)),
    disableableCredentialTypes: Type.Optional(Type.Array(Type.String())),
    email: Type.Optional(Type.String()),
    emailVerified: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
    federatedIdentities: Type.Optional(Type.Array(FederatedIdentityRepresentationSchema)),
    federationLink: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    groups: Type.Optional(Type.Array(Type.String())),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    notBefore: Type.Optional(Type.Integer()),
    origin: Type.Optional(Type.String()),
    realmRoles: Type.Optional(Type.Array(Type.String())),
    requiredActions: Type.Optional(Type.Array(Type.String())),
    self: Type.Optional(Type.String()),
    serviceAccountClientId: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'UserRepresentation' },
)

export type UserRepresentation = Static<typeof UserRepresentationSchema>

export const PartialImportRepresentationSchema = Type.Object(
  {
    clients: Type.Optional(Type.Array(ClientRepresentationSchema)),
    groups: Type.Optional(Type.Array(GroupRepresentationSchema)),
    identityProviders: Type.Optional(Type.Array(IdentityProviderRepresentationSchema)),
    ifResourceExists: Type.Optional(Type.String()),
    policy: Type.Optional(
      Type.Union([Type.Literal('SKIP'), Type.Literal('OVERWRITE'), Type.Literal('FAIL')]),
    ),
    roles: Type.Optional(RolesRepresentationSchema),
    users: Type.Optional(Type.Array(UserRepresentationSchema)),
  },
  { ref: 'PartialImportRepresentation' },
)

export type PartialImportRepresentation = Static<typeof PartialImportRepresentationSchema>

export const PasswordPolicyTypeRepresentationSchema = Type.Object(
  {
    configType: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    multipleSupported: Type.Optional(Type.Boolean()),
  },
  { ref: 'PasswordPolicyTypeRepresentation' },
)

export type PasswordPolicyTypeRepresentation = Static<typeof PasswordPolicyTypeRepresentationSchema>

export const ProfileInfoRepresentationSchema = Type.Object(
  {
    disabledFeatures: Type.Optional(Type.Array(Type.String())),
    experimentalFeatures: Type.Optional(Type.Array(Type.String())),
    name: Type.Optional(Type.String()),
    previewFeatures: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ProfileInfoRepresentation' },
)

export type ProfileInfoRepresentation = Static<typeof ProfileInfoRepresentationSchema>

export const ProviderRepresentationSchema = Type.Object(
  { operationalInfo: Type.Optional(Type.Any()), order: Type.Optional(Type.Integer()) },
  { ref: 'ProviderRepresentation' },
)

export type ProviderRepresentation = Static<typeof ProviderRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = Type.Object(
  {
    adminEventsDetailsEnabled: Type.Optional(Type.Boolean()),
    adminEventsEnabled: Type.Optional(Type.Boolean()),
    enabledEventTypes: Type.Optional(Type.Array(Type.String())),
    eventsEnabled: Type.Optional(Type.Boolean()),
    eventsExpiration: Type.Optional(Type.Integer()),
    eventsListeners: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'RealmEventsConfigRepresentation' },
)

export type RealmEventsConfigRepresentation = Static<typeof RealmEventsConfigRepresentationSchema>

export const RequiredActionProviderRepresentationSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    config: Type.Optional(Type.Any()),
    defaultAction: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    providerId: Type.Optional(Type.String()),
  },
  { ref: 'RequiredActionProviderRepresentation' },
)

export type RequiredActionProviderRepresentation = Static<
  typeof RequiredActionProviderRepresentationSchema
>

export const ScopeMappingRepresentationSchema = Type.Object(
  {
    client: Type.Optional(Type.String()),
    clientScope: Type.Optional(Type.String()),
    roles: Type.Optional(Type.Array(Type.String())),
    self: Type.Optional(Type.String()),
  },
  { ref: 'ScopeMappingRepresentation' },
)

export type ScopeMappingRepresentation = Static<typeof ScopeMappingRepresentationSchema>

export const UserFederationMapperRepresentationSchema = Type.Object(
  {
    config: Type.Optional(Type.Any()),
    federationMapperType: Type.Optional(Type.String()),
    federationProviderDisplayName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'UserFederationMapperRepresentation' },
)

export type UserFederationMapperRepresentation = Static<
  typeof UserFederationMapperRepresentationSchema
>

export const UserFederationProviderRepresentationSchema = Type.Object(
  {
    changedSyncPeriod: Type.Optional(Type.Integer()),
    config: Type.Optional(Type.Any()),
    displayName: Type.Optional(Type.String()),
    fullSyncPeriod: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    lastSync: Type.Optional(Type.Integer()),
    priority: Type.Optional(Type.Integer()),
    providerName: Type.Optional(Type.String()),
  },
  { ref: 'UserFederationProviderRepresentation' },
)

export type UserFederationProviderRepresentation = Static<
  typeof UserFederationProviderRepresentationSchema
>

export const RealmRepresentationSchema = Type.Object(
  {
    accessCodeLifespan: Type.Optional(Type.Integer()),
    accessCodeLifespanLogin: Type.Optional(Type.Integer()),
    accessCodeLifespanUserAction: Type.Optional(Type.Integer()),
    accessTokenLifespan: Type.Optional(Type.Integer()),
    accessTokenLifespanForImplicitFlow: Type.Optional(Type.Integer()),
    accountTheme: Type.Optional(Type.String()),
    actionTokenGeneratedByAdminLifespan: Type.Optional(Type.Integer()),
    actionTokenGeneratedByUserLifespan: Type.Optional(Type.Integer()),
    adminEventsDetailsEnabled: Type.Optional(Type.Boolean()),
    adminEventsEnabled: Type.Optional(Type.Boolean()),
    adminTheme: Type.Optional(Type.String()),
    attributes: Type.Optional(Type.Any()),
    authenticationFlows: Type.Optional(Type.Array(AuthenticationFlowRepresentationSchema)),
    authenticatorConfig: Type.Optional(Type.Array(AuthenticatorConfigRepresentationSchema)),
    browserFlow: Type.Optional(Type.String()),
    browserSecurityHeaders: Type.Optional(Type.Any()),
    bruteForceProtected: Type.Optional(Type.Boolean()),
    clientAuthenticationFlow: Type.Optional(Type.String()),
    clientScopeMappings: Type.Optional(Type.Any()),
    clientScopes: Type.Optional(Type.Array(ClientScopeRepresentationSchema)),
    clientSessionIdleTimeout: Type.Optional(Type.Integer()),
    clientSessionMaxLifespan: Type.Optional(Type.Integer()),
    clients: Type.Optional(Type.Array(ClientRepresentationSchema)),
    components: Type.Optional(MultivaluedHashMapSchema),
    defaultDefaultClientScopes: Type.Optional(Type.Array(Type.String())),
    defaultGroups: Type.Optional(Type.Array(Type.String())),
    defaultLocale: Type.Optional(Type.String()),
    defaultOptionalClientScopes: Type.Optional(Type.Array(Type.String())),
    defaultRoles: Type.Optional(Type.Array(Type.String())),
    defaultSignatureAlgorithm: Type.Optional(Type.String()),
    directGrantFlow: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    displayNameHtml: Type.Optional(Type.String()),
    dockerAuthenticationFlow: Type.Optional(Type.String()),
    duplicateEmailsAllowed: Type.Optional(Type.Boolean()),
    editUsernameAllowed: Type.Optional(Type.Boolean()),
    emailTheme: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    enabledEventTypes: Type.Optional(Type.Array(Type.String())),
    eventsEnabled: Type.Optional(Type.Boolean()),
    eventsExpiration: Type.Optional(Type.Integer()),
    eventsListeners: Type.Optional(Type.Array(Type.String())),
    failureFactor: Type.Optional(Type.Integer()),
    federatedUsers: Type.Optional(Type.Array(UserRepresentationSchema)),
    groups: Type.Optional(Type.Array(GroupRepresentationSchema)),
    id: Type.Optional(Type.String()),
    identityProviderMappers: Type.Optional(Type.Array(IdentityProviderMapperRepresentationSchema)),
    identityProviders: Type.Optional(Type.Array(IdentityProviderRepresentationSchema)),
    internationalizationEnabled: Type.Optional(Type.Boolean()),
    keycloakVersion: Type.Optional(Type.String()),
    loginTheme: Type.Optional(Type.String()),
    loginWithEmailAllowed: Type.Optional(Type.Boolean()),
    maxDeltaTimeSeconds: Type.Optional(Type.Integer()),
    maxFailureWaitSeconds: Type.Optional(Type.Integer()),
    minimumQuickLoginWaitSeconds: Type.Optional(Type.Integer()),
    notBefore: Type.Optional(Type.Integer()),
    offlineSessionIdleTimeout: Type.Optional(Type.Integer()),
    offlineSessionMaxLifespan: Type.Optional(Type.Integer()),
    offlineSessionMaxLifespanEnabled: Type.Optional(Type.Boolean()),
    otpPolicyAlgorithm: Type.Optional(Type.String()),
    otpPolicyDigits: Type.Optional(Type.Integer()),
    otpPolicyInitialCounter: Type.Optional(Type.Integer()),
    otpPolicyLookAheadWindow: Type.Optional(Type.Integer()),
    otpPolicyPeriod: Type.Optional(Type.Integer()),
    otpPolicyType: Type.Optional(Type.String()),
    otpSupportedApplications: Type.Optional(Type.Array(Type.String())),
    passwordPolicy: Type.Optional(Type.String()),
    permanentLockout: Type.Optional(Type.Boolean()),
    protocolMappers: Type.Optional(Type.Array(ProtocolMapperRepresentationSchema)),
    quickLoginCheckMilliSeconds: Type.Optional(Type.Integer()),
    realm: Type.Optional(Type.String()),
    refreshTokenMaxReuse: Type.Optional(Type.Integer()),
    registrationAllowed: Type.Optional(Type.Boolean()),
    registrationEmailAsUsername: Type.Optional(Type.Boolean()),
    registrationFlow: Type.Optional(Type.String()),
    rememberMe: Type.Optional(Type.Boolean()),
    requiredActions: Type.Optional(Type.Array(RequiredActionProviderRepresentationSchema)),
    resetCredentialsFlow: Type.Optional(Type.String()),
    resetPasswordAllowed: Type.Optional(Type.Boolean()),
    revokeRefreshToken: Type.Optional(Type.Boolean()),
    roles: Type.Optional(RolesRepresentationSchema),
    scopeMappings: Type.Optional(Type.Array(ScopeMappingRepresentationSchema)),
    smtpServer: Type.Optional(Type.Any()),
    sslRequired: Type.Optional(Type.String()),
    ssoSessionIdleTimeout: Type.Optional(Type.Integer()),
    ssoSessionIdleTimeoutRememberMe: Type.Optional(Type.Integer()),
    ssoSessionMaxLifespan: Type.Optional(Type.Integer()),
    ssoSessionMaxLifespanRememberMe: Type.Optional(Type.Integer()),
    supportedLocales: Type.Optional(Type.Array(Type.String())),
    userFederationMappers: Type.Optional(Type.Array(UserFederationMapperRepresentationSchema)),
    userFederationProviders: Type.Optional(Type.Array(UserFederationProviderRepresentationSchema)),
    userManagedAccessAllowed: Type.Optional(Type.Boolean()),
    users: Type.Optional(Type.Array(UserRepresentationSchema)),
    verifyEmail: Type.Optional(Type.Boolean()),
    waitIncrementSeconds: Type.Optional(Type.Integer()),
    webAuthnPolicyAcceptableAaguids: Type.Optional(Type.Array(Type.String())),
    webAuthnPolicyAttestationConveyancePreference: Type.Optional(Type.String()),
    webAuthnPolicyAuthenticatorAttachment: Type.Optional(Type.String()),
    webAuthnPolicyAvoidSameAuthenticatorRegister: Type.Optional(Type.Boolean()),
    webAuthnPolicyCreateTimeout: Type.Optional(Type.Integer()),
    webAuthnPolicyPasswordlessAcceptableAaguids: Type.Optional(Type.Array(Type.String())),
    webAuthnPolicyPasswordlessAttestationConveyancePreference: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessAuthenticatorAttachment: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: Type.Optional(Type.Boolean()),
    webAuthnPolicyPasswordlessCreateTimeout: Type.Optional(Type.Integer()),
    webAuthnPolicyPasswordlessRequireResidentKey: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessRpEntityName: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessRpId: Type.Optional(Type.String()),
    webAuthnPolicyPasswordlessSignatureAlgorithms: Type.Optional(Type.Array(Type.String())),
    webAuthnPolicyPasswordlessUserVerificationRequirement: Type.Optional(Type.String()),
    webAuthnPolicyRequireResidentKey: Type.Optional(Type.String()),
    webAuthnPolicyRpEntityName: Type.Optional(Type.String()),
    webAuthnPolicyRpId: Type.Optional(Type.String()),
    webAuthnPolicySignatureAlgorithms: Type.Optional(Type.Array(Type.String())),
    webAuthnPolicyUserVerificationRequirement: Type.Optional(Type.String()),
  },
  { ref: 'RealmRepresentation' },
)

export type RealmRepresentation = Static<typeof RealmRepresentationSchema>

export const SystemInfoRepresentationSchema = Type.Object(
  {
    fileEncoding: Type.Optional(Type.String()),
    javaHome: Type.Optional(Type.String()),
    javaRuntime: Type.Optional(Type.String()),
    javaVendor: Type.Optional(Type.String()),
    javaVersion: Type.Optional(Type.String()),
    javaVm: Type.Optional(Type.String()),
    javaVmVersion: Type.Optional(Type.String()),
    osArchitecture: Type.Optional(Type.String()),
    osName: Type.Optional(Type.String()),
    osVersion: Type.Optional(Type.String()),
    serverTime: Type.Optional(Type.String()),
    uptime: Type.Optional(Type.String()),
    uptimeMillis: Type.Optional(Type.Integer()),
    userDir: Type.Optional(Type.String()),
    userLocale: Type.Optional(Type.String()),
    userName: Type.Optional(Type.String()),
    userTimezone: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'SystemInfoRepresentation' },
)

export type SystemInfoRepresentation = Static<typeof SystemInfoRepresentationSchema>

export const ServerInfoRepresentationSchema = Type.Object(
  {
    builtinProtocolMappers: Type.Optional(Type.Any()),
    clientImporters: Type.Optional(Type.Array(Type.Any())),
    clientInstallations: Type.Optional(Type.Any()),
    componentTypes: Type.Optional(Type.Any()),
    enums: Type.Optional(Type.Any()),
    identityProviders: Type.Optional(Type.Array(Type.Any())),
    memoryInfo: Type.Optional(MemoryInfoRepresentationSchema),
    passwordPolicies: Type.Optional(Type.Array(PasswordPolicyTypeRepresentationSchema)),
    profileInfo: Type.Optional(ProfileInfoRepresentationSchema),
    protocolMapperTypes: Type.Optional(Type.Any()),
    providers: Type.Optional(Type.Any()),
    socialProviders: Type.Optional(Type.Array(Type.Any())),
    systemInfo: Type.Optional(SystemInfoRepresentationSchema),
    themes: Type.Optional(Type.Any()),
  },
  { ref: 'ServerInfoRepresentation' },
)

export type ServerInfoRepresentation = Static<typeof ServerInfoRepresentationSchema>

export const SpiInfoRepresentationSchema = Type.Object(
  { internal: Type.Optional(Type.Boolean()), providers: Type.Optional(Type.Any()) },
  { ref: 'SpiInfoRepresentation' },
)

export type SpiInfoRepresentation = Static<typeof SpiInfoRepresentationSchema>

export const SynchronizationResultSchema = Type.Object(
  {
    added: Type.Optional(Type.Integer()),
    failed: Type.Optional(Type.Integer()),
    ignored: Type.Optional(Type.Boolean()),
    removed: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    updated: Type.Optional(Type.Integer()),
  },
  { ref: 'SynchronizationResult' },
)

export type SynchronizationResult = Static<typeof SynchronizationResultSchema>

export const TestLdapConnectionRepresentationSchema = Type.Object(
  {
    action: Type.Optional(Type.String()),
    bindCredential: Type.Optional(Type.String()),
    bindDn: Type.Optional(Type.String()),
    componentId: Type.Optional(Type.String()),
    connectionTimeout: Type.Optional(Type.String()),
    connectionUrl: Type.Optional(Type.String()),
    startTls: Type.Optional(Type.String()),
    useTruststoreSpi: Type.Optional(Type.String()),
  },
  { ref: 'TestLdapConnectionRepresentation' },
)

export type TestLdapConnectionRepresentation = Static<typeof TestLdapConnectionRepresentationSchema>

export const UserSessionRepresentationSchema = Type.Object(
  {
    clients: Type.Optional(Type.Any()),
    id: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
    lastAccess: Type.Optional(Type.Integer()),
    start: Type.Optional(Type.Integer()),
    userId: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'UserSessionRepresentation' },
)

export type UserSessionRepresentation = Static<typeof UserSessionRepresentationSchema>

export const AccessTokenSecurityScheme = { scheme: 'bearer', type: 'http' }
