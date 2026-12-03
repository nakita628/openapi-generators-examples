import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddressClaimSetSchema = v.partial(
  v.object({
    country: v.string(),
    formatted: v.string(),
    locality: v.string(),
    postal_code: v.string(),
    region: v.string(),
    street_address: v.string(),
  }),
)

export type AddressClaimSet = v.InferOutput<typeof AddressClaimSetSchema>

export const PermissionSchema = v.partial(
  v.object({ claims: v.any(), rsid: v.string(), rsname: v.string(), scopes: v.array(v.string()) }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const AccessTokenAuthorizationSchema = v.partial(
  v.object({ permissions: v.array(PermissionSchema) }),
)

export type AccessTokenAuthorization = v.InferOutput<typeof AccessTokenAuthorizationSchema>

export const AccessTokenCertConfSchema = v.partial(v.object({ 'x5t#S256': v.string() }))

export type AccessTokenCertConf = v.InferOutput<typeof AccessTokenCertConfSchema>

export const AccessTokenAccessSchema = v.partial(
  v.object({ roles: v.array(v.string()), verify_caller: v.boolean() }),
)

export type AccessTokenAccess = v.InferOutput<typeof AccessTokenAccessSchema>

export const AccessTokenSchema = v.partial(
  v.object({
    acr: v.string(),
    address: AddressClaimSetSchema,
    'allowed-origins': v.array(v.string()),
    at_hash: v.string(),
    auth_time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    authorization: AccessTokenAuthorizationSchema,
    azp: v.string(),
    birthdate: v.string(),
    c_hash: v.string(),
    category: v.picklist(['INTERNAL', 'ACCESS', 'ID', 'ADMIN', 'USERINFO']),
    claims_locales: v.string(),
    cnf: AccessTokenCertConfSchema,
    email: v.string(),
    email_verified: v.boolean(),
    exp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    family_name: v.string(),
    gender: v.string(),
    given_name: v.string(),
    iat: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    iss: v.string(),
    jti: v.string(),
    locale: v.string(),
    middle_name: v.string(),
    name: v.string(),
    nbf: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    nickname: v.string(),
    nonce: v.string(),
    otherClaims: v.any(),
    phone_number: v.string(),
    phone_number_verified: v.boolean(),
    picture: v.string(),
    preferred_username: v.string(),
    profile: v.string(),
    realm_access: AccessTokenAccessSchema,
    s_hash: v.string(),
    scope: v.string(),
    session_state: v.string(),
    sub: v.string(),
    'trusted-certs': v.array(v.string()),
    typ: v.string(),
    updated_at: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    website: v.string(),
    zoneinfo: v.string(),
  }),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = v.partial(
  v.object({
    clientId: v.string(),
    ipAddress: v.string(),
    realmId: v.string(),
    userId: v.string(),
  }),
)

export type AuthDetailsRepresentation = v.InferOutput<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = v.partial(
  v.object({
    authDetails: AuthDetailsRepresentationSchema,
    error: v.string(),
    operationType: v.string(),
    realmId: v.string(),
    representation: v.string(),
    resourcePath: v.string(),
    resourceType: v.string(),
    time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AdminEventRepresentation = v.InferOutput<typeof AdminEventRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = v.partial(
  v.object({
    authenticator: v.string(),
    authenticatorConfig: v.string(),
    authenticatorFlow: v.boolean(),
    autheticatorFlow: v.boolean(),
    flowAlias: v.string(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    requirement: v.string(),
    userSetupAllowed: v.boolean(),
  }),
)

export type AuthenticationExecutionExportRepresentation = v.InferOutput<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = v.partial(
  v.object({
    alias: v.string(),
    authenticationConfig: v.string(),
    authenticationFlow: v.boolean(),
    configurable: v.boolean(),
    displayName: v.string(),
    flowId: v.string(),
    id: v.string(),
    index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    level: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    providerId: v.string(),
    requirement: v.string(),
    requirementChoices: v.array(v.string()),
  }),
)

export type AuthenticationExecutionInfoRepresentation = v.InferOutput<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = v.partial(
  v.object({
    authenticator: v.string(),
    authenticatorConfig: v.string(),
    authenticatorFlow: v.boolean(),
    autheticatorFlow: v.boolean(),
    flowId: v.string(),
    id: v.string(),
    parentFlow: v.string(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    requirement: v.string(),
  }),
)

export type AuthenticationExecutionRepresentation = v.InferOutput<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = v.partial(
  v.object({
    alias: v.string(),
    authenticationExecutions: v.array(AuthenticationExecutionExportRepresentationSchema),
    builtIn: v.boolean(),
    description: v.string(),
    id: v.string(),
    providerId: v.string(),
    topLevel: v.boolean(),
  }),
)

export type AuthenticationFlowRepresentation = v.InferOutput<
  typeof AuthenticationFlowRepresentationSchema
>

export const ConfigPropertyRepresentationSchema = v.partial(
  v.object({
    defaultValue: v.object({}),
    helpText: v.string(),
    label: v.string(),
    name: v.string(),
    options: v.array(v.string()),
    secret: v.boolean(),
    type: v.string(),
  }),
)

export type ConfigPropertyRepresentation = v.InferOutput<typeof ConfigPropertyRepresentationSchema>

export const AuthenticatorConfigInfoRepresentationSchema = v.partial(
  v.object({
    helpText: v.string(),
    name: v.string(),
    properties: v.array(ConfigPropertyRepresentationSchema),
    providerId: v.string(),
  }),
)

export type AuthenticatorConfigInfoRepresentation = v.InferOutput<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = v.partial(
  v.object({ alias: v.string(), config: v.any(), id: v.string() }),
)

export type AuthenticatorConfigRepresentation = v.InferOutput<
  typeof AuthenticatorConfigRepresentationSchema
>

export const CertificateRepresentationSchema = v.partial(
  v.object({
    certificate: v.string(),
    kid: v.string(),
    privateKey: v.string(),
    publicKey: v.string(),
  }),
)

export type CertificateRepresentation = v.InferOutput<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    expiration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ClientInitialAccessCreatePresentation = v.InferOutput<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    expiration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.string(),
    remainingCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    timestamp: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    token: v.string(),
  }),
)

export type ClientInitialAccessPresentation = v.InferOutput<
  typeof ClientInitialAccessPresentationSchema
>

export const RoleRepresentationCompositesSchema = v.partial(
  v.object({ client: v.any(), realm: v.array(v.string()) }),
)

export type RoleRepresentationComposites = v.InferOutput<typeof RoleRepresentationCompositesSchema>

export const RoleRepresentationSchema = v.partial(
  v.object({
    attributes: v.any(),
    clientRole: v.boolean(),
    composite: v.boolean(),
    composites: RoleRepresentationCompositesSchema,
    containerId: v.string(),
    description: v.string(),
    id: v.string(),
    name: v.string(),
  }),
)

export type RoleRepresentation = v.InferOutput<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = v.partial(
  v.object({ client: v.string(), id: v.string(), mappings: v.array(RoleRepresentationSchema) }),
)

export type ClientMappingsRepresentation = v.InferOutput<typeof ClientMappingsRepresentationSchema>

type PolicyRepresentationType = {
  config?: { [key: string]: unknown } | undefined
  decisionStrategy?: 'AFFIRMATIVE' | 'UNANIMOUS' | 'CONSENSUS' | undefined
  description?: string | undefined
  id?: string | undefined
  logic?: 'POSITIVE' | 'NEGATIVE' | undefined
  name?: string | undefined
  owner?: string | undefined
  policies?: string[] | undefined
  resources?: string[] | undefined
  resourcesData?: v.InferOutput<typeof ResourceRepresentationSchema>[] | undefined
  scopes?: string[] | undefined
  scopesData?: v.InferOutput<typeof ScopeRepresentationSchema>[] | undefined
  type?: string | undefined
}

export const PolicyRepresentationSchema: v.GenericSchema<PolicyRepresentationType> = v.partial(
  v.object({
    config: v.any(),
    decisionStrategy: v.picklist(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS']),
    description: v.string(),
    id: v.string(),
    logic: v.picklist(['POSITIVE', 'NEGATIVE']),
    name: v.string(),
    owner: v.string(),
    policies: v.array(v.string()),
    resources: v.array(v.string()),
    resourcesData: v.array(v.lazy(() => ResourceRepresentationSchema)),
    scopes: v.array(v.string()),
    scopesData: v.array(v.lazy(() => ScopeRepresentationSchema)),
    type: v.string(),
  }),
)

export type PolicyRepresentation = v.InferOutput<typeof PolicyRepresentationSchema>

type ResourceRepresentationType = {
  attributes?: { [key: string]: unknown } | undefined
  displayName?: string | undefined
  icon_uri?: string | undefined
  id?: string | undefined
  name?: string | undefined
  ownerManagedAccess?: boolean | undefined
  scopes?: v.InferOutput<typeof ScopeRepresentationSchema>[] | undefined
  type?: string | undefined
  uris?: string[] | undefined
}

export const ResourceRepresentationSchema: v.GenericSchema<ResourceRepresentationType> = v.partial(
  v.object({
    attributes: v.any(),
    displayName: v.string(),
    icon_uri: v.string(),
    id: v.string(),
    name: v.string(),
    ownerManagedAccess: v.boolean(),
    scopes: v.array(v.lazy(() => ScopeRepresentationSchema)),
    type: v.string(),
    uris: v.array(v.string()),
  }),
)

export type ResourceRepresentation = v.InferOutput<typeof ResourceRepresentationSchema>

type ScopeRepresentationType = {
  displayName?: string | undefined
  iconUri?: string | undefined
  id?: string | undefined
  name?: string | undefined
  policies?: v.InferOutput<typeof PolicyRepresentationSchema>[] | undefined
  resources?: v.InferOutput<typeof ResourceRepresentationSchema>[] | undefined
}

export const ScopeRepresentationSchema: v.GenericSchema<ScopeRepresentationType> = v.partial(
  v.object({
    displayName: v.string(),
    iconUri: v.string(),
    id: v.string(),
    name: v.string(),
    policies: v.array(v.lazy(() => PolicyRepresentationSchema)),
    resources: v.array(v.lazy(() => ResourceRepresentationSchema)),
  }),
)

export type ScopeRepresentation = v.InferOutput<typeof ScopeRepresentationSchema>

export const ResourceServerRepresentationSchema = v.partial(
  v.object({
    allowRemoteResourceManagement: v.boolean(),
    clientId: v.string(),
    decisionStrategy: v.picklist(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS']),
    id: v.string(),
    name: v.string(),
    policies: v.array(PolicyRepresentationSchema),
    policyEnforcementMode: v.picklist(['ENFORCING', 'PERMISSIVE', 'DISABLED']),
    resources: v.array(ResourceRepresentationSchema),
    scopes: v.array(ScopeRepresentationSchema),
  }),
)

export type ResourceServerRepresentation = v.InferOutput<typeof ResourceServerRepresentationSchema>

export const ProtocolMapperRepresentationSchema = v.partial(
  v.object({
    config: v.any(),
    id: v.string(),
    name: v.string(),
    protocol: v.string(),
    protocolMapper: v.string(),
  }),
)

export type ProtocolMapperRepresentation = v.InferOutput<typeof ProtocolMapperRepresentationSchema>

export const ClientRepresentationSchema = v.partial(
  v.object({
    access: v.any(),
    adminUrl: v.string(),
    alwaysDisplayInConsole: v.boolean(),
    attributes: v.any(),
    authenticationFlowBindingOverrides: v.any(),
    authorizationServicesEnabled: v.boolean(),
    authorizationSettings: ResourceServerRepresentationSchema,
    baseUrl: v.string(),
    bearerOnly: v.boolean(),
    clientAuthenticatorType: v.string(),
    clientId: v.string(),
    consentRequired: v.boolean(),
    defaultClientScopes: v.array(v.string()),
    defaultRoles: v.array(v.string()),
    description: v.string(),
    directAccessGrantsEnabled: v.boolean(),
    enabled: v.boolean(),
    frontchannelLogout: v.boolean(),
    fullScopeAllowed: v.boolean(),
    id: v.string(),
    implicitFlowEnabled: v.boolean(),
    name: v.string(),
    nodeReRegistrationTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    optionalClientScopes: v.array(v.string()),
    origin: v.string(),
    protocol: v.string(),
    protocolMappers: v.array(ProtocolMapperRepresentationSchema),
    publicClient: v.boolean(),
    redirectUris: v.array(v.string()),
    registeredNodes: v.any(),
    registrationAccessToken: v.string(),
    rootUrl: v.string(),
    secret: v.string(),
    serviceAccountsEnabled: v.boolean(),
    standardFlowEnabled: v.boolean(),
    surrogateAuthRequired: v.boolean(),
    webOrigins: v.array(v.string()),
  }),
)

export type ClientRepresentation = v.InferOutput<typeof ClientRepresentationSchema>

export const ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema = v.partial(
  v.object({
    containerId: v.string(),
    containerName: v.string(),
    containerType: v.string(),
    mapperId: v.string(),
    mapperName: v.string(),
    protocolMapper: v.string(),
  }),
)

export type ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentation = v.InferOutput<
  typeof ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema
>

export const ClientScopeRepresentationSchema = v.partial(
  v.object({
    attributes: v.any(),
    description: v.string(),
    id: v.string(),
    name: v.string(),
    protocol: v.string(),
    protocolMappers: v.array(ProtocolMapperRepresentationSchema),
  }),
)

export type ClientScopeRepresentation = v.InferOutput<typeof ClientScopeRepresentationSchema>

export const MultivaluedHashMapSchema = v.partial(
  v.object({
    empty: v.boolean(),
    loadFactor: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    threshold: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type MultivaluedHashMap = v.InferOutput<typeof MultivaluedHashMapSchema>

export const ComponentExportRepresentationSchema = v.partial(
  v.object({
    config: MultivaluedHashMapSchema,
    id: v.string(),
    name: v.string(),
    providerId: v.string(),
    subComponents: MultivaluedHashMapSchema,
    subType: v.string(),
  }),
)

export type ComponentExportRepresentation = v.InferOutput<
  typeof ComponentExportRepresentationSchema
>

export const ComponentRepresentationSchema = v.partial(
  v.object({
    config: MultivaluedHashMapSchema,
    id: v.string(),
    name: v.string(),
    parentId: v.string(),
    providerId: v.string(),
    providerType: v.string(),
    subType: v.string(),
  }),
)

export type ComponentRepresentation = v.InferOutput<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = v.partial(
  v.object({
    helpText: v.string(),
    id: v.string(),
    metadata: v.any(),
    properties: v.array(ConfigPropertyRepresentationSchema),
  }),
)

export type ComponentTypeRepresentation = v.InferOutput<typeof ComponentTypeRepresentationSchema>

export const CredentialRepresentationSchema = v.partial(
  v.object({
    createdDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    credentialData: v.string(),
    id: v.string(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    secretData: v.string(),
    temporary: v.boolean(),
    type: v.string(),
    userLabel: v.string(),
    value: v.string(),
  }),
)

export type CredentialRepresentation = v.InferOutput<typeof CredentialRepresentationSchema>

export const EventRepresentationSchema = v.partial(
  v.object({
    clientId: v.string(),
    details: v.any(),
    error: v.string(),
    ipAddress: v.string(),
    realmId: v.string(),
    sessionId: v.string(),
    time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.string(),
    userId: v.string(),
  }),
)

export type EventRepresentation = v.InferOutput<typeof EventRepresentationSchema>

export const FederatedIdentityRepresentationSchema = v.partial(
  v.object({ identityProvider: v.string(), userId: v.string(), userName: v.string() }),
)

export type FederatedIdentityRepresentation = v.InferOutput<
  typeof FederatedIdentityRepresentationSchema
>

export const GlobalRequestResultSchema = v.partial(
  v.object({ failedRequests: v.array(v.string()), successRequests: v.array(v.string()) }),
)

export type GlobalRequestResult = v.InferOutput<typeof GlobalRequestResultSchema>

type GroupRepresentationType = {
  access?: { [key: string]: unknown } | undefined
  attributes?: { [key: string]: unknown } | undefined
  clientRoles?: { [key: string]: unknown } | undefined
  id?: string | undefined
  name?: string | undefined
  path?: string | undefined
  realmRoles?: string[] | undefined
  subGroups?: GroupRepresentationType[] | undefined
}

export const GroupRepresentationSchema: v.GenericSchema<GroupRepresentationType> = v.partial(
  v.object({
    access: v.any(),
    attributes: v.any(),
    clientRoles: v.any(),
    id: v.string(),
    name: v.string(),
    path: v.string(),
    realmRoles: v.array(v.string()),
    subGroups: v.array(v.lazy(() => GroupRepresentationSchema)),
  }),
)

export type GroupRepresentation = v.InferOutput<typeof GroupRepresentationSchema>

export const IdentityProviderMapperRepresentationSchema = v.partial(
  v.object({
    config: v.any(),
    id: v.string(),
    identityProviderAlias: v.string(),
    identityProviderMapper: v.string(),
    name: v.string(),
  }),
)

export type IdentityProviderMapperRepresentation = v.InferOutput<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderRepresentationSchema = v.partial(
  v.object({
    addReadTokenRoleOnCreate: v.boolean(),
    alias: v.string(),
    config: v.any(),
    displayName: v.string(),
    enabled: v.boolean(),
    firstBrokerLoginFlowAlias: v.string(),
    internalId: v.string(),
    linkOnly: v.boolean(),
    postBrokerLoginFlowAlias: v.string(),
    providerId: v.string(),
    storeToken: v.boolean(),
    trustEmail: v.boolean(),
  }),
)

export type IdentityProviderRepresentation = v.InferOutput<
  typeof IdentityProviderRepresentationSchema
>

export const KeyStoreConfigSchema = v.partial(
  v.object({
    format: v.string(),
    keyAlias: v.string(),
    keyPassword: v.string(),
    realmAlias: v.string(),
    realmCertificate: v.boolean(),
    storePassword: v.string(),
  }),
)

export type KeyStoreConfig = v.InferOutput<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationKeyMetadataRepresentationSchema = v.partial(
  v.object({
    algorithm: v.string(),
    certificate: v.string(),
    kid: v.string(),
    providerId: v.string(),
    providerPriority: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    publicKey: v.string(),
    status: v.string(),
    type: v.string(),
  }),
)

export type KeysMetadataRepresentationKeyMetadataRepresentation = v.InferOutput<
  typeof KeysMetadataRepresentationKeyMetadataRepresentationSchema
>

export const KeysMetadataRepresentationSchema = v.partial(
  v.object({
    active: v.any(),
    keys: v.array(KeysMetadataRepresentationKeyMetadataRepresentationSchema),
  }),
)

export type KeysMetadataRepresentation = v.InferOutput<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = v.partial(
  v.object({ enabled: v.boolean(), resource: v.string(), scopePermissions: v.any() }),
)

export type ManagementPermissionReference = v.InferOutput<
  typeof ManagementPermissionReferenceSchema
>

export const MappingsRepresentationSchema = v.partial(
  v.object({ clientMappings: v.any(), realmMappings: v.array(RoleRepresentationSchema) }),
)

export type MappingsRepresentation = v.InferOutput<typeof MappingsRepresentationSchema>

export const MemoryInfoRepresentationSchema = v.partial(
  v.object({
    free: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    freeFormated: v.string(),
    freePercentage: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalFormated: v.string(),
    used: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    usedFormated: v.string(),
  }),
)

export type MemoryInfoRepresentation = v.InferOutput<typeof MemoryInfoRepresentationSchema>

export const RolesRepresentationSchema = v.partial(
  v.object({ client: v.any(), realm: v.array(RoleRepresentationSchema) }),
)

export type RolesRepresentation = v.InferOutput<typeof RolesRepresentationSchema>

export const UserConsentRepresentationSchema = v.partial(
  v.object({
    clientId: v.string(),
    createdDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    grantedClientScopes: v.array(v.string()),
    lastUpdatedDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type UserConsentRepresentation = v.InferOutput<typeof UserConsentRepresentationSchema>

export const UserRepresentationSchema = v.partial(
  v.object({
    access: v.any(),
    attributes: v.any(),
    clientConsents: v.array(UserConsentRepresentationSchema),
    clientRoles: v.any(),
    createdTimestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    credentials: v.array(CredentialRepresentationSchema),
    disableableCredentialTypes: v.array(v.string()),
    email: v.string(),
    emailVerified: v.boolean(),
    enabled: v.boolean(),
    federatedIdentities: v.array(FederatedIdentityRepresentationSchema),
    federationLink: v.string(),
    firstName: v.string(),
    groups: v.array(v.string()),
    id: v.string(),
    lastName: v.string(),
    notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    origin: v.string(),
    realmRoles: v.array(v.string()),
    requiredActions: v.array(v.string()),
    self: v.string(),
    serviceAccountClientId: v.string(),
    username: v.string(),
  }),
)

export type UserRepresentation = v.InferOutput<typeof UserRepresentationSchema>

export const PartialImportRepresentationSchema = v.partial(
  v.object({
    clients: v.array(ClientRepresentationSchema),
    groups: v.array(GroupRepresentationSchema),
    identityProviders: v.array(IdentityProviderRepresentationSchema),
    ifResourceExists: v.string(),
    policy: v.picklist(['SKIP', 'OVERWRITE', 'FAIL']),
    roles: RolesRepresentationSchema,
    users: v.array(UserRepresentationSchema),
  }),
)

export type PartialImportRepresentation = v.InferOutput<typeof PartialImportRepresentationSchema>

export const PasswordPolicyTypeRepresentationSchema = v.partial(
  v.object({
    configType: v.string(),
    defaultValue: v.string(),
    displayName: v.string(),
    id: v.string(),
    multipleSupported: v.boolean(),
  }),
)

export type PasswordPolicyTypeRepresentation = v.InferOutput<
  typeof PasswordPolicyTypeRepresentationSchema
>

export const ProfileInfoRepresentationSchema = v.partial(
  v.object({
    disabledFeatures: v.array(v.string()),
    experimentalFeatures: v.array(v.string()),
    name: v.string(),
    previewFeatures: v.array(v.string()),
  }),
)

export type ProfileInfoRepresentation = v.InferOutput<typeof ProfileInfoRepresentationSchema>

export const ProviderRepresentationSchema = v.partial(
  v.object({
    operationalInfo: v.any(),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ProviderRepresentation = v.InferOutput<typeof ProviderRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = v.partial(
  v.object({
    adminEventsDetailsEnabled: v.boolean(),
    adminEventsEnabled: v.boolean(),
    enabledEventTypes: v.array(v.string()),
    eventsEnabled: v.boolean(),
    eventsExpiration: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    eventsListeners: v.array(v.string()),
  }),
)

export type RealmEventsConfigRepresentation = v.InferOutput<
  typeof RealmEventsConfigRepresentationSchema
>

export const RequiredActionProviderRepresentationSchema = v.partial(
  v.object({
    alias: v.string(),
    config: v.any(),
    defaultAction: v.boolean(),
    enabled: v.boolean(),
    name: v.string(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    providerId: v.string(),
  }),
)

export type RequiredActionProviderRepresentation = v.InferOutput<
  typeof RequiredActionProviderRepresentationSchema
>

export const ScopeMappingRepresentationSchema = v.partial(
  v.object({
    client: v.string(),
    clientScope: v.string(),
    roles: v.array(v.string()),
    self: v.string(),
  }),
)

export type ScopeMappingRepresentation = v.InferOutput<typeof ScopeMappingRepresentationSchema>

export const UserFederationMapperRepresentationSchema = v.partial(
  v.object({
    config: v.any(),
    federationMapperType: v.string(),
    federationProviderDisplayName: v.string(),
    id: v.string(),
    name: v.string(),
  }),
)

export type UserFederationMapperRepresentation = v.InferOutput<
  typeof UserFederationMapperRepresentationSchema
>

export const UserFederationProviderRepresentationSchema = v.partial(
  v.object({
    changedSyncPeriod: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    config: v.any(),
    displayName: v.string(),
    fullSyncPeriod: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.string(),
    lastSync: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    providerName: v.string(),
  }),
)

export type UserFederationProviderRepresentation = v.InferOutput<
  typeof UserFederationProviderRepresentationSchema
>

export const RealmRepresentationSchema = v.partial(
  v.object({
    accessCodeLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    accessCodeLifespanLogin: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    accessCodeLifespanUserAction: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    accessTokenLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    accessTokenLifespanForImplicitFlow: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    accountTheme: v.string(),
    actionTokenGeneratedByAdminLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    actionTokenGeneratedByUserLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    adminEventsDetailsEnabled: v.boolean(),
    adminEventsEnabled: v.boolean(),
    adminTheme: v.string(),
    attributes: v.any(),
    authenticationFlows: v.array(AuthenticationFlowRepresentationSchema),
    authenticatorConfig: v.array(AuthenticatorConfigRepresentationSchema),
    browserFlow: v.string(),
    browserSecurityHeaders: v.any(),
    bruteForceProtected: v.boolean(),
    clientAuthenticationFlow: v.string(),
    clientScopeMappings: v.any(),
    clientScopes: v.array(ClientScopeRepresentationSchema),
    clientSessionIdleTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    clientSessionMaxLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    clients: v.array(ClientRepresentationSchema),
    components: MultivaluedHashMapSchema,
    defaultDefaultClientScopes: v.array(v.string()),
    defaultGroups: v.array(v.string()),
    defaultLocale: v.string(),
    defaultOptionalClientScopes: v.array(v.string()),
    defaultRoles: v.array(v.string()),
    defaultSignatureAlgorithm: v.string(),
    directGrantFlow: v.string(),
    displayName: v.string(),
    displayNameHtml: v.string(),
    dockerAuthenticationFlow: v.string(),
    duplicateEmailsAllowed: v.boolean(),
    editUsernameAllowed: v.boolean(),
    emailTheme: v.string(),
    enabled: v.boolean(),
    enabledEventTypes: v.array(v.string()),
    eventsEnabled: v.boolean(),
    eventsExpiration: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    eventsListeners: v.array(v.string()),
    failureFactor: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    federatedUsers: v.array(UserRepresentationSchema),
    groups: v.array(GroupRepresentationSchema),
    id: v.string(),
    identityProviderMappers: v.array(IdentityProviderMapperRepresentationSchema),
    identityProviders: v.array(IdentityProviderRepresentationSchema),
    internationalizationEnabled: v.boolean(),
    keycloakVersion: v.string(),
    loginTheme: v.string(),
    loginWithEmailAllowed: v.boolean(),
    maxDeltaTimeSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxFailureWaitSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    minimumQuickLoginWaitSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    offlineSessionIdleTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    offlineSessionMaxLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    offlineSessionMaxLifespanEnabled: v.boolean(),
    otpPolicyAlgorithm: v.string(),
    otpPolicyDigits: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    otpPolicyInitialCounter: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    otpPolicyLookAheadWindow: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    otpPolicyPeriod: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    otpPolicyType: v.string(),
    otpSupportedApplications: v.array(v.string()),
    passwordPolicy: v.string(),
    permanentLockout: v.boolean(),
    protocolMappers: v.array(ProtocolMapperRepresentationSchema),
    quickLoginCheckMilliSeconds: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    realm: v.string(),
    refreshTokenMaxReuse: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    registrationAllowed: v.boolean(),
    registrationEmailAsUsername: v.boolean(),
    registrationFlow: v.string(),
    rememberMe: v.boolean(),
    requiredActions: v.array(RequiredActionProviderRepresentationSchema),
    resetCredentialsFlow: v.string(),
    resetPasswordAllowed: v.boolean(),
    revokeRefreshToken: v.boolean(),
    roles: RolesRepresentationSchema,
    scopeMappings: v.array(ScopeMappingRepresentationSchema),
    smtpServer: v.any(),
    sslRequired: v.string(),
    ssoSessionIdleTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ssoSessionIdleTimeoutRememberMe: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ssoSessionMaxLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ssoSessionMaxLifespanRememberMe: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    supportedLocales: v.array(v.string()),
    userFederationMappers: v.array(UserFederationMapperRepresentationSchema),
    userFederationProviders: v.array(UserFederationProviderRepresentationSchema),
    userManagedAccessAllowed: v.boolean(),
    users: v.array(UserRepresentationSchema),
    verifyEmail: v.boolean(),
    waitIncrementSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    webAuthnPolicyAcceptableAaguids: v.array(v.string()),
    webAuthnPolicyAttestationConveyancePreference: v.string(),
    webAuthnPolicyAuthenticatorAttachment: v.string(),
    webAuthnPolicyAvoidSameAuthenticatorRegister: v.boolean(),
    webAuthnPolicyCreateTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    webAuthnPolicyPasswordlessAcceptableAaguids: v.array(v.string()),
    webAuthnPolicyPasswordlessAttestationConveyancePreference: v.string(),
    webAuthnPolicyPasswordlessAuthenticatorAttachment: v.string(),
    webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: v.boolean(),
    webAuthnPolicyPasswordlessCreateTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    webAuthnPolicyPasswordlessRequireResidentKey: v.string(),
    webAuthnPolicyPasswordlessRpEntityName: v.string(),
    webAuthnPolicyPasswordlessRpId: v.string(),
    webAuthnPolicyPasswordlessSignatureAlgorithms: v.array(v.string()),
    webAuthnPolicyPasswordlessUserVerificationRequirement: v.string(),
    webAuthnPolicyRequireResidentKey: v.string(),
    webAuthnPolicyRpEntityName: v.string(),
    webAuthnPolicyRpId: v.string(),
    webAuthnPolicySignatureAlgorithms: v.array(v.string()),
    webAuthnPolicyUserVerificationRequirement: v.string(),
  }),
)

export type RealmRepresentation = v.InferOutput<typeof RealmRepresentationSchema>

export const SystemInfoRepresentationSchema = v.partial(
  v.object({
    fileEncoding: v.string(),
    javaHome: v.string(),
    javaRuntime: v.string(),
    javaVendor: v.string(),
    javaVersion: v.string(),
    javaVm: v.string(),
    javaVmVersion: v.string(),
    osArchitecture: v.string(),
    osName: v.string(),
    osVersion: v.string(),
    serverTime: v.string(),
    uptime: v.string(),
    uptimeMillis: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    userDir: v.string(),
    userLocale: v.string(),
    userName: v.string(),
    userTimezone: v.string(),
    version: v.string(),
  }),
)

export type SystemInfoRepresentation = v.InferOutput<typeof SystemInfoRepresentationSchema>

export const ServerInfoRepresentationSchema = v.partial(
  v.object({
    builtinProtocolMappers: v.any(),
    clientImporters: v.array(v.any()),
    clientInstallations: v.any(),
    componentTypes: v.any(),
    enums: v.any(),
    identityProviders: v.array(v.any()),
    memoryInfo: MemoryInfoRepresentationSchema,
    passwordPolicies: v.array(PasswordPolicyTypeRepresentationSchema),
    profileInfo: ProfileInfoRepresentationSchema,
    protocolMapperTypes: v.any(),
    providers: v.any(),
    socialProviders: v.array(v.any()),
    systemInfo: SystemInfoRepresentationSchema,
    themes: v.any(),
  }),
)

export type ServerInfoRepresentation = v.InferOutput<typeof ServerInfoRepresentationSchema>

export const SpiInfoRepresentationSchema = v.partial(
  v.object({ internal: v.boolean(), providers: v.any() }),
)

export type SpiInfoRepresentation = v.InferOutput<typeof SpiInfoRepresentationSchema>

export const SynchronizationResultSchema = v.partial(
  v.object({
    added: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    failed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ignored: v.boolean(),
    removed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    status: v.string(),
    updated: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SynchronizationResult = v.InferOutput<typeof SynchronizationResultSchema>

export const TestLdapConnectionRepresentationSchema = v.partial(
  v.object({
    action: v.string(),
    bindCredential: v.string(),
    bindDn: v.string(),
    componentId: v.string(),
    connectionTimeout: v.string(),
    connectionUrl: v.string(),
    startTls: v.string(),
    useTruststoreSpi: v.string(),
  }),
)

export type TestLdapConnectionRepresentation = v.InferOutput<
  typeof TestLdapConnectionRepresentationSchema
>

export const UserSessionRepresentationSchema = v.partial(
  v.object({
    clients: v.any(),
    id: v.string(),
    ipAddress: v.string(),
    lastAccess: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    start: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    userId: v.string(),
    username: v.string(),
  }),
)

export type UserSessionRepresentation = v.InferOutput<typeof UserSessionRepresentationSchema>

export const AccessTokenSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getHandler = defineHandler({ response: ServerInfoRepresentationSchema })

export const postHandler = defineHandler({ json: RealmRepresentationSchema })

export const getIdNameHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.any(),
})

export const getRealmHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: RealmRepresentationSchema,
})

export const putRealmHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: RealmRepresentationSchema,
})

export const deleteRealmHandler = defineHandler({ param: v.object({ realm: v.string() }) })

export const getRealmAdminEventsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      authClient: v.string(),
      authIpAddress: v.string(),
      authRealm: v.string(),
      authUser: v.string(),
      dateFrom: v.string(),
      dateTo: v.string(),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      operationTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      resourcePath: v.string(),
      resourceTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.array(AdminEventRepresentationSchema),
})

export const deleteRealmAdminEventsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
})

export const deleteRealmAttackDetectionBruteForceUsersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
})

export const getRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: v.object({ realm: v.string(), userId: v.string() }),
  response: v.any(),
})

export const deleteRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: v.object({ realm: v.string(), userId: v.string() }),
})

export const getRealmAuthenticationAuthenticatorProvidersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.any()),
})

export const getRealmAuthenticationClientAuthenticatorProvidersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.any()),
})

