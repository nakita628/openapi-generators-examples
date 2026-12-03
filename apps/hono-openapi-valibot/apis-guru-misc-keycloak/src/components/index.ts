import * as v from 'valibot'

export const AddressClaimSetSchema = v.pipe(
  v.partial(
    v.object({
      country: v.string(),
      formatted: v.string(),
      locality: v.string(),
      postal_code: v.string(),
      region: v.string(),
      street_address: v.string(),
    }),
  ),
  v.metadata({ ref: 'AddressClaimSet' }),
)

export type AddressClaimSet = v.InferOutput<typeof AddressClaimSetSchema>

export const PermissionSchema = v.pipe(
  v.partial(
    v.object({
      claims: v.any(),
      rsid: v.string(),
      rsname: v.string(),
      scopes: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const AccessTokenAuthorizationSchema = v.pipe(
  v.partial(v.object({ permissions: v.array(PermissionSchema) })),
  v.metadata({ ref: 'AccessToken-Authorization' }),
)

export type AccessTokenAuthorization = v.InferOutput<typeof AccessTokenAuthorizationSchema>

export const AccessTokenCertConfSchema = v.pipe(
  v.partial(v.object({ 'x5t#S256': v.string() })),
  v.metadata({ ref: 'AccessToken-CertConf' }),
)

export type AccessTokenCertConf = v.InferOutput<typeof AccessTokenCertConfSchema>

export const AccessTokenAccessSchema = v.pipe(
  v.partial(v.object({ roles: v.array(v.string()), verify_caller: v.boolean() })),
  v.metadata({ ref: 'AccessToken-Access' }),
)

export type AccessTokenAccess = v.InferOutput<typeof AccessTokenAccessSchema>

export const AccessTokenSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AccessToken' }),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.string(),
      ipAddress: v.string(),
      realmId: v.string(),
      userId: v.string(),
    }),
  ),
  v.metadata({ ref: 'AuthDetailsRepresentation' }),
)

export type AuthDetailsRepresentation = v.InferOutput<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AdminEventRepresentation' }),
)

export type AdminEventRepresentation = v.InferOutput<typeof AdminEventRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AuthenticationExecutionExportRepresentation' }),
)

export type AuthenticationExecutionExportRepresentation = v.InferOutput<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AuthenticationExecutionInfoRepresentation' }),
)

export type AuthenticationExecutionInfoRepresentation = v.InferOutput<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AuthenticationExecutionRepresentation' }),
)

export type AuthenticationExecutionRepresentation = v.InferOutput<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.string(),
      authenticationExecutions: v.array(AuthenticationExecutionExportRepresentationSchema),
      builtIn: v.boolean(),
      description: v.string(),
      id: v.string(),
      providerId: v.string(),
      topLevel: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'AuthenticationFlowRepresentation' }),
)

export type AuthenticationFlowRepresentation = v.InferOutput<
  typeof AuthenticationFlowRepresentationSchema
>

export const ConfigPropertyRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      defaultValue: v.object({}),
      helpText: v.string(),
      label: v.string(),
      name: v.string(),
      options: v.array(v.string()),
      secret: v.boolean(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigPropertyRepresentation' }),
)

export type ConfigPropertyRepresentation = v.InferOutput<typeof ConfigPropertyRepresentationSchema>

export const AuthenticatorConfigInfoRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      helpText: v.string(),
      name: v.string(),
      properties: v.array(ConfigPropertyRepresentationSchema),
      providerId: v.string(),
    }),
  ),
  v.metadata({ ref: 'AuthenticatorConfigInfoRepresentation' }),
)

export type AuthenticatorConfigInfoRepresentation = v.InferOutput<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = v.pipe(
  v.partial(v.object({ alias: v.string(), config: v.any(), id: v.string() })),
  v.metadata({ ref: 'AuthenticatorConfigRepresentation' }),
)

export type AuthenticatorConfigRepresentation = v.InferOutput<
  typeof AuthenticatorConfigRepresentationSchema
>

export const CertificateRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      certificate: v.string(),
      kid: v.string(),
      privateKey: v.string(),
      publicKey: v.string(),
    }),
  ),
  v.metadata({ ref: 'CertificateRepresentation' }),
)

export type CertificateRepresentation = v.InferOutput<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      expiration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ClientInitialAccessCreatePresentation' }),
)

