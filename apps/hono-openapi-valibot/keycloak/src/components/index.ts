import * as v from 'valibot'

export const LogicSchema = v.pipe(
  v.picklist(['POSITIVE', 'NEGATIVE']),
  v.metadata({ ref: 'Logic' }),
)

export type Logic = v.InferOutput<typeof LogicSchema>

export const DecisionStrategySchema = v.pipe(
  v.picklist(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS']),
  v.metadata({ ref: 'DecisionStrategy' }),
)

export type DecisionStrategy = v.InferOutput<typeof DecisionStrategySchema>

export const ResourceOwnerRepresentationSchema = v.pipe(
  v.partial(v.object({ id: v.string(), name: v.string() })),
  v.metadata({ ref: 'ResourceOwnerRepresentation' }),
)

export type ResourceOwnerRepresentation = v.InferOutput<typeof ResourceOwnerRepresentationSchema>

type ResourceRepresentationType = {
  _id?: string | undefined
  name?: string | undefined
  uris?: string[] | undefined
  type?: string | undefined
  scopes?: v.InferOutput<typeof ScopeRepresentationSchema>[] | undefined
  icon_uri?: string | undefined
  owner?: v.InferOutput<typeof ResourceOwnerRepresentationSchema> | undefined
  ownerManagedAccess?: boolean | undefined
  displayName?: string | undefined
  attributes?: { [key: string]: string[] } | undefined
  uri?: string | undefined
  scopesUma?: v.InferOutput<typeof ScopeRepresentationSchema>[] | undefined
}

export const ResourceRepresentationSchema: v.GenericSchema<ResourceRepresentationType> = v.pipe(
  v.partial(
    v.object({
      _id: v.string(),
      name: v.string(),
      uris: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      type: v.string(),
      scopes: v.pipe(
        v.array(v.lazy(() => ScopeRepresentationSchema)),
        v.check((input) => new Set(input).size === input.length),
      ),
      icon_uri: v.string(),
      owner: v.pipe(ResourceOwnerRepresentationSchema, v.metadata({ readOnly: true })),
      ownerManagedAccess: v.boolean(),
      displayName: v.string(),
      attributes: v.record(v.string(), v.array(v.string())),
      uri: v.pipe(v.string(), v.metadata({ deprecated: true, writeOnly: true })),
      scopesUma: v.pipe(
        v.array(v.lazy(() => ScopeRepresentationSchema)),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'ResourceRepresentation' }),
)

export type ResourceRepresentation = v.InferOutput<typeof ResourceRepresentationSchema>

type ScopeRepresentationType = {
  id?: string | undefined
  name?: string | undefined
  iconUri?: string | undefined
  policies?: v.InferOutput<typeof PolicyRepresentationSchema>[] | undefined
  resources?: v.InferOutput<typeof ResourceRepresentationSchema>[] | undefined
  displayName?: string | undefined
}

export const ScopeRepresentationSchema: v.GenericSchema<ScopeRepresentationType> = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      iconUri: v.string(),
      policies: v.array(v.lazy(() => PolicyRepresentationSchema)),
      resources: v.array(v.lazy(() => ResourceRepresentationSchema)),
      displayName: v.string(),
    }),
  ),
  v.metadata({ ref: 'ScopeRepresentation' }),
)

export type ScopeRepresentation = v.InferOutput<typeof ScopeRepresentationSchema>

type PolicyRepresentationType = {
  id?: string | undefined
  name?: string | undefined
  description?: string | undefined
  type?: string | undefined
  policies?: string[] | undefined
  resources?: string[] | undefined
  scopes?: string[] | undefined
  logic?: v.InferOutput<typeof LogicSchema> | undefined
  decisionStrategy?: v.InferOutput<typeof DecisionStrategySchema> | undefined
  owner?: string | undefined
  resourceType?: string | undefined
  resourcesData?: v.InferOutput<typeof ResourceRepresentationSchema>[] | undefined
  scopesData?: v.InferOutput<typeof ScopeRepresentationSchema>[] | undefined
  config?: { [key: string]: string } | undefined
}

export const PolicyRepresentationSchema: v.GenericSchema<PolicyRepresentationType> = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      type: v.string(),
      policies: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      resources: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      logic: LogicSchema,
      decisionStrategy: DecisionStrategySchema,
      owner: v.string(),
      resourceType: v.string(),
      resourcesData: v.pipe(
        v.array(v.lazy(() => ResourceRepresentationSchema)),
        v.check((input) => new Set(input).size === input.length),
      ),
      scopesData: v.pipe(
        v.array(v.lazy(() => ScopeRepresentationSchema)),
        v.check((input) => new Set(input).size === input.length),
      ),
      config: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'PolicyRepresentation' }),
)

export type PolicyRepresentation = v.InferOutput<typeof PolicyRepresentationSchema>

export const AbstractPolicyRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      type: v.string(),
      policies: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      resources: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      logic: LogicSchema,
      decisionStrategy: DecisionStrategySchema,
      owner: v.string(),
      resourceType: v.string(),
      resourcesData: v.pipe(
        v.array(ResourceRepresentationSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      scopesData: v.pipe(
        v.array(ScopeRepresentationSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'AbstractPolicyRepresentation' }),
)

export type AbstractPolicyRepresentation = v.InferOutput<typeof AbstractPolicyRepresentationSchema>

export const AccessSchema = v.pipe(
  v.partial(
    v.object({
      roles: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      verify_caller: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Access' }),
)

export type Access = v.InferOutput<typeof AccessSchema>

export const PermissionSchema = v.pipe(
  v.partial(
    v.object({
      rsid: v.string(),
      rsname: v.string(),
      scopes: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      claims: v.record(
        v.string(),
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const AuthorizationSchema = v.pipe(
  v.partial(v.object({ permissions: v.array(PermissionSchema) })),
  v.metadata({ ref: 'Authorization' }),
)

export type Authorization = v.InferOutput<typeof AuthorizationSchema>

export const ConfirmationSchema = v.pipe(
  v.partial(v.object({ 'x5t#S256': v.string(), jkt: v.string(), 'kc-jkt-type': v.string() })),
  v.metadata({ ref: 'Confirmation' }),
)

export type Confirmation = v.InferOutput<typeof ConfirmationSchema>

export const AuthorizationDetailsJSONRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.string(),
      locations: v.array(v.string()),
      actions: v.array(v.string()),
      datatypes: v.array(v.string()),
      identifier: v.string(),
      privileges: v.array(v.string()),
      customData: v.record(v.string(), v.any()),
    }),
  ),
  v.metadata({ ref: 'AuthorizationDetailsJSONRepresentation' }),
)

export type AuthorizationDetailsJSONRepresentation = v.InferOutput<
  typeof AuthorizationDetailsJSONRepresentationSchema
>

export const AccessTokenSchema = v.pipe(
  v.partial(
    v.object({
      jti: v.string(),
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
      sub: v.string(),
      typ: v.string(),
      azp: v.string(),
      otherClaims: v.record(v.string(), v.any()),
      nonce: v.string(),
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
      sid: v.string(),
      at_hash: v.string(),
      c_hash: v.string(),
      name: v.string(),
      given_name: v.string(),
      family_name: v.string(),
      middle_name: v.string(),
      nickname: v.string(),
      preferred_username: v.string(),
      profile: v.string(),
      picture: v.string(),
      website: v.string(),
      email: v.string(),
      email_verified: v.boolean(),
      gender: v.string(),
      birthdate: v.string(),
      zoneinfo: v.string(),
      locale: v.string(),
      phone_number: v.string(),
      phone_number_verified: v.boolean(),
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
      claims_locales: v.string(),
      acr: v.string(),
      s_hash: v.string(),
      'trusted-certs': v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      'allowed-origins': v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      realm_access: AccessSchema,
      resource_access: v.pipe(v.record(v.string(), AccessSchema), v.metadata({ writeOnly: true })),
      authorization: AuthorizationSchema,
      cnf: ConfirmationSchema,
      scope: v.string(),
      authorization_details: v.array(AuthorizationDetailsJSONRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'AccessToken' }),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      realmId: v.string(),
      clientId: v.string(),
      userId: v.string(),
      ipAddress: v.string(),
    }),
  ),
  v.metadata({ ref: 'AuthDetailsRepresentation' }),
)

export type AuthDetailsRepresentation = v.InferOutput<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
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
      realmId: v.string(),
      authDetails: AuthDetailsRepresentationSchema,
      operationType: v.string(),
      resourceType: v.string(),
      resourcePath: v.string(),
      representation: v.string(),
      error: v.string(),
      details: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'AdminEventRepresentation' }),
)

export type AdminEventRepresentation = v.InferOutput<typeof AdminEventRepresentationSchema>

export const ProtocolMapperRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      protocol: v.string(),
      protocolMapper: v.string(),
      consentRequired: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      consentText: v.pipe(v.string(), v.metadata({ deprecated: true })),
      config: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'ProtocolMapperRepresentation' }),
)

