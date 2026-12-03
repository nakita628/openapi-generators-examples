import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LogicSchema = v.picklist(['POSITIVE', 'NEGATIVE'])

export type Logic = v.InferOutput<typeof LogicSchema>

export const DecisionStrategySchema = v.picklist(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS'])

export type DecisionStrategy = v.InferOutput<typeof DecisionStrategySchema>

export const ResourceOwnerRepresentationSchema = v.partial(
  v.object({ id: v.string(), name: v.string() }),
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

export const ResourceRepresentationSchema: v.GenericSchema<ResourceRepresentationType> = v.partial(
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

export const ScopeRepresentationSchema: v.GenericSchema<ScopeRepresentationType> = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    iconUri: v.string(),
    policies: v.array(v.lazy(() => PolicyRepresentationSchema)),
    resources: v.array(v.lazy(() => ResourceRepresentationSchema)),
    displayName: v.string(),
  }),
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

export const PolicyRepresentationSchema: v.GenericSchema<PolicyRepresentationType> = v.partial(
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
)

export type PolicyRepresentation = v.InferOutput<typeof PolicyRepresentationSchema>

export const AbstractPolicyRepresentationSchema = v.partial(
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
)

export type AbstractPolicyRepresentation = v.InferOutput<typeof AbstractPolicyRepresentationSchema>

export const AccessSchema = v.partial(
  v.object({
    roles: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    verify_caller: v.boolean(),
  }),
)

export type Access = v.InferOutput<typeof AccessSchema>

export const PermissionSchema = v.partial(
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
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const AuthorizationSchema = v.partial(v.object({ permissions: v.array(PermissionSchema) }))

export type Authorization = v.InferOutput<typeof AuthorizationSchema>

export const ConfirmationSchema = v.partial(
  v.object({ 'x5t#S256': v.string(), jkt: v.string(), 'kc-jkt-type': v.string() }),
)

export type Confirmation = v.InferOutput<typeof ConfirmationSchema>

export const AuthorizationDetailsJSONRepresentationSchema = v.partial(
  v.object({
    type: v.string(),
    locations: v.array(v.string()),
    actions: v.array(v.string()),
    datatypes: v.array(v.string()),
    identifier: v.string(),
    privileges: v.array(v.string()),
    customData: v.record(v.string(), v.any()),
  }),
)

export type AuthorizationDetailsJSONRepresentation = v.InferOutput<
  typeof AuthorizationDetailsJSONRepresentationSchema
>

export const AccessTokenSchema = v.partial(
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
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = v.partial(
  v.object({
    realmId: v.string(),
    clientId: v.string(),
    userId: v.string(),
    ipAddress: v.string(),
  }),
)

export type AuthDetailsRepresentation = v.InferOutput<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = v.partial(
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
)

export type AdminEventRepresentation = v.InferOutput<typeof AdminEventRepresentationSchema>

export const ProtocolMapperRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    protocol: v.string(),
    protocolMapper: v.string(),
    consentRequired: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    consentText: v.pipe(v.string(), v.metadata({ deprecated: true })),
    config: v.record(v.string(), v.string()),
  }),
)

export type ProtocolMapperRepresentation = v.InferOutput<typeof ProtocolMapperRepresentationSchema>

export const PolicyEnforcementModeSchema = v.picklist(['ENFORCING', 'PERMISSIVE', 'DISABLED'])

export type PolicyEnforcementMode = v.InferOutput<typeof PolicyEnforcementModeSchema>

export const ResourceTypeSchema = v.partial(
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
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const AuthorizationSchemaSchema = v.partial(
  v.object({ resourceTypes: v.record(v.string(), ResourceTypeSchema) }),
)

export type AuthorizationSchema = v.InferOutput<typeof AuthorizationSchemaSchema>

export const ResourceServerRepresentationSchema = v.partial(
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
)

export type ResourceServerRepresentation = v.InferOutput<typeof ResourceServerRepresentationSchema>

export const ClaimRepresentationSchema = v.partial(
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
)

export type ClaimRepresentation = v.InferOutput<typeof ClaimRepresentationSchema>

export const ApplicationRepresentationSchema = v.pipe(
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
)

export type ApplicationRepresentation = v.InferOutput<typeof ApplicationRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = v.partial(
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
)

export type AuthenticationExecutionExportRepresentation = v.InferOutput<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = v.partial(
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
)

export type AuthenticationExecutionInfoRepresentation = v.InferOutput<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = v.partial(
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
)

export type AuthenticationExecutionRepresentation = v.InferOutput<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    alias: v.string(),
    description: v.string(),
    providerId: v.string(),
    topLevel: v.boolean(),
    builtIn: v.boolean(),
    authenticationExecutions: v.array(AuthenticationExecutionExportRepresentationSchema),
  }),
)

export type AuthenticationFlowRepresentation = v.InferOutput<
  typeof AuthenticationFlowRepresentationSchema
>

export const ConfigPropertyRepresentationSchema = v.partial(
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
)

export type ConfigPropertyRepresentation = v.InferOutput<typeof ConfigPropertyRepresentationSchema>

export const AuthenticatorConfigInfoRepresentationSchema = v.partial(
  v.object({
    name: v.string(),
    providerId: v.string(),
    helpText: v.string(),
    properties: v.array(ConfigPropertyRepresentationSchema),
  }),
)

export type AuthenticatorConfigInfoRepresentation = v.InferOutput<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = v.partial(
  v.object({ id: v.string(), alias: v.string(), config: v.record(v.string(), v.string()) }),
)

export type AuthenticatorConfigRepresentation = v.InferOutput<
  typeof AuthenticatorConfigRepresentationSchema
>

export const BruteForceStrategySchema = v.picklist(['LINEAR', 'MULTIPLE'])

export type BruteForceStrategy = v.InferOutput<typeof BruteForceStrategySchema>

export const CertificateRepresentationSchema = v.partial(
  v.object({
    privateKey: v.string(),
    publicKey: v.string(),
    certificate: v.string(),
    kid: v.string(),
    jwks: v.string(),
  }),
)

export type CertificateRepresentation = v.InferOutput<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = v.partial(
  v.object({
    expiration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webOrigins: v.array(v.string()),
  }),
)

export type ClientInitialAccessCreatePresentation = v.InferOutput<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = v.partial(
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
)

export type ClientInitialAccessPresentation = v.InferOutput<
  typeof ClientInitialAccessPresentationSchema
>

export const CompositesSchema = v.partial(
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
)

export type Composites = v.InferOutput<typeof CompositesSchema>

export const RoleRepresentationSchema = v.partial(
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
)

export type RoleRepresentation = v.InferOutput<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = v.partial(
  v.object({ id: v.string(), client: v.string(), mappings: v.array(RoleRepresentationSchema) }),
)

export type ClientMappingsRepresentation = v.InferOutput<typeof ClientMappingsRepresentationSchema>

export const RawJsonValueSchema = v.partial(v.object({ value: v.any(), empty: v.boolean() }))

export type RawJsonValue = v.InferOutput<typeof RawJsonValueSchema>

export const ClientPolicyConditionRepresentationSchema = v.partial(
  v.object({
    condition: v.string(),
    configuration: v.pipe(
      RawJsonValueSchema,
      v.description('Configuration settings as a JSON object'),
    ),
  }),
)

export type ClientPolicyConditionRepresentation = v.InferOutput<
  typeof ClientPolicyConditionRepresentationSchema
>

export const ClientPolicyRepresentationSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    enabled: v.boolean(),
    mode: v.string(),
    conditions: v.array(ClientPolicyConditionRepresentationSchema),
    profiles: v.array(v.string()),
  }),
)