export const getRealmAuthenticationConfigDescriptionProviderIdHandler = defineHandler({
  param: v.object({ realm: v.string(), providerId: v.string() }),
  response: AuthenticatorConfigInfoRepresentationSchema,
})

export const getRealmAuthenticationConfigIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: AuthenticatorConfigRepresentationSchema,
})

export const putRealmAuthenticationConfigIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: AuthenticatorConfigRepresentationSchema,
})

export const deleteRealmAuthenticationConfigIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const postRealmAuthenticationExecutionsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: AuthenticationExecutionRepresentationSchema,
})

export const getRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ realm: v.string(), executionId: v.string() }),
})

export const deleteRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ realm: v.string(), executionId: v.string() }),
})

export const postRealmAuthenticationExecutionsExecutionIdConfigHandler = defineHandler({
  param: v.object({ realm: v.string(), executionId: v.string() }),
  json: AuthenticatorConfigRepresentationSchema,
})

export const postRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler = defineHandler({
  param: v.object({ realm: v.string(), executionId: v.string() }),
})

export const postRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler = defineHandler({
  param: v.object({ realm: v.string(), executionId: v.string() }),
})

export const getRealmAuthenticationFlowsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(AuthenticationFlowRepresentationSchema),
})

export const postRealmAuthenticationFlowsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: AuthenticationFlowRepresentationSchema,
})