export type ProtocolMapperRepresentation = v.InferOutput<typeof ProtocolMapperRepresentationSchema>

export const PolicyEnforcementModeSchema = v.pipe(
  v.picklist(['ENFORCING', 'PERMISSIVE', 'DISABLED']),
  v.metadata({ ref: 'PolicyEnforcementMode' }),
)

export type PolicyEnforcementMode = v.InferOutput<typeof PolicyEnforcementModeSchema>

export const ResourceTypeSchema = v.pipe(
  v.partial(
    v.object({
      type: v.string(),
      scopes: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      scopeAliases: v.record(
        v.string(),
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      groupType: v.string(),
    }),
  ),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const AuthorizationSchemaSchema = v.pipe(
  v.partial(v.object({ resourceTypes: v.record(v.string(), ResourceTypeSchema) })),
  v.metadata({ ref: 'AuthorizationSchema' }),
)

export type AuthorizationSchema = v.InferOutput<typeof AuthorizationSchemaSchema>

export const ResourceServerRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      clientId: v.string(),
      name: v.string(),
      allowRemoteResourceManagement: v.boolean(),
      policyEnforcementMode: PolicyEnforcementModeSchema,
      resources: v.array(ResourceRepresentationSchema),
      policies: v.array(PolicyRepresentationSchema),
      scopes: v.array(ScopeRepresentationSchema),
      decisionStrategy: DecisionStrategySchema,
      authorizationSchema: AuthorizationSchemaSchema,
    }),
  ),
  v.metadata({ ref: 'ResourceServerRepresentation' }),
)

export type ResourceServerRepresentation = v.InferOutput<typeof ResourceServerRepresentationSchema>

export const ClaimRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.boolean(),
      username: v.boolean(),
      profile: v.boolean(),
      picture: v.boolean(),
      website: v.boolean(),
      email: v.boolean(),
      gender: v.boolean(),
      locale: v.boolean(),
      address: v.boolean(),
      phone: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ClaimRepresentation' }),
)

export type ClaimRepresentation = v.InferOutput<typeof ClaimRepresentationSchema>

export const ApplicationRepresentationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.string(),
        clientId: v.string(),
        description: v.string(),
        type: v.string(),
        rootUrl: v.string(),
        adminUrl: v.string(),
        baseUrl: v.string(),
        surrogateAuthRequired: v.boolean(),
        enabled: v.boolean(),
        alwaysDisplayInConsole: v.boolean(),
        clientAuthenticatorType: v.string(),
        secret: v.string(),
        registrationAccessToken: v.string(),
        defaultRoles: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
        redirectUris: v.array(v.string()),
        webOrigins: v.array(v.string()),
        notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        bearerOnly: v.boolean(),
        consentRequired: v.boolean(),
        standardFlowEnabled: v.boolean(),
        implicitFlowEnabled: v.boolean(),
        directAccessGrantsEnabled: v.boolean(),
        serviceAccountsEnabled: v.boolean(),
        authorizationServicesEnabled: v.boolean(),
        directGrantsOnly: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
        publicClient: v.boolean(),
        frontchannelLogout: v.boolean(),
        protocol: v.string(),
        attributes: v.record(v.string(), v.string()),
        authenticationFlowBindingOverrides: v.record(v.string(), v.string()),
        fullScopeAllowed: v.boolean(),
        nodeReRegistrationTimeout: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        registeredNodes: v.record(
          v.string(),
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        protocolMappers: v.array(ProtocolMapperRepresentationSchema),
        clientTemplate: v.pipe(v.string(), v.metadata({ deprecated: true })),
        useTemplateConfig: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
        useTemplateScope: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
        useTemplateMappers: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
        defaultClientScopes: v.array(v.string()),
        optionalClientScopes: v.array(v.string()),
        authorizationSettings: ResourceServerRepresentationSchema,
        access: v.record(v.string(), v.boolean()),
        origin: v.string(),
        name: v.string(),
        claims: v.pipe(ClaimRepresentationSchema, v.metadata({ deprecated: true })),
      }),
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'ApplicationRepresentation' }),
)

export type ApplicationRepresentation = v.InferOutput<typeof ApplicationRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      authenticatorConfig: v.string(),
      authenticator: v.string(),
      authenticatorFlow: v.boolean(),
      requirement: v.string(),
      priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      autheticatorFlow: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      flowAlias: v.string(),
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
      id: v.string(),
      requirement: v.string(),
      displayName: v.string(),
      alias: v.string(),
      description: v.string(),
      requirementChoices: v.array(v.string()),
      configurable: v.boolean(),
      authenticationFlow: v.boolean(),
      providerId: v.string(),
      authenticationConfig: v.string(),
      flowId: v.string(),
      level: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
      authenticatorConfig: v.string(),
      authenticator: v.string(),
      authenticatorFlow: v.boolean(),
      requirement: v.string(),
      priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      autheticatorFlow: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      id: v.string(),
      flowId: v.string(),
      parentFlow: v.string(),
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
      id: v.string(),
      alias: v.string(),
      description: v.string(),
      providerId: v.string(),
      topLevel: v.boolean(),
      builtIn: v.boolean(),
      authenticationExecutions: v.array(AuthenticationExecutionExportRepresentationSchema),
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
      name: v.string(),
      label: v.string(),
      helpText: v.string(),
      type: v.string(),
      defaultValue: v.any(),
      options: v.array(v.string()),
      secret: v.boolean(),
      required: v.boolean(),
      readOnly: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ConfigPropertyRepresentation' }),
)

export type ConfigPropertyRepresentation = v.InferOutput<typeof ConfigPropertyRepresentationSchema>

export const AuthenticatorConfigInfoRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      providerId: v.string(),
      helpText: v.string(),
      properties: v.array(ConfigPropertyRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'AuthenticatorConfigInfoRepresentation' }),
)

export type AuthenticatorConfigInfoRepresentation = v.InferOutput<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = v.pipe(
  v.partial(
    v.object({ id: v.string(), alias: v.string(), config: v.record(v.string(), v.string()) }),
  ),
  v.metadata({ ref: 'AuthenticatorConfigRepresentation' }),
)

export type AuthenticatorConfigRepresentation = v.InferOutput<
  typeof AuthenticatorConfigRepresentationSchema
>

export const BruteForceStrategySchema = v.pipe(
  v.picklist(['LINEAR', 'MULTIPLE']),
  v.metadata({ ref: 'BruteForceStrategy' }),
)

export type BruteForceStrategy = v.InferOutput<typeof BruteForceStrategySchema>

export const CertificateRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      privateKey: v.string(),
      publicKey: v.string(),
      certificate: v.string(),
      kid: v.string(),
      jwks: v.string(),
    }),
  ),
  v.metadata({ ref: 'CertificateRepresentation' }),
)