export type ClientPolicyRepresentation = v.InferOutput<typeof ClientPolicyRepresentationSchema>

export const ClientPoliciesRepresentationSchema = v.partial(
  v.object({
    policies: v.array(ClientPolicyRepresentationSchema),
    globalPolicies: v.array(ClientPolicyRepresentationSchema),
  }),
)

export type ClientPoliciesRepresentation = v.InferOutput<typeof ClientPoliciesRepresentationSchema>

export const ClientPolicyExecutorRepresentationSchema = v.partial(
  v.object({
    executor: v.string(),
    configuration: v.pipe(
      RawJsonValueSchema,
      v.description('Configuration settings as a JSON object'),
    ),
  }),
)

export type ClientPolicyExecutorRepresentation = v.InferOutput<
  typeof ClientPolicyExecutorRepresentationSchema
>

export const ClientProfileRepresentationSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    executors: v.array(ClientPolicyExecutorRepresentationSchema),
  }),
)

export type ClientProfileRepresentation = v.InferOutput<typeof ClientProfileRepresentationSchema>

export const ClientProfilesRepresentationSchema = v.partial(
  v.object({
    profiles: v.array(ClientProfileRepresentationSchema),
    globalProfiles: v.array(ClientProfileRepresentationSchema),
  }),
)

export type ClientProfilesRepresentation = v.InferOutput<typeof ClientProfilesRepresentationSchema>

export const ClientRepresentationSchema = v.partial(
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
)

export type ClientRepresentation = v.InferOutput<typeof ClientRepresentationSchema>

export const ClientScopeRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    description: v.string(),
    protocol: v.string(),
    attributes: v.record(v.string(), v.string()),
    protocolMappers: v.array(ProtocolMapperRepresentationSchema),
  }),
)

export type ClientScopeRepresentation = v.InferOutput<typeof ClientScopeRepresentationSchema>

export const ClientTemplateRepresentationSchema = v.pipe(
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
)

export type ClientTemplateRepresentation = v.InferOutput<typeof ClientTemplateRepresentationSchema>

export const PropertyConfigSchema = v.partial(v.object({ applicable: v.boolean(), value: v.any() }))

export type PropertyConfig = v.InferOutput<typeof PropertyConfigSchema>

export const ClientTypeRepresentationSchema = v.partial(
  v.object({
    name: v.string(),
    provider: v.string(),
    parent: v.string(),
    config: v.record(v.string(), PropertyConfigSchema),
  }),
)

export type ClientTypeRepresentation = v.InferOutput<typeof ClientTypeRepresentationSchema>

export const ClientTypesRepresentationSchema = v.partial(
  v.object({
    'client-types': v.array(ClientTypeRepresentationSchema),
    'global-client-types': v.array(ClientTypeRepresentationSchema),
  }),
)

export type ClientTypesRepresentation = v.InferOutput<typeof ClientTypesRepresentationSchema>

export const MultivaluedHashMapStringStringSchema = v.record(v.string(), v.array(v.string()))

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
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      providerId: v.string(),
      subType: v.string(),
      subComponents: v.lazy(() => MultivaluedHashMapStringComponentExportRepresentationSchema),
      config: MultivaluedHashMapStringStringSchema,
    }),
  )

export type ComponentExportRepresentation = v.InferOutput<
  typeof ComponentExportRepresentationSchema
>

type MultivaluedHashMapStringComponentExportRepresentationType = {
  [key: string]: v.InferOutput<typeof ComponentExportRepresentationSchema>[]
}

export const MultivaluedHashMapStringComponentExportRepresentationSchema: v.GenericSchema<MultivaluedHashMapStringComponentExportRepresentationType> =
  v.record(v.string(), v.array(v.lazy(() => ComponentExportRepresentationSchema)))

export type MultivaluedHashMapStringComponentExportRepresentation = v.InferOutput<
  typeof MultivaluedHashMapStringComponentExportRepresentationSchema
>

export const ComponentRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    providerId: v.string(),
    providerType: v.string(),
    parentId: v.string(),
    subType: v.string(),
    config: MultivaluedHashMapStringStringSchema,
  }),
)

export type ComponentRepresentation = v.InferOutput<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    helpText: v.string(),
    properties: v.array(ConfigPropertyRepresentationSchema),
    clientProperties: v.array(ConfigPropertyRepresentationSchema),
    metadata: v.record(v.string(), v.any()),
  }),
)

export type ComponentTypeRepresentation = v.InferOutput<typeof ComponentTypeRepresentationSchema>

export const CredentialRepresentationSchema = v.partial(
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
)

export type CredentialRepresentation = v.InferOutput<typeof CredentialRepresentationSchema>

export const DecisionEffectSchema = v.picklist(['PERMIT', 'DENY'])

export type DecisionEffect = v.InferOutput<typeof DecisionEffectSchema>

type ErrorRepresentationType = {
  field?: string | undefined
  errorMessage?: string | undefined
  params?: { [key: string]: unknown }[] | undefined
  errors?: ErrorRepresentationType[] | undefined
}

export const ErrorRepresentationSchema: v.GenericSchema<ErrorRepresentationType> = v.partial(
  v.object({
    field: v.string(),
    errorMessage: v.string(),
    params: v.array(v.any()),
    errors: v.array(v.lazy(() => ErrorRepresentationSchema)),
  }),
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
  )

export type PolicyResultRepresentation = v.InferOutput<typeof PolicyResultRepresentationSchema>

export const EvaluationResultRepresentationSchema = v.partial(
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
)

export type EvaluationResultRepresentation = v.InferOutput<
  typeof EvaluationResultRepresentationSchema
>

export const EventRepresentationSchema = v.partial(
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
)

export type EventRepresentation = v.InferOutput<typeof EventRepresentationSchema>

export const FederatedIdentityRepresentationSchema = v.partial(
  v.object({ identityProvider: v.string(), userId: v.string(), userName: v.string() }),
)

export type FederatedIdentityRepresentation = v.InferOutput<
  typeof FederatedIdentityRepresentationSchema
>

export const GlobalRequestResultSchema = v.partial(
  v.object({ successRequests: v.array(v.string()), failedRequests: v.array(v.string()) }),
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

export const GroupRepresentationSchema: v.GenericSchema<GroupRepresentationType> = v.partial(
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
)

export type GroupRepresentation = v.InferOutput<typeof GroupRepresentationSchema>

export const IDTokenSchema = v.partial(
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
)

export type IDToken = v.InferOutput<typeof IDTokenSchema>

export const IdentityProviderMapperRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    identityProviderAlias: v.string(),
    identityProviderMapper: v.string(),
    config: v.record(v.string(), v.string()),
  }),
)

export type IdentityProviderMapperRepresentation = v.InferOutput<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderMapperTypeRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    category: v.string(),
    helpText: v.string(),
    properties: v.array(ConfigPropertyRepresentationSchema),
  }),
)

export type IdentityProviderMapperTypeRepresentation = v.InferOutput<
  typeof IdentityProviderMapperTypeRepresentationSchema
>

export const OrganizationIdentityProviderLinkRepresentationSchema = v.partial(
  v.object({ organizationId: v.string(), autoMembership: v.boolean(), membershipType: v.string() }),
)

export type OrganizationIdentityProviderLinkRepresentation = v.InferOutput<
  typeof OrganizationIdentityProviderLinkRepresentationSchema
>

export const IdentityProviderRepresentationSchema = v.partial(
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
)