export const postRealmAuthenticationFlowsFlowAliasCopyHandler = defineHandler({
  param: v.object({ realm: v.string(), flowAlias: v.string() }),
  json: v.any(),
})

export const getRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: v.object({ realm: v.string(), flowAlias: v.string() }),
})

export const putRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: v.object({ realm: v.string(), flowAlias: v.string() }),
  json: AuthenticationExecutionInfoRepresentationSchema,
})

export const postRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler = defineHandler({
  param: v.object({ realm: v.string(), flowAlias: v.string() }),
  json: v.any(),
})

export const postRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler = defineHandler({
  param: v.object({ realm: v.string(), flowAlias: v.string() }),
  json: v.any(),
})

export const getRealmAuthenticationFlowsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: AuthenticationFlowRepresentationSchema,
})

export const putRealmAuthenticationFlowsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: AuthenticationFlowRepresentationSchema,
})

export const deleteRealmAuthenticationFlowsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const getRealmAuthenticationFormActionProvidersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.any()),
})

export const getRealmAuthenticationFormProvidersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.any()),
})

export const getRealmAuthenticationPerClientConfigDescriptionHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.any(),
})

export const postRealmAuthenticationRegisterRequiredActionHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: v.any(),
})

export const getRealmAuthenticationRequiredActionsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(RequiredActionProviderRepresentationSchema),
})