export type CertificateRepresentation = v.InferOutput<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = v.pipe(
  v.partial(
    v.object({
      expiration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      webOrigins: v.array(v.string()),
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
      id: v.string(),
      token: v.string(),
      timestamp: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      expiration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      remainingCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'ClientInitialAccessPresentation' }),
)

export type ClientInitialAccessPresentation = v.InferOutput<
  typeof ClientInitialAccessPresentationSchema
>

export const CompositesSchema = v.pipe(
  v.partial(
    v.object({
      realm: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      client: v.record(v.string(), v.array(v.string())),
      application: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Composites' }),
)

export type Composites = v.InferOutput<typeof CompositesSchema>

export const RoleRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      scopeParamRequired: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      composite: v.boolean(),
      composites: CompositesSchema,
      clientRole: v.boolean(),
      containerId: v.string(),
      attributes: v.record(v.string(), v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'RoleRepresentation' }),
)

export type RoleRepresentation = v.InferOutput<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = v.pipe(
  v.partial(
    v.object({ id: v.string(), client: v.string(), mappings: v.array(RoleRepresentationSchema) }),
  ),
  v.metadata({ ref: 'ClientMappingsRepresentation' }),
)

export type ClientMappingsRepresentation = v.InferOutput<typeof ClientMappingsRepresentationSchema>

export const RawJsonValueSchema = v.pipe(
  v.partial(v.object({ value: v.any(), empty: v.boolean() })),
  v.metadata({ ref: 'RawJsonValue' }),
)

export type RawJsonValue = v.InferOutput<typeof RawJsonValueSchema>

export const ClientPolicyConditionRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.string(),
      configuration: v.pipe(
        RawJsonValueSchema,
        v.description('Configuration settings as a JSON object'),
      ),
    }),
  ),
  v.metadata({ ref: 'ClientPolicyConditionRepresentation' }),
)

export type ClientPolicyConditionRepresentation = v.InferOutput<
  typeof ClientPolicyConditionRepresentationSchema
>

export const ClientPolicyRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      description: v.string(),
      enabled: v.boolean(),
      mode: v.string(),
      conditions: v.array(ClientPolicyConditionRepresentationSchema),
      profiles: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'ClientPolicyRepresentation' }),
)

export type ClientPolicyRepresentation = v.InferOutput<typeof ClientPolicyRepresentationSchema>

export const ClientPoliciesRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      policies: v.array(ClientPolicyRepresentationSchema),
      globalPolicies: v.array(ClientPolicyRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'ClientPoliciesRepresentation' }),
)

export type ClientPoliciesRepresentation = v.InferOutput<typeof ClientPoliciesRepresentationSchema>

export const ClientPolicyExecutorRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      executor: v.string(),
      configuration: v.pipe(
        RawJsonValueSchema,
        v.description('Configuration settings as a JSON object'),
      ),
    }),
  ),
  v.metadata({ ref: 'ClientPolicyExecutorRepresentation' }),
)

export type ClientPolicyExecutorRepresentation = v.InferOutput<
  typeof ClientPolicyExecutorRepresentationSchema
>

export const ClientProfileRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      description: v.string(),
      executors: v.array(ClientPolicyExecutorRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'ClientProfileRepresentation' }),
)

export type ClientProfileRepresentation = v.InferOutput<typeof ClientProfileRepresentationSchema>

export const ClientProfilesRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      profiles: v.array(ClientProfileRepresentationSchema),
      globalProfiles: v.array(ClientProfileRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'ClientProfilesRepresentation' }),
)

export type ClientProfilesRepresentation = v.InferOutput<typeof ClientProfilesRepresentationSchema>

export const ClientRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      clientId: v.string(),
      name: v.string(),
      description: v.string(),
      type: v.string(),
      rootUrl: v.string(),
      adminUrl: v.string(),
      baseUrl: v.string(),
      surrogateAuthRequired: v.boolean(),
      enabled: v.boolean(),
      alwaysDisplayInConsole: v.boolean(),
      clientAuthenticatorType: v.string(),
      secret: v.string(),
      registrationAccessToken: v.string(),
      defaultRoles: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
      redirectUris: v.array(v.string()),
      webOrigins: v.array(v.string()),
      notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      bearerOnly: v.boolean(),
      consentRequired: v.boolean(),
      standardFlowEnabled: v.boolean(),
      implicitFlowEnabled: v.boolean(),
      directAccessGrantsEnabled: v.boolean(),
      serviceAccountsEnabled: v.boolean(),
      authorizationServicesEnabled: v.boolean(),
      directGrantsOnly: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      publicClient: v.boolean(),
      frontchannelLogout: v.boolean(),
      protocol: v.string(),
      attributes: v.record(v.string(), v.string()),
      authenticationFlowBindingOverrides: v.record(v.string(), v.string()),
      fullScopeAllowed: v.boolean(),
      nodeReRegistrationTimeout: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      registeredNodes: v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      protocolMappers: v.array(ProtocolMapperRepresentationSchema),
      clientTemplate: v.pipe(v.string(), v.metadata({ deprecated: true })),
      useTemplateConfig: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      useTemplateScope: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      useTemplateMappers: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      defaultClientScopes: v.array(v.string()),
      optionalClientScopes: v.array(v.string()),
      authorizationSettings: ResourceServerRepresentationSchema,
      access: v.record(v.string(), v.boolean()),
      origin: v.string(),
    }),
  ),
  v.metadata({ ref: 'ClientRepresentation' }),
)

export type ClientRepresentation = v.InferOutput<typeof ClientRepresentationSchema>

export const ClientScopeRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      protocol: v.string(),
      attributes: v.record(v.string(), v.string()),
      protocolMappers: v.array(ProtocolMapperRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'ClientScopeRepresentation' }),
)

export type ClientScopeRepresentation = v.InferOutput<typeof ClientScopeRepresentationSchema>

export const ClientTemplateRepresentationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.string(),
        name: v.string(),
        description: v.string(),
        protocol: v.string(),
        fullScopeAllowed: v.boolean(),
        bearerOnly: v.boolean(),
        consentRequired: v.boolean(),
        standardFlowEnabled: v.boolean(),
        implicitFlowEnabled: v.boolean(),
        directAccessGrantsEnabled: v.boolean(),
        serviceAccountsEnabled: v.boolean(),
        publicClient: v.boolean(),
        frontchannelLogout: v.boolean(),
        attributes: v.record(v.string(), v.string()),
        protocolMappers: v.array(ProtocolMapperRepresentationSchema),
      }),
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'ClientTemplateRepresentation' }),
)

export type ClientTemplateRepresentation = v.InferOutput<typeof ClientTemplateRepresentationSchema>

export const PropertyConfigSchema = v.pipe(
  v.partial(v.object({ applicable: v.boolean(), value: v.any() })),
  v.metadata({ ref: 'PropertyConfig' }),
)

export type PropertyConfig = v.InferOutput<typeof PropertyConfigSchema>

export const ClientTypeRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      provider: v.string(),
      parent: v.string(),
      config: v.record(v.string(), PropertyConfigSchema),
    }),
  ),
  v.metadata({ ref: 'ClientTypeRepresentation' }),
)

export type ClientTypeRepresentation = v.InferOutput<typeof ClientTypeRepresentationSchema>

export const ClientTypesRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      'client-types': v.array(ClientTypeRepresentationSchema),
      'global-client-types': v.array(ClientTypeRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'ClientTypesRepresentation' }),
)

export type ClientTypesRepresentation = v.InferOutput<typeof ClientTypesRepresentationSchema>

export const MultivaluedHashMapStringStringSchema = v.pipe(
  v.record(v.string(), v.array(v.string())),
  v.metadata({ ref: 'MultivaluedHashMapStringString' }),
)

export type MultivaluedHashMapStringString = v.InferOutput<
  typeof MultivaluedHashMapStringStringSchema
>

type ComponentExportRepresentationType = {
  id?: string | undefined
  name?: string | undefined
  providerId?: string | undefined
  subType?: string | undefined
  subComponents?:
    | v.InferOutput<typeof MultivaluedHashMapStringComponentExportRepresentationSchema>
    | undefined
  config?: v.InferOutput<typeof MultivaluedHashMapStringStringSchema> | undefined
}