export type ClientInitialAccessCreatePresentation = v.InferOutput<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ClientInitialAccessPresentation' }),
)

export type ClientInitialAccessPresentation = v.InferOutput<
  typeof ClientInitialAccessPresentationSchema
>

export const RoleRepresentationCompositesSchema = v.pipe(
  v.partial(v.object({ client: v.any(), realm: v.array(v.string()) })),
  v.metadata({ ref: 'RoleRepresentation-Composites' }),
)

export type RoleRepresentationComposites = v.InferOutput<typeof RoleRepresentationCompositesSchema>

export const RoleRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RoleRepresentation' }),
)

export type RoleRepresentation = v.InferOutput<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = v.pipe(
  v.partial(
    v.object({ client: v.string(), id: v.string(), mappings: v.array(RoleRepresentationSchema) }),
  ),
  v.metadata({ ref: 'ClientMappingsRepresentation' }),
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

export const PolicyRepresentationSchema: v.GenericSchema<PolicyRepresentationType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PolicyRepresentation' }),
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

export const ResourceRepresentationSchema: v.GenericSchema<ResourceRepresentationType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ResourceRepresentation' }),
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

export const ScopeRepresentationSchema: v.GenericSchema<ScopeRepresentationType> = v.pipe(
  v.partial(
    v.object({
      displayName: v.string(),
      iconUri: v.string(),
      id: v.string(),
      name: v.string(),
      policies: v.array(v.lazy(() => PolicyRepresentationSchema)),
      resources: v.array(v.lazy(() => ResourceRepresentationSchema)),
    }),
  ),
  v.metadata({ ref: 'ScopeRepresentation' }),
)

export type ScopeRepresentation = v.InferOutput<typeof ScopeRepresentationSchema>

export const ResourceServerRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ResourceServerRepresentation' }),
)

export type ResourceServerRepresentation = v.InferOutput<typeof ResourceServerRepresentationSchema>

export const ProtocolMapperRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      config: v.any(),
      id: v.string(),
      name: v.string(),
      protocol: v.string(),
      protocolMapper: v.string(),
    }),
  ),
  v.metadata({ ref: 'ProtocolMapperRepresentation' }),
)

export type ProtocolMapperRepresentation = v.InferOutput<typeof ProtocolMapperRepresentationSchema>

export const ClientRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ClientRepresentation' }),
)

export type ClientRepresentation = v.InferOutput<typeof ClientRepresentationSchema>

export const ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      containerId: v.string(),
      containerName: v.string(),
      containerType: v.string(),
      mapperId: v.string(),
      mapperName: v.string(),
      protocolMapper: v.string(),
    }),
  ),
  v.metadata({ ref: 'ClientScopeEvaluateResource-ProtocolMapperEvaluationRepresentation' }),
)

export type ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentation = v.InferOutput<
  typeof ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema
>

export const ClientScopeRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.any(),
      description: v.string(),
      id: v.string(),
      name: v.string(),
      protocol: v.string(),
      protocolMappers: v.array(ProtocolMapperRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'ClientScopeRepresentation' }),
)

export type ClientScopeRepresentation = v.InferOutput<typeof ClientScopeRepresentationSchema>

export const MultivaluedHashMapSchema = v.pipe(
  v.partial(
    v.object({
      empty: v.boolean(),
      loadFactor: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      threshold: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'MultivaluedHashMap' }),
)

export type MultivaluedHashMap = v.InferOutput<typeof MultivaluedHashMapSchema>

export const ComponentExportRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      config: MultivaluedHashMapSchema,
      id: v.string(),
      name: v.string(),
      providerId: v.string(),
      subComponents: MultivaluedHashMapSchema,
      subType: v.string(),
    }),
  ),
  v.metadata({ ref: 'ComponentExportRepresentation' }),
)

export type ComponentExportRepresentation = v.InferOutput<
  typeof ComponentExportRepresentationSchema
>

export const ComponentRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      config: MultivaluedHashMapSchema,
      id: v.string(),
      name: v.string(),
      parentId: v.string(),
      providerId: v.string(),
      providerType: v.string(),
      subType: v.string(),
    }),
  ),
  v.metadata({ ref: 'ComponentRepresentation' }),
)

export type ComponentRepresentation = v.InferOutput<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      helpText: v.string(),
      id: v.string(),
      metadata: v.any(),
      properties: v.array(ConfigPropertyRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'ComponentTypeRepresentation' }),
)