export const getRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  response: RequiredActionProviderRepresentationSchema,
})

export const putRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  json: RequiredActionProviderRepresentationSchema,
})

export const deleteRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
})

export const postRealmAuthenticationRequiredActionsAliasLowerPriorityHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
})

export const postRealmAuthenticationRequiredActionsAliasRaisePriorityHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
})

export const getRealmAuthenticationUnregisteredRequiredActionsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.any()),
})

export const postRealmClearKeysCacheHandler = defineHandler({
  param: v.object({ realm: v.string() }),
})

export const postRealmClearRealmCacheHandler = defineHandler({
  param: v.object({ realm: v.string() }),
})

export const postRealmClearUserCacheHandler = defineHandler({
  param: v.object({ realm: v.string() }),
})

export const postRealmClientDescriptionConverterHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: ClientRepresentationSchema,
})

export const getRealmClientRegistrationPolicyProvidersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(ComponentTypeRepresentationSchema),
})

export const getRealmClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(ClientScopeRepresentationSchema),
})

export const postRealmClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ClientScopeRepresentationSchema,
})

export const getRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: v.object({ realm: v.string(), id1: v.string(), id2: v.string() }),
  response: ProtocolMapperRepresentationSchema,
})

export const putRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: v.object({ realm: v.string(), id1: v.string(), id2: v.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const deleteRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: v.object({ realm: v.string(), id1: v.string(), id2: v.string() }),
})