export const ComponentExportRepresentationSchema: v.GenericSchema<ComponentExportRepresentationType> =
  v.pipe(
    v.partial(
      v.object({
        id: v.string(),
        name: v.string(),
        providerId: v.string(),
        subType: v.string(),
        subComponents: v.lazy(() => MultivaluedHashMapStringComponentExportRepresentationSchema),
        config: MultivaluedHashMapStringStringSchema,
      }),
    ),
    v.metadata({ ref: 'ComponentExportRepresentation' }),
  )

export type ComponentExportRepresentation = v.InferOutput<
  typeof ComponentExportRepresentationSchema
>

type MultivaluedHashMapStringComponentExportRepresentationType = {
  [key: string]: v.InferOutput<typeof ComponentExportRepresentationSchema>[]
}

export const MultivaluedHashMapStringComponentExportRepresentationSchema: v.GenericSchema<MultivaluedHashMapStringComponentExportRepresentationType> =
  v.pipe(
    v.record(v.string(), v.array(v.lazy(() => ComponentExportRepresentationSchema))),
    v.metadata({ ref: 'MultivaluedHashMapStringComponentExportRepresentation' }),
  )

export type MultivaluedHashMapStringComponentExportRepresentation = v.InferOutput<
  typeof MultivaluedHashMapStringComponentExportRepresentationSchema
>

export const ComponentRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      providerId: v.string(),
      providerType: v.string(),
      parentId: v.string(),
      subType: v.string(),
      config: MultivaluedHashMapStringStringSchema,
    }),
  ),
  v.metadata({ ref: 'ComponentRepresentation' }),
)

export type ComponentRepresentation = v.InferOutput<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      helpText: v.string(),
      properties: v.array(ConfigPropertyRepresentationSchema),
      clientProperties: v.array(ConfigPropertyRepresentationSchema),
      metadata: v.record(v.string(), v.any()),
    }),
  ),
  v.metadata({ ref: 'ComponentTypeRepresentation' }),
)

export type ComponentTypeRepresentation = v.InferOutput<typeof ComponentTypeRepresentationSchema>

export const CredentialRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      type: v.string(),
      userLabel: v.string(),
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
      secretData: v.string(),
      credentialData: v.string(),
      priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      value: v.string(),
      temporary: v.boolean(),
      device: v.pipe(v.string(), v.metadata({ deprecated: true })),
      hashedSaltedValue: v.pipe(v.string(), v.metadata({ deprecated: true })),
      salt: v.pipe(v.string(), v.metadata({ deprecated: true })),
      hashIterations: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ deprecated: true }),
      ),
      counter: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ deprecated: true }),
      ),
      algorithm: v.pipe(v.string(), v.metadata({ deprecated: true })),
      digits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ deprecated: true }),
      ),
      period: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ deprecated: true }),
      ),
      config: v.pipe(MultivaluedHashMapStringStringSchema, v.metadata({ deprecated: true })),
      federationLink: v.string(),
    }),
  ),
  v.metadata({ ref: 'CredentialRepresentation' }),
)

export type CredentialRepresentation = v.InferOutput<typeof CredentialRepresentationSchema>

export const DecisionEffectSchema = v.pipe(
  v.picklist(['PERMIT', 'DENY']),
  v.metadata({ ref: 'DecisionEffect' }),
)

export type DecisionEffect = v.InferOutput<typeof DecisionEffectSchema>

type ErrorRepresentationType = {
  field?: string | undefined
  errorMessage?: string | undefined
  params?: { [key: string]: unknown }[] | undefined
  errors?: ErrorRepresentationType[] | undefined
}

export const ErrorRepresentationSchema: v.GenericSchema<ErrorRepresentationType> = v.pipe(
  v.partial(
    v.object({
      field: v.string(),
      errorMessage: v.string(),
      params: v.array(v.any()),
      errors: v.array(v.lazy(() => ErrorRepresentationSchema)),
    }),
  ),
  v.metadata({ ref: 'ErrorRepresentation' }),
)

export type ErrorRepresentation = v.InferOutput<typeof ErrorRepresentationSchema>

type PolicyResultRepresentationType = {
  policy?: v.InferOutput<typeof PolicyRepresentationSchema> | undefined
  status?: v.InferOutput<typeof DecisionEffectSchema> | undefined
  associatedPolicies?: PolicyResultRepresentationType[] | undefined
  scopes?: string[] | undefined
  resourceType?: string | undefined
}

export const PolicyResultRepresentationSchema: v.GenericSchema<PolicyResultRepresentationType> =
  v.pipe(
    v.partial(
      v.object({
        policy: PolicyRepresentationSchema,
        status: DecisionEffectSchema,
        associatedPolicies: v.array(v.lazy(() => PolicyResultRepresentationSchema)),
        scopes: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        resourceType: v.string(),
      }),
    ),
    v.metadata({ ref: 'PolicyResultRepresentation' }),
  )

export type PolicyResultRepresentation = v.InferOutput<typeof PolicyResultRepresentationSchema>

export const EvaluationResultRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      resource: ResourceRepresentationSchema,
      scopes: v.array(ScopeRepresentationSchema),
      policies: v.pipe(
        v.array(PolicyResultRepresentationSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      status: DecisionEffectSchema,
      allowedScopes: v.pipe(
        v.array(ScopeRepresentationSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      deniedScopes: v.pipe(
        v.array(ScopeRepresentationSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'EvaluationResultRepresentation' }),
)

export type EvaluationResultRepresentation = v.InferOutput<
  typeof EvaluationResultRepresentationSchema
>

export const EventRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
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
      realmId: v.string(),
      clientId: v.string(),
      userId: v.string(),
      sessionId: v.string(),
      ipAddress: v.string(),
      error: v.string(),
      details: v.record(v.string(), v.string()),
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
    v.object({ successRequests: v.array(v.string()), failedRequests: v.array(v.string()) }),
  ),
  v.metadata({ ref: 'GlobalRequestResult' }),
)

export type GlobalRequestResult = v.InferOutput<typeof GlobalRequestResultSchema>

type GroupRepresentationType = {
  id?: string | undefined
  name?: string | undefined
  description?: string | undefined
  path?: string | undefined
  parentId?: string | undefined
  subGroupCount?: number | undefined
  subGroups?: GroupRepresentationType[] | undefined
  attributes?: { [key: string]: string[] } | undefined
  realmRoles?: string[] | undefined
  clientRoles?: { [key: string]: string[] } | undefined
  access?: { [key: string]: boolean } | undefined
}

export const GroupRepresentationSchema: v.GenericSchema<GroupRepresentationType> = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      path: v.string(),
      parentId: v.string(),
      subGroupCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      subGroups: v.array(v.lazy(() => GroupRepresentationSchema)),
      attributes: v.record(v.string(), v.array(v.string())),
      realmRoles: v.array(v.string()),
      clientRoles: v.record(v.string(), v.array(v.string())),
      access: v.record(v.string(), v.boolean()),
    }),
  ),
  v.metadata({ ref: 'GroupRepresentation' }),
)

export type GroupRepresentation = v.InferOutput<typeof GroupRepresentationSchema>

export const IDTokenSchema = v.pipe(
  v.partial(
    v.object({
      jti: v.string(),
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
      sub: v.string(),
      typ: v.string(),
      azp: v.string(),
      otherClaims: v.record(v.string(), v.any()),
      nonce: v.string(),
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
      sid: v.string(),
      at_hash: v.string(),
      c_hash: v.string(),
      name: v.string(),
      given_name: v.string(),
      family_name: v.string(),
      middle_name: v.string(),
      nickname: v.string(),
      preferred_username: v.string(),
      profile: v.string(),
      picture: v.string(),
      website: v.string(),
      email: v.string(),
      email_verified: v.boolean(),
      gender: v.string(),
      birthdate: v.string(),
      zoneinfo: v.string(),
      locale: v.string(),
      phone_number: v.string(),
      phone_number_verified: v.boolean(),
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
      claims_locales: v.string(),
      acr: v.string(),
      s_hash: v.string(),
    }),
  ),
  v.metadata({ ref: 'IDToken' }),
)

export type IDToken = v.InferOutput<typeof IDTokenSchema>