export type IdentityProviderRepresentation = v.InferOutput<
  typeof IdentityProviderRepresentationSchema
>

export const IssuedVerifiableCredentialRepresentationSchema = v.partial(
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
)

export type IssuedVerifiableCredentialRepresentation = v.InferOutput<
  typeof IssuedVerifiableCredentialRepresentationSchema
>

export const KeyUseSchema = v.picklist(['SIG', 'ENC', 'JWT_SVID'])

export type KeyUse = v.InferOutput<typeof KeyUseSchema>

export const KeyMetadataRepresentationSchema = v.partial(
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
)

export type KeyMetadataRepresentation = v.InferOutput<typeof KeyMetadataRepresentationSchema>

export const KeyStoreConfigSchema = v.partial(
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
)

export type KeyStoreConfig = v.InferOutput<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationSchema = v.partial(
  v.object({
    active: v.record(v.string(), v.string()),
    keys: v.array(KeyMetadataRepresentationSchema),
  }),
)

export type KeysMetadataRepresentation = v.InferOutput<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    resource: v.string(),
    scopePermissions: v.record(v.string(), v.string()),
  }),
)

export type ManagementPermissionReference = v.InferOutput<
  typeof ManagementPermissionReferenceSchema
>

export const MappingsRepresentationSchema = v.partial(
  v.object({
    realmMappings: v.array(RoleRepresentationSchema),
    clientMappings: v.record(v.string(), ClientMappingsRepresentationSchema),
  }),
)

export type MappingsRepresentation = v.InferOutput<typeof MappingsRepresentationSchema>

export const UserProfileAttributeMetadataSchema = v.partial(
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
)

export type UserProfileAttributeMetadata = v.InferOutput<typeof UserProfileAttributeMetadataSchema>

export const UserProfileAttributeGroupMetadataSchema = v.partial(
  v.object({
    name: v.string(),
    displayHeader: v.string(),
    displayDescription: v.string(),
    annotations: v.record(v.string(), v.any()),
  }),
)

export type UserProfileAttributeGroupMetadata = v.InferOutput<
  typeof UserProfileAttributeGroupMetadataSchema
>

export const UserProfileMetadataSchema = v.partial(
  v.object({
    attributes: v.array(UserProfileAttributeMetadataSchema),
    groups: v.array(UserProfileAttributeGroupMetadataSchema),
  }),
)

export type UserProfileMetadata = v.InferOutput<typeof UserProfileMetadataSchema>

export const UserConsentRepresentationSchema = v.partial(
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
)

export type UserConsentRepresentation = v.InferOutput<typeof UserConsentRepresentationSchema>

export const UserVerifiableCredentialRepresentationSchema = v.partial(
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
)

export type UserVerifiableCredentialRepresentation = v.InferOutput<
  typeof UserVerifiableCredentialRepresentationSchema
>

export const SocialLinkRepresentationSchema = v.partial(
  v.object({ socialProvider: v.string(), socialUserId: v.string(), socialUsername: v.string() }),
)

export type SocialLinkRepresentation = v.InferOutput<typeof SocialLinkRepresentationSchema>

export const MembershipTypeSchema = v.picklist(['UNMANAGED', 'MANAGED'])

export type MembershipType = v.InferOutput<typeof MembershipTypeSchema>

export const MemberRepresentationSchema = v.partial(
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
    socialLinks: v.pipe(v.array(SocialLinkRepresentationSchema), v.metadata({ deprecated: true })),
    groups: v.array(v.string()),
    access: v.record(v.string(), v.boolean()),
    membershipType: MembershipTypeSchema,
  }),
)

export type MemberRepresentation = v.InferOutput<typeof MemberRepresentationSchema>

export const OAuthClientRepresentationSchema = v.pipe(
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
)

export type OAuthClientRepresentation = v.InferOutput<typeof OAuthClientRepresentationSchema>

export const OrganizationDomainRepresentationSchema = v.partial(
  v.object({
    name: v.string(),
    verified: v.boolean(),
    identityProviderAlias: v.string(),
    autoRedirect: v.boolean(),
  }),
)

export type OrganizationDomainRepresentation = v.InferOutput<
  typeof OrganizationDomainRepresentationSchema
>

export const StatusSchema = v.picklist(['PENDING', 'EXPIRED'])

export type Status = v.InferOutput<typeof StatusSchema>

export const OrganizationInvitationRepresentationSchema = v.partial(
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
)

export type OrganizationInvitationRepresentation = v.InferOutput<
  typeof OrganizationInvitationRepresentationSchema
>

export const OrganizationRepresentationSchema = v.partial(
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
)

export type OrganizationRepresentation = v.InferOutput<typeof OrganizationRepresentationSchema>

export const PolicyEvaluationRequestSchema = v.partial(
  v.object({
    context: v.record(v.string(), v.record(v.string(), v.string())),
    resources: v.array(ResourceRepresentationSchema),
    resourceType: v.string(),
    clientId: v.string(),
    userId: v.string(),
    roleIds: v.array(v.string()),
    entitlements: v.boolean(),
  }),
)

export type PolicyEvaluationRequest = v.InferOutput<typeof PolicyEvaluationRequestSchema>

export const PolicyEvaluationResponseSchema = v.partial(
  v.object({
    results: v.array(EvaluationResultRepresentationSchema),
    entitlements: v.boolean(),
    status: DecisionEffectSchema,
    rpt: AccessTokenSchema,
  }),
)

export type PolicyEvaluationResponse = v.InferOutput<typeof PolicyEvaluationResponseSchema>

export const PolicyProviderRepresentationSchema = v.partial(
  v.object({
    type: v.string(),
    name: v.string(),
    group: v.string(),
    description: v.string(),
    code: v.string(),
  }),
)

export type PolicyProviderRepresentation = v.InferOutput<typeof PolicyProviderRepresentationSchema>

export const ProtocolMapperEvaluationRepresentationSchema = v.partial(
  v.object({
    mapperId: v.string(),
    mapperName: v.string(),
    containerId: v.string(),
    containerName: v.string(),
    containerType: v.string(),
    protocolMapper: v.string(),
  }),
)

export type ProtocolMapperEvaluationRepresentation = v.InferOutput<
  typeof ProtocolMapperEvaluationRepresentationSchema
>

export const PublishedRealmRepresentationSchema = v.partial(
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
)

export type PublishedRealmRepresentation = v.InferOutput<typeof PublishedRealmRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = v.partial(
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
)

export type RealmEventsConfigRepresentation = v.InferOutput<
  typeof RealmEventsConfigRepresentationSchema
>

export const RolesRepresentationSchema = v.partial(
  v.object({
    realm: v.array(RoleRepresentationSchema),
    client: v.record(v.string(), v.array(RoleRepresentationSchema)),
    application: v.pipe(
      v.record(v.string(), v.array(RoleRepresentationSchema)),
      v.metadata({ deprecated: true }),
    ),
  }),
)

export type RolesRepresentation = v.InferOutput<typeof RolesRepresentationSchema>

export const UserRepresentationSchema = v.partial(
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
    socialLinks: v.pipe(v.array(SocialLinkRepresentationSchema), v.metadata({ deprecated: true })),
    groups: v.array(v.string()),
    access: v.record(v.string(), v.boolean()),
  }),
)

export type UserRepresentation = v.InferOutput<typeof UserRepresentationSchema>

export const ScopeMappingRepresentationSchema = v.partial(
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
)

export type ScopeMappingRepresentation = v.InferOutput<typeof ScopeMappingRepresentationSchema>

export const UserFederationProviderRepresentationSchema = v.partial(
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
)