export type ComponentTypeRepresentation = v.InferOutput<typeof ComponentTypeRepresentationSchema>

export const CredentialRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CredentialRepresentation' }),
)

export type CredentialRepresentation = v.InferOutput<typeof CredentialRepresentationSchema>

export const EventRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EventRepresentation' }),
)

export type EventRepresentation = v.InferOutput<typeof EventRepresentationSchema>

export const FederatedIdentityRepresentationSchema = v.pipe(
  v.partial(v.object({ identityProvider: v.string(), userId: v.string(), userName: v.string() })),
  v.metadata({ ref: 'FederatedIdentityRepresentation' }),
)

export type FederatedIdentityRepresentation = v.InferOutput<
  typeof FederatedIdentityRepresentationSchema
>

export const GlobalRequestResultSchema = v.pipe(
  v.partial(
    v.object({ failedRequests: v.array(v.string()), successRequests: v.array(v.string()) }),
  ),
  v.metadata({ ref: 'GlobalRequestResult' }),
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

export const GroupRepresentationSchema: v.GenericSchema<GroupRepresentationType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GroupRepresentation' }),
)

export type GroupRepresentation = v.InferOutput<typeof GroupRepresentationSchema>

export const IdentityProviderMapperRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      config: v.any(),
      id: v.string(),
      identityProviderAlias: v.string(),
      identityProviderMapper: v.string(),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'IdentityProviderMapperRepresentation' }),
)

export type IdentityProviderMapperRepresentation = v.InferOutput<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IdentityProviderRepresentation' }),
)

export type IdentityProviderRepresentation = v.InferOutput<
  typeof IdentityProviderRepresentationSchema
>

export const KeyStoreConfigSchema = v.pipe(
  v.partial(
    v.object({
      format: v.string(),
      keyAlias: v.string(),
      keyPassword: v.string(),
      realmAlias: v.string(),
      realmCertificate: v.boolean(),
      storePassword: v.string(),
    }),
  ),
  v.metadata({ ref: 'KeyStoreConfig' }),
)

export type KeyStoreConfig = v.InferOutput<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationKeyMetadataRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'KeysMetadataRepresentation-KeyMetadataRepresentation' }),
)

export type KeysMetadataRepresentationKeyMetadataRepresentation = v.InferOutput<
  typeof KeysMetadataRepresentationKeyMetadataRepresentationSchema
>

export const KeysMetadataRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      active: v.any(),
      keys: v.array(KeysMetadataRepresentationKeyMetadataRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'KeysMetadataRepresentation' }),
)

export type KeysMetadataRepresentation = v.InferOutput<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = v.pipe(
  v.partial(v.object({ enabled: v.boolean(), resource: v.string(), scopePermissions: v.any() })),
  v.metadata({ ref: 'ManagementPermissionReference' }),
)

export type ManagementPermissionReference = v.InferOutput<
  typeof ManagementPermissionReferenceSchema
>

export const MappingsRepresentationSchema = v.pipe(
  v.partial(
    v.object({ clientMappings: v.any(), realmMappings: v.array(RoleRepresentationSchema) }),
  ),
  v.metadata({ ref: 'MappingsRepresentation' }),
)

export type MappingsRepresentation = v.InferOutput<typeof MappingsRepresentationSchema>

export const MemoryInfoRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MemoryInfoRepresentation' }),
)

export type MemoryInfoRepresentation = v.InferOutput<typeof MemoryInfoRepresentationSchema>

export const RolesRepresentationSchema = v.pipe(
  v.partial(v.object({ client: v.any(), realm: v.array(RoleRepresentationSchema) })),
  v.metadata({ ref: 'RolesRepresentation' }),
)

export type RolesRepresentation = v.InferOutput<typeof RolesRepresentationSchema>

export const UserConsentRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserConsentRepresentation' }),
)

export type UserConsentRepresentation = v.InferOutput<typeof UserConsentRepresentationSchema>

export const UserRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserRepresentation' }),
)

export type UserRepresentation = v.InferOutput<typeof UserRepresentationSchema>