export const getRealmClientScopesIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: ClientScopeRepresentationSchema,
})

export const putRealmClientScopesIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: ClientScopeRepresentationSchema,
})

export const deleteRealmClientScopesIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const postRealmClientScopesIdProtocolMappersAddModelsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.array(ProtocolMapperRepresentationSchema),
})

export const getRealmClientScopesIdProtocolMappersModelsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(ProtocolMapperRepresentationSchema),
})

export const postRealmClientScopesIdProtocolMappersModelsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const getRealmClientScopesIdProtocolMappersProtocolProtocolHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), protocol: v.string() }),
  response: v.array(ProtocolMapperRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: MappingsRepresentationSchema,
})

export const getRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsClientsClientAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsClientsClientCompositeHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsRealmAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsRealmCompositeHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmClientSessionStatsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.any()),
})

export const getRealmClientsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      clientId: v.string(),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      search: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      viewableOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ClientRepresentationSchema),
})

export const postRealmClientsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ClientRepresentationSchema,
})

export const getRealmClientsInitialAccessHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(ClientInitialAccessPresentationSchema),
})

export const postRealmClientsInitialAccessHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ClientInitialAccessCreatePresentationSchema,
  response: ClientInitialAccessPresentationSchema,
})

export const deleteRealmClientsInitialAccessIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const getRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: v.object({ realm: v.string(), id1: v.string(), id2: v.string() }),
  response: ProtocolMapperRepresentationSchema,
})