export const IdentityProviderMapperRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      identityProviderAlias: v.string(),
      identityProviderMapper: v.string(),
      config: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'IdentityProviderMapperRepresentation' }),
)

export type IdentityProviderMapperRepresentation = v.InferOutput<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderMapperTypeRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      category: v.string(),
      helpText: v.string(),
      properties: v.array(ConfigPropertyRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'IdentityProviderMapperTypeRepresentation' }),
)

export type IdentityProviderMapperTypeRepresentation = v.InferOutput<
  typeof IdentityProviderMapperTypeRepresentationSchema
>

export const OrganizationIdentityProviderLinkRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      organizationId: v.string(),
      autoMembership: v.boolean(),
      membershipType: v.string(),
    }),
  ),
  v.metadata({ ref: 'OrganizationIdentityProviderLinkRepresentation' }),
)

export type OrganizationIdentityProviderLinkRepresentation = v.InferOutput<
  typeof OrganizationIdentityProviderLinkRepresentationSchema
>

export const IdentityProviderRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.string(),
      displayName: v.string(),
      internalId: v.string(),
      providerId: v.string(),
      enabled: v.boolean(),
      updateProfileFirstLoginMode: v.pipe(v.string(), v.metadata({ deprecated: true })),
      trustEmail: v.boolean(),
      storeToken: v.boolean(),
      addReadTokenRoleOnCreate: v.boolean(),
      authenticateByDefault: v.boolean(),
      linkOnly: v.boolean(),
      hideOnLogin: v.boolean(),
      firstBrokerLoginFlowAlias: v.string(),
      postBrokerLoginFlowAlias: v.string(),
      organizationLinks: v.array(OrganizationIdentityProviderLinkRepresentationSchema),
      config: v.record(v.string(), v.string()),
      types: v.array(v.string()),
      updateProfileFirstLogin: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      organizationId: v.pipe(v.string(), v.metadata({ deprecated: true, writeOnly: true })),
    }),
  ),
  v.metadata({ ref: 'IdentityProviderRepresentation' }),
)

export type IdentityProviderRepresentation = v.InferOutput<
  typeof IdentityProviderRepresentationSchema
>

export const IssuedVerifiableCredentialRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      userId: v.string(),
      credentialType: v.string(),
      issuedAt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      expiresAt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      clientId: v.string(),
      clientName: v.string(),
      clientBaseUrl: v.string(),
      revision: v.string(),
    }),
  ),
  v.metadata({ ref: 'IssuedVerifiableCredentialRepresentation' }),
)

export type IssuedVerifiableCredentialRepresentation = v.InferOutput<
  typeof IssuedVerifiableCredentialRepresentationSchema
>

export const KeyUseSchema = v.pipe(
  v.picklist(['SIG', 'ENC', 'JWT_SVID']),
  v.metadata({ ref: 'KeyUse' }),
)

export type KeyUse = v.InferOutput<typeof KeyUseSchema>

export const KeyMetadataRepresentationSchema = v.pipe(
  v.partial(
    v.object({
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
      kid: v.string(),
      status: v.string(),
      type: v.string(),
      algorithm: v.string(),
      publicKey: v.string(),
      certificate: v.string(),
      use: KeyUseSchema,
      validTo: v.pipe(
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
  v.metadata({ ref: 'KeyMetadataRepresentation' }),
)

export type KeyMetadataRepresentation = v.InferOutput<typeof KeyMetadataRepresentationSchema>

export const KeyStoreConfigSchema = v.pipe(
  v.partial(
    v.object({
      realmCertificate: v.boolean(),
      storePassword: v.string(),
      keyPassword: v.string(),
      keyAlias: v.string(),
      realmAlias: v.string(),
      format: v.string(),
      keySize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      validity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'KeyStoreConfig' }),
)

export type KeyStoreConfig = v.InferOutput<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      active: v.record(v.string(), v.string()),
      keys: v.array(KeyMetadataRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'KeysMetadataRepresentation' }),
)

export type KeysMetadataRepresentation = v.InferOutput<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.boolean(),
      resource: v.string(),
      scopePermissions: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'ManagementPermissionReference' }),
)

export type ManagementPermissionReference = v.InferOutput<
  typeof ManagementPermissionReferenceSchema
>

export const MappingsRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      realmMappings: v.array(RoleRepresentationSchema),
      clientMappings: v.record(v.string(), ClientMappingsRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'MappingsRepresentation' }),
)

export type MappingsRepresentation = v.InferOutput<typeof MappingsRepresentationSchema>

export const UserProfileAttributeMetadataSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      displayName: v.string(),
      required: v.boolean(),
      readOnly: v.boolean(),
      annotations: v.record(v.string(), v.any()),
      validators: v.record(v.string(), v.record(v.string(), v.any())),
      group: v.string(),
      multivalued: v.boolean(),
      defaultValue: v.string(),
    }),
  ),
  v.metadata({ ref: 'UserProfileAttributeMetadata' }),
)

export type UserProfileAttributeMetadata = v.InferOutput<typeof UserProfileAttributeMetadataSchema>

export const UserProfileAttributeGroupMetadataSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      displayHeader: v.string(),
      displayDescription: v.string(),
      annotations: v.record(v.string(), v.any()),
    }),
  ),
  v.metadata({ ref: 'UserProfileAttributeGroupMetadata' }),
)

export type UserProfileAttributeGroupMetadata = v.InferOutput<
  typeof UserProfileAttributeGroupMetadataSchema
>

export const UserProfileMetadataSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.array(UserProfileAttributeMetadataSchema),
      groups: v.array(UserProfileAttributeGroupMetadataSchema),
    }),
  ),
  v.metadata({ ref: 'UserProfileMetadata' }),
)

export type UserProfileMetadata = v.InferOutput<typeof UserProfileMetadataSchema>

export const UserConsentRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.string(),
      grantedClientScopes: v.array(v.string()),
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
      grantedRealmRoles: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
    }),
  ),
  v.metadata({ ref: 'UserConsentRepresentation' }),
)

export type UserConsentRepresentation = v.InferOutput<typeof UserConsentRepresentationSchema>

export const UserVerifiableCredentialRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      credentialScopeName: v.string(),
      credentialConfigurationId: v.string(),
      revision: v.string(),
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
      updatedDate: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      userAttributes: v.record(v.string(), v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'UserVerifiableCredentialRepresentation' }),
)

export type UserVerifiableCredentialRepresentation = v.InferOutput<
  typeof UserVerifiableCredentialRepresentationSchema
>

export const SocialLinkRepresentationSchema = v.pipe(
  v.partial(
    v.object({ socialProvider: v.string(), socialUserId: v.string(), socialUsername: v.string() }),
  ),
  v.metadata({ ref: 'SocialLinkRepresentation' }),
)

export type SocialLinkRepresentation = v.InferOutput<typeof SocialLinkRepresentationSchema>

export const MembershipTypeSchema = v.pipe(
  v.picklist(['UNMANAGED', 'MANAGED']),
  v.metadata({ ref: 'MembershipType' }),
)

export type MembershipType = v.InferOutput<typeof MembershipTypeSchema>

export const MemberRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      username: v.string(),
      firstName: v.string(),
      lastName: v.string(),
      email: v.string(),
      emailVerified: v.boolean(),
      attributes: v.record(v.string(), v.array(v.string())),
      userProfileMetadata: UserProfileMetadataSchema,
      enabled: v.boolean(),
      self: v.string(),
      origin: v.string(),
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
      totp: v.boolean(),
      federationLink: v.string(),
      serviceAccountClientId: v.string(),
      credentials: v.array(CredentialRepresentationSchema),
      disableableCredentialTypes: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      requiredActions: v.array(v.string()),
      federatedIdentities: v.array(FederatedIdentityRepresentationSchema),
      realmRoles: v.array(v.string()),
      clientRoles: v.record(v.string(), v.array(v.string())),
      clientConsents: v.array(UserConsentRepresentationSchema),
      notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      verifiableCredentials: v.array(UserVerifiableCredentialRepresentationSchema),
      issuedVerifiableCredentials: v.array(IssuedVerifiableCredentialRepresentationSchema),
      applicationRoles: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.metadata({ deprecated: true }),
      ),
      socialLinks: v.pipe(
        v.array(SocialLinkRepresentationSchema),
        v.metadata({ deprecated: true }),
      ),
      groups: v.array(v.string()),
      access: v.record(v.string(), v.boolean()),
      membershipType: MembershipTypeSchema,
    }),
  ),
  v.metadata({ ref: 'MemberRepresentation' }),
)