export type UserFederationProviderRepresentation = v.InferOutput<
  typeof UserFederationProviderRepresentationSchema
>

export const UserFederationMapperRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    federationProviderDisplayName: v.string(),
    federationMapperType: v.string(),
    config: v.record(v.string(), v.string()),
  }),
)

export type UserFederationMapperRepresentation = v.InferOutput<
  typeof UserFederationMapperRepresentationSchema
>

export const RequiredActionProviderRepresentationSchema = v.partial(
  v.object({
    alias: v.string(),
    name: v.string(),
    providerId: v.string(),
    enabled: v.boolean(),
    defaultAction: v.boolean(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    config: v.record(v.string(), v.string()),
  }),
)

export type RequiredActionProviderRepresentation = v.InferOutput<
  typeof RequiredActionProviderRepresentationSchema
>

export const RealmRepresentationSchema = v.partial(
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
    failureFactor: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type RealmRepresentation = v.InferOutput<typeof RealmRepresentationSchema>

export const RequiredActionConfigInfoRepresentationSchema = v.partial(
  v.object({ properties: v.array(ConfigPropertyRepresentationSchema) }),
)

export type RequiredActionConfigInfoRepresentation = v.InferOutput<
  typeof RequiredActionConfigInfoRepresentationSchema
>

export const RequiredActionConfigRepresentationSchema = v.partial(
  v.object({ config: v.record(v.string(), v.string()) }),
)

export type RequiredActionConfigRepresentation = v.InferOutput<
  typeof RequiredActionConfigRepresentationSchema
>

export const SamlExampleResponseSchema = v.partial(v.object({ samlResponse: v.string() }))

export type SamlExampleResponse = v.InferOutput<typeof SamlExampleResponseSchema>

export const StepExecutionStatusSchema = v.picklist(['COMPLETED', 'PENDING'])

export type StepExecutionStatus = v.InferOutput<typeof StepExecutionStatusSchema>

export const UPAttributeRequiredSchema = v.partial(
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
)

export type UPAttributeRequired = v.InferOutput<typeof UPAttributeRequiredSchema>

export const UPAttributePermissionsSchema = v.partial(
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
)

export type UPAttributePermissions = v.InferOutput<typeof UPAttributePermissionsSchema>

export const UPAttributeSelectorSchema = v.partial(
  v.object({
    scopes: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type UPAttributeSelector = v.InferOutput<typeof UPAttributeSelectorSchema>

export const UPAttributeSchema = v.partial(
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
)

export type UPAttribute = v.InferOutput<typeof UPAttributeSchema>

export const UPGroupSchema = v.partial(
  v.object({
    name: v.string(),
    displayHeader: v.string(),
    displayDescription: v.string(),
    annotations: v.record(v.string(), v.any()),
  }),
)

export type UPGroup = v.InferOutput<typeof UPGroupSchema>

export const UnmanagedAttributePolicySchema = v.picklist(['ENABLED', 'ADMIN_VIEW', 'ADMIN_EDIT'])

export type UnmanagedAttributePolicy = v.InferOutput<typeof UnmanagedAttributePolicySchema>

export const UPConfigSchema = v.partial(
  v.object({
    attributes: v.array(UPAttributeSchema),
    groups: v.array(UPGroupSchema),
    unmanagedAttributePolicy: UnmanagedAttributePolicySchema,
  }),
)

export type UPConfig = v.InferOutput<typeof UPConfigSchema>

export const UserSessionRepresentationSchema = v.partial(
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
)

export type UserSessionRepresentation = v.InferOutput<typeof UserSessionRepresentationSchema>

export const VerifiableCredentialOfferActionConfigSchema = v.partial(
  v.object({
    credentialConfigurationId: v.string(),
    clientId: v.string(),
    preAuthorized: v.boolean(),
  }),
)

export type VerifiableCredentialOfferActionConfig = v.InferOutput<
  typeof VerifiableCredentialOfferActionConfigSchema
>

export const WorkflowConcurrencyRepresentationSchema = v.partial(
  v.object({ 'cancel-in-progress': v.string(), 'restart-in-progress': v.string() }),
)

export type WorkflowConcurrencyRepresentation = v.InferOutput<
  typeof WorkflowConcurrencyRepresentationSchema
>

export const WorkflowScheduleRepresentationSchema = v.partial(
  v.object({
    after: v.string(),
    'batch-size': v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type WorkflowScheduleRepresentation = v.InferOutput<
  typeof WorkflowScheduleRepresentationSchema
>

export const WorkflowStepRepresentationSchema = v.partial(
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
)

export type WorkflowStepRepresentation = v.InferOutput<typeof WorkflowStepRepresentationSchema>

export const WorkflowStateRepresentationSchema = v.partial(
  v.object({ errors: v.array(v.string()) }),
)

export type WorkflowStateRepresentation = v.InferOutput<typeof WorkflowStateRepresentationSchema>

export const WorkflowRepresentationSchema = v.partial(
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
)

export type WorkflowRepresentation = v.InferOutput<typeof WorkflowRepresentationSchema>

export const getAdminRealmsHandler = defineHandler({
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(RealmRepresentationSchema),
})

export const postAdminRealmsHandler = defineHandler({ json: v.file() })

export const getAdminRealmsRealmHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: RealmRepresentationSchema,
})

export const putAdminRealmsRealmHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: RealmRepresentationSchema,
})

export const deleteAdminRealmsRealmHandler = defineHandler({
  param: v.object({ realm: v.string() }),
})

export const getAdminRealmsRealmAdminEventsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      authClient: v.string(),
      authIpAddress: v.string(),
      authRealm: v.string(),
      authUser: v.string(),
      dateFrom: v.string(),
      dateTo: v.string(),
      direction: v.string(),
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

export const deleteAdminRealmsRealmAdminEventsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
})

export const deleteAdminRealmsRealmAttackDetectionBruteForceUsersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
})

export const getAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: v.object({ realm: v.string(), userId: v.string() }),
  response: v.record(v.string(), v.any()),
})

export const deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: v.object({ realm: v.string(), userId: v.string() }),
})

export const getAdminRealmsRealmAuthenticationAuthenticatorProvidersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.record(v.string(), v.any())),
})

export const getAdminRealmsRealmAuthenticationClientAuthenticatorProvidersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.record(v.string(), v.any())),
})

export const postAdminRealmsRealmAuthenticationConfigHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: AuthenticatorConfigRepresentationSchema,
})

export const getAdminRealmsRealmAuthenticationConfigDescriptionProviderIdHandler = defineHandler({
  param: v.object({ realm: v.string(), providerId: v.string() }),
  response: AuthenticatorConfigInfoRepresentationSchema,
})

export const getAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: AuthenticatorConfigRepresentationSchema,
})

export const putAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: AuthenticatorConfigRepresentationSchema,
})

export const deleteAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const postAdminRealmsRealmAuthenticationExecutionsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: AuthenticationExecutionRepresentationSchema,
})

export const getAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ realm: v.string(), executionId: v.string() }),
  response: AuthenticationExecutionRepresentationSchema,
})

export const deleteAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ realm: v.string(), executionId: v.string() }),
})

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigHandler = defineHandler({
  param: v.object({ realm: v.string(), executionId: v.string() }),
  json: AuthenticatorConfigRepresentationSchema,
})

export const getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigIdHandler = defineHandler({
  param: v.object({ realm: v.string(), executionId: v.string(), id: v.string() }),
  response: AuthenticatorConfigRepresentationSchema,
})

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler =
  defineHandler({ param: v.object({ realm: v.string(), executionId: v.string() }) })

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler =
  defineHandler({ param: v.object({ realm: v.string(), executionId: v.string() }) })