export const putRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: v.object({ realm: v.string(), id1: v.string(), id2: v.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const deleteRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: v.object({ realm: v.string(), id1: v.string(), id2: v.string() }),
})

export const getRealmClientsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: ClientRepresentationSchema,
})

export const putRealmClientsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: ClientRepresentationSchema,
})

export const deleteRealmClientsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const getRealmClientsIdCertificatesAttrHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), attr: v.string() }),
  response: CertificateRepresentationSchema,
})

export const postRealmClientsIdCertificatesAttrDownloadHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), attr: v.string() }),
  json: KeyStoreConfigSchema,
})

export const postRealmClientsIdCertificatesAttrGenerateHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), attr: v.string() }),
  response: CertificateRepresentationSchema,
})

export const postRealmClientsIdCertificatesAttrGenerateAndDownloadHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), attr: v.string() }),
  json: KeyStoreConfigSchema,
})

export const postRealmClientsIdCertificatesAttrUploadHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), attr: v.string() }),
  response: CertificateRepresentationSchema,
})

export const postRealmClientsIdCertificatesAttrUploadCertificateHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), attr: v.string() }),
  response: CertificateRepresentationSchema,
})

export const getRealmClientsIdClientSecretHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: CredentialRepresentationSchema,
})

export const postRealmClientsIdClientSecretHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: CredentialRepresentationSchema,
})

export const getRealmClientsIdDefaultClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(ClientScopeRepresentationSchema),
})

export const putRealmClientsIdDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }),
})

export const deleteRealmClientsIdDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }),
})

export const getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(v.object({ scope: v.string(), userId: v.string() })),
  response: AccessTokenSchema,
})

export const getRealmClientsIdEvaluateScopesProtocolMappersHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(v.object({ scope: v.string() })),
  response: v.array(ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema),
})

export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler =
  defineHandler({
    param: v.object({ realm: v.string(), id: v.string(), roleContainerId: v.string() }),
    query: v.partial(v.object({ scope: v.string() })),
    response: v.array(RoleRepresentationSchema),
  })

export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler =
  defineHandler({
    param: v.object({ realm: v.string(), id: v.string(), roleContainerId: v.string() }),
    query: v.partial(v.object({ scope: v.string() })),
    response: v.array(RoleRepresentationSchema),
  })

export const getRealmClientsIdInstallationProvidersProviderIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), providerId: v.string() }),
})

export const getRealmClientsIdManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmClientsIdManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const postRealmClientsIdNodesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.any(),
})

export const deleteRealmClientsIdNodesNodeHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), node: v.string() }),
})

export const getRealmClientsIdOfflineSessionCountHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.any(),
})

export const getRealmClientsIdOfflineSessionsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(UserSessionRepresentationSchema),
})

export const getRealmClientsIdOptionalClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(ClientScopeRepresentationSchema),
})

export const putRealmClientsIdOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }),
})

export const deleteRealmClientsIdOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }),
})

export const postRealmClientsIdProtocolMappersAddModelsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.array(ProtocolMapperRepresentationSchema),
})

export const getRealmClientsIdProtocolMappersModelsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(ProtocolMapperRepresentationSchema),
})

export const postRealmClientsIdProtocolMappersModelsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const getRealmClientsIdProtocolMappersProtocolProtocolHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), protocol: v.string() }),
  response: v.array(ProtocolMapperRepresentationSchema),
})

export const postRealmClientsIdPushRevocationHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: GlobalRequestResultSchema,
})

export const postRealmClientsIdRegistrationAccessTokenHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: ClientRepresentationSchema,
})

export const getRealmClientsIdRolesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      briefRepresentation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      search: v.string(),
    }),
  ),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmClientsIdRolesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: RoleRepresentationSchema,
})

export const getRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }),
  response: RoleRepresentationSchema,
})

export const putRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }),
  json: RoleRepresentationSchema,
})

export const deleteRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }),
})

export const getRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getRealmClientsIdRolesRoleNameCompositesClientsClientHandler = defineHandler({
  param: v.object({
    realm: v.string(),
    id: v.string(),
    'role-name': v.string(),
    client: v.string(),
  }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmClientsIdRolesRoleNameCompositesRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmClientsIdRolesRoleNameGroupsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }),
  query: v.partial(
    v.object({
      briefRepresentation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(GroupRepresentationSchema),
})

export const getRealmClientsIdRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmClientsIdRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmClientsIdRolesRoleNameUsersHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }),
  query: v.partial(
    v.object({
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(UserRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: MappingsRepresentationSchema,
})

export const getRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsClientsClientAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsClientsClientCompositeHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsRealmAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsRealmCompositeHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmClientsIdServiceAccountUserHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: UserRepresentationSchema,
})

export const getRealmClientsIdSessionCountHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.any(),
})

export const getRealmClientsIdTestNodesAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: GlobalRequestResultSchema,
})

export const getRealmClientsIdUserSessionsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(UserSessionRepresentationSchema),
})

export const getRealmComponentsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(v.object({ name: v.string(), parent: v.string(), type: v.string() })),
  response: v.array(ComponentRepresentationSchema),
})

export const postRealmComponentsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ComponentRepresentationSchema,
})

export const getRealmComponentsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: ComponentRepresentationSchema,
})

export const putRealmComponentsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: ComponentRepresentationSchema,
})

export const deleteRealmComponentsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const getRealmComponentsIdSubComponentTypesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(v.object({ type: v.string() })),
  response: v.array(ComponentTypeRepresentationSchema),
})

export const getRealmCredentialRegistratorsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.string()),
})

export const getRealmDefaultDefaultClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(ClientScopeRepresentationSchema),
})

export const putRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), clientScopeId: v.string() }),
})

export const deleteRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), clientScopeId: v.string() }),
})

export const getRealmDefaultGroupsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(GroupRepresentationSchema),
})

export const putRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), groupId: v.string() }),
})

export const deleteRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), groupId: v.string() }),
})

export const getRealmDefaultOptionalClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(ClientScopeRepresentationSchema),
})

export const putRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), clientScopeId: v.string() }),
})

export const deleteRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), clientScopeId: v.string() }),
})

export const getRealmEventsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      client: v.string(),
      dateFrom: v.string(),
      dateTo: v.string(),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ipAddress: v.string(),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      type: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      user: v.string(),
    }),
  ),
  response: v.array(EventRepresentationSchema),
})

export const deleteRealmEventsHandler = defineHandler({ param: v.object({ realm: v.string() }) })

export const getRealmEventsConfigHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: RealmEventsConfigRepresentationSchema,
})

export const putRealmEventsConfigHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: RealmEventsConfigRepresentationSchema,
})

export const getRealmGroupByPathPathHandler = defineHandler({
  param: v.object({ realm: v.string(), path: v.string() }),
  response: GroupRepresentationSchema,
})

export const getRealmGroupsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      briefRepresentation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      search: v.string(),
    }),
  ),
  response: v.array(GroupRepresentationSchema),
})

export const postRealmGroupsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: GroupRepresentationSchema,
})

export const getRealmGroupsCountHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      search: v.string(),
      top: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.any(),
})

export const getRealmGroupsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: GroupRepresentationSchema,
})

export const putRealmGroupsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: GroupRepresentationSchema,
})

export const deleteRealmGroupsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const postRealmGroupsIdChildrenHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: GroupRepresentationSchema,
})

export const getRealmGroupsIdManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmGroupsIdManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmGroupsIdMembersHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      briefRepresentation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(UserRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: MappingsRepresentationSchema,
})

export const getRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsClientsClientAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsClientsClientCompositeHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmIdentityProviderImportConfigHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.any(),
})

export const getRealmIdentityProviderInstancesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(IdentityProviderRepresentationSchema),
})

export const postRealmIdentityProviderInstancesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: IdentityProviderRepresentationSchema,
})

export const getRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  response: IdentityProviderRepresentationSchema,
})

export const putRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  json: IdentityProviderRepresentationSchema,
})

export const deleteRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
})

export const getRealmIdentityProviderInstancesAliasExportHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  query: v.partial(v.object({ format: v.string() })),
})

export const getRealmIdentityProviderInstancesAliasManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmIdentityProviderInstancesAliasManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmIdentityProviderInstancesAliasMapperTypesHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
})

export const getRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  response: v.array(IdentityProviderMapperRepresentationSchema),
})

export const postRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  json: IdentityProviderMapperRepresentationSchema,
})

export const getRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string(), id: v.string() }),
  response: IdentityProviderMapperRepresentationSchema,
})

export const putRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string(), id: v.string() }),
  json: IdentityProviderMapperRepresentationSchema,
})

export const deleteRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string(), id: v.string() }),
})

export const getRealmIdentityProviderProvidersProviderIdHandler = defineHandler({
  param: v.object({ realm: v.string(), provider_id: v.string() }),
})

export const getRealmKeysHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: KeysMetadataRepresentationSchema,
})

export const postRealmLogoutAllHandler = defineHandler({ param: v.object({ realm: v.string() }) })

export const postRealmPartialExportHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      exportClients: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      exportGroupsAndRoles: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: RealmRepresentationSchema,
})

export const postRealmPartialImportHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: PartialImportRepresentationSchema,
})

export const postRealmPushRevocationHandler = defineHandler({
  param: v.object({ realm: v.string() }),
})

export const getRealmRolesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      briefRepresentation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      search: v.string(),
    }),
  ),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmRolesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: RoleRepresentationSchema,
})

export const getRealmRolesByIdRoleIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  response: RoleRepresentationSchema,
})

export const putRealmRolesByIdRoleIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  json: RoleRepresentationSchema,
})

export const deleteRealmRolesByIdRoleIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
})

export const getRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getRealmRolesByIdRoleIdCompositesClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmRolesByIdRoleIdCompositesRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  response: RoleRepresentationSchema,
})

export const putRealmRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  json: RoleRepresentationSchema,
})

export const deleteRealmRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
})

export const getRealmRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteRealmRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getRealmRolesRoleNameCompositesClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmRolesRoleNameCompositesRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmRolesRoleNameGroupsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  query: v.partial(
    v.object({
      briefRepresentation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(GroupRepresentationSchema),
})

export const getRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmRolesRoleNameUsersHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  query: v.partial(
    v.object({
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(UserRepresentationSchema),
})

export const deleteRealmSessionsSessionHandler = defineHandler({
  param: v.object({ realm: v.string(), session: v.string() }),
})

export const postRealmTestLDAPConnectionHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: TestLdapConnectionRepresentationSchema,
})

export const postRealmTestSMTPConnectionHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: v.any(),
})

export const getRealmUserStorageIdNameHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.any(),
})

export const postRealmUserStorageIdRemoveImportedUsersHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const postRealmUserStorageIdSyncHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(v.object({ action: v.string() })),
  response: SynchronizationResultSchema,
})

export const postRealmUserStorageIdUnlinkUsersHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const postRealmUserStorageParentIdMappersIdSyncHandler = defineHandler({
  param: v.object({ realm: v.string(), parentId: v.string(), id: v.string() }),
  query: v.partial(v.object({ direction: v.string() })),
  response: SynchronizationResultSchema,
})

export const getRealmUsersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      briefRepresentation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      email: v.string(),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      firstName: v.string(),
      lastName: v.string(),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      search: v.string(),
      username: v.string(),
    }),
  ),
  response: v.array(UserRepresentationSchema),
})

export const postRealmUsersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: UserRepresentationSchema,
})

export const getRealmUsersManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmUsersManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmUsersCountHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      email: v.string(),
      firstName: v.string(),
      lastName: v.string(),
      search: v.string(),
      username: v.string(),
    }),
  ),
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getRealmUsersIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: UserRepresentationSchema,
})

export const putRealmUsersIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: UserRepresentationSchema,
})

export const deleteRealmUsersIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const getRealmUsersIdConfiguredUserStorageCredentialTypesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(v.string()),
})

export const getRealmUsersIdConsentsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(v.any()),
})

export const deleteRealmUsersIdConsentsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
})

export const getRealmUsersIdCredentialsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(CredentialRepresentationSchema),
})

export const deleteRealmUsersIdCredentialsCredentialIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), credentialId: v.string() }),
})

export const postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler =
  defineHandler({
    param: v.object({
      realm: v.string(),
      id: v.string(),
      credentialId: v.string(),
      newPreviousCredentialId: v.string(),
    }),
  })

export const postRealmUsersIdCredentialsCredentialIdMoveToFirstHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), credentialId: v.string() }),
})

export const putRealmUsersIdCredentialsCredentialIdUserLabelHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), credentialId: v.string() }),
})

export const putRealmUsersIdDisableCredentialTypesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.array(v.string()),
})

export const putRealmUsersIdExecuteActionsEmailHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      client_id: v.string(),
      lifespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      redirect_uri: v.string(),
    }),
  ),
  json: v.array(v.string()),
})

export const getRealmUsersIdFederatedIdentityHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(FederatedIdentityRepresentationSchema),
})

export const postRealmUsersIdFederatedIdentityProviderHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), provider: v.string() }),
  json: FederatedIdentityRepresentationSchema,
})

export const deleteRealmUsersIdFederatedIdentityProviderHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), provider: v.string() }),
})

export const getRealmUsersIdGroupsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      briefRepresentation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      search: v.string(),
    }),
  ),
  response: v.array(GroupRepresentationSchema),
})

export const getRealmUsersIdGroupsCountHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(v.object({ search: v.string() })),
  response: v.any(),
})

export const putRealmUsersIdGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), groupId: v.string() }),
})

export const deleteRealmUsersIdGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), groupId: v.string() }),
})

export const postRealmUsersIdImpersonationHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.any(),
})

export const postRealmUsersIdLogoutHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const getRealmUsersIdOfflineSessionsClientIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), clientId: v.string() }),
  response: v.array(UserSessionRepresentationSchema),
})

export const putRealmUsersIdResetPasswordHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: CredentialRepresentationSchema,
})

export const getRealmUsersIdRoleMappingsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: MappingsRepresentationSchema,
})

export const getRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsClientsClientAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsClientsClientCompositeHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const putRealmUsersIdSendVerifyEmailHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(v.object({ client_id: v.string(), redirect_uri: v.string() })),
})

export const getRealmUsersIdSessionsHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: v.array(UserSessionRepresentationSchema),
})