export type MemberRepresentation = v.InferOutput<typeof MemberRepresentationSchema>

export const OAuthClientRepresentationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.string(),
        clientId: v.string(),
        description: v.string(),
        type: v.string(),
        rootUrl: v.string(),
        adminUrl: v.string(),
        baseUrl: v.string(),
        surrogateAuthRequired: v.boolean(),
        enabled: v.boolean(),
        alwaysDisplayInConsole: v.boolean(),
        clientAuthenticatorType: v.string(),
        secret: v.string(),
        registrationAccessToken: v.string(),
        defaultRoles: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
        redirectUris: v.array(v.string()),
        webOrigins: v.array(v.string()),
        notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        bearerOnly: v.boolean(),
        consentRequired: v.boolean(),
        standardFlowEnabled: v.boolean(),
        implicitFlowEnabled: v.boolean(),
        directAccessGrantsEnabled: v.boolean(),
        serviceAccountsEnabled: v.boolean(),
        authorizationServicesEnabled: v.boolean(),
        directGrantsOnly: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
        publicClient: v.boolean(),
        frontchannelLogout: v.boolean(),
        protocol: v.string(),
        attributes: v.record(v.string(), v.string()),
        authenticationFlowBindingOverrides: v.record(v.string(), v.string()),
        fullScopeAllowed: v.boolean(),
        nodeReRegistrationTimeout: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        registeredNodes: v.record(
          v.string(),
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        protocolMappers: v.array(ProtocolMapperRepresentationSchema),
        clientTemplate: v.pipe(v.string(), v.metadata({ deprecated: true })),
        useTemplateConfig: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
        useTemplateScope: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
        useTemplateMappers: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
        defaultClientScopes: v.array(v.string()),
        optionalClientScopes: v.array(v.string()),
        authorizationSettings: ResourceServerRepresentationSchema,
        access: v.record(v.string(), v.boolean()),
        origin: v.string(),
        name: v.string(),
        claims: v.pipe(ClaimRepresentationSchema, v.metadata({ deprecated: true })),
      }),
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'OAuthClientRepresentation' }),
)

export type OAuthClientRepresentation = v.InferOutput<typeof OAuthClientRepresentationSchema>

export const OrganizationDomainRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      verified: v.boolean(),
      identityProviderAlias: v.string(),
      autoRedirect: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'OrganizationDomainRepresentation' }),
)

export type OrganizationDomainRepresentation = v.InferOutput<
  typeof OrganizationDomainRepresentationSchema
>

export const StatusSchema = v.pipe(
  v.picklist(['PENDING', 'EXPIRED']),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OrganizationInvitationRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      organizationId: v.string(),
      email: v.string(),
      firstName: v.string(),
      lastName: v.string(),
      sentDate: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      expiresAt: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      status: StatusSchema,
      inviteLink: v.pipe(v.string(), v.metadata({ deprecated: true })),
    }),
  ),
  v.metadata({ ref: 'OrganizationInvitationRepresentation' }),
)

export type OrganizationInvitationRepresentation = v.InferOutput<
  typeof OrganizationInvitationRepresentationSchema
>

export const OrganizationRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      alias: v.string(),
      enabled: v.boolean(),
      description: v.string(),
      redirectUrl: v.string(),
      attributes: v.record(v.string(), v.array(v.string())),
      domains: v.pipe(
        v.array(OrganizationDomainRepresentationSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      members: v.array(MemberRepresentationSchema),
      identityProviders: v.array(IdentityProviderRepresentationSchema),
      groups: v.array(GroupRepresentationSchema),
    }),
  ),
  v.metadata({ ref: 'OrganizationRepresentation' }),
)

export type OrganizationRepresentation = v.InferOutput<typeof OrganizationRepresentationSchema>

export const PolicyEvaluationRequestSchema = v.pipe(
  v.partial(
    v.object({
      context: v.record(v.string(), v.record(v.string(), v.string())),
      resources: v.array(ResourceRepresentationSchema),
      resourceType: v.string(),
      clientId: v.string(),
      userId: v.string(),
      roleIds: v.array(v.string()),
      entitlements: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'PolicyEvaluationRequest' }),
)

export type PolicyEvaluationRequest = v.InferOutput<typeof PolicyEvaluationRequestSchema>

export const PolicyEvaluationResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.array(EvaluationResultRepresentationSchema),
      entitlements: v.boolean(),
      status: DecisionEffectSchema,
      rpt: AccessTokenSchema,
    }),
  ),
  v.metadata({ ref: 'PolicyEvaluationResponse' }),
)

export type PolicyEvaluationResponse = v.InferOutput<typeof PolicyEvaluationResponseSchema>

export const PolicyProviderRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.string(),
      name: v.string(),
      group: v.string(),
      description: v.string(),
      code: v.string(),
    }),
  ),
  v.metadata({ ref: 'PolicyProviderRepresentation' }),
)

export type PolicyProviderRepresentation = v.InferOutput<typeof PolicyProviderRepresentationSchema>

export const ProtocolMapperEvaluationRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      mapperId: v.string(),
      mapperName: v.string(),
      containerId: v.string(),
      containerName: v.string(),
      containerType: v.string(),
      protocolMapper: v.string(),
    }),
  ),
  v.metadata({ ref: 'ProtocolMapperEvaluationRepresentation' }),
)

export type ProtocolMapperEvaluationRepresentation = v.InferOutput<
  typeof ProtocolMapperEvaluationRepresentationSchema
>

export const PublishedRealmRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      realm: v.string(),
      public_key: v.string(),
      'token-service': v.string(),
      'account-service': v.string(),
      'tokens-not-before': v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'PublishedRealmRepresentation' }),
)

export type PublishedRealmRepresentation = v.InferOutput<typeof PublishedRealmRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = v.pipe(
  v.partial(
    v.object({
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
      enabledEventTypes: v.array(v.string()),
      adminEventsEnabled: v.boolean(),
      adminEventsDetailsEnabled: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'RealmEventsConfigRepresentation' }),
)

export type RealmEventsConfigRepresentation = v.InferOutput<
  typeof RealmEventsConfigRepresentationSchema
>

export const RolesRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      realm: v.array(RoleRepresentationSchema),
      client: v.record(v.string(), v.array(RoleRepresentationSchema)),
      application: v.pipe(
        v.record(v.string(), v.array(RoleRepresentationSchema)),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'RolesRepresentation' }),
)

export type RolesRepresentation = v.InferOutput<typeof RolesRepresentationSchema>

export const UserRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      username: v.string(),
      firstName: v.string(),
      lastName: v.string(),
      email: v.string(),
      emailVerified: v.boolean(),
      attributes: v.record(v.string(), v.array(v.string())),
      userProfileMetadata: UserProfileMetadataSchema,
      enabled: v.boolean(),
      self: v.string(),
      origin: v.string(),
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
      totp: v.boolean(),
      federationLink: v.string(),
      serviceAccountClientId: v.string(),
      credentials: v.array(CredentialRepresentationSchema),
      disableableCredentialTypes: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      requiredActions: v.array(v.string()),
      federatedIdentities: v.array(FederatedIdentityRepresentationSchema),
      realmRoles: v.array(v.string()),
      clientRoles: v.record(v.string(), v.array(v.string())),
      clientConsents: v.array(UserConsentRepresentationSchema),
      notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      verifiableCredentials: v.array(UserVerifiableCredentialRepresentationSchema),
      issuedVerifiableCredentials: v.array(IssuedVerifiableCredentialRepresentationSchema),
      applicationRoles: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.metadata({ deprecated: true }),
      ),
      socialLinks: v.pipe(
        v.array(SocialLinkRepresentationSchema),
        v.metadata({ deprecated: true }),
      ),
      groups: v.array(v.string()),
      access: v.record(v.string(), v.boolean()),
    }),
  ),
  v.metadata({ ref: 'UserRepresentation' }),
)