export const getAdminRealmsRealmAuthenticationFlowsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(AuthenticationFlowRepresentationSchema),
})

export const postAdminRealmsRealmAuthenticationFlowsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: AuthenticationFlowRepresentationSchema,
})

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyHandler = defineHandler({
  param: v.object({ realm: v.string(), flowAlias: v.string() }),
  json: v.record(v.string(), v.string()),
})

export const getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: v.object({ realm: v.string(), flowAlias: v.string() }),
  response: v.array(AuthenticationExecutionInfoRepresentationSchema),
})

export const putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: v.object({ realm: v.string(), flowAlias: v.string() }),
  json: AuthenticationExecutionInfoRepresentationSchema,
})

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler =
  defineHandler({
    param: v.object({ realm: v.string(), flowAlias: v.string() }),
    json: v.record(v.string(), v.any()),
  })

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler = defineHandler({
  param: v.object({ realm: v.string(), flowAlias: v.string() }),
  json: v.record(v.string(), v.any()),
})

export const getAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: AuthenticationFlowRepresentationSchema,
})

export const putAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: AuthenticationFlowRepresentationSchema,
})

export const deleteAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const getAdminRealmsRealmAuthenticationFormActionProvidersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.record(v.string(), v.any())),
})

export const getAdminRealmsRealmAuthenticationFormProvidersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.record(v.string(), v.any())),
})

export const getAdminRealmsRealmAuthenticationPerClientConfigDescriptionHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.record(v.string(), v.array(ConfigPropertyRepresentationSchema)),
})

export const postAdminRealmsRealmAuthenticationRegisterRequiredActionHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: v.record(v.string(), v.string()),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(RequiredActionProviderRepresentationSchema),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  response: RequiredActionProviderRepresentationSchema,
})

export const putAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  json: RequiredActionProviderRepresentationSchema,
})

export const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  response: RequiredActionConfigRepresentationSchema,
})

export const putAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  json: RequiredActionConfigRepresentationSchema,
})

export const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescriptionHandler =
  defineHandler({
    param: v.object({ realm: v.string(), alias: v.string() }),
    response: RequiredActionConfigInfoRepresentationSchema,
  })

export const postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriorityHandler =
  defineHandler({ param: v.object({ realm: v.string(), alias: v.string() }) })

export const postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriorityHandler =
  defineHandler({ param: v.object({ realm: v.string(), alias: v.string() }) })

export const getAdminRealmsRealmAuthenticationUnregisteredRequiredActionsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.record(v.string(), v.string())),
})

export const postAdminRealmsRealmClientDescriptionConverterHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: v.string(),
  response: ClientRepresentationSchema,
})

export const getAdminRealmsRealmClientPoliciesPoliciesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      'include-global-policies': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ClientPoliciesRepresentationSchema,
})

export const putAdminRealmsRealmClientPoliciesPoliciesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ClientPoliciesRepresentationSchema,
})

export const getAdminRealmsRealmClientPoliciesProfilesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      'include-global-profiles': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ClientProfilesRepresentationSchema,
})

export const putAdminRealmsRealmClientPoliciesProfilesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ClientProfilesRepresentationSchema,
})

export const getAdminRealmsRealmClientRegistrationPolicyProvidersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(ComponentTypeRepresentationSchema),
})

export const getAdminRealmsRealmClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(ClientScopeRepresentationSchema),
})

export const postAdminRealmsRealmClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ClientScopeRepresentationSchema,
})

export const getAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
  response: ClientScopeRepresentationSchema,
})

export const putAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
  json: ClientScopeRepresentationSchema,
})

export const deleteAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
})

export const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModelsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    json: v.array(ProtocolMapperRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    response: v.array(ProtocolMapperRepresentationSchema),
  })

export const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    json: ProtocolMapperRepresentationSchema,
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    response: ProtocolMapperRepresentationSchema,
  })

export const putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    json: ProtocolMapperRepresentationSchema,
  })

export const deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), protocol: v.string() }),
    response: v.array(ProtocolMapperRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    json: v.array(RoleRepresentationSchema),
  })

export const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    json: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler = defineHandler(
  {
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    json: v.array(RoleRepresentationSchema),
  },
)

export const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    json: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailableHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmCompositeHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientSessionStatsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.record(v.string(), v.string())),
})

export const getAdminRealmsRealmClientTemplatesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(ClientScopeRepresentationSchema),
})

export const postAdminRealmsRealmClientTemplatesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ClientScopeRepresentationSchema,
})

export const getAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
  response: ClientScopeRepresentationSchema,
})

export const putAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
  json: ClientScopeRepresentationSchema,
})

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
})

export const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModelsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    json: v.array(ProtocolMapperRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    response: v.array(ProtocolMapperRepresentationSchema),
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    json: ProtocolMapperRepresentationSchema,
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    response: ProtocolMapperRepresentationSchema,
  })

export const putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    json: ProtocolMapperRepresentationSchema,
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), protocol: v.string() }),
    response: v.array(ProtocolMapperRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    json: v.array(RoleRepresentationSchema),
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    json: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    json: v.array(RoleRepresentationSchema),
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    json: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailableHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmCompositeHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-scope-id': v.string() }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTypesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: ClientTypesRepresentationSchema,
})

export const putAdminRealmsRealmClientTypesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ClientTypesRepresentationSchema,
})

export const getAdminRealmsRealmClientsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.object({
    clientId: v.optional(v.string()),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    q: v.optional(v.string()),
    search: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    viewableOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(ClientRepresentationSchema),
})

export const postAdminRealmsRealmClientsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ClientRepresentationSchema,
})

export const getAdminRealmsRealmClientsInitialAccessHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(ClientInitialAccessPresentationSchema),
})

export const postAdminRealmsRealmClientsInitialAccessHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ClientInitialAccessCreatePresentationSchema,
  response: ClientInitialAccessCreatePresentationSchema,
})

export const deleteAdminRealmsRealmClientsInitialAccessIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const getAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: ClientRepresentationSchema,
})

export const putAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: ClientRepresentationSchema,
})

