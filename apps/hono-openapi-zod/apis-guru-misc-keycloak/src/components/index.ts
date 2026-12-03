import * as z from 'zod'

export const AddressClaimSetSchema = z
  .object({
    country: z.string().exactOptional(),
    formatted: z.string().exactOptional(),
    locality: z.string().exactOptional(),
    postal_code: z.string().exactOptional(),
    region: z.string().exactOptional(),
    street_address: z.string().exactOptional(),
  })
  .meta({ ref: 'AddressClaimSet' })

export type AddressClaimSet = z.infer<typeof AddressClaimSetSchema>

export const PermissionSchema = z
  .object({
    claims: z.any().exactOptional(),
    rsid: z.string().exactOptional(),
    rsname: z.string().exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const AccessTokenAuthorizationSchema = z
  .object({ permissions: z.array(PermissionSchema).exactOptional() })
  .meta({ ref: 'AccessToken-Authorization' })

export type AccessTokenAuthorization = z.infer<typeof AccessTokenAuthorizationSchema>

export const AccessTokenCertConfSchema = z
  .object({ 'x5t#S256': z.string().exactOptional() })
  .meta({ ref: 'AccessToken-CertConf' })

export type AccessTokenCertConf = z.infer<typeof AccessTokenCertConfSchema>

export const AccessTokenAccessSchema = z
  .object({
    roles: z.array(z.string()).exactOptional(),
    verify_caller: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AccessToken-Access' })

export type AccessTokenAccess = z.infer<typeof AccessTokenAccessSchema>

export const AccessTokenSchema = z
  .object({
    acr: z.string().exactOptional(),
    address: AddressClaimSetSchema.exactOptional(),
    'allowed-origins': z.array(z.string()).exactOptional(),
    at_hash: z.string().exactOptional(),
    auth_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    authorization: AccessTokenAuthorizationSchema.exactOptional(),
    azp: z.string().exactOptional(),
    birthdate: z.string().exactOptional(),
    c_hash: z.string().exactOptional(),
    category: z.enum(['INTERNAL', 'ACCESS', 'ID', 'ADMIN', 'USERINFO']).exactOptional(),
    claims_locales: z.string().exactOptional(),
    cnf: AccessTokenCertConfSchema.exactOptional(),
    email: z.string().exactOptional(),
    email_verified: z.boolean().exactOptional(),
    exp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    family_name: z.string().exactOptional(),
    gender: z.string().exactOptional(),
    given_name: z.string().exactOptional(),
    iat: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    iss: z.string().exactOptional(),
    jti: z.string().exactOptional(),
    locale: z.string().exactOptional(),
    middle_name: z.string().exactOptional(),
    name: z.string().exactOptional(),
    nbf: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    nickname: z.string().exactOptional(),
    nonce: z.string().exactOptional(),
    otherClaims: z.any().exactOptional(),
    phone_number: z.string().exactOptional(),
    phone_number_verified: z.boolean().exactOptional(),
    picture: z.string().exactOptional(),
    preferred_username: z.string().exactOptional(),
    profile: z.string().exactOptional(),
    realm_access: AccessTokenAccessSchema.exactOptional(),
    s_hash: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    session_state: z.string().exactOptional(),
    sub: z.string().exactOptional(),
    'trusted-certs': z.array(z.string()).exactOptional(),
    typ: z.string().exactOptional(),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    website: z.string().exactOptional(),
    zoneinfo: z.string().exactOptional(),
  })
  .meta({ ref: 'AccessToken' })

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = z
  .object({
    clientId: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
    realmId: z.string().exactOptional(),
    userId: z.string().exactOptional(),
  })
  .meta({ ref: 'AuthDetailsRepresentation' })

export type AuthDetailsRepresentation = z.infer<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = z
  .object({
    authDetails: AuthDetailsRepresentationSchema.exactOptional(),
    error: z.string().exactOptional(),
    operationType: z.string().exactOptional(),
    realmId: z.string().exactOptional(),
    representation: z.string().exactOptional(),
    resourcePath: z.string().exactOptional(),
    resourceType: z.string().exactOptional(),
    time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'AdminEventRepresentation' })

export type AdminEventRepresentation = z.infer<typeof AdminEventRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = z
  .object({
    authenticator: z.string().exactOptional(),
    authenticatorConfig: z.string().exactOptional(),
    authenticatorFlow: z.boolean().exactOptional(),
    autheticatorFlow: z.boolean().exactOptional(),
    flowAlias: z.string().exactOptional(),
    priority: z.int32().exactOptional(),
    requirement: z.string().exactOptional(),
    userSetupAllowed: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AuthenticationExecutionExportRepresentation' })

export type AuthenticationExecutionExportRepresentation = z.infer<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = z
  .object({
    alias: z.string().exactOptional(),
    authenticationConfig: z.string().exactOptional(),
    authenticationFlow: z.boolean().exactOptional(),
    configurable: z.boolean().exactOptional(),
    displayName: z.string().exactOptional(),
    flowId: z.string().exactOptional(),
    id: z.string().exactOptional(),
    index: z.int32().exactOptional(),
    level: z.int32().exactOptional(),
    providerId: z.string().exactOptional(),
    requirement: z.string().exactOptional(),
    requirementChoices: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'AuthenticationExecutionInfoRepresentation' })

export type AuthenticationExecutionInfoRepresentation = z.infer<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = z
  .object({
    authenticator: z.string().exactOptional(),
    authenticatorConfig: z.string().exactOptional(),
    authenticatorFlow: z.boolean().exactOptional(),
    autheticatorFlow: z.boolean().exactOptional(),
    flowId: z.string().exactOptional(),
    id: z.string().exactOptional(),
    parentFlow: z.string().exactOptional(),
    priority: z.int32().exactOptional(),
    requirement: z.string().exactOptional(),
  })
  .meta({ ref: 'AuthenticationExecutionRepresentation' })

export type AuthenticationExecutionRepresentation = z.infer<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = z
  .object({
    alias: z.string().exactOptional(),
    authenticationExecutions: z
      .array(AuthenticationExecutionExportRepresentationSchema)
      .exactOptional(),
    builtIn: z.boolean().exactOptional(),
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    topLevel: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AuthenticationFlowRepresentation' })

export type AuthenticationFlowRepresentation = z.infer<
  typeof AuthenticationFlowRepresentationSchema
>

export const ConfigPropertyRepresentationSchema = z
  .object({
    defaultValue: z.object({}).exactOptional(),
    helpText: z.string().exactOptional(),
    label: z.string().exactOptional(),
    name: z.string().exactOptional(),
    options: z.array(z.string()).exactOptional(),
    secret: z.boolean().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'ConfigPropertyRepresentation' })

export type ConfigPropertyRepresentation = z.infer<typeof ConfigPropertyRepresentationSchema>

export const AuthenticatorConfigInfoRepresentationSchema = z
  .object({
    helpText: z.string().exactOptional(),
    name: z.string().exactOptional(),
    properties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
    providerId: z.string().exactOptional(),
  })
  .meta({ ref: 'AuthenticatorConfigInfoRepresentation' })

export type AuthenticatorConfigInfoRepresentation = z.infer<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = z
  .object({
    alias: z.string().exactOptional(),
    config: z.any().exactOptional(),
    id: z.string().exactOptional(),
  })
  .meta({ ref: 'AuthenticatorConfigRepresentation' })

export type AuthenticatorConfigRepresentation = z.infer<
  typeof AuthenticatorConfigRepresentationSchema
>

export const CertificateRepresentationSchema = z
  .object({
    certificate: z.string().exactOptional(),
    kid: z.string().exactOptional(),
    privateKey: z.string().exactOptional(),
    publicKey: z.string().exactOptional(),
  })
  .meta({ ref: 'CertificateRepresentation' })

export type CertificateRepresentation = z.infer<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = z
  .object({ count: z.int32().exactOptional(), expiration: z.int32().exactOptional() })
  .meta({ ref: 'ClientInitialAccessCreatePresentation' })

export type ClientInitialAccessCreatePresentation = z.infer<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = z
  .object({
    count: z.int32().exactOptional(),
    expiration: z.int32().exactOptional(),
    id: z.string().exactOptional(),
    remainingCount: z.int32().exactOptional(),
    timestamp: z.int32().exactOptional(),
    token: z.string().exactOptional(),
  })
  .meta({ ref: 'ClientInitialAccessPresentation' })

export type ClientInitialAccessPresentation = z.infer<typeof ClientInitialAccessPresentationSchema>

export const RoleRepresentationCompositesSchema = z
  .object({ client: z.any().exactOptional(), realm: z.array(z.string()).exactOptional() })
  .meta({ ref: 'RoleRepresentation-Composites' })

export type RoleRepresentationComposites = z.infer<typeof RoleRepresentationCompositesSchema>

export const RoleRepresentationSchema = z
  .object({
    attributes: z.any().exactOptional(),
    clientRole: z.boolean().exactOptional(),
    composite: z.boolean().exactOptional(),
    composites: RoleRepresentationCompositesSchema.exactOptional(),
    containerId: z.string().exactOptional(),
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'RoleRepresentation' })

export type RoleRepresentation = z.infer<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = z
  .object({
    client: z.string().exactOptional(),
    id: z.string().exactOptional(),
    mappings: z.array(RoleRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'ClientMappingsRepresentation' })

export type ClientMappingsRepresentation = z.infer<typeof ClientMappingsRepresentationSchema>

type PolicyRepresentationType = {
  config?: { [key: string]: unknown }
  decisionStrategy?: 'AFFIRMATIVE' | 'UNANIMOUS' | 'CONSENSUS'
  description?: string
  id?: string
  logic?: 'POSITIVE' | 'NEGATIVE'
  name?: string
  owner?: string
  policies?: string[]
  resources?: string[]
  resourcesData?: z.infer<typeof ResourceRepresentationSchema>[]
  scopes?: string[]
  scopesData?: z.infer<typeof ScopeRepresentationSchema>[]
  type?: string
}

export const PolicyRepresentationSchema: z.ZodType<PolicyRepresentationType> = z
  .object({
    config: z.any().exactOptional(),
    decisionStrategy: z.enum(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS']).exactOptional(),
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    logic: z.enum(['POSITIVE', 'NEGATIVE']).exactOptional(),
    name: z.string().exactOptional(),
    owner: z.string().exactOptional(),
    policies: z.array(z.string()).exactOptional(),
    resources: z.array(z.string()).exactOptional(),
    resourcesData: z.array(z.lazy(() => ResourceRepresentationSchema)).exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    scopesData: z.array(z.lazy(() => ScopeRepresentationSchema)).exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'PolicyRepresentation' })

export type PolicyRepresentation = z.infer<typeof PolicyRepresentationSchema>

type ResourceRepresentationType = {
  attributes?: { [key: string]: unknown }
  displayName?: string
  icon_uri?: string
  id?: string
  name?: string
  ownerManagedAccess?: boolean
  scopes?: z.infer<typeof ScopeRepresentationSchema>[]
  type?: string
  uris?: string[]
}

export const ResourceRepresentationSchema: z.ZodType<ResourceRepresentationType> = z
  .object({
    attributes: z.any().exactOptional(),
    displayName: z.string().exactOptional(),
    icon_uri: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    ownerManagedAccess: z.boolean().exactOptional(),
    scopes: z.array(z.lazy(() => ScopeRepresentationSchema)).exactOptional(),
    type: z.string().exactOptional(),
    uris: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ResourceRepresentation' })

export type ResourceRepresentation = z.infer<typeof ResourceRepresentationSchema>

type ScopeRepresentationType = {
  displayName?: string
  iconUri?: string
  id?: string
  name?: string
  policies?: z.infer<typeof PolicyRepresentationSchema>[]
  resources?: z.infer<typeof ResourceRepresentationSchema>[]
}

export const ScopeRepresentationSchema: z.ZodType<ScopeRepresentationType> = z
  .object({
    displayName: z.string().exactOptional(),
    iconUri: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    policies: z.array(z.lazy(() => PolicyRepresentationSchema)).exactOptional(),
    resources: z.array(z.lazy(() => ResourceRepresentationSchema)).exactOptional(),
  })
  .meta({ ref: 'ScopeRepresentation' })

export type ScopeRepresentation = z.infer<typeof ScopeRepresentationSchema>

export const ResourceServerRepresentationSchema = z
  .object({
    allowRemoteResourceManagement: z.boolean().exactOptional(),
    clientId: z.string().exactOptional(),
    decisionStrategy: z.enum(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS']).exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    policies: z.array(PolicyRepresentationSchema).exactOptional(),
    policyEnforcementMode: z.enum(['ENFORCING', 'PERMISSIVE', 'DISABLED']).exactOptional(),
    resources: z.array(ResourceRepresentationSchema).exactOptional(),
    scopes: z.array(ScopeRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'ResourceServerRepresentation' })

export type ResourceServerRepresentation = z.infer<typeof ResourceServerRepresentationSchema>

export const ProtocolMapperRepresentationSchema = z
  .object({
    config: z.any().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    protocol: z.string().exactOptional(),
    protocolMapper: z.string().exactOptional(),
  })
  .meta({ ref: 'ProtocolMapperRepresentation' })

export type ProtocolMapperRepresentation = z.infer<typeof ProtocolMapperRepresentationSchema>

export const ClientRepresentationSchema = z
  .object({
    access: z.any().exactOptional(),
    adminUrl: z.string().exactOptional(),
    alwaysDisplayInConsole: z.boolean().exactOptional(),
    attributes: z.any().exactOptional(),
    authenticationFlowBindingOverrides: z.any().exactOptional(),
    authorizationServicesEnabled: z.boolean().exactOptional(),
    authorizationSettings: ResourceServerRepresentationSchema.exactOptional(),
    baseUrl: z.string().exactOptional(),
    bearerOnly: z.boolean().exactOptional(),
    clientAuthenticatorType: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    consentRequired: z.boolean().exactOptional(),
    defaultClientScopes: z.array(z.string()).exactOptional(),
    defaultRoles: z.array(z.string()).exactOptional(),
    description: z.string().exactOptional(),
    directAccessGrantsEnabled: z.boolean().exactOptional(),
    enabled: z.boolean().exactOptional(),
    frontchannelLogout: z.boolean().exactOptional(),
    fullScopeAllowed: z.boolean().exactOptional(),
    id: z.string().exactOptional(),
    implicitFlowEnabled: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    nodeReRegistrationTimeout: z.int32().exactOptional(),
    notBefore: z.int32().exactOptional(),
    optionalClientScopes: z.array(z.string()).exactOptional(),
    origin: z.string().exactOptional(),
    protocol: z.string().exactOptional(),
    protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
    publicClient: z.boolean().exactOptional(),
    redirectUris: z.array(z.string()).exactOptional(),
    registeredNodes: z.any().exactOptional(),
    registrationAccessToken: z.string().exactOptional(),
    rootUrl: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    serviceAccountsEnabled: z.boolean().exactOptional(),
    standardFlowEnabled: z.boolean().exactOptional(),
    surrogateAuthRequired: z.boolean().exactOptional(),
    webOrigins: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ClientRepresentation' })

export type ClientRepresentation = z.infer<typeof ClientRepresentationSchema>

export const ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema = z
  .object({
    containerId: z.string().exactOptional(),
    containerName: z.string().exactOptional(),
    containerType: z.string().exactOptional(),
    mapperId: z.string().exactOptional(),
    mapperName: z.string().exactOptional(),
    protocolMapper: z.string().exactOptional(),
  })
  .meta({ ref: 'ClientScopeEvaluateResource-ProtocolMapperEvaluationRepresentation' })

export type ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentation = z.infer<
  typeof ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema
>

export const ClientScopeRepresentationSchema = z
  .object({
    attributes: z.any().exactOptional(),
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    protocol: z.string().exactOptional(),
    protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'ClientScopeRepresentation' })

export type ClientScopeRepresentation = z.infer<typeof ClientScopeRepresentationSchema>

export const MultivaluedHashMapSchema = z
  .object({
    empty: z.boolean().exactOptional(),
    loadFactor: z.float32().exactOptional(),
    threshold: z.int32().exactOptional(),
  })
  .meta({ ref: 'MultivaluedHashMap' })

export type MultivaluedHashMap = z.infer<typeof MultivaluedHashMapSchema>

export const ComponentExportRepresentationSchema = z
  .object({
    config: MultivaluedHashMapSchema.exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    subComponents: MultivaluedHashMapSchema.exactOptional(),
    subType: z.string().exactOptional(),
  })
  .meta({ ref: 'ComponentExportRepresentation' })

export type ComponentExportRepresentation = z.infer<typeof ComponentExportRepresentationSchema>

export const ComponentRepresentationSchema = z
  .object({
    config: MultivaluedHashMapSchema.exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    parentId: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    providerType: z.string().exactOptional(),
    subType: z.string().exactOptional(),
  })
  .meta({ ref: 'ComponentRepresentation' })

export type ComponentRepresentation = z.infer<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = z
  .object({
    helpText: z.string().exactOptional(),
    id: z.string().exactOptional(),
    metadata: z.any().exactOptional(),
    properties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'ComponentTypeRepresentation' })

export type ComponentTypeRepresentation = z.infer<typeof ComponentTypeRepresentationSchema>

export const CredentialRepresentationSchema = z
  .object({
    createdDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    credentialData: z.string().exactOptional(),
    id: z.string().exactOptional(),
    priority: z.int32().exactOptional(),
    secretData: z.string().exactOptional(),
    temporary: z.boolean().exactOptional(),
    type: z.string().exactOptional(),
    userLabel: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'CredentialRepresentation' })

export type CredentialRepresentation = z.infer<typeof CredentialRepresentationSchema>

export const EventRepresentationSchema = z
  .object({
    clientId: z.string().exactOptional(),
    details: z.any().exactOptional(),
    error: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
    realmId: z.string().exactOptional(),
    sessionId: z.string().exactOptional(),
    time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    type: z.string().exactOptional(),
    userId: z.string().exactOptional(),
  })
  .meta({ ref: 'EventRepresentation' })

export type EventRepresentation = z.infer<typeof EventRepresentationSchema>

export const FederatedIdentityRepresentationSchema = z
  .object({
    identityProvider: z.string().exactOptional(),
    userId: z.string().exactOptional(),
    userName: z.string().exactOptional(),
  })
  .meta({ ref: 'FederatedIdentityRepresentation' })

export type FederatedIdentityRepresentation = z.infer<typeof FederatedIdentityRepresentationSchema>

export const GlobalRequestResultSchema = z
  .object({
    failedRequests: z.array(z.string()).exactOptional(),
    successRequests: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'GlobalRequestResult' })

export type GlobalRequestResult = z.infer<typeof GlobalRequestResultSchema>

type GroupRepresentationType = {
  access?: { [key: string]: unknown }
  attributes?: { [key: string]: unknown }
  clientRoles?: { [key: string]: unknown }
  id?: string
  name?: string
  path?: string
  realmRoles?: string[]
  subGroups?: GroupRepresentationType[]
}

export const GroupRepresentationSchema: z.ZodType<GroupRepresentationType> = z
  .object({
    access: z.any().exactOptional(),
    attributes: z.any().exactOptional(),
    clientRoles: z.any().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    path: z.string().exactOptional(),
    realmRoles: z.array(z.string()).exactOptional(),
    subGroups: z.array(z.lazy(() => GroupRepresentationSchema)).exactOptional(),
  })
  .meta({ ref: 'GroupRepresentation' })

export type GroupRepresentation = z.infer<typeof GroupRepresentationSchema>

export const IdentityProviderMapperRepresentationSchema = z
  .object({
    config: z.any().exactOptional(),
    id: z.string().exactOptional(),
    identityProviderAlias: z.string().exactOptional(),
    identityProviderMapper: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'IdentityProviderMapperRepresentation' })

export type IdentityProviderMapperRepresentation = z.infer<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderRepresentationSchema = z
  .object({
    addReadTokenRoleOnCreate: z.boolean().exactOptional(),
    alias: z.string().exactOptional(),
    config: z.any().exactOptional(),
    displayName: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    firstBrokerLoginFlowAlias: z.string().exactOptional(),
    internalId: z.string().exactOptional(),
    linkOnly: z.boolean().exactOptional(),
    postBrokerLoginFlowAlias: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    storeToken: z.boolean().exactOptional(),
    trustEmail: z.boolean().exactOptional(),
  })
  .meta({ ref: 'IdentityProviderRepresentation' })

export type IdentityProviderRepresentation = z.infer<typeof IdentityProviderRepresentationSchema>

export const KeyStoreConfigSchema = z
  .object({
    format: z.string().exactOptional(),
    keyAlias: z.string().exactOptional(),
    keyPassword: z.string().exactOptional(),
    realmAlias: z.string().exactOptional(),
    realmCertificate: z.boolean().exactOptional(),
    storePassword: z.string().exactOptional(),
  })
  .meta({ ref: 'KeyStoreConfig' })

export type KeyStoreConfig = z.infer<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationKeyMetadataRepresentationSchema = z
  .object({
    algorithm: z.string().exactOptional(),
    certificate: z.string().exactOptional(),
    kid: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    providerPriority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    publicKey: z.string().exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'KeysMetadataRepresentation-KeyMetadataRepresentation' })

export type KeysMetadataRepresentationKeyMetadataRepresentation = z.infer<
  typeof KeysMetadataRepresentationKeyMetadataRepresentationSchema
>

export const KeysMetadataRepresentationSchema = z
  .object({
    active: z.any().exactOptional(),
    keys: z.array(KeysMetadataRepresentationKeyMetadataRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'KeysMetadataRepresentation' })

export type KeysMetadataRepresentation = z.infer<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    resource: z.string().exactOptional(),
    scopePermissions: z.any().exactOptional(),
  })
  .meta({ ref: 'ManagementPermissionReference' })

export type ManagementPermissionReference = z.infer<typeof ManagementPermissionReferenceSchema>

export const MappingsRepresentationSchema = z
  .object({
    clientMappings: z.any().exactOptional(),
    realmMappings: z.array(RoleRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'MappingsRepresentation' })

export type MappingsRepresentation = z.infer<typeof MappingsRepresentationSchema>

export const MemoryInfoRepresentationSchema = z
  .object({
    free: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    freeFormated: z.string().exactOptional(),
    freePercentage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalFormated: z.string().exactOptional(),
    used: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    usedFormated: z.string().exactOptional(),
  })
  .meta({ ref: 'MemoryInfoRepresentation' })

export type MemoryInfoRepresentation = z.infer<typeof MemoryInfoRepresentationSchema>

export const RolesRepresentationSchema = z
  .object({
    client: z.any().exactOptional(),
    realm: z.array(RoleRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'RolesRepresentation' })

export type RolesRepresentation = z.infer<typeof RolesRepresentationSchema>

export const UserConsentRepresentationSchema = z
  .object({
    clientId: z.string().exactOptional(),
    createdDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    grantedClientScopes: z.array(z.string()).exactOptional(),
    lastUpdatedDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'UserConsentRepresentation' })

export type UserConsentRepresentation = z.infer<typeof UserConsentRepresentationSchema>

export const UserRepresentationSchema = z
  .object({
    access: z.any().exactOptional(),
    attributes: z.any().exactOptional(),
    clientConsents: z.array(UserConsentRepresentationSchema).exactOptional(),
    clientRoles: z.any().exactOptional(),
    createdTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    credentials: z.array(CredentialRepresentationSchema).exactOptional(),
    disableableCredentialTypes: z.array(z.string()).exactOptional(),
    email: z.string().exactOptional(),
    emailVerified: z.boolean().exactOptional(),
    enabled: z.boolean().exactOptional(),
    federatedIdentities: z.array(FederatedIdentityRepresentationSchema).exactOptional(),
    federationLink: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    groups: z.array(z.string()).exactOptional(),
    id: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    notBefore: z.int32().exactOptional(),
    origin: z.string().exactOptional(),
    realmRoles: z.array(z.string()).exactOptional(),
    requiredActions: z.array(z.string()).exactOptional(),
    self: z.string().exactOptional(),
    serviceAccountClientId: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ ref: 'UserRepresentation' })

export type UserRepresentation = z.infer<typeof UserRepresentationSchema>

export const PartialImportRepresentationSchema = z
  .object({
    clients: z.array(ClientRepresentationSchema).exactOptional(),
    groups: z.array(GroupRepresentationSchema).exactOptional(),
    identityProviders: z.array(IdentityProviderRepresentationSchema).exactOptional(),
    ifResourceExists: z.string().exactOptional(),
    policy: z.enum(['SKIP', 'OVERWRITE', 'FAIL']).exactOptional(),
    roles: RolesRepresentationSchema.exactOptional(),
    users: z.array(UserRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'PartialImportRepresentation' })

export type PartialImportRepresentation = z.infer<typeof PartialImportRepresentationSchema>

export const PasswordPolicyTypeRepresentationSchema = z
  .object({
    configType: z.string().exactOptional(),
    defaultValue: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    id: z.string().exactOptional(),
    multipleSupported: z.boolean().exactOptional(),
  })
  .meta({ ref: 'PasswordPolicyTypeRepresentation' })

export type PasswordPolicyTypeRepresentation = z.infer<
  typeof PasswordPolicyTypeRepresentationSchema
>

export const ProfileInfoRepresentationSchema = z
  .object({
    disabledFeatures: z.array(z.string()).exactOptional(),
    experimentalFeatures: z.array(z.string()).exactOptional(),
    name: z.string().exactOptional(),
    previewFeatures: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ProfileInfoRepresentation' })

export type ProfileInfoRepresentation = z.infer<typeof ProfileInfoRepresentationSchema>

export const ProviderRepresentationSchema = z
  .object({ operationalInfo: z.any().exactOptional(), order: z.int32().exactOptional() })
  .meta({ ref: 'ProviderRepresentation' })

export type ProviderRepresentation = z.infer<typeof ProviderRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = z
  .object({
    adminEventsDetailsEnabled: z.boolean().exactOptional(),
    adminEventsEnabled: z.boolean().exactOptional(),
    enabledEventTypes: z.array(z.string()).exactOptional(),
    eventsEnabled: z.boolean().exactOptional(),
    eventsExpiration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    eventsListeners: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'RealmEventsConfigRepresentation' })

export type RealmEventsConfigRepresentation = z.infer<typeof RealmEventsConfigRepresentationSchema>

export const RequiredActionProviderRepresentationSchema = z
  .object({
    alias: z.string().exactOptional(),
    config: z.any().exactOptional(),
    defaultAction: z.boolean().exactOptional(),
    enabled: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    priority: z.int32().exactOptional(),
    providerId: z.string().exactOptional(),
  })
  .meta({ ref: 'RequiredActionProviderRepresentation' })

export type RequiredActionProviderRepresentation = z.infer<
  typeof RequiredActionProviderRepresentationSchema
>

export const ScopeMappingRepresentationSchema = z
  .object({
    client: z.string().exactOptional(),
    clientScope: z.string().exactOptional(),
    roles: z.array(z.string()).exactOptional(),
    self: z.string().exactOptional(),
  })
  .meta({ ref: 'ScopeMappingRepresentation' })

export type ScopeMappingRepresentation = z.infer<typeof ScopeMappingRepresentationSchema>

export const UserFederationMapperRepresentationSchema = z
  .object({
    config: z.any().exactOptional(),
    federationMapperType: z.string().exactOptional(),
    federationProviderDisplayName: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'UserFederationMapperRepresentation' })

export type UserFederationMapperRepresentation = z.infer<
  typeof UserFederationMapperRepresentationSchema
>

export const UserFederationProviderRepresentationSchema = z
  .object({
    changedSyncPeriod: z.int32().exactOptional(),
    config: z.any().exactOptional(),
    displayName: z.string().exactOptional(),
    fullSyncPeriod: z.int32().exactOptional(),
    id: z.string().exactOptional(),
    lastSync: z.int32().exactOptional(),
    priority: z.int32().exactOptional(),
    providerName: z.string().exactOptional(),
  })
  .meta({ ref: 'UserFederationProviderRepresentation' })

export type UserFederationProviderRepresentation = z.infer<
  typeof UserFederationProviderRepresentationSchema
>

export const RealmRepresentationSchema = z
  .object({
    accessCodeLifespan: z.int32().exactOptional(),
    accessCodeLifespanLogin: z.int32().exactOptional(),
    accessCodeLifespanUserAction: z.int32().exactOptional(),
    accessTokenLifespan: z.int32().exactOptional(),
    accessTokenLifespanForImplicitFlow: z.int32().exactOptional(),
    accountTheme: z.string().exactOptional(),
    actionTokenGeneratedByAdminLifespan: z.int32().exactOptional(),
    actionTokenGeneratedByUserLifespan: z.int32().exactOptional(),
    adminEventsDetailsEnabled: z.boolean().exactOptional(),
    adminEventsEnabled: z.boolean().exactOptional(),
    adminTheme: z.string().exactOptional(),
    attributes: z.any().exactOptional(),
    authenticationFlows: z.array(AuthenticationFlowRepresentationSchema).exactOptional(),
    authenticatorConfig: z.array(AuthenticatorConfigRepresentationSchema).exactOptional(),
    browserFlow: z.string().exactOptional(),
    browserSecurityHeaders: z.any().exactOptional(),
    bruteForceProtected: z.boolean().exactOptional(),
    clientAuthenticationFlow: z.string().exactOptional(),
    clientScopeMappings: z.any().exactOptional(),
    clientScopes: z.array(ClientScopeRepresentationSchema).exactOptional(),
    clientSessionIdleTimeout: z.int32().exactOptional(),
    clientSessionMaxLifespan: z.int32().exactOptional(),
    clients: z.array(ClientRepresentationSchema).exactOptional(),
    components: MultivaluedHashMapSchema.exactOptional(),
    defaultDefaultClientScopes: z.array(z.string()).exactOptional(),
    defaultGroups: z.array(z.string()).exactOptional(),
    defaultLocale: z.string().exactOptional(),
    defaultOptionalClientScopes: z.array(z.string()).exactOptional(),
    defaultRoles: z.array(z.string()).exactOptional(),
    defaultSignatureAlgorithm: z.string().exactOptional(),
    directGrantFlow: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    displayNameHtml: z.string().exactOptional(),
    dockerAuthenticationFlow: z.string().exactOptional(),
    duplicateEmailsAllowed: z.boolean().exactOptional(),
    editUsernameAllowed: z.boolean().exactOptional(),
    emailTheme: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    enabledEventTypes: z.array(z.string()).exactOptional(),
    eventsEnabled: z.boolean().exactOptional(),
    eventsExpiration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    eventsListeners: z.array(z.string()).exactOptional(),
    failureFactor: z.int32().exactOptional(),
    federatedUsers: z.array(UserRepresentationSchema).exactOptional(),
    groups: z.array(GroupRepresentationSchema).exactOptional(),
    id: z.string().exactOptional(),
    identityProviderMappers: z.array(IdentityProviderMapperRepresentationSchema).exactOptional(),
    identityProviders: z.array(IdentityProviderRepresentationSchema).exactOptional(),
    internationalizationEnabled: z.boolean().exactOptional(),
    keycloakVersion: z.string().exactOptional(),
    loginTheme: z.string().exactOptional(),
    loginWithEmailAllowed: z.boolean().exactOptional(),
    maxDeltaTimeSeconds: z.int32().exactOptional(),
    maxFailureWaitSeconds: z.int32().exactOptional(),
    minimumQuickLoginWaitSeconds: z.int32().exactOptional(),
    notBefore: z.int32().exactOptional(),
    offlineSessionIdleTimeout: z.int32().exactOptional(),
    offlineSessionMaxLifespan: z.int32().exactOptional(),
    offlineSessionMaxLifespanEnabled: z.boolean().exactOptional(),
    otpPolicyAlgorithm: z.string().exactOptional(),
    otpPolicyDigits: z.int32().exactOptional(),
    otpPolicyInitialCounter: z.int32().exactOptional(),
    otpPolicyLookAheadWindow: z.int32().exactOptional(),
    otpPolicyPeriod: z.int32().exactOptional(),
    otpPolicyType: z.string().exactOptional(),
    otpSupportedApplications: z.array(z.string()).exactOptional(),
    passwordPolicy: z.string().exactOptional(),
    permanentLockout: z.boolean().exactOptional(),
    protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
    quickLoginCheckMilliSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    realm: z.string().exactOptional(),
    refreshTokenMaxReuse: z.int32().exactOptional(),
    registrationAllowed: z.boolean().exactOptional(),
    registrationEmailAsUsername: z.boolean().exactOptional(),
    registrationFlow: z.string().exactOptional(),
    rememberMe: z.boolean().exactOptional(),
    requiredActions: z.array(RequiredActionProviderRepresentationSchema).exactOptional(),
    resetCredentialsFlow: z.string().exactOptional(),
    resetPasswordAllowed: z.boolean().exactOptional(),
    revokeRefreshToken: z.boolean().exactOptional(),
    roles: RolesRepresentationSchema.exactOptional(),
    scopeMappings: z.array(ScopeMappingRepresentationSchema).exactOptional(),
    smtpServer: z.any().exactOptional(),
    sslRequired: z.string().exactOptional(),
    ssoSessionIdleTimeout: z.int32().exactOptional(),
    ssoSessionIdleTimeoutRememberMe: z.int32().exactOptional(),
    ssoSessionMaxLifespan: z.int32().exactOptional(),
    ssoSessionMaxLifespanRememberMe: z.int32().exactOptional(),
    supportedLocales: z.array(z.string()).exactOptional(),
    userFederationMappers: z.array(UserFederationMapperRepresentationSchema).exactOptional(),
    userFederationProviders: z.array(UserFederationProviderRepresentationSchema).exactOptional(),
    userManagedAccessAllowed: z.boolean().exactOptional(),
    users: z.array(UserRepresentationSchema).exactOptional(),
    verifyEmail: z.boolean().exactOptional(),
    waitIncrementSeconds: z.int32().exactOptional(),
    webAuthnPolicyAcceptableAaguids: z.array(z.string()).exactOptional(),
    webAuthnPolicyAttestationConveyancePreference: z.string().exactOptional(),
    webAuthnPolicyAuthenticatorAttachment: z.string().exactOptional(),
    webAuthnPolicyAvoidSameAuthenticatorRegister: z.boolean().exactOptional(),
    webAuthnPolicyCreateTimeout: z.int32().exactOptional(),
    webAuthnPolicyPasswordlessAcceptableAaguids: z.array(z.string()).exactOptional(),
    webAuthnPolicyPasswordlessAttestationConveyancePreference: z.string().exactOptional(),
    webAuthnPolicyPasswordlessAuthenticatorAttachment: z.string().exactOptional(),
    webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: z.boolean().exactOptional(),
    webAuthnPolicyPasswordlessCreateTimeout: z.int32().exactOptional(),
    webAuthnPolicyPasswordlessRequireResidentKey: z.string().exactOptional(),
    webAuthnPolicyPasswordlessRpEntityName: z.string().exactOptional(),
    webAuthnPolicyPasswordlessRpId: z.string().exactOptional(),
    webAuthnPolicyPasswordlessSignatureAlgorithms: z.array(z.string()).exactOptional(),
    webAuthnPolicyPasswordlessUserVerificationRequirement: z.string().exactOptional(),
    webAuthnPolicyRequireResidentKey: z.string().exactOptional(),
    webAuthnPolicyRpEntityName: z.string().exactOptional(),
    webAuthnPolicyRpId: z.string().exactOptional(),
    webAuthnPolicySignatureAlgorithms: z.array(z.string()).exactOptional(),
    webAuthnPolicyUserVerificationRequirement: z.string().exactOptional(),
  })
  .meta({ ref: 'RealmRepresentation' })

export type RealmRepresentation = z.infer<typeof RealmRepresentationSchema>

export const SystemInfoRepresentationSchema = z
  .object({
    fileEncoding: z.string().exactOptional(),
    javaHome: z.string().exactOptional(),
    javaRuntime: z.string().exactOptional(),
    javaVendor: z.string().exactOptional(),
    javaVersion: z.string().exactOptional(),
    javaVm: z.string().exactOptional(),
    javaVmVersion: z.string().exactOptional(),
    osArchitecture: z.string().exactOptional(),
    osName: z.string().exactOptional(),
    osVersion: z.string().exactOptional(),
    serverTime: z.string().exactOptional(),
    uptime: z.string().exactOptional(),
    uptimeMillis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    userDir: z.string().exactOptional(),
    userLocale: z.string().exactOptional(),
    userName: z.string().exactOptional(),
    userTimezone: z.string().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ ref: 'SystemInfoRepresentation' })

export type SystemInfoRepresentation = z.infer<typeof SystemInfoRepresentationSchema>

export const ServerInfoRepresentationSchema = z
  .object({
    builtinProtocolMappers: z.any().exactOptional(),
    clientImporters: z.array(z.any()).exactOptional(),
    clientInstallations: z.any().exactOptional(),
    componentTypes: z.any().exactOptional(),
    enums: z.any().exactOptional(),
    identityProviders: z.array(z.any()).exactOptional(),
    memoryInfo: MemoryInfoRepresentationSchema.exactOptional(),
    passwordPolicies: z.array(PasswordPolicyTypeRepresentationSchema).exactOptional(),
    profileInfo: ProfileInfoRepresentationSchema.exactOptional(),
    protocolMapperTypes: z.any().exactOptional(),
    providers: z.any().exactOptional(),
    socialProviders: z.array(z.any()).exactOptional(),
    systemInfo: SystemInfoRepresentationSchema.exactOptional(),
    themes: z.any().exactOptional(),
  })
  .meta({ ref: 'ServerInfoRepresentation' })

export type ServerInfoRepresentation = z.infer<typeof ServerInfoRepresentationSchema>

export const SpiInfoRepresentationSchema = z
  .object({ internal: z.boolean().exactOptional(), providers: z.any().exactOptional() })
  .meta({ ref: 'SpiInfoRepresentation' })

export type SpiInfoRepresentation = z.infer<typeof SpiInfoRepresentationSchema>

export const SynchronizationResultSchema = z
  .object({
    added: z.int32().exactOptional(),
    failed: z.int32().exactOptional(),
    ignored: z.boolean().exactOptional(),
    removed: z.int32().exactOptional(),
    status: z.string().exactOptional(),
    updated: z.int32().exactOptional(),
  })
  .meta({ ref: 'SynchronizationResult' })

export type SynchronizationResult = z.infer<typeof SynchronizationResultSchema>

export const TestLdapConnectionRepresentationSchema = z
  .object({
    action: z.string().exactOptional(),
    bindCredential: z.string().exactOptional(),
    bindDn: z.string().exactOptional(),
    componentId: z.string().exactOptional(),
    connectionTimeout: z.string().exactOptional(),
    connectionUrl: z.string().exactOptional(),
    startTls: z.string().exactOptional(),
    useTruststoreSpi: z.string().exactOptional(),
  })
  .meta({ ref: 'TestLdapConnectionRepresentation' })

export type TestLdapConnectionRepresentation = z.infer<
  typeof TestLdapConnectionRepresentationSchema
>

export const UserSessionRepresentationSchema = z
  .object({
    clients: z.any().exactOptional(),
    id: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
    lastAccess: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    userId: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ ref: 'UserSessionRepresentation' })

export type UserSessionRepresentation = z.infer<typeof UserSessionRepresentationSchema>

export const AccessTokenSecurityScheme = { scheme: 'bearer', type: 'http' }