export type UserRepresentation = v.InferOutput<typeof UserRepresentationSchema>

export const ScopeMappingRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      self: v.string(),
      client: v.string(),
      clientTemplate: v.pipe(v.string(), v.metadata({ deprecated: true })),
      clientScope: v.string(),
      roles: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'ScopeMappingRepresentation' }),
)

export type ScopeMappingRepresentation = v.InferOutput<typeof ScopeMappingRepresentationSchema>

export const UserFederationProviderRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      displayName: v.string(),
      providerName: v.string(),
      config: v.record(v.string(), v.string()),
      priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      fullSyncPeriod: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      changedSyncPeriod: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      lastSync: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'UserFederationProviderRepresentation' }),
)

export type UserFederationProviderRepresentation = v.InferOutput<
  typeof UserFederationProviderRepresentationSchema
>

export const UserFederationMapperRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      federationProviderDisplayName: v.string(),
      federationMapperType: v.string(),
      config: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'UserFederationMapperRepresentation' }),
)

export type UserFederationMapperRepresentation = v.InferOutput<
  typeof UserFederationMapperRepresentationSchema
>

export const RequiredActionProviderRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.string(),
      name: v.string(),
      providerId: v.string(),
      enabled: v.boolean(),
      defaultAction: v.boolean(),
      priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      config: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'RequiredActionProviderRepresentation' }),
)

export type RequiredActionProviderRepresentation = v.InferOutput<
  typeof RequiredActionProviderRepresentationSchema
>

export const RealmRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      realm: v.string(),
      displayName: v.string(),
      displayNameHtml: v.string(),
      notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      defaultSignatureAlgorithm: v.string(),
      revokeRefreshToken: v.boolean(),
      refreshTokenMaxReuse: v.pipe(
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
      ssoSessionIdleTimeout: v.pipe(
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
      ssoSessionIdleTimeoutRememberMe: v.pipe(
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
      offlineSessionIdleTimeout: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      offlineSessionMaxLifespanEnabled: v.boolean(),
      offlineSessionMaxLifespan: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
      clientOfflineSessionIdleTimeout: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      clientOfflineSessionMaxLifespan: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      accessCodeLifespan: v.pipe(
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
      accessCodeLifespanLogin: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
      oauth2DeviceCodeLifespan: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      oauth2DevicePollingInterval: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enabled: v.boolean(),
      sslRequired: v.string(),
      passwordCredentialGrantAllowed: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      registrationAllowed: v.boolean(),
      registrationEmailAsUsername: v.boolean(),
      rememberMe: v.boolean(),
      verifyEmail: v.boolean(),
      loginWithEmailAllowed: v.boolean(),
      duplicateEmailsAllowed: v.boolean(),
      resetPasswordAllowed: v.boolean(),
      editUsernameAllowed: v.boolean(),
      userCacheEnabled: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      realmCacheEnabled: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      bruteForceProtected: v.boolean(),
      permanentLockout: v.boolean(),
      maxTemporaryLockouts: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bruteForceStrategy: BruteForceStrategySchema,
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
      waitIncrementSeconds: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
      maxDeltaTimeSeconds: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      failureFactor: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxSecondaryAuthFailures: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      privateKey: v.pipe(v.string(), v.metadata({ deprecated: true })),
      publicKey: v.pipe(v.string(), v.metadata({ deprecated: true })),
      certificate: v.pipe(v.string(), v.metadata({ deprecated: true })),
      codeSecret: v.pipe(v.string(), v.metadata({ deprecated: true })),
      roles: RolesRepresentationSchema,
      groups: v.array(GroupRepresentationSchema),
      defaultRoles: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
      defaultRole: RoleRepresentationSchema,
      adminPermissionsClient: ClientRepresentationSchema,
      defaultGroups: v.array(v.string()),
      requiredCredentials: v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.metadata({ deprecated: true }),
      ),
      passwordPolicy: v.string(),
      otpPolicyType: v.string(),
      otpPolicyAlgorithm: v.string(),
      otpPolicyInitialCounter: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      otpPolicyDigits: v.pipe(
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
      otpPolicyCodeReusable: v.boolean(),
      otpSupportedApplications: v.array(v.string()),
      localizationTexts: v.record(v.string(), v.record(v.string(), v.string())),
      webAuthnPolicyRpEntityName: v.string(),
      webAuthnPolicySignatureAlgorithms: v.array(v.string()),
      webAuthnPolicyRpId: v.string(),
      webAuthnPolicyAttestationConveyancePreference: v.string(),
      webAuthnPolicyAuthenticatorAttachment: v.string(),
      webAuthnPolicyRequireResidentKey: v.string(),
      webAuthnPolicyResidentKey: v.string(),
      webAuthnPolicyUserVerificationRequirement: v.string(),
      webAuthnPolicyCreateTimeout: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      webAuthnPolicyAvoidSameAuthenticatorRegister: v.boolean(),
      webAuthnPolicyAcceptableAaguids: v.array(v.string()),
      webAuthnPolicyExtraOrigins: v.array(v.string()),
      webAuthnPolicyPasswordlessRpEntityName: v.string(),
      webAuthnPolicyPasswordlessSignatureAlgorithms: v.array(v.string()),
      webAuthnPolicyPasswordlessRpId: v.string(),
      webAuthnPolicyPasswordlessAttestationConveyancePreference: v.string(),
      webAuthnPolicyPasswordlessAuthenticatorAttachment: v.string(),
      webAuthnPolicyPasswordlessRequireResidentKey: v.string(),
      webAuthnPolicyPasswordlessResidentKey: v.string(),
      webAuthnPolicyPasswordlessUserVerificationRequirement: v.string(),
      webAuthnPolicyPasswordlessCreateTimeout: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: v.boolean(),
      webAuthnPolicyPasswordlessAcceptableAaguids: v.array(v.string()),
      webAuthnPolicyPasswordlessExtraOrigins: v.array(v.string()),
      webAuthnPolicyPasswordlessPasskeysEnabled: v.boolean(),
      webAuthnPolicyPasswordlessMediation: v.string(),
      clientProfiles: ClientProfilesRepresentationSchema,
      clientPolicies: ClientPoliciesRepresentationSchema,
      users: v.array(UserRepresentationSchema),
      federatedUsers: v.array(UserRepresentationSchema),
      scopeMappings: v.array(ScopeMappingRepresentationSchema),
      clientScopeMappings: v.record(v.string(), v.array(ScopeMappingRepresentationSchema)),
      clients: v.array(ClientRepresentationSchema),
      clientScopes: v.array(ClientScopeRepresentationSchema),
      defaultDefaultClientScopes: v.array(v.string()),
      defaultOptionalClientScopes: v.array(v.string()),
      browserSecurityHeaders: v.record(v.string(), v.string()),
      smtpServer: v.record(v.string(), v.string()),
      userFederationProviders: v.array(UserFederationProviderRepresentationSchema),
      userFederationMappers: v.array(UserFederationMapperRepresentationSchema),
      loginTheme: v.string(),
      accountTheme: v.string(),
      adminTheme: v.string(),
      emailTheme: v.string(),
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
      enabledEventTypes: v.array(v.string()),
      adminEventsEnabled: v.boolean(),
      adminEventsDetailsEnabled: v.boolean(),
      identityProviders: v.array(IdentityProviderRepresentationSchema),
      identityProviderMappers: v.array(IdentityProviderMapperRepresentationSchema),
      protocolMappers: v.array(ProtocolMapperRepresentationSchema),
      components: MultivaluedHashMapStringComponentExportRepresentationSchema,
      internationalizationEnabled: v.boolean(),
      supportedLocales: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      defaultLocale: v.string(),
      authenticationFlows: v.array(AuthenticationFlowRepresentationSchema),
      authenticatorConfig: v.array(AuthenticatorConfigRepresentationSchema),
      requiredActions: v.array(RequiredActionProviderRepresentationSchema),
      browserFlow: v.string(),
      registrationFlow: v.string(),
      directGrantFlow: v.string(),
      resetCredentialsFlow: v.string(),
      clientAuthenticationFlow: v.string(),
      dockerAuthenticationFlow: v.string(),
      firstBrokerLoginFlow: v.string(),
      attributes: v.record(v.string(), v.string()),
      keycloakVersion: v.string(),
      userManagedAccessAllowed: v.boolean(),
      organizationsEnabled: v.boolean(),
      organizations: v.array(OrganizationRepresentationSchema),
      verifiableCredentialsEnabled: v.boolean(),
      adminPermissionsEnabled: v.boolean(),
      social: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      updateProfileOnInitialSocialLogin: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      socialProviders: v.pipe(v.record(v.string(), v.string()), v.metadata({ deprecated: true })),
      applicationScopeMappings: v.pipe(
        v.record(v.string(), v.array(ScopeMappingRepresentationSchema)),
        v.metadata({ deprecated: true }),
      ),
      applications: v.pipe(
        v.array(ApplicationRepresentationSchema),
        v.metadata({ deprecated: true }),
      ),
      oauthClients: v.pipe(
        v.array(OAuthClientRepresentationSchema),
        v.metadata({ deprecated: true }),
      ),
      clientTemplates: v.pipe(
        v.array(ClientTemplateRepresentationSchema),
        v.metadata({ deprecated: true }),
      ),
      scimApiEnabled: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'RealmRepresentation' }),
)

export type RealmRepresentation = v.InferOutput<typeof RealmRepresentationSchema>

export const RequiredActionConfigInfoRepresentationSchema = v.pipe(
  v.partial(v.object({ properties: v.array(ConfigPropertyRepresentationSchema) })),
  v.metadata({ ref: 'RequiredActionConfigInfoRepresentation' }),
)

export type RequiredActionConfigInfoRepresentation = v.InferOutput<
  typeof RequiredActionConfigInfoRepresentationSchema
>

export const RequiredActionConfigRepresentationSchema = v.pipe(
  v.partial(v.object({ config: v.record(v.string(), v.string()) })),
  v.metadata({ ref: 'RequiredActionConfigRepresentation' }),
)

export type RequiredActionConfigRepresentation = v.InferOutput<
  typeof RequiredActionConfigRepresentationSchema
>

export const SamlExampleResponseSchema = v.pipe(
  v.partial(v.object({ samlResponse: v.string() })),
  v.metadata({ ref: 'SamlExampleResponse' }),
)

export type SamlExampleResponse = v.InferOutput<typeof SamlExampleResponseSchema>

export const StepExecutionStatusSchema = v.pipe(
  v.picklist(['COMPLETED', 'PENDING']),
  v.metadata({ ref: 'StepExecutionStatus' }),
)

export type StepExecutionStatus = v.InferOutput<typeof StepExecutionStatusSchema>

export const UPAttributeRequiredSchema = v.pipe(
  v.partial(
    v.object({
      roles: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'UPAttributeRequired' }),
)

export type UPAttributeRequired = v.InferOutput<typeof UPAttributeRequiredSchema>

export const UPAttributePermissionsSchema = v.pipe(
  v.partial(
    v.object({
      view: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      edit: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'UPAttributePermissions' }),
)

export type UPAttributePermissions = v.InferOutput<typeof UPAttributePermissionsSchema>

export const UPAttributeSelectorSchema = v.pipe(
  v.partial(
    v.object({
      scopes: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'UPAttributeSelector' }),
)

export type UPAttributeSelector = v.InferOutput<typeof UPAttributeSelectorSchema>

export const UPAttributeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      displayName: v.string(),
      validations: v.record(v.string(), v.record(v.string(), v.any())),
      annotations: v.record(v.string(), v.any()),
      required: UPAttributeRequiredSchema,
      permissions: UPAttributePermissionsSchema,
      selector: UPAttributeSelectorSchema,
      group: v.string(),
      multivalued: v.boolean(),
      defaultValue: v.string(),
    }),
  ),
  v.metadata({ ref: 'UPAttribute' }),
)