export const deleteAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: ResourceServerRepresentationSchema,
})

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: ResourceServerRepresentationSchema,
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerImportHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: ResourceServerRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.object({
      fields: v.optional(v.string()),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      max: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      permission: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      policyId: v.optional(v.string()),
      resource: v.optional(v.string()),
      resourceType: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
    }),
    response: v.array(AbstractPolicyRepresentationSchema),
  })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    json: v.string(),
  })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluateHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    json: PolicyEvaluationRequestSchema,
    response: PolicyEvaluationResponseSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProvidersHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    response: v.array(PolicyProviderRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearchHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.partial(v.object({ fields: v.string(), name: v.string() })),
    response: AbstractPolicyRepresentationSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    name: v.optional(v.string()),
    owner: v.optional(v.string()),
    permission: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    policyId: v.optional(v.string()),
    resource: v.optional(v.string()),
    resourceType: v.optional(v.string()),
    scope: v.optional(v.string()),
    type: v.optional(v.string()),
  }),
  response: v.array(AbstractPolicyRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: v.string(),
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluateHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    json: PolicyEvaluationRequestSchema,
    response: PolicyEvaluationResponseSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProvidersHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    response: v.array(PolicyProviderRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearchHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.partial(v.object({ fields: v.string(), name: v.string() })),
    response: AbstractPolicyRepresentationSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler = defineHandler(
  {
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.object({
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
    response: v.array(ResourceRepresentationSchema),
  },
)

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.object({
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
    json: ResourceRepresentationSchema,
    response: ResourceRepresentationSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearchHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.object({
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
    response: ResourceRepresentationSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    query: v.object({
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
    response: ResourceRepresentationSchema,
  })

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    query: v.object({
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
    json: ResourceRepresentationSchema,
  })

export const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    query: v.object({
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributesHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    query: v.object({
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissionsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    query: v.object({
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
    response: v.array(PolicyRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopesHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    query: v.object({
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
    response: v.array(ScopeRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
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
      name: v.string(),
      scopeId: v.string(),
    }),
  ),
  response: v.array(ScopeRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: ScopeRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearchHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.partial(v.object({ name: v.string() })),
    response: v.array(ScopeRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    response: ScopeRepresentationSchema,
  })

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    json: ScopeRepresentationSchema,
  })

export const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissionsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    response: v.array(PolicyRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResourcesHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    response: v.array(ResourceRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettingsHandler = defineHandler(
  {
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    response: ResourceServerRepresentationSchema,
  },
)

export const getAdminRealmsRealmClientsClientUuidCertificatesAttrHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
  response: CertificateRepresentationSchema,
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrDownloadHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
  json: KeyStoreConfigSchema,
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
  response: CertificateRepresentationSchema,
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownloadHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    json: KeyStoreConfigSchema,
  })

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
  response: CertificateRepresentationSchema,
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificateHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    response: CertificateRepresentationSchema,
  })

export const getAdminRealmsRealmClientsClientUuidClientSecretHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: CredentialRepresentationSchema,
})

export const postAdminRealmsRealmClientsClientUuidClientSecretHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: CredentialRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: CredentialRepresentationSchema,
})

export const deleteAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
})

export const getAdminRealmsRealmClientsClientUuidDefaultClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: v.array(ClientScopeRepresentationSchema),
})

export const putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
  })

export const deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessTokenHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.partial(v.object({ audience: v.string(), scope: v.string(), userId: v.string() })),
    response: AccessTokenSchema,
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdTokenHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.partial(v.object({ audience: v.string(), scope: v.string(), userId: v.string() })),
    response: IDTokenSchema,
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponseHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.partial(v.object({ audience: v.string(), scope: v.string(), userId: v.string() })),
    response: SamlExampleResponseSchema,
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfoHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.partial(v.object({ scope: v.string(), userId: v.string() })),
    response: v.object({}),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappersHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.partial(v.object({ scope: v.string() })),
    response: v.array(ProtocolMapperEvaluationRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), roleContainerId: v.string() }),
    query: v.partial(v.object({ scope: v.string() })),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), roleContainerId: v.string() }),
    query: v.partial(v.object({ scope: v.string() })),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), providerId: v.string() }),
  })

export const getAdminRealmsRealmClientsClientUuidManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putAdminRealmsRealmClientsClientUuidManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const postAdminRealmsRealmClientsClientUuidNodesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: v.record(v.string(), v.string()),
})

export const deleteAdminRealmsRealmClientsClientUuidNodesNodeHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), node: v.string() }),
})

export const getAdminRealmsRealmClientsClientUuidOfflineSessionCountHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: v.record(
    v.string(),
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export const getAdminRealmsRealmClientsClientUuidOfflineSessionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  query: v.object({
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(UserSessionRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidOptionalClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: v.array(ClientScopeRepresentationSchema),
})

export const putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
  })

export const deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
  })

export const postAdminRealmsRealmClientsClientUuidProtocolMappersAddModelsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: v.array(ProtocolMapperRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: v.array(ProtocolMapperRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() }),
  response: ProtocolMapperRepresentationSchema,
})

export const putAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() }),
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), protocol: v.string() }),
    response: v.array(ProtocolMapperRepresentationSchema),
  })

export const postAdminRealmsRealmClientsClientUuidPushRevocationHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: GlobalRequestResultSchema,
})

export const postAdminRealmsRealmClientsClientUuidRegistrationAccessTokenHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: ClientRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidRolesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    search: v.optional(v.string(), ''),
  }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidRolesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: RoleRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
  response: RoleRepresentationSchema,
})

export const putAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
  json: RoleRepresentationSchema,
})

export const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuidHandler =
  defineHandler({
    param: v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      'role-name': v.string(),
      targetClientUuid: v.string(),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealmHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameGroupsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(GroupRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    response: ManagementPermissionReferenceSchema,
  })

export const putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    json: ManagementPermissionReferenceSchema,
    response: ManagementPermissionReferenceSchema,
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameUsersHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(UserRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler = defineHandler(
  {
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    json: v.array(RoleRepresentationSchema),
  },
)

export const deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    json: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailableHandler = defineHandler(
  {
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    response: v.array(RoleRepresentationSchema),
  },
)

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmCompositeHandler = defineHandler(
  {
    param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.array(RoleRepresentationSchema),
  },
)

export const getAdminRealmsRealmClientsClientUuidServiceAccountUserHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: UserRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidSessionCountHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: v.record(
    v.string(),
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export const getAdminRealmsRealmClientsClientUuidTestNodesAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  response: GlobalRequestResultSchema,
})

export const getAdminRealmsRealmClientsClientUuidUserSessionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'client-uuid': v.string() }),
  query: v.object({
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(UserSessionRepresentationSchema),
})

export const getAdminRealmsRealmComponentsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({ name: v.string(), parent: v.string(), providerId: v.string(), type: v.string() }),
  ),
  response: v.array(ComponentRepresentationSchema),
})

export const postAdminRealmsRealmComponentsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ComponentRepresentationSchema,
})

export const getAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  response: ComponentRepresentationSchema,
})

export const putAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: ComponentRepresentationSchema,
})

export const deleteAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const getAdminRealmsRealmComponentsIdSubComponentTypesHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(v.object({ type: v.string() })),
  response: v.array(ComponentTypeRepresentationSchema),
})

export const getAdminRealmsRealmCredentialRegistratorsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.string()),
})

export const getAdminRealmsRealmDefaultDefaultClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(ClientScopeRepresentationSchema),
})

export const putAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), clientScopeId: v.string() }),
})

export const deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), clientScopeId: v.string() }),
})

export const getAdminRealmsRealmDefaultGroupsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(GroupRepresentationSchema),
})

export const putAdminRealmsRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), groupId: v.string() }),
})

export const deleteAdminRealmsRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), groupId: v.string() }),
})

export const getAdminRealmsRealmDefaultOptionalClientScopesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(ClientScopeRepresentationSchema),
})

export const putAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), clientScopeId: v.string() }),
})

export const deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: v.object({ realm: v.string(), clientScopeId: v.string() }),
})

export const getAdminRealmsRealmEventsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.object({
    client: v.optional(v.string()),
    dateFrom: v.optional(v.string()),
    dateTo: v.optional(v.string()),
    direction: v.optional(v.string()),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    ipAddress: v.optional(v.string()),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    user: v.optional(v.string()),
  }),
  response: v.array(EventRepresentationSchema),
})

export const deleteAdminRealmsRealmEventsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
})

export const getAdminRealmsRealmEventsConfigHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: RealmEventsConfigRepresentationSchema,
})

export const putAdminRealmsRealmEventsConfigHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: RealmEventsConfigRepresentationSchema,
})

export const getAdminRealmsRealmGroupByPathPathHandler = defineHandler({
  param: v.object({ realm: v.string(), path: v.pipe(v.string(), v.regex(/.*/)) }),
  response: GroupRepresentationSchema,
})

export const getAdminRealmsRealmGroupsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    exact: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    populateHierarchy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    q: v.optional(v.string()),
    search: v.optional(v.string()),
    subGroupsCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(GroupRepresentationSchema),
})

export const postAdminRealmsRealmGroupsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: GroupRepresentationSchema,
})

export const getAdminRealmsRealmGroupsCountHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.object({
    search: v.optional(v.string()),
    top: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.record(
    v.string(),
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export const getAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  response: GroupRepresentationSchema,
})

export const putAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  json: GroupRepresentationSchema,
})

export const deleteAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
})

export const getAdminRealmsRealmGroupsGroupIdChildrenHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    exact: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    first: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    search: v.optional(v.string()),
    subGroupsCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(GroupRepresentationSchema),
})

export const postAdminRealmsRealmGroupsGroupIdChildrenHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  json: GroupRepresentationSchema,
})

export const getAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getAdminRealmsRealmGroupsGroupIdMembersHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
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

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: v.object({ realm: v.string(), 'group-id': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmIdentityProviderImportConfigHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: v.record(v.string(), v.any()),
  response: v.record(v.string(), v.string()),
})

export const getAdminRealmsRealmIdentityProviderInstancesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      briefRepresentation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      capability: v.string(),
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
      realmOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      search: v.string(),
      type: v.string(),
    }),
  ),
  response: v.array(IdentityProviderRepresentationSchema),
})

export const postAdminRealmsRealmIdentityProviderInstancesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: IdentityProviderRepresentationSchema,
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  response: IdentityProviderRepresentationSchema,
})

export const putAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  json: IdentityProviderRepresentationSchema,
})

export const deleteAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasExportHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  query: v.partial(v.object({ format: v.string() })),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), alias: v.string() }),
    response: ManagementPermissionReferenceSchema,
  })

export const putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), alias: v.string() }),
    json: ManagementPermissionReferenceSchema,
    response: ManagementPermissionReferenceSchema,
  })

export const getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypesHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  response: v.array(IdentityProviderMapperRepresentationSchema),
})

export const postAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  json: IdentityProviderMapperRepresentationSchema,
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string(), id: v.string() }),
  response: IdentityProviderMapperRepresentationSchema,
})

export const putAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string(), id: v.string() }),
  json: IdentityProviderMapperRepresentationSchema,
})

export const deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string(), id: v.string() }),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeysHandler = defineHandler({
  param: v.object({ realm: v.string(), alias: v.string() }),
  response: v.boolean(),
})

export const getAdminRealmsRealmIdentityProviderProvidersProviderIdHandler = defineHandler({
  param: v.object({ realm: v.string(), provider_id: v.string() }),
  response: v.object({}),
})

export const postAdminRealmsRealmIdentityProviderUploadCertificateHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: CertificateRepresentationSchema,
})

export const getAdminRealmsRealmKeysHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: KeysMetadataRepresentationSchema,
})

export const getAdminRealmsRealmLocalizationHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: v.array(v.string()),
})

export const getAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: v.object({ realm: v.string(), locale: v.string() }),
  query: v.partial(
    v.object({
      useRealmDefaultLocaleFallback: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.record(v.string(), v.string()),
})

export const postAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: v.object({ realm: v.string(), locale: v.string() }),
  json: v.record(v.string(), v.string()),
})

export const deleteAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: v.object({ realm: v.string(), locale: v.string() }),
})

export const getAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: v.object({ realm: v.string(), key: v.string(), locale: v.string() }),
})

export const putAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: v.object({ realm: v.string(), key: v.string(), locale: v.string() }),
})

export const deleteAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: v.object({ realm: v.string(), key: v.string(), locale: v.string() }),
})

export const postAdminRealmsRealmLogoutAllHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: GlobalRequestResultSchema,
})

export const getAdminRealmsRealmOrganizationsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    exact: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    first: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    identityProvider: v.optional(v.string()),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    q: v.optional(v.string()),
    search: v.optional(v.string()),
  }),
  response: v.array(OrganizationRepresentationSchema),
})

export const postAdminRealmsRealmOrganizationsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: OrganizationRepresentationSchema,
})

export const getAdminRealmsRealmOrganizationsCountHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      exact: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      identityProvider: v.string(),
      q: v.string(),
      search: v.string(),
    }),
  ),
  response: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export const getAdminRealmsRealmOrganizationsMembersMemberIdOrganizationsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'member-id': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(OrganizationRepresentationSchema),
})

export const getAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
  response: OrganizationRepresentationSchema,
})

export const putAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
  json: OrganizationRepresentationSchema,
})

export const deleteAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    exact: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    populateHierarchy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    q: v.optional(v.string()),
    search: v.optional(v.string()),
    subGroupsCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(GroupRepresentationSchema),
})

export const postAdminRealmsRealmOrganizationsOrgIdGroupsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
  json: GroupRepresentationSchema,
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPathHandler = defineHandler({
  param: v.object({
    realm: v.string(),
    'org-id': v.string(),
    path: v.pipe(v.string(), v.regex(/.*/)),
  }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    subGroupsCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: GroupRepresentationSchema,
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
  query: v.object({
    subGroupsCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: GroupRepresentationSchema,
})

export const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
  json: GroupRepresentationSchema,
})

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
  query: v.object({
    exact: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    first: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    search: v.optional(v.string()),
    subGroupsCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.array(GroupRepresentationSchema),
})

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
  json: GroupRepresentationSchema,
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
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
  response: v.array(MemberRepresentationSchema),
})

export const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler = defineHandler(
  {
    param: v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      userId: v.string(),
    }),
  },
)

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler =
  defineHandler({
    param: v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      userId: v.string(),
    }),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      'client-id': v.string(),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      'client-id': v.string(),
    }),
    json: v.array(RoleRepresentationSchema),
  })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      'client-id': v.string(),
    }),
    json: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      'client-id': v.string(),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      'client-id': v.string(),
    }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    json: v.array(RoleRepresentationSchema),
  })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    json: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailableHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmCompositeHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
  response: v.array(IdentityProviderRepresentationSchema),
})

export const postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
  json: v.string(),
})

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() }),
  response: IdentityProviderRepresentationSchema,
})

export const putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() }),
  json: OrganizationIdentityProviderLinkRepresentationSchema,
})

export const deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() }),
})

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroupsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      exact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      q: v.optional(v.string()),
      search: v.optional(v.string()),
      subGroupsCount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    response: v.array(GroupRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdInvitationsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
  query: v.partial(
    v.object({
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
      status: v.string(),
    }),
  ),
  response: v.array(OrganizationInvitationRepresentationSchema),
})

export const getAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() }),
  response: OrganizationInvitationRepresentationSchema,
})

export const deleteAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() }),
})

export const postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResendHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() }),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    exact: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    first: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    membershipType: v.optional(v.string()),
    search: v.optional(v.string()),
  }),
  response: v.array(MemberRepresentationSchema),
})

export const postAdminRealmsRealmOrganizationsOrgIdMembersHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
  json: v.string(),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersCountHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
  response: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export const postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserHandler = defineHandler(
  {
    param: v.object({ realm: v.string(), 'org-id': v.string() }),
    form: v.partial(v.object({ id: v.string() })),
  },
)

export const postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string() }),
  query: v.partial(v.object({ client_id: v.string() })),
  form: v.partial(v.object({ email: v.string(), firstName: v.string(), lastName: v.string() })),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
  response: MemberRepresentationSchema,
})

export const deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroupsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    search: v.optional(v.string()),
  }),
  response: v.array(GroupRepresentationSchema),
})

export const putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipTypeHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    json: MembershipTypeSchema,
  })

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizationsHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.array(OrganizationRepresentationSchema),
  })