export const PartialImportRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      clients: v.array(ClientRepresentationSchema),
      groups: v.array(GroupRepresentationSchema),
      identityProviders: v.array(IdentityProviderRepresentationSchema),
      ifResourceExists: v.string(),
      policy: v.picklist(['SKIP', 'OVERWRITE', 'FAIL']),
      roles: RolesRepresentationSchema,
      users: v.array(UserRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'PartialImportRepresentation' }),
)

export type PartialImportRepresentation = v.InferOutput<typeof PartialImportRepresentationSchema>

export const PasswordPolicyTypeRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      configType: v.string(),
      defaultValue: v.string(),
      displayName: v.string(),
      id: v.string(),
      multipleSupported: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'PasswordPolicyTypeRepresentation' }),
)

export type PasswordPolicyTypeRepresentation = v.InferOutput<
  typeof PasswordPolicyTypeRepresentationSchema
>

export const ProfileInfoRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      disabledFeatures: v.array(v.string()),
      experimentalFeatures: v.array(v.string()),
      name: v.string(),
      previewFeatures: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'ProfileInfoRepresentation' }),
)

export type ProfileInfoRepresentation = v.InferOutput<typeof ProfileInfoRepresentationSchema>

export const ProviderRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      operationalInfo: v.any(),
      order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ProviderRepresentation' }),
)

export type ProviderRepresentation = v.InferOutput<typeof ProviderRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RealmEventsConfigRepresentation' }),
)

export type RealmEventsConfigRepresentation = v.InferOutput<
  typeof RealmEventsConfigRepresentationSchema
>

export const RequiredActionProviderRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.string(),
      config: v.any(),
      defaultAction: v.boolean(),
      enabled: v.boolean(),
      name: v.string(),
      priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      providerId: v.string(),
    }),
  ),
  v.metadata({ ref: 'RequiredActionProviderRepresentation' }),
)

export type RequiredActionProviderRepresentation = v.InferOutput<
  typeof RequiredActionProviderRepresentationSchema
>

export const ScopeMappingRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      client: v.string(),
      clientScope: v.string(),
      roles: v.array(v.string()),
      self: v.string(),
    }),
  ),
  v.metadata({ ref: 'ScopeMappingRepresentation' }),
)

export type ScopeMappingRepresentation = v.InferOutput<typeof ScopeMappingRepresentationSchema>

export const UserFederationMapperRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      config: v.any(),
      federationMapperType: v.string(),
      federationProviderDisplayName: v.string(),
      id: v.string(),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'UserFederationMapperRepresentation' }),
)

export type UserFederationMapperRepresentation = v.InferOutput<
  typeof UserFederationMapperRepresentationSchema
>

export const UserFederationProviderRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserFederationProviderRepresentation' }),
)

export type UserFederationProviderRepresentation = v.InferOutput<
  typeof UserFederationProviderRepresentationSchema
>

export const RealmRepresentationSchema = v.pipe(
  v.partial(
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
      failureFactor: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'RealmRepresentation' }),
)

export type RealmRepresentation = v.InferOutput<typeof RealmRepresentationSchema>

export const SystemInfoRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SystemInfoRepresentation' }),
)

export type SystemInfoRepresentation = v.InferOutput<typeof SystemInfoRepresentationSchema>

export const ServerInfoRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ServerInfoRepresentation' }),
)

export type ServerInfoRepresentation = v.InferOutput<typeof ServerInfoRepresentationSchema>

export const SpiInfoRepresentationSchema = v.pipe(
  v.partial(v.object({ internal: v.boolean(), providers: v.any() })),
  v.metadata({ ref: 'SpiInfoRepresentation' }),
)

export type SpiInfoRepresentation = v.InferOutput<typeof SpiInfoRepresentationSchema>

export const SynchronizationResultSchema = v.pipe(
  v.partial(
    v.object({
      added: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      failed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ignored: v.boolean(),
      removed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      status: v.string(),
      updated: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'SynchronizationResult' }),
)

export type SynchronizationResult = v.InferOutput<typeof SynchronizationResultSchema>

export const TestLdapConnectionRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TestLdapConnectionRepresentation' }),
)

export type TestLdapConnectionRepresentation = v.InferOutput<
  typeof TestLdapConnectionRepresentationSchema
>

export const UserSessionRepresentationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserSessionRepresentation' }),
)

export type UserSessionRepresentation = v.InferOutput<typeof UserSessionRepresentationSchema>

export const AccessTokenSecurityScheme = { scheme: 'bearer', type: 'http' }