export type UPAttribute = v.InferOutput<typeof UPAttributeSchema>

export const UPGroupSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      displayHeader: v.string(),
      displayDescription: v.string(),
      annotations: v.record(v.string(), v.any()),
    }),
  ),
  v.metadata({ ref: 'UPGroup' }),
)

export type UPGroup = v.InferOutput<typeof UPGroupSchema>

export const UnmanagedAttributePolicySchema = v.pipe(
  v.picklist(['ENABLED', 'ADMIN_VIEW', 'ADMIN_EDIT']),
  v.metadata({ ref: 'UnmanagedAttributePolicy' }),
)

export type UnmanagedAttributePolicy = v.InferOutput<typeof UnmanagedAttributePolicySchema>

export const UPConfigSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.array(UPAttributeSchema),
      groups: v.array(UPGroupSchema),
      unmanagedAttributePolicy: UnmanagedAttributePolicySchema,
    }),
  ),
  v.metadata({ ref: 'UPConfig' }),
)

export type UPConfig = v.InferOutput<typeof UPConfigSchema>

export const UserSessionRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      username: v.string(),
      userId: v.string(),
      ipAddress: v.string(),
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
      rememberMe: v.boolean(),
      clients: v.record(v.string(), v.string()),
      transientUser: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'UserSessionRepresentation' }),
)

export type UserSessionRepresentation = v.InferOutput<typeof UserSessionRepresentationSchema>

export const VerifiableCredentialOfferActionConfigSchema = v.pipe(
  v.partial(
    v.object({
      credentialConfigurationId: v.string(),
      clientId: v.string(),
      preAuthorized: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'VerifiableCredentialOfferActionConfig' }),
)

export type VerifiableCredentialOfferActionConfig = v.InferOutput<
  typeof VerifiableCredentialOfferActionConfigSchema
>

export const WorkflowConcurrencyRepresentationSchema = v.pipe(
  v.partial(v.object({ 'cancel-in-progress': v.string(), 'restart-in-progress': v.string() })),
  v.metadata({ ref: 'WorkflowConcurrencyRepresentation' }),
)

export type WorkflowConcurrencyRepresentation = v.InferOutput<
  typeof WorkflowConcurrencyRepresentationSchema
>

export const WorkflowScheduleRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      after: v.string(),
      'batch-size': v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'WorkflowScheduleRepresentation' }),
)

export type WorkflowScheduleRepresentation = v.InferOutput<
  typeof WorkflowScheduleRepresentationSchema
>

export const WorkflowStepRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      uses: v.string(),
      after: v.string(),
      'scheduled-at': v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      status: StepExecutionStatusSchema,
      id: v.string(),
      config: MultivaluedHashMapStringStringSchema,
    }),
  ),
  v.metadata({ ref: 'WorkflowStepRepresentation' }),
)

export type WorkflowStepRepresentation = v.InferOutput<typeof WorkflowStepRepresentationSchema>

export const WorkflowStateRepresentationSchema = v.pipe(
  v.partial(v.object({ errors: v.array(v.string()) })),
  v.metadata({ ref: 'WorkflowStateRepresentation' }),
)

export type WorkflowStateRepresentation = v.InferOutput<typeof WorkflowStateRepresentationSchema>

export const WorkflowRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      enabled: v.boolean(),
      on: v.string(),
      schedule: WorkflowScheduleRepresentationSchema,
      concurrency: WorkflowConcurrencyRepresentationSchema,
      if: v.string(),
      steps: v.array(WorkflowStepRepresentationSchema),
      state: WorkflowStateRepresentationSchema,
      with: MultivaluedHashMapStringStringSchema,
      cancelInProgress: v.string(),
      restartInProgress: v.string(),
    }),
  ),
  v.metadata({ ref: 'WorkflowRepresentation' }),
)

export type WorkflowRepresentation = v.InferOutput<typeof WorkflowRepresentationSchema>