export const postAdminRealmsRealmPartialExportHandler = defineHandler({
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

export const postAdminRealmsRealmPartialImportHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: v.file(),
  response: v.object({}),
})

export const postAdminRealmsRealmPushRevocationHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: GlobalRequestResultSchema,
})

export const getAdminRealmsRealmRolesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    search: v.optional(v.string(), ''),
  }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmRolesHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: RoleRepresentationSchema,
})

export const getAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  response: RoleRepresentationSchema,
})

export const putAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  json: RoleRepresentationSchema,
})

export const deleteAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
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
      search: v.string(),
    }),
  ),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuidHandler = defineHandler({
  param: v.object({ realm: v.string(), clientUuid: v.string(), 'role-id': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-id': v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  response: RoleRepresentationSchema,
})

export const putAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  json: RoleRepresentationSchema,
})

export const deleteAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
})

export const getAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuidHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'role-name': v.string(), targetClientUuid: v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmRolesRoleNameCompositesRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmRolesRoleNameGroupsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(GroupRepresentationSchema),
})

export const getAdminRealmsRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putAdminRealmsRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getAdminRealmsRealmRolesRoleNameUsersHandler = defineHandler({
  param: v.object({ realm: v.string(), 'role-name': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(UserRepresentationSchema),
})

export const deleteAdminRealmsRealmSessionsSessionHandler = defineHandler({
  param: v.object({ realm: v.string(), session: v.string() }),
  query: v.object({
    isOffline: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postAdminRealmsRealmTestSMTPConnectionHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  form: v.partial(v.object({ config: v.string() })),
  json: v.record(v.string(), v.string()),
})

export const getAdminRealmsRealmUsersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      briefRepresentation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      createdAfter: v.string(),
      createdBefore: v.string(),
      email: v.string(),
      emailVerified: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      exact: v.pipe(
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
      firstName: v.string(),
      idpAlias: v.string(),
      idpUserId: v.string(),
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
      q: v.string(),
      search: v.string(),
      username: v.string(),
    }),
  ),
  response: v.array(UserRepresentationSchema),
})

export const postAdminRealmsRealmUsersHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: UserRepresentationSchema,
})

export const getAdminRealmsRealmUsersManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putAdminRealmsRealmUsersManagementPermissionsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getAdminRealmsRealmUsersCountHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(
    v.object({
      createdAfter: v.string(),
      createdBefore: v.string(),
      email: v.string(),
      emailVerified: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      exact: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      firstName: v.string(),
      idpAlias: v.string(),
      idpUserId: v.string(),
      lastName: v.string(),
      q: v.string(),
      search: v.string(),
      username: v.string(),
    }),
  ),
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getAdminRealmsRealmUsersProfileHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: UPConfigSchema,
})

export const putAdminRealmsRealmUsersProfileHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: UPConfigSchema,
  response: UPConfigSchema,
})

export const getAdminRealmsRealmUsersProfileMetadataHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  response: UserProfileMetadataSchema,
})

export const getAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  query: v.partial(
    v.object({
      userProfileMetadata: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: UserRepresentationSchema,
})

export const putAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  json: UserRepresentationSchema,
})

export const deleteAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
})

export const getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypesHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'user-id': v.string() }),
    response: v.array(v.string()),
  })

export const getAdminRealmsRealmUsersUserIdConsentsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  response: v.array(v.record(v.string(), v.any())),
})

export const deleteAdminRealmsRealmUsersUserIdConsentsClientHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string(), client: v.string() }),
})

export const getAdminRealmsRealmUsersUserIdCredentialsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  response: v.array(CredentialRepresentationSchema),
})

export const deleteAdminRealmsRealmUsersUserIdCredentialsCredentialIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }),
})

export const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler =
  defineHandler({
    param: v.object({
      realm: v.string(),
      'user-id': v.string(),
      credentialId: v.string(),
      newPreviousCredentialId: v.string(),
    }),
  })

export const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirstHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }),
  })

export const putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }),
})

export const putAdminRealmsRealmUsersUserIdDisableCredentialTypesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  json: v.array(v.string()),
})

export const putAdminRealmsRealmUsersUserIdExecuteActionsEmailHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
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

export const getAdminRealmsRealmUsersUserIdFederatedIdentityHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  response: v.array(FederatedIdentityRepresentationSchema),
})

export const postAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string(), provider: v.string() }),
  json: FederatedIdentityRepresentationSchema,
})

export const deleteAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string(), provider: v.string() }),
})

export const getAdminRealmsRealmUsersUserIdGroupsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    search: v.optional(v.string()),
  }),
  response: v.array(GroupRepresentationSchema),
})

export const getAdminRealmsRealmUsersUserIdGroupsCountHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  query: v.partial(v.object({ search: v.string() })),
  response: v.record(
    v.string(),
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export const putAdminRealmsRealmUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string(), groupId: v.string() }),
})

export const deleteAdminRealmsRealmUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string(), groupId: v.string() }),
})

export const postAdminRealmsRealmUsersUserIdImpersonationHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  response: v.record(v.string(), v.any()),
})

export const postAdminRealmsRealmUsersUserIdLogoutHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
})

export const getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuidHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string(), clientUuid: v.string() }),
  response: v.array(UserSessionRepresentationSchema),
})

export const putAdminRealmsRealmUsersUserIdResetPasswordHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  json: CredentialRepresentationSchema,
})

export const putAdminRealmsRealmUsersUserIdResetPasswordEmailHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  query: v.partial(v.object({ client_id: v.string(), redirect_uri: v.string() })),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    query: v.object({
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  json: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  response: v.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  query: v.object({
    briefRepresentation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(RoleRepresentationSchema),
})

export const putAdminRealmsRealmUsersUserIdSendVerifyEmailHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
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
})

export const getAdminRealmsRealmUsersUserIdSessionsHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  response: v.array(UserSessionRepresentationSchema),
})

export const getAdminRealmsRealmUsersUserIdUnmanagedAttributesHandler = defineHandler({
  param: v.object({ realm: v.string(), 'user-id': v.string() }),
  response: v.record(v.string(), v.array(v.string())),
})

export const getAdminRealmsRealmWorkflowsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.object({
    exact: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    first: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    search: v.optional(v.string()),
  }),
  response: WorkflowRepresentationSchema,
})

export const postAdminRealmsRealmWorkflowsHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  json: WorkflowRepresentationSchema,
})

export const postAdminRealmsRealmWorkflowsMigrateHandler = defineHandler({
  param: v.object({ realm: v.string() }),
  query: v.partial(v.object({ from: v.string(), to: v.string() })),
})

export const getAdminRealmsRealmWorkflowsScheduledResourceIdHandler = defineHandler({
  param: v.object({ realm: v.string(), 'resource-id': v.string() }),
  response: WorkflowRepresentationSchema,
})

export const getAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      includeId: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: WorkflowRepresentationSchema,
})

export const putAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
  json: WorkflowRepresentationSchema,
})

export const deleteAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: v.object({ realm: v.string(), id: v.string() }),
})

export const postAdminRealmsRealmWorkflowsIdActivateTypeResourceIdHandler = defineHandler({
  param: v.object({
    realm: v.string(),
    id: v.string(),
    resourceId: v.string(),
    type: v.object({}),
  }),
  query: v.partial(v.object({ notBefore: v.string() })),
})

export const postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceIdHandler = defineHandler({
  param: v.object({
    realm: v.string(),
    id: v.string(),
    resourceId: v.string(),
    type: v.object({}),
  }),
})
