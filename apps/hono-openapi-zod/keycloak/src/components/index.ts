import * as z from 'zod'

export const LogicSchema = z.enum(['POSITIVE', 'NEGATIVE']).meta({ ref: 'Logic' })

export type Logic = z.infer<typeof LogicSchema>

export const DecisionStrategySchema = z
  .enum(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS'])
  .meta({ ref: 'DecisionStrategy' })

export type DecisionStrategy = z.infer<typeof DecisionStrategySchema>

export const ResourceOwnerRepresentationSchema = z
  .object({ id: z.string().exactOptional(), name: z.string().exactOptional() })
  .meta({ ref: 'ResourceOwnerRepresentation' })

export type ResourceOwnerRepresentation = z.infer<typeof ResourceOwnerRepresentationSchema>

type ResourceRepresentationType = {
  _id?: string
  name?: string
  uris?: string[]
  type?: string
  scopes?: z.infer<typeof ScopeRepresentationSchema>[]
  icon_uri?: string
  owner?: z.infer<typeof ResourceOwnerRepresentationSchema>
  ownerManagedAccess?: boolean
  displayName?: string
  attributes?: { [key: string]: string[] }
  uri?: string
  scopesUma?: z.infer<typeof ScopeRepresentationSchema>[]
}

export const ResourceRepresentationSchema: z.ZodType<ResourceRepresentationType> = z
  .object({
    _id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    uris: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    type: z.string().exactOptional(),
    scopes: z
      .array(z.lazy(() => ScopeRepresentationSchema))
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    icon_uri: z.string().exactOptional(),
    owner: ResourceOwnerRepresentationSchema.meta({ readOnly: true }).exactOptional(),
    ownerManagedAccess: z.boolean().exactOptional(),
    displayName: z.string().exactOptional(),
    attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
    uri: z.string().meta({ deprecated: true, writeOnly: true }).exactOptional(),
    scopesUma: z
      .array(z.lazy(() => ScopeRepresentationSchema))
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'ResourceRepresentation' })

export type ResourceRepresentation = z.infer<typeof ResourceRepresentationSchema>

type ScopeRepresentationType = {
  id?: string
  name?: string
  iconUri?: string
  policies?: z.infer<typeof PolicyRepresentationSchema>[]
  resources?: z.infer<typeof ResourceRepresentationSchema>[]
  displayName?: string
}

export const ScopeRepresentationSchema: z.ZodType<ScopeRepresentationType> = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    iconUri: z.string().exactOptional(),
    policies: z.array(z.lazy(() => PolicyRepresentationSchema)).exactOptional(),
    resources: z.array(z.lazy(() => ResourceRepresentationSchema)).exactOptional(),
    displayName: z.string().exactOptional(),
  })
  .meta({ ref: 'ScopeRepresentation' })

export type ScopeRepresentation = z.infer<typeof ScopeRepresentationSchema>

type PolicyRepresentationType = {
  id?: string
  name?: string
  description?: string
  type?: string
  policies?: string[]
  resources?: string[]
  scopes?: string[]
  logic?: z.infer<typeof LogicSchema>
  decisionStrategy?: z.infer<typeof DecisionStrategySchema>
  owner?: string
  resourceType?: string
  resourcesData?: z.infer<typeof ResourceRepresentationSchema>[]
  scopesData?: z.infer<typeof ScopeRepresentationSchema>[]
  config?: { [key: string]: string }
}

export const PolicyRepresentationSchema: z.ZodType<PolicyRepresentationType> = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    type: z.string().exactOptional(),
    policies: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    resources: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    scopes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    logic: LogicSchema.exactOptional(),
    decisionStrategy: DecisionStrategySchema.exactOptional(),
    owner: z.string().exactOptional(),
    resourceType: z.string().exactOptional(),
    resourcesData: z
      .array(z.lazy(() => ResourceRepresentationSchema))
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    scopesData: z
      .array(z.lazy(() => ScopeRepresentationSchema))
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    config: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'PolicyRepresentation' })

export type PolicyRepresentation = z.infer<typeof PolicyRepresentationSchema>

export const AbstractPolicyRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    type: z.string().exactOptional(),
    policies: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    resources: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    scopes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    logic: LogicSchema.exactOptional(),
    decisionStrategy: DecisionStrategySchema.exactOptional(),
    owner: z.string().exactOptional(),
    resourceType: z.string().exactOptional(),
    resourcesData: z
      .array(ResourceRepresentationSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    scopesData: z
      .array(ScopeRepresentationSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'AbstractPolicyRepresentation' })

export type AbstractPolicyRepresentation = z.infer<typeof AbstractPolicyRepresentationSchema>

export const AccessSchema = z
  .object({
    roles: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    verify_caller: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Access' })

export type Access = z.infer<typeof AccessSchema>

export const PermissionSchema = z
  .object({
    rsid: z.string().exactOptional(),
    rsname: z.string().exactOptional(),
    scopes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    claims: z
      .record(
        z.string(),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  })
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const AuthorizationSchema = z
  .object({ permissions: z.array(PermissionSchema).exactOptional() })
  .meta({ ref: 'Authorization' })

export type Authorization = z.infer<typeof AuthorizationSchema>

export const ConfirmationSchema = z
  .object({
    'x5t#S256': z.string().exactOptional(),
    jkt: z.string().exactOptional(),
    'kc-jkt-type': z.string().exactOptional(),
  })
  .meta({ ref: 'Confirmation' })

export type Confirmation = z.infer<typeof ConfirmationSchema>

export const AuthorizationDetailsJSONRepresentationSchema = z
  .object({
    type: z.string().exactOptional(),
    locations: z.array(z.string()).exactOptional(),
    actions: z.array(z.string()).exactOptional(),
    datatypes: z.array(z.string()).exactOptional(),
    identifier: z.string().exactOptional(),
    privileges: z.array(z.string()).exactOptional(),
    customData: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ ref: 'AuthorizationDetailsJSONRepresentation' })

export type AuthorizationDetailsJSONRepresentation = z.infer<
  typeof AuthorizationDetailsJSONRepresentationSchema
>

export const AccessTokenSchema = z
  .object({
    jti: z.string().exactOptional(),
    exp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    nbf: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    iat: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    iss: z.string().exactOptional(),
    sub: z.string().exactOptional(),
    typ: z.string().exactOptional(),
    azp: z.string().exactOptional(),
    otherClaims: z.record(z.string(), z.any()).exactOptional(),
    nonce: z.string().exactOptional(),
    auth_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    sid: z.string().exactOptional(),
    at_hash: z.string().exactOptional(),
    c_hash: z.string().exactOptional(),
    name: z.string().exactOptional(),
    given_name: z.string().exactOptional(),
    family_name: z.string().exactOptional(),
    middle_name: z.string().exactOptional(),
    nickname: z.string().exactOptional(),
    preferred_username: z.string().exactOptional(),
    profile: z.string().exactOptional(),
    picture: z.string().exactOptional(),
    website: z.string().exactOptional(),
    email: z.string().exactOptional(),
    email_verified: z.boolean().exactOptional(),
    gender: z.string().exactOptional(),
    birthdate: z.string().exactOptional(),
    zoneinfo: z.string().exactOptional(),
    locale: z.string().exactOptional(),
    phone_number: z.string().exactOptional(),
    phone_number_verified: z.boolean().exactOptional(),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    claims_locales: z.string().exactOptional(),
    acr: z.string().exactOptional(),
    s_hash: z.string().exactOptional(),
    'trusted-certs': z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    'allowed-origins': z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    realm_access: AccessSchema.exactOptional(),
    resource_access: z.record(z.string(), AccessSchema).meta({ writeOnly: true }).exactOptional(),
    authorization: AuthorizationSchema.exactOptional(),
    cnf: ConfirmationSchema.exactOptional(),
    scope: z.string().exactOptional(),
    authorization_details: z.array(AuthorizationDetailsJSONRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'AccessToken' })

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = z
  .object({
    realmId: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    userId: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
  })
  .meta({ ref: 'AuthDetailsRepresentation' })

export type AuthDetailsRepresentation = z.infer<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    realmId: z.string().exactOptional(),
    authDetails: AuthDetailsRepresentationSchema.exactOptional(),
    operationType: z.string().exactOptional(),
    resourceType: z.string().exactOptional(),
    resourcePath: z.string().exactOptional(),
    representation: z.string().exactOptional(),
    error: z.string().exactOptional(),
    details: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'AdminEventRepresentation' })

export type AdminEventRepresentation = z.infer<typeof AdminEventRepresentationSchema>

export const ProtocolMapperRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    protocol: z.string().exactOptional(),
    protocolMapper: z.string().exactOptional(),
    consentRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
    consentText: z.string().meta({ deprecated: true }).exactOptional(),
    config: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'ProtocolMapperRepresentation' })

export type ProtocolMapperRepresentation = z.infer<typeof ProtocolMapperRepresentationSchema>

export const PolicyEnforcementModeSchema = z
  .enum(['ENFORCING', 'PERMISSIVE', 'DISABLED'])
  .meta({ ref: 'PolicyEnforcementMode' })

export type PolicyEnforcementMode = z.infer<typeof PolicyEnforcementModeSchema>

export const ResourceTypeSchema = z
  .object({
    type: z.string().exactOptional(),
    scopes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    scopeAliases: z
      .record(
        z.string(),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    groupType: z.string().exactOptional(),
  })
  .meta({ ref: 'ResourceType' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const AuthorizationSchemaSchema = z
  .object({ resourceTypes: z.record(z.string(), ResourceTypeSchema).exactOptional() })
  .meta({ ref: 'AuthorizationSchema' })

export type AuthorizationSchema = z.infer<typeof AuthorizationSchemaSchema>

export const ResourceServerRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    name: z.string().exactOptional(),
    allowRemoteResourceManagement: z.boolean().exactOptional(),
    policyEnforcementMode: PolicyEnforcementModeSchema.exactOptional(),
    resources: z.array(ResourceRepresentationSchema).exactOptional(),
    policies: z.array(PolicyRepresentationSchema).exactOptional(),
    scopes: z.array(ScopeRepresentationSchema).exactOptional(),
    decisionStrategy: DecisionStrategySchema.exactOptional(),
    authorizationSchema: AuthorizationSchemaSchema.exactOptional(),
  })
  .meta({ ref: 'ResourceServerRepresentation' })

export type ResourceServerRepresentation = z.infer<typeof ResourceServerRepresentationSchema>

export const ClaimRepresentationSchema = z
  .object({
    name: z.boolean().exactOptional(),
    username: z.boolean().exactOptional(),
    profile: z.boolean().exactOptional(),
    picture: z.boolean().exactOptional(),
    website: z.boolean().exactOptional(),
    email: z.boolean().exactOptional(),
    gender: z.boolean().exactOptional(),
    locale: z.boolean().exactOptional(),
    address: z.boolean().exactOptional(),
    phone: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ClaimRepresentation' })

export type ClaimRepresentation = z.infer<typeof ClaimRepresentationSchema>

export const ApplicationRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    description: z.string().exactOptional(),
    type: z.string().exactOptional(),
    rootUrl: z.string().exactOptional(),
    adminUrl: z.string().exactOptional(),
    baseUrl: z.string().exactOptional(),
    surrogateAuthRequired: z.boolean().exactOptional(),
    enabled: z.boolean().exactOptional(),
    alwaysDisplayInConsole: z.boolean().exactOptional(),
    clientAuthenticatorType: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    registrationAccessToken: z.string().exactOptional(),
    defaultRoles: z.array(z.string()).meta({ deprecated: true }).exactOptional(),
    redirectUris: z.array(z.string()).exactOptional(),
    webOrigins: z.array(z.string()).exactOptional(),
    notBefore: z.int32().exactOptional(),
    bearerOnly: z.boolean().exactOptional(),
    consentRequired: z.boolean().exactOptional(),
    standardFlowEnabled: z.boolean().exactOptional(),
    implicitFlowEnabled: z.boolean().exactOptional(),
    directAccessGrantsEnabled: z.boolean().exactOptional(),
    serviceAccountsEnabled: z.boolean().exactOptional(),
    authorizationServicesEnabled: z.boolean().exactOptional(),
    directGrantsOnly: z.boolean().meta({ deprecated: true }).exactOptional(),
    publicClient: z.boolean().exactOptional(),
    frontchannelLogout: z.boolean().exactOptional(),
    protocol: z.string().exactOptional(),
    attributes: z.record(z.string(), z.string()).exactOptional(),
    authenticationFlowBindingOverrides: z.record(z.string(), z.string()).exactOptional(),
    fullScopeAllowed: z.boolean().exactOptional(),
    nodeReRegistrationTimeout: z.int32().exactOptional(),
    registeredNodes: z.record(z.string(), z.int32()).exactOptional(),
    protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
    clientTemplate: z.string().meta({ deprecated: true }).exactOptional(),
    useTemplateConfig: z.boolean().meta({ deprecated: true }).exactOptional(),
    useTemplateScope: z.boolean().meta({ deprecated: true }).exactOptional(),
    useTemplateMappers: z.boolean().meta({ deprecated: true }).exactOptional(),
    defaultClientScopes: z.array(z.string()).exactOptional(),
    optionalClientScopes: z.array(z.string()).exactOptional(),
    authorizationSettings: ResourceServerRepresentationSchema.exactOptional(),
    access: z.record(z.string(), z.boolean()).exactOptional(),
    origin: z.string().exactOptional(),
    name: z.string().exactOptional(),
    claims: ClaimRepresentationSchema.meta({ deprecated: true }).exactOptional(),
  })
  .meta({ deprecated: true })
  .meta({ ref: 'ApplicationRepresentation' })

export type ApplicationRepresentation = z.infer<typeof ApplicationRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = z
  .object({
    authenticatorConfig: z.string().exactOptional(),
    authenticator: z.string().exactOptional(),
    authenticatorFlow: z.boolean().exactOptional(),
    requirement: z.string().exactOptional(),
    priority: z.int32().exactOptional(),
    autheticatorFlow: z.boolean().meta({ deprecated: true }).exactOptional(),
    flowAlias: z.string().exactOptional(),
    userSetupAllowed: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AuthenticationExecutionExportRepresentation' })

export type AuthenticationExecutionExportRepresentation = z.infer<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    requirement: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    description: z.string().exactOptional(),
    requirementChoices: z.array(z.string()).exactOptional(),
    configurable: z.boolean().exactOptional(),
    authenticationFlow: z.boolean().exactOptional(),
    providerId: z.string().exactOptional(),
    authenticationConfig: z.string().exactOptional(),
    flowId: z.string().exactOptional(),
    level: z.int32().exactOptional(),
    index: z.int32().exactOptional(),
    priority: z.int32().exactOptional(),
  })
  .meta({ ref: 'AuthenticationExecutionInfoRepresentation' })

export type AuthenticationExecutionInfoRepresentation = z.infer<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = z
  .object({
    authenticatorConfig: z.string().exactOptional(),
    authenticator: z.string().exactOptional(),
    authenticatorFlow: z.boolean().exactOptional(),
    requirement: z.string().exactOptional(),
    priority: z.int32().exactOptional(),
    autheticatorFlow: z.boolean().meta({ deprecated: true }).exactOptional(),
    id: z.string().exactOptional(),
    flowId: z.string().exactOptional(),
    parentFlow: z.string().exactOptional(),
  })
  .meta({ ref: 'AuthenticationExecutionRepresentation' })

export type AuthenticationExecutionRepresentation = z.infer<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    description: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    topLevel: z.boolean().exactOptional(),
    builtIn: z.boolean().exactOptional(),
    authenticationExecutions: z
      .array(AuthenticationExecutionExportRepresentationSchema)
      .exactOptional(),
  })
  .meta({ ref: 'AuthenticationFlowRepresentation' })

export type AuthenticationFlowRepresentation = z.infer<
  typeof AuthenticationFlowRepresentationSchema
>

export const ConfigPropertyRepresentationSchema = z
  .object({
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    helpText: z.string().exactOptional(),
    type: z.string().exactOptional(),
    defaultValue: z.any().exactOptional(),
    options: z.array(z.string()).exactOptional(),
    secret: z.boolean().exactOptional(),
    required: z.boolean().exactOptional(),
    readOnly: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ConfigPropertyRepresentation' })

export type ConfigPropertyRepresentation = z.infer<typeof ConfigPropertyRepresentationSchema>

export const AuthenticatorConfigInfoRepresentationSchema = z
  .object({
    name: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    helpText: z.string().exactOptional(),
    properties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'AuthenticatorConfigInfoRepresentation' })

export type AuthenticatorConfigInfoRepresentation = z.infer<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    config: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'AuthenticatorConfigRepresentation' })

export type AuthenticatorConfigRepresentation = z.infer<
  typeof AuthenticatorConfigRepresentationSchema
>

export const BruteForceStrategySchema = z
  .enum(['LINEAR', 'MULTIPLE'])
  .meta({ ref: 'BruteForceStrategy' })

export type BruteForceStrategy = z.infer<typeof BruteForceStrategySchema>

export const CertificateRepresentationSchema = z
  .object({
    privateKey: z.string().exactOptional(),
    publicKey: z.string().exactOptional(),
    certificate: z.string().exactOptional(),
    kid: z.string().exactOptional(),
    jwks: z.string().exactOptional(),
  })
  .meta({ ref: 'CertificateRepresentation' })

export type CertificateRepresentation = z.infer<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = z
  .object({
    expiration: z.int32().exactOptional(),
    count: z.int32().exactOptional(),
    webOrigins: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ClientInitialAccessCreatePresentation' })

export type ClientInitialAccessCreatePresentation = z.infer<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    token: z.string().exactOptional(),
    timestamp: z.int32().exactOptional(),
    expiration: z.int32().exactOptional(),
    count: z.int32().exactOptional(),
    remainingCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'ClientInitialAccessPresentation' })

export type ClientInitialAccessPresentation = z.infer<typeof ClientInitialAccessPresentationSchema>

export const CompositesSchema = z
  .object({
    realm: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    client: z.record(z.string(), z.array(z.string())).exactOptional(),
    application: z
      .record(z.string(), z.array(z.string()))
      .meta({ deprecated: true })
      .exactOptional(),
  })
  .meta({ ref: 'Composites' })

export type Composites = z.infer<typeof CompositesSchema>

export const RoleRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    scopeParamRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
    composite: z.boolean().exactOptional(),
    composites: CompositesSchema.exactOptional(),
    clientRole: z.boolean().exactOptional(),
    containerId: z.string().exactOptional(),
    attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
  })
  .meta({ ref: 'RoleRepresentation' })

export type RoleRepresentation = z.infer<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    client: z.string().exactOptional(),
    mappings: z.array(RoleRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'ClientMappingsRepresentation' })

export type ClientMappingsRepresentation = z.infer<typeof ClientMappingsRepresentationSchema>

export const RawJsonValueSchema = z
  .object({ value: z.any().exactOptional(), empty: z.boolean().exactOptional() })
  .meta({ ref: 'RawJsonValue' })

export type RawJsonValue = z.infer<typeof RawJsonValueSchema>

export const ClientPolicyConditionRepresentationSchema = z
  .object({
    condition: z.string().exactOptional(),
    configuration: RawJsonValueSchema.meta({
      description: 'Configuration settings as a JSON object',
    }).exactOptional(),
  })
  .meta({ ref: 'ClientPolicyConditionRepresentation' })

export type ClientPolicyConditionRepresentation = z.infer<
  typeof ClientPolicyConditionRepresentationSchema
>

export const ClientPolicyRepresentationSchema = z
  .object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    mode: z.string().exactOptional(),
    conditions: z.array(ClientPolicyConditionRepresentationSchema).exactOptional(),
    profiles: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ClientPolicyRepresentation' })

export type ClientPolicyRepresentation = z.infer<typeof ClientPolicyRepresentationSchema>

export const ClientPoliciesRepresentationSchema = z
  .object({
    policies: z.array(ClientPolicyRepresentationSchema).exactOptional(),
    globalPolicies: z.array(ClientPolicyRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'ClientPoliciesRepresentation' })

export type ClientPoliciesRepresentation = z.infer<typeof ClientPoliciesRepresentationSchema>

export const ClientPolicyExecutorRepresentationSchema = z
  .object({
    executor: z.string().exactOptional(),
    configuration: RawJsonValueSchema.meta({
      description: 'Configuration settings as a JSON object',
    }).exactOptional(),
  })
  .meta({ ref: 'ClientPolicyExecutorRepresentation' })

export type ClientPolicyExecutorRepresentation = z.infer<
  typeof ClientPolicyExecutorRepresentationSchema
>

export const ClientProfileRepresentationSchema = z
  .object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    executors: z.array(ClientPolicyExecutorRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'ClientProfileRepresentation' })

export type ClientProfileRepresentation = z.infer<typeof ClientProfileRepresentationSchema>

export const ClientProfilesRepresentationSchema = z
  .object({
    profiles: z.array(ClientProfileRepresentationSchema).exactOptional(),
    globalProfiles: z.array(ClientProfileRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'ClientProfilesRepresentation' })

export type ClientProfilesRepresentation = z.infer<typeof ClientProfilesRepresentationSchema>

export const ClientRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    type: z.string().exactOptional(),
    rootUrl: z.string().exactOptional(),
    adminUrl: z.string().exactOptional(),
    baseUrl: z.string().exactOptional(),
    surrogateAuthRequired: z.boolean().exactOptional(),
    enabled: z.boolean().exactOptional(),
    alwaysDisplayInConsole: z.boolean().exactOptional(),
    clientAuthenticatorType: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    registrationAccessToken: z.string().exactOptional(),
    defaultRoles: z.array(z.string()).meta({ deprecated: true }).exactOptional(),
    redirectUris: z.array(z.string()).exactOptional(),
    webOrigins: z.array(z.string()).exactOptional(),
    notBefore: z.int32().exactOptional(),
    bearerOnly: z.boolean().exactOptional(),
    consentRequired: z.boolean().exactOptional(),
    standardFlowEnabled: z.boolean().exactOptional(),
    implicitFlowEnabled: z.boolean().exactOptional(),
    directAccessGrantsEnabled: z.boolean().exactOptional(),
    serviceAccountsEnabled: z.boolean().exactOptional(),
    authorizationServicesEnabled: z.boolean().exactOptional(),
    directGrantsOnly: z.boolean().meta({ deprecated: true }).exactOptional(),
    publicClient: z.boolean().exactOptional(),
    frontchannelLogout: z.boolean().exactOptional(),
    protocol: z.string().exactOptional(),
    attributes: z.record(z.string(), z.string()).exactOptional(),
    authenticationFlowBindingOverrides: z.record(z.string(), z.string()).exactOptional(),
    fullScopeAllowed: z.boolean().exactOptional(),
    nodeReRegistrationTimeout: z.int32().exactOptional(),
    registeredNodes: z.record(z.string(), z.int32()).exactOptional(),
    protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
    clientTemplate: z.string().meta({ deprecated: true }).exactOptional(),
    useTemplateConfig: z.boolean().meta({ deprecated: true }).exactOptional(),
    useTemplateScope: z.boolean().meta({ deprecated: true }).exactOptional(),
    useTemplateMappers: z.boolean().meta({ deprecated: true }).exactOptional(),
    defaultClientScopes: z.array(z.string()).exactOptional(),
    optionalClientScopes: z.array(z.string()).exactOptional(),
    authorizationSettings: ResourceServerRepresentationSchema.exactOptional(),
    access: z.record(z.string(), z.boolean()).exactOptional(),
    origin: z.string().exactOptional(),
  })
  .meta({ ref: 'ClientRepresentation' })

export type ClientRepresentation = z.infer<typeof ClientRepresentationSchema>

export const ClientScopeRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    protocol: z.string().exactOptional(),
    attributes: z.record(z.string(), z.string()).exactOptional(),
    protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'ClientScopeRepresentation' })

export type ClientScopeRepresentation = z.infer<typeof ClientScopeRepresentationSchema>

export const ClientTemplateRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    protocol: z.string().exactOptional(),
    fullScopeAllowed: z.boolean().exactOptional(),
    bearerOnly: z.boolean().exactOptional(),
    consentRequired: z.boolean().exactOptional(),
    standardFlowEnabled: z.boolean().exactOptional(),
    implicitFlowEnabled: z.boolean().exactOptional(),
    directAccessGrantsEnabled: z.boolean().exactOptional(),
    serviceAccountsEnabled: z.boolean().exactOptional(),
    publicClient: z.boolean().exactOptional(),
    frontchannelLogout: z.boolean().exactOptional(),
    attributes: z.record(z.string(), z.string()).exactOptional(),
    protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
  })
  .meta({ deprecated: true })
  .meta({ ref: 'ClientTemplateRepresentation' })

export type ClientTemplateRepresentation = z.infer<typeof ClientTemplateRepresentationSchema>

export const PropertyConfigSchema = z
  .object({ applicable: z.boolean().exactOptional(), value: z.any().exactOptional() })
  .meta({ ref: 'PropertyConfig' })

export type PropertyConfig = z.infer<typeof PropertyConfigSchema>

export const ClientTypeRepresentationSchema = z
  .object({
    name: z.string().exactOptional(),
    provider: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    config: z.record(z.string(), PropertyConfigSchema).exactOptional(),
  })
  .meta({ ref: 'ClientTypeRepresentation' })

export type ClientTypeRepresentation = z.infer<typeof ClientTypeRepresentationSchema>

export const ClientTypesRepresentationSchema = z
  .object({
    'client-types': z.array(ClientTypeRepresentationSchema).exactOptional(),
    'global-client-types': z.array(ClientTypeRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'ClientTypesRepresentation' })

export type ClientTypesRepresentation = z.infer<typeof ClientTypesRepresentationSchema>

export const MultivaluedHashMapStringStringSchema = z
  .record(z.string(), z.array(z.string()))
  .meta({ ref: 'MultivaluedHashMapStringString' })

export type MultivaluedHashMapStringString = z.infer<typeof MultivaluedHashMapStringStringSchema>

type ComponentExportRepresentationType = {
  id?: string
  name?: string
  providerId?: string
  subType?: string
  subComponents?: z.infer<typeof MultivaluedHashMapStringComponentExportRepresentationSchema>
  config?: z.infer<typeof MultivaluedHashMapStringStringSchema>
}

export const ComponentExportRepresentationSchema: z.ZodType<ComponentExportRepresentationType> = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    subType: z.string().exactOptional(),
    subComponents: z
      .lazy(() => MultivaluedHashMapStringComponentExportRepresentationSchema)
      .exactOptional(),
    config: MultivaluedHashMapStringStringSchema.exactOptional(),
  })
  .meta({ ref: 'ComponentExportRepresentation' })

export type ComponentExportRepresentation = z.infer<typeof ComponentExportRepresentationSchema>

type MultivaluedHashMapStringComponentExportRepresentationType = {
  [key: string]: z.infer<typeof ComponentExportRepresentationSchema>[]
}

export const MultivaluedHashMapStringComponentExportRepresentationSchema: z.ZodType<MultivaluedHashMapStringComponentExportRepresentationType> =
  z
    .record(z.string(), z.array(z.lazy(() => ComponentExportRepresentationSchema)))
    .meta({ ref: 'MultivaluedHashMapStringComponentExportRepresentation' })

export type MultivaluedHashMapStringComponentExportRepresentation = z.infer<
  typeof MultivaluedHashMapStringComponentExportRepresentationSchema
>

export const ComponentRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    providerType: z.string().exactOptional(),
    parentId: z.string().exactOptional(),
    subType: z.string().exactOptional(),
    config: MultivaluedHashMapStringStringSchema.exactOptional(),
  })
  .meta({ ref: 'ComponentRepresentation' })

export type ComponentRepresentation = z.infer<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    helpText: z.string().exactOptional(),
    properties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
    clientProperties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
    metadata: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ ref: 'ComponentTypeRepresentation' })

export type ComponentTypeRepresentation = z.infer<typeof ComponentTypeRepresentationSchema>

export const CredentialRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    type: z.string().exactOptional(),
    userLabel: z.string().exactOptional(),
    createdDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    secretData: z.string().exactOptional(),
    credentialData: z.string().exactOptional(),
    priority: z.int32().exactOptional(),
    value: z.string().exactOptional(),
    temporary: z.boolean().exactOptional(),
    device: z.string().meta({ deprecated: true }).exactOptional(),
    hashedSaltedValue: z.string().meta({ deprecated: true }).exactOptional(),
    salt: z.string().meta({ deprecated: true }).exactOptional(),
    hashIterations: z.int32().meta({ deprecated: true }).exactOptional(),
    counter: z.int32().meta({ deprecated: true }).exactOptional(),
    algorithm: z.string().meta({ deprecated: true }).exactOptional(),
    digits: z.int32().meta({ deprecated: true }).exactOptional(),
    period: z.int32().meta({ deprecated: true }).exactOptional(),
    config: MultivaluedHashMapStringStringSchema.meta({ deprecated: true }).exactOptional(),
    federationLink: z.string().exactOptional(),
  })
  .meta({ ref: 'CredentialRepresentation' })

export type CredentialRepresentation = z.infer<typeof CredentialRepresentationSchema>

export const DecisionEffectSchema = z.enum(['PERMIT', 'DENY']).meta({ ref: 'DecisionEffect' })

export type DecisionEffect = z.infer<typeof DecisionEffectSchema>

type ErrorRepresentationType = {
  field?: string
  errorMessage?: string
  params?: { [key: string]: unknown }[]
  errors?: ErrorRepresentationType[]
}

export const ErrorRepresentationSchema: z.ZodType<ErrorRepresentationType> = z
  .object({
    field: z.string().exactOptional(),
    errorMessage: z.string().exactOptional(),
    params: z.array(z.any()).exactOptional(),
    errors: z.array(z.lazy(() => ErrorRepresentationSchema)).exactOptional(),
  })
  .meta({ ref: 'ErrorRepresentation' })

export type ErrorRepresentation = z.infer<typeof ErrorRepresentationSchema>

type PolicyResultRepresentationType = {
  policy?: z.infer<typeof PolicyRepresentationSchema>
  status?: z.infer<typeof DecisionEffectSchema>
  associatedPolicies?: PolicyResultRepresentationType[]
  scopes?: string[]
  resourceType?: string
}

export const PolicyResultRepresentationSchema: z.ZodType<PolicyResultRepresentationType> = z
  .object({
    policy: PolicyRepresentationSchema.exactOptional(),
    status: DecisionEffectSchema.exactOptional(),
    associatedPolicies: z.array(z.lazy(() => PolicyResultRepresentationSchema)).exactOptional(),
    scopes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    resourceType: z.string().exactOptional(),
  })
  .meta({ ref: 'PolicyResultRepresentation' })

export type PolicyResultRepresentation = z.infer<typeof PolicyResultRepresentationSchema>

export const EvaluationResultRepresentationSchema = z
  .object({
    resource: ResourceRepresentationSchema.exactOptional(),
    scopes: z.array(ScopeRepresentationSchema).exactOptional(),
    policies: z
      .array(PolicyResultRepresentationSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    status: DecisionEffectSchema.exactOptional(),
    allowedScopes: z
      .array(ScopeRepresentationSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    deniedScopes: z
      .array(ScopeRepresentationSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'EvaluationResultRepresentation' })

export type EvaluationResultRepresentation = z.infer<typeof EvaluationResultRepresentationSchema>

export const EventRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    type: z.string().exactOptional(),
    realmId: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    userId: z.string().exactOptional(),
    sessionId: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
    error: z.string().exactOptional(),
    details: z.record(z.string(), z.string()).exactOptional(),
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
    successRequests: z.array(z.string()).exactOptional(),
    failedRequests: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'GlobalRequestResult' })

export type GlobalRequestResult = z.infer<typeof GlobalRequestResultSchema>

type GroupRepresentationType = {
  id?: string
  name?: string
  description?: string
  path?: string
  parentId?: string
  subGroupCount?: number
  subGroups?: GroupRepresentationType[]
  attributes?: { [key: string]: string[] }
  realmRoles?: string[]
  clientRoles?: { [key: string]: string[] }
  access?: { [key: string]: boolean }
}

export const GroupRepresentationSchema: z.ZodType<GroupRepresentationType> = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    path: z.string().exactOptional(),
    parentId: z.string().exactOptional(),
    subGroupCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    subGroups: z.array(z.lazy(() => GroupRepresentationSchema)).exactOptional(),
    attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
    realmRoles: z.array(z.string()).exactOptional(),
    clientRoles: z.record(z.string(), z.array(z.string())).exactOptional(),
    access: z.record(z.string(), z.boolean()).exactOptional(),
  })
  .meta({ ref: 'GroupRepresentation' })

export type GroupRepresentation = z.infer<typeof GroupRepresentationSchema>

export const IDTokenSchema = z
  .object({
    jti: z.string().exactOptional(),
    exp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    nbf: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    iat: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    iss: z.string().exactOptional(),
    sub: z.string().exactOptional(),
    typ: z.string().exactOptional(),
    azp: z.string().exactOptional(),
    otherClaims: z.record(z.string(), z.any()).exactOptional(),
    nonce: z.string().exactOptional(),
    auth_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    sid: z.string().exactOptional(),
    at_hash: z.string().exactOptional(),
    c_hash: z.string().exactOptional(),
    name: z.string().exactOptional(),
    given_name: z.string().exactOptional(),
    family_name: z.string().exactOptional(),
    middle_name: z.string().exactOptional(),
    nickname: z.string().exactOptional(),
    preferred_username: z.string().exactOptional(),
    profile: z.string().exactOptional(),
    picture: z.string().exactOptional(),
    website: z.string().exactOptional(),
    email: z.string().exactOptional(),
    email_verified: z.boolean().exactOptional(),
    gender: z.string().exactOptional(),
    birthdate: z.string().exactOptional(),
    zoneinfo: z.string().exactOptional(),
    locale: z.string().exactOptional(),
    phone_number: z.string().exactOptional(),
    phone_number_verified: z.boolean().exactOptional(),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    claims_locales: z.string().exactOptional(),
    acr: z.string().exactOptional(),
    s_hash: z.string().exactOptional(),
  })
  .meta({ ref: 'IDToken' })

export type IDToken = z.infer<typeof IDTokenSchema>

export const IdentityProviderMapperRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    identityProviderAlias: z.string().exactOptional(),
    identityProviderMapper: z.string().exactOptional(),
    config: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'IdentityProviderMapperRepresentation' })

export type IdentityProviderMapperRepresentation = z.infer<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderMapperTypeRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    category: z.string().exactOptional(),
    helpText: z.string().exactOptional(),
    properties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'IdentityProviderMapperTypeRepresentation' })

export type IdentityProviderMapperTypeRepresentation = z.infer<
  typeof IdentityProviderMapperTypeRepresentationSchema
>

export const OrganizationIdentityProviderLinkRepresentationSchema = z
  .object({
    organizationId: z.string().exactOptional(),
    autoMembership: z.boolean().exactOptional(),
    membershipType: z.string().exactOptional(),
  })
  .meta({ ref: 'OrganizationIdentityProviderLinkRepresentation' })

export type OrganizationIdentityProviderLinkRepresentation = z.infer<
  typeof OrganizationIdentityProviderLinkRepresentationSchema
>

export const IdentityProviderRepresentationSchema = z
  .object({
    alias: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    internalId: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    updateProfileFirstLoginMode: z.string().meta({ deprecated: true }).exactOptional(),
    trustEmail: z.boolean().exactOptional(),
    storeToken: z.boolean().exactOptional(),
    addReadTokenRoleOnCreate: z.boolean().exactOptional(),
    authenticateByDefault: z.boolean().exactOptional(),
    linkOnly: z.boolean().exactOptional(),
    hideOnLogin: z.boolean().exactOptional(),
    firstBrokerLoginFlowAlias: z.string().exactOptional(),
    postBrokerLoginFlowAlias: z.string().exactOptional(),
    organizationLinks: z
      .array(OrganizationIdentityProviderLinkRepresentationSchema)
      .exactOptional(),
    config: z.record(z.string(), z.string()).exactOptional(),
    types: z.array(z.string()).exactOptional(),
    updateProfileFirstLogin: z.boolean().meta({ deprecated: true }).exactOptional(),
    organizationId: z.string().meta({ deprecated: true, writeOnly: true }).exactOptional(),
  })
  .meta({ ref: 'IdentityProviderRepresentation' })

export type IdentityProviderRepresentation = z.infer<typeof IdentityProviderRepresentationSchema>

export const IssuedVerifiableCredentialRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    userId: z.string().exactOptional(),
    credentialType: z.string().exactOptional(),
    issuedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    expiresAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    clientId: z.string().exactOptional(),
    clientName: z.string().exactOptional(),
    clientBaseUrl: z.string().exactOptional(),
    revision: z.string().exactOptional(),
  })
  .meta({ ref: 'IssuedVerifiableCredentialRepresentation' })

export type IssuedVerifiableCredentialRepresentation = z.infer<
  typeof IssuedVerifiableCredentialRepresentationSchema
>

export const KeyUseSchema = z.enum(['SIG', 'ENC', 'JWT_SVID']).meta({ ref: 'KeyUse' })

export type KeyUse = z.infer<typeof KeyUseSchema>

export const KeyMetadataRepresentationSchema = z
  .object({
    providerId: z.string().exactOptional(),
    providerPriority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    kid: z.string().exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
    algorithm: z.string().exactOptional(),
    publicKey: z.string().exactOptional(),
    certificate: z.string().exactOptional(),
    use: KeyUseSchema.exactOptional(),
    validTo: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'KeyMetadataRepresentation' })

export type KeyMetadataRepresentation = z.infer<typeof KeyMetadataRepresentationSchema>

export const KeyStoreConfigSchema = z
  .object({
    realmCertificate: z.boolean().exactOptional(),
    storePassword: z.string().exactOptional(),
    keyPassword: z.string().exactOptional(),
    keyAlias: z.string().exactOptional(),
    realmAlias: z.string().exactOptional(),
    format: z.string().exactOptional(),
    keySize: z.int32().exactOptional(),
    validity: z.int32().exactOptional(),
  })
  .meta({ ref: 'KeyStoreConfig' })

export type KeyStoreConfig = z.infer<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationSchema = z
  .object({
    active: z.record(z.string(), z.string()).exactOptional(),
    keys: z.array(KeyMetadataRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'KeysMetadataRepresentation' })

export type KeysMetadataRepresentation = z.infer<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    resource: z.string().exactOptional(),
    scopePermissions: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'ManagementPermissionReference' })

export type ManagementPermissionReference = z.infer<typeof ManagementPermissionReferenceSchema>

export const MappingsRepresentationSchema = z
  .object({
    realmMappings: z.array(RoleRepresentationSchema).exactOptional(),
    clientMappings: z.record(z.string(), ClientMappingsRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'MappingsRepresentation' })

export type MappingsRepresentation = z.infer<typeof MappingsRepresentationSchema>

export const UserProfileAttributeMetadataSchema = z
  .object({
    name: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    required: z.boolean().exactOptional(),
    readOnly: z.boolean().exactOptional(),
    annotations: z.record(z.string(), z.any()).exactOptional(),
    validators: z.record(z.string(), z.record(z.string(), z.any())).exactOptional(),
    group: z.string().exactOptional(),
    multivalued: z.boolean().exactOptional(),
    defaultValue: z.string().exactOptional(),
  })
  .meta({ ref: 'UserProfileAttributeMetadata' })

export type UserProfileAttributeMetadata = z.infer<typeof UserProfileAttributeMetadataSchema>

export const UserProfileAttributeGroupMetadataSchema = z
  .object({
    name: z.string().exactOptional(),
    displayHeader: z.string().exactOptional(),
    displayDescription: z.string().exactOptional(),
    annotations: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ ref: 'UserProfileAttributeGroupMetadata' })

export type UserProfileAttributeGroupMetadata = z.infer<
  typeof UserProfileAttributeGroupMetadataSchema
>

export const UserProfileMetadataSchema = z
  .object({
    attributes: z.array(UserProfileAttributeMetadataSchema).exactOptional(),
    groups: z.array(UserProfileAttributeGroupMetadataSchema).exactOptional(),
  })
  .meta({ ref: 'UserProfileMetadata' })

export type UserProfileMetadata = z.infer<typeof UserProfileMetadataSchema>

export const UserConsentRepresentationSchema = z
  .object({
    clientId: z.string().exactOptional(),
    grantedClientScopes: z.array(z.string()).exactOptional(),
    createdDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    lastUpdatedDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    grantedRealmRoles: z.array(z.string()).meta({ deprecated: true }).exactOptional(),
  })
  .meta({ ref: 'UserConsentRepresentation' })

export type UserConsentRepresentation = z.infer<typeof UserConsentRepresentationSchema>

export const UserVerifiableCredentialRepresentationSchema = z
  .object({
    credentialScopeName: z.string().exactOptional(),
    credentialConfigurationId: z.string().exactOptional(),
    revision: z.string().exactOptional(),
    createdDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    updatedDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    userAttributes: z.record(z.string(), z.array(z.string())).exactOptional(),
  })
  .meta({ ref: 'UserVerifiableCredentialRepresentation' })

export type UserVerifiableCredentialRepresentation = z.infer<
  typeof UserVerifiableCredentialRepresentationSchema
>

export const SocialLinkRepresentationSchema = z
  .object({
    socialProvider: z.string().exactOptional(),
    socialUserId: z.string().exactOptional(),
    socialUsername: z.string().exactOptional(),
  })
  .meta({ ref: 'SocialLinkRepresentation' })

export type SocialLinkRepresentation = z.infer<typeof SocialLinkRepresentationSchema>

export const MembershipTypeSchema = z.enum(['UNMANAGED', 'MANAGED']).meta({ ref: 'MembershipType' })

export type MembershipType = z.infer<typeof MembershipTypeSchema>

export const MemberRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    username: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    email: z.string().exactOptional(),
    emailVerified: z.boolean().exactOptional(),
    attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
    userProfileMetadata: UserProfileMetadataSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
    self: z.string().exactOptional(),
    origin: z.string().exactOptional(),
    createdTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totp: z.boolean().exactOptional(),
    federationLink: z.string().exactOptional(),
    serviceAccountClientId: z.string().exactOptional(),
    credentials: z.array(CredentialRepresentationSchema).exactOptional(),
    disableableCredentialTypes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    requiredActions: z.array(z.string()).exactOptional(),
    federatedIdentities: z.array(FederatedIdentityRepresentationSchema).exactOptional(),
    realmRoles: z.array(z.string()).exactOptional(),
    clientRoles: z.record(z.string(), z.array(z.string())).exactOptional(),
    clientConsents: z.array(UserConsentRepresentationSchema).exactOptional(),
    notBefore: z.int32().exactOptional(),
    verifiableCredentials: z.array(UserVerifiableCredentialRepresentationSchema).exactOptional(),
    issuedVerifiableCredentials: z
      .array(IssuedVerifiableCredentialRepresentationSchema)
      .exactOptional(),
    applicationRoles: z
      .record(z.string(), z.array(z.string()))
      .meta({ deprecated: true })
      .exactOptional(),
    socialLinks: z.array(SocialLinkRepresentationSchema).meta({ deprecated: true }).exactOptional(),
    groups: z.array(z.string()).exactOptional(),
    access: z.record(z.string(), z.boolean()).exactOptional(),
    membershipType: MembershipTypeSchema.exactOptional(),
  })
  .meta({ ref: 'MemberRepresentation' })

export type MemberRepresentation = z.infer<typeof MemberRepresentationSchema>

export const OAuthClientRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    description: z.string().exactOptional(),
    type: z.string().exactOptional(),
    rootUrl: z.string().exactOptional(),
    adminUrl: z.string().exactOptional(),
    baseUrl: z.string().exactOptional(),
    surrogateAuthRequired: z.boolean().exactOptional(),
    enabled: z.boolean().exactOptional(),
    alwaysDisplayInConsole: z.boolean().exactOptional(),
    clientAuthenticatorType: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    registrationAccessToken: z.string().exactOptional(),
    defaultRoles: z.array(z.string()).meta({ deprecated: true }).exactOptional(),
    redirectUris: z.array(z.string()).exactOptional(),
    webOrigins: z.array(z.string()).exactOptional(),
    notBefore: z.int32().exactOptional(),
    bearerOnly: z.boolean().exactOptional(),
    consentRequired: z.boolean().exactOptional(),
    standardFlowEnabled: z.boolean().exactOptional(),
    implicitFlowEnabled: z.boolean().exactOptional(),
    directAccessGrantsEnabled: z.boolean().exactOptional(),
    serviceAccountsEnabled: z.boolean().exactOptional(),
    authorizationServicesEnabled: z.boolean().exactOptional(),
    directGrantsOnly: z.boolean().meta({ deprecated: true }).exactOptional(),
    publicClient: z.boolean().exactOptional(),
    frontchannelLogout: z.boolean().exactOptional(),
    protocol: z.string().exactOptional(),
    attributes: z.record(z.string(), z.string()).exactOptional(),
    authenticationFlowBindingOverrides: z.record(z.string(), z.string()).exactOptional(),
    fullScopeAllowed: z.boolean().exactOptional(),
    nodeReRegistrationTimeout: z.int32().exactOptional(),
    registeredNodes: z.record(z.string(), z.int32()).exactOptional(),
    protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
    clientTemplate: z.string().meta({ deprecated: true }).exactOptional(),
    useTemplateConfig: z.boolean().meta({ deprecated: true }).exactOptional(),
    useTemplateScope: z.boolean().meta({ deprecated: true }).exactOptional(),
    useTemplateMappers: z.boolean().meta({ deprecated: true }).exactOptional(),
    defaultClientScopes: z.array(z.string()).exactOptional(),
    optionalClientScopes: z.array(z.string()).exactOptional(),
    authorizationSettings: ResourceServerRepresentationSchema.exactOptional(),
    access: z.record(z.string(), z.boolean()).exactOptional(),
    origin: z.string().exactOptional(),
    name: z.string().exactOptional(),
    claims: ClaimRepresentationSchema.meta({ deprecated: true }).exactOptional(),
  })
  .meta({ deprecated: true })
  .meta({ ref: 'OAuthClientRepresentation' })

export type OAuthClientRepresentation = z.infer<typeof OAuthClientRepresentationSchema>

export const OrganizationDomainRepresentationSchema = z
  .object({
    name: z.string().exactOptional(),
    verified: z.boolean().exactOptional(),
    identityProviderAlias: z.string().exactOptional(),
    autoRedirect: z.boolean().exactOptional(),
  })
  .meta({ ref: 'OrganizationDomainRepresentation' })

export type OrganizationDomainRepresentation = z.infer<
  typeof OrganizationDomainRepresentationSchema
>

export const StatusSchema = z.enum(['PENDING', 'EXPIRED']).meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const OrganizationInvitationRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    organizationId: z.string().exactOptional(),
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    sentDate: z.int32().exactOptional(),
    expiresAt: z.int32().exactOptional(),
    status: StatusSchema.exactOptional(),
    inviteLink: z.string().meta({ deprecated: true }).exactOptional(),
  })
  .meta({ ref: 'OrganizationInvitationRepresentation' })

export type OrganizationInvitationRepresentation = z.infer<
  typeof OrganizationInvitationRepresentationSchema
>

export const OrganizationRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    description: z.string().exactOptional(),
    redirectUrl: z.string().exactOptional(),
    attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
    domains: z
      .array(OrganizationDomainRepresentationSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    members: z.array(MemberRepresentationSchema).exactOptional(),
    identityProviders: z.array(IdentityProviderRepresentationSchema).exactOptional(),
    groups: z.array(GroupRepresentationSchema).exactOptional(),
  })
  .meta({ ref: 'OrganizationRepresentation' })

export type OrganizationRepresentation = z.infer<typeof OrganizationRepresentationSchema>

export const PolicyEvaluationRequestSchema = z
  .object({
    context: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
    resources: z.array(ResourceRepresentationSchema).exactOptional(),
    resourceType: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    userId: z.string().exactOptional(),
    roleIds: z.array(z.string()).exactOptional(),
    entitlements: z.boolean().exactOptional(),
  })
  .meta({ ref: 'PolicyEvaluationRequest' })

export type PolicyEvaluationRequest = z.infer<typeof PolicyEvaluationRequestSchema>

export const PolicyEvaluationResponseSchema = z
  .object({
    results: z.array(EvaluationResultRepresentationSchema).exactOptional(),
    entitlements: z.boolean().exactOptional(),
    status: DecisionEffectSchema.exactOptional(),
    rpt: AccessTokenSchema.exactOptional(),
  })
  .meta({ ref: 'PolicyEvaluationResponse' })

export type PolicyEvaluationResponse = z.infer<typeof PolicyEvaluationResponseSchema>

export const PolicyProviderRepresentationSchema = z
  .object({
    type: z.string().exactOptional(),
    name: z.string().exactOptional(),
    group: z.string().exactOptional(),
    description: z.string().exactOptional(),
    code: z.string().exactOptional(),
  })
  .meta({ ref: 'PolicyProviderRepresentation' })

export type PolicyProviderRepresentation = z.infer<typeof PolicyProviderRepresentationSchema>

export const ProtocolMapperEvaluationRepresentationSchema = z
  .object({
    mapperId: z.string().exactOptional(),
    mapperName: z.string().exactOptional(),
    containerId: z.string().exactOptional(),
    containerName: z.string().exactOptional(),
    containerType: z.string().exactOptional(),
    protocolMapper: z.string().exactOptional(),
  })
  .meta({ ref: 'ProtocolMapperEvaluationRepresentation' })

export type ProtocolMapperEvaluationRepresentation = z.infer<
  typeof ProtocolMapperEvaluationRepresentationSchema
>

export const PublishedRealmRepresentationSchema = z
  .object({
    realm: z.string().exactOptional(),
    public_key: z.string().exactOptional(),
    'token-service': z.string().exactOptional(),
    'account-service': z.string().exactOptional(),
    'tokens-not-before': z.int32().exactOptional(),
  })
  .meta({ ref: 'PublishedRealmRepresentation' })

export type PublishedRealmRepresentation = z.infer<typeof PublishedRealmRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = z
  .object({
    eventsEnabled: z.boolean().exactOptional(),
    eventsExpiration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    eventsListeners: z.array(z.string()).exactOptional(),
    enabledEventTypes: z.array(z.string()).exactOptional(),
    adminEventsEnabled: z.boolean().exactOptional(),
    adminEventsDetailsEnabled: z.boolean().exactOptional(),
  })
  .meta({ ref: 'RealmEventsConfigRepresentation' })

export type RealmEventsConfigRepresentation = z.infer<typeof RealmEventsConfigRepresentationSchema>

export const RolesRepresentationSchema = z
  .object({
    realm: z.array(RoleRepresentationSchema).exactOptional(),
    client: z.record(z.string(), z.array(RoleRepresentationSchema)).exactOptional(),
    application: z
      .record(z.string(), z.array(RoleRepresentationSchema))
      .meta({ deprecated: true })
      .exactOptional(),
  })
  .meta({ ref: 'RolesRepresentation' })

export type RolesRepresentation = z.infer<typeof RolesRepresentationSchema>

export const UserRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    username: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    email: z.string().exactOptional(),
    emailVerified: z.boolean().exactOptional(),
    attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
    userProfileMetadata: UserProfileMetadataSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
    self: z.string().exactOptional(),
    origin: z.string().exactOptional(),
    createdTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totp: z.boolean().exactOptional(),
    federationLink: z.string().exactOptional(),
    serviceAccountClientId: z.string().exactOptional(),
    credentials: z.array(CredentialRepresentationSchema).exactOptional(),
    disableableCredentialTypes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    requiredActions: z.array(z.string()).exactOptional(),
    federatedIdentities: z.array(FederatedIdentityRepresentationSchema).exactOptional(),
    realmRoles: z.array(z.string()).exactOptional(),
    clientRoles: z.record(z.string(), z.array(z.string())).exactOptional(),
    clientConsents: z.array(UserConsentRepresentationSchema).exactOptional(),
    notBefore: z.int32().exactOptional(),
    verifiableCredentials: z.array(UserVerifiableCredentialRepresentationSchema).exactOptional(),
    issuedVerifiableCredentials: z
      .array(IssuedVerifiableCredentialRepresentationSchema)
      .exactOptional(),
    applicationRoles: z
      .record(z.string(), z.array(z.string()))
      .meta({ deprecated: true })
      .exactOptional(),
    socialLinks: z.array(SocialLinkRepresentationSchema).meta({ deprecated: true }).exactOptional(),
    groups: z.array(z.string()).exactOptional(),
    access: z.record(z.string(), z.boolean()).exactOptional(),
  })
  .meta({ ref: 'UserRepresentation' })

export type UserRepresentation = z.infer<typeof UserRepresentationSchema>

export const ScopeMappingRepresentationSchema = z
  .object({
    self: z.string().exactOptional(),
    client: z.string().exactOptional(),
    clientTemplate: z.string().meta({ deprecated: true }).exactOptional(),
    clientScope: z.string().exactOptional(),
    roles: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'ScopeMappingRepresentation' })

export type ScopeMappingRepresentation = z.infer<typeof ScopeMappingRepresentationSchema>

export const UserFederationProviderRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    providerName: z.string().exactOptional(),
    config: z.record(z.string(), z.string()).exactOptional(),
    priority: z.int32().exactOptional(),
    fullSyncPeriod: z.int32().exactOptional(),
    changedSyncPeriod: z.int32().exactOptional(),
    lastSync: z.int32().exactOptional(),
  })
  .meta({ ref: 'UserFederationProviderRepresentation' })

export type UserFederationProviderRepresentation = z.infer<
  typeof UserFederationProviderRepresentationSchema
>

export const UserFederationMapperRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    federationProviderDisplayName: z.string().exactOptional(),
    federationMapperType: z.string().exactOptional(),
    config: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'UserFederationMapperRepresentation' })

export type UserFederationMapperRepresentation = z.infer<
  typeof UserFederationMapperRepresentationSchema
>

export const RequiredActionProviderRepresentationSchema = z
  .object({
    alias: z.string().exactOptional(),
    name: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    defaultAction: z.boolean().exactOptional(),
    priority: z.int32().exactOptional(),
    config: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'RequiredActionProviderRepresentation' })

export type RequiredActionProviderRepresentation = z.infer<
  typeof RequiredActionProviderRepresentationSchema
>

export const RealmRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    realm: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    displayNameHtml: z.string().exactOptional(),
    notBefore: z.int32().exactOptional(),
    defaultSignatureAlgorithm: z.string().exactOptional(),
    revokeRefreshToken: z.boolean().exactOptional(),
    refreshTokenMaxReuse: z.int32().exactOptional(),
    accessTokenLifespan: z.int32().exactOptional(),
    accessTokenLifespanForImplicitFlow: z.int32().exactOptional(),
    ssoSessionIdleTimeout: z.int32().exactOptional(),
    ssoSessionMaxLifespan: z.int32().exactOptional(),
    ssoSessionIdleTimeoutRememberMe: z.int32().exactOptional(),
    ssoSessionMaxLifespanRememberMe: z.int32().exactOptional(),
    offlineSessionIdleTimeout: z.int32().exactOptional(),
    offlineSessionMaxLifespanEnabled: z.boolean().exactOptional(),
    offlineSessionMaxLifespan: z.int32().exactOptional(),
    clientSessionIdleTimeout: z.int32().exactOptional(),
    clientSessionMaxLifespan: z.int32().exactOptional(),
    clientOfflineSessionIdleTimeout: z.int32().exactOptional(),
    clientOfflineSessionMaxLifespan: z.int32().exactOptional(),
    accessCodeLifespan: z.int32().exactOptional(),
    accessCodeLifespanUserAction: z.int32().exactOptional(),
    accessCodeLifespanLogin: z.int32().exactOptional(),
    actionTokenGeneratedByAdminLifespan: z.int32().exactOptional(),
    actionTokenGeneratedByUserLifespan: z.int32().exactOptional(),
    oauth2DeviceCodeLifespan: z.int32().exactOptional(),
    oauth2DevicePollingInterval: z.int32().exactOptional(),
    enabled: z.boolean().exactOptional(),
    sslRequired: z.string().exactOptional(),
    passwordCredentialGrantAllowed: z.boolean().meta({ deprecated: true }).exactOptional(),
    registrationAllowed: z.boolean().exactOptional(),
    registrationEmailAsUsername: z.boolean().exactOptional(),
    rememberMe: z.boolean().exactOptional(),
    verifyEmail: z.boolean().exactOptional(),
    loginWithEmailAllowed: z.boolean().exactOptional(),
    duplicateEmailsAllowed: z.boolean().exactOptional(),
    resetPasswordAllowed: z.boolean().exactOptional(),
    editUsernameAllowed: z.boolean().exactOptional(),
    userCacheEnabled: z.boolean().meta({ deprecated: true }).exactOptional(),
    realmCacheEnabled: z.boolean().meta({ deprecated: true }).exactOptional(),
    bruteForceProtected: z.boolean().exactOptional(),
    permanentLockout: z.boolean().exactOptional(),
    maxTemporaryLockouts: z.int32().exactOptional(),
    bruteForceStrategy: BruteForceStrategySchema.exactOptional(),
    maxFailureWaitSeconds: z.int32().exactOptional(),
    minimumQuickLoginWaitSeconds: z.int32().exactOptional(),
    waitIncrementSeconds: z.int32().exactOptional(),
    quickLoginCheckMilliSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxDeltaTimeSeconds: z.int32().exactOptional(),
    failureFactor: z.int32().exactOptional(),
    maxSecondaryAuthFailures: z.int32().exactOptional(),
    privateKey: z.string().meta({ deprecated: true }).exactOptional(),
    publicKey: z.string().meta({ deprecated: true }).exactOptional(),
    certificate: z.string().meta({ deprecated: true }).exactOptional(),
    codeSecret: z.string().meta({ deprecated: true }).exactOptional(),
    roles: RolesRepresentationSchema.exactOptional(),
    groups: z.array(GroupRepresentationSchema).exactOptional(),
    defaultRoles: z.array(z.string()).meta({ deprecated: true }).exactOptional(),
    defaultRole: RoleRepresentationSchema.exactOptional(),
    adminPermissionsClient: ClientRepresentationSchema.exactOptional(),
    defaultGroups: z.array(z.string()).exactOptional(),
    requiredCredentials: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ deprecated: true })
      .exactOptional(),
    passwordPolicy: z.string().exactOptional(),
    otpPolicyType: z.string().exactOptional(),
    otpPolicyAlgorithm: z.string().exactOptional(),
    otpPolicyInitialCounter: z.int32().exactOptional(),
    otpPolicyDigits: z.int32().exactOptional(),
    otpPolicyLookAheadWindow: z.int32().exactOptional(),
    otpPolicyPeriod: z.int32().exactOptional(),
    otpPolicyCodeReusable: z.boolean().exactOptional(),
    otpSupportedApplications: z.array(z.string()).exactOptional(),
    localizationTexts: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
    webAuthnPolicyRpEntityName: z.string().exactOptional(),
    webAuthnPolicySignatureAlgorithms: z.array(z.string()).exactOptional(),
    webAuthnPolicyRpId: z.string().exactOptional(),
    webAuthnPolicyAttestationConveyancePreference: z.string().exactOptional(),
    webAuthnPolicyAuthenticatorAttachment: z.string().exactOptional(),
    webAuthnPolicyRequireResidentKey: z.string().exactOptional(),
    webAuthnPolicyResidentKey: z.string().exactOptional(),
    webAuthnPolicyUserVerificationRequirement: z.string().exactOptional(),
    webAuthnPolicyCreateTimeout: z.int32().exactOptional(),
    webAuthnPolicyAvoidSameAuthenticatorRegister: z.boolean().exactOptional(),
    webAuthnPolicyAcceptableAaguids: z.array(z.string()).exactOptional(),
    webAuthnPolicyExtraOrigins: z.array(z.string()).exactOptional(),
    webAuthnPolicyPasswordlessRpEntityName: z.string().exactOptional(),
    webAuthnPolicyPasswordlessSignatureAlgorithms: z.array(z.string()).exactOptional(),
    webAuthnPolicyPasswordlessRpId: z.string().exactOptional(),
    webAuthnPolicyPasswordlessAttestationConveyancePreference: z.string().exactOptional(),
    webAuthnPolicyPasswordlessAuthenticatorAttachment: z.string().exactOptional(),
    webAuthnPolicyPasswordlessRequireResidentKey: z.string().exactOptional(),
    webAuthnPolicyPasswordlessResidentKey: z.string().exactOptional(),
    webAuthnPolicyPasswordlessUserVerificationRequirement: z.string().exactOptional(),
    webAuthnPolicyPasswordlessCreateTimeout: z.int32().exactOptional(),
    webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: z.boolean().exactOptional(),
    webAuthnPolicyPasswordlessAcceptableAaguids: z.array(z.string()).exactOptional(),
    webAuthnPolicyPasswordlessExtraOrigins: z.array(z.string()).exactOptional(),
    webAuthnPolicyPasswordlessPasskeysEnabled: z.boolean().exactOptional(),
    webAuthnPolicyPasswordlessMediation: z.string().exactOptional(),
    clientProfiles: ClientProfilesRepresentationSchema.exactOptional(),
    clientPolicies: ClientPoliciesRepresentationSchema.exactOptional(),
    users: z.array(UserRepresentationSchema).exactOptional(),
    federatedUsers: z.array(UserRepresentationSchema).exactOptional(),
    scopeMappings: z.array(ScopeMappingRepresentationSchema).exactOptional(),
    clientScopeMappings: z
      .record(z.string(), z.array(ScopeMappingRepresentationSchema))
      .exactOptional(),
    clients: z.array(ClientRepresentationSchema).exactOptional(),
    clientScopes: z.array(ClientScopeRepresentationSchema).exactOptional(),
    defaultDefaultClientScopes: z.array(z.string()).exactOptional(),
    defaultOptionalClientScopes: z.array(z.string()).exactOptional(),
    browserSecurityHeaders: z.record(z.string(), z.string()).exactOptional(),
    smtpServer: z.record(z.string(), z.string()).exactOptional(),
    userFederationProviders: z.array(UserFederationProviderRepresentationSchema).exactOptional(),
    userFederationMappers: z.array(UserFederationMapperRepresentationSchema).exactOptional(),
    loginTheme: z.string().exactOptional(),
    accountTheme: z.string().exactOptional(),
    adminTheme: z.string().exactOptional(),
    emailTheme: z.string().exactOptional(),
    eventsEnabled: z.boolean().exactOptional(),
    eventsExpiration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    eventsListeners: z.array(z.string()).exactOptional(),
    enabledEventTypes: z.array(z.string()).exactOptional(),
    adminEventsEnabled: z.boolean().exactOptional(),
    adminEventsDetailsEnabled: z.boolean().exactOptional(),
    identityProviders: z.array(IdentityProviderRepresentationSchema).exactOptional(),
    identityProviderMappers: z.array(IdentityProviderMapperRepresentationSchema).exactOptional(),
    protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
    components: MultivaluedHashMapStringComponentExportRepresentationSchema.exactOptional(),
    internationalizationEnabled: z.boolean().exactOptional(),
    supportedLocales: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    defaultLocale: z.string().exactOptional(),
    authenticationFlows: z.array(AuthenticationFlowRepresentationSchema).exactOptional(),
    authenticatorConfig: z.array(AuthenticatorConfigRepresentationSchema).exactOptional(),
    requiredActions: z.array(RequiredActionProviderRepresentationSchema).exactOptional(),
    browserFlow: z.string().exactOptional(),
    registrationFlow: z.string().exactOptional(),
    directGrantFlow: z.string().exactOptional(),
    resetCredentialsFlow: z.string().exactOptional(),
    clientAuthenticationFlow: z.string().exactOptional(),
    dockerAuthenticationFlow: z.string().exactOptional(),
    firstBrokerLoginFlow: z.string().exactOptional(),
    attributes: z.record(z.string(), z.string()).exactOptional(),
    keycloakVersion: z.string().exactOptional(),
    userManagedAccessAllowed: z.boolean().exactOptional(),
    organizationsEnabled: z.boolean().exactOptional(),
    organizations: z.array(OrganizationRepresentationSchema).exactOptional(),
    verifiableCredentialsEnabled: z.boolean().exactOptional(),
    adminPermissionsEnabled: z.boolean().exactOptional(),
    social: z.boolean().meta({ deprecated: true }).exactOptional(),
    updateProfileOnInitialSocialLogin: z.boolean().meta({ deprecated: true }).exactOptional(),
    socialProviders: z.record(z.string(), z.string()).meta({ deprecated: true }).exactOptional(),
    applicationScopeMappings: z
      .record(z.string(), z.array(ScopeMappingRepresentationSchema))
      .meta({ deprecated: true })
      .exactOptional(),
    applications: z
      .array(ApplicationRepresentationSchema)
      .meta({ deprecated: true })
      .exactOptional(),
    oauthClients: z
      .array(OAuthClientRepresentationSchema)
      .meta({ deprecated: true })
      .exactOptional(),
    clientTemplates: z
      .array(ClientTemplateRepresentationSchema)
      .meta({ deprecated: true })
      .exactOptional(),
    scimApiEnabled: z.boolean().exactOptional(),
  })
  .meta({ ref: 'RealmRepresentation' })

export type RealmRepresentation = z.infer<typeof RealmRepresentationSchema>

export const RequiredActionConfigInfoRepresentationSchema = z
  .object({ properties: z.array(ConfigPropertyRepresentationSchema).exactOptional() })
  .meta({ ref: 'RequiredActionConfigInfoRepresentation' })

export type RequiredActionConfigInfoRepresentation = z.infer<
  typeof RequiredActionConfigInfoRepresentationSchema
>

export const RequiredActionConfigRepresentationSchema = z
  .object({ config: z.record(z.string(), z.string()).exactOptional() })
  .meta({ ref: 'RequiredActionConfigRepresentation' })

export type RequiredActionConfigRepresentation = z.infer<
  typeof RequiredActionConfigRepresentationSchema
>

export const SamlExampleResponseSchema = z
  .object({ samlResponse: z.string().exactOptional() })
  .meta({ ref: 'SamlExampleResponse' })

export type SamlExampleResponse = z.infer<typeof SamlExampleResponseSchema>

export const StepExecutionStatusSchema = z
  .enum(['COMPLETED', 'PENDING'])
  .meta({ ref: 'StepExecutionStatus' })

export type StepExecutionStatus = z.infer<typeof StepExecutionStatusSchema>

export const UPAttributeRequiredSchema = z
  .object({
    roles: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    scopes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'UPAttributeRequired' })

export type UPAttributeRequired = z.infer<typeof UPAttributeRequiredSchema>

export const UPAttributePermissionsSchema = z
  .object({
    view: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    edit: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'UPAttributePermissions' })

export type UPAttributePermissions = z.infer<typeof UPAttributePermissionsSchema>

export const UPAttributeSelectorSchema = z
  .object({
    scopes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'UPAttributeSelector' })

export type UPAttributeSelector = z.infer<typeof UPAttributeSelectorSchema>

export const UPAttributeSchema = z
  .object({
    name: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    validations: z.record(z.string(), z.record(z.string(), z.any())).exactOptional(),
    annotations: z.record(z.string(), z.any()).exactOptional(),
    required: UPAttributeRequiredSchema.exactOptional(),
    permissions: UPAttributePermissionsSchema.exactOptional(),
    selector: UPAttributeSelectorSchema.exactOptional(),
    group: z.string().exactOptional(),
    multivalued: z.boolean().exactOptional(),
    defaultValue: z.string().exactOptional(),
  })
  .meta({ ref: 'UPAttribute' })

export type UPAttribute = z.infer<typeof UPAttributeSchema>

export const UPGroupSchema = z
  .object({
    name: z.string().exactOptional(),
    displayHeader: z.string().exactOptional(),
    displayDescription: z.string().exactOptional(),
    annotations: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ ref: 'UPGroup' })

export type UPGroup = z.infer<typeof UPGroupSchema>

export const UnmanagedAttributePolicySchema = z
  .enum(['ENABLED', 'ADMIN_VIEW', 'ADMIN_EDIT'])
  .meta({ ref: 'UnmanagedAttributePolicy' })

export type UnmanagedAttributePolicy = z.infer<typeof UnmanagedAttributePolicySchema>

export const UPConfigSchema = z
  .object({
    attributes: z.array(UPAttributeSchema).exactOptional(),
    groups: z.array(UPGroupSchema).exactOptional(),
    unmanagedAttributePolicy: UnmanagedAttributePolicySchema.exactOptional(),
  })
  .meta({ ref: 'UPConfig' })

export type UPConfig = z.infer<typeof UPConfigSchema>

export const UserSessionRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    username: z.string().exactOptional(),
    userId: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
    start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    lastAccess: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    rememberMe: z.boolean().exactOptional(),
    clients: z.record(z.string(), z.string()).exactOptional(),
    transientUser: z.boolean().exactOptional(),
  })
  .meta({ ref: 'UserSessionRepresentation' })

export type UserSessionRepresentation = z.infer<typeof UserSessionRepresentationSchema>

export const VerifiableCredentialOfferActionConfigSchema = z
  .object({
    credentialConfigurationId: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    preAuthorized: z.boolean().exactOptional(),
  })
  .meta({ ref: 'VerifiableCredentialOfferActionConfig' })

export type VerifiableCredentialOfferActionConfig = z.infer<
  typeof VerifiableCredentialOfferActionConfigSchema
>

export const WorkflowConcurrencyRepresentationSchema = z
  .object({
    'cancel-in-progress': z.string().exactOptional(),
    'restart-in-progress': z.string().exactOptional(),
  })
  .meta({ ref: 'WorkflowConcurrencyRepresentation' })

export type WorkflowConcurrencyRepresentation = z.infer<
  typeof WorkflowConcurrencyRepresentationSchema
>

export const WorkflowScheduleRepresentationSchema = z
  .object({ after: z.string().exactOptional(), 'batch-size': z.int32().exactOptional() })
  .meta({ ref: 'WorkflowScheduleRepresentation' })

export type WorkflowScheduleRepresentation = z.infer<typeof WorkflowScheduleRepresentationSchema>

export const WorkflowStepRepresentationSchema = z
  .object({
    uses: z.string().exactOptional(),
    after: z.string().exactOptional(),
    'scheduled-at': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    status: StepExecutionStatusSchema.exactOptional(),
    id: z.string().exactOptional(),
    config: MultivaluedHashMapStringStringSchema.exactOptional(),
  })
  .meta({ ref: 'WorkflowStepRepresentation' })

export type WorkflowStepRepresentation = z.infer<typeof WorkflowStepRepresentationSchema>

export const WorkflowStateRepresentationSchema = z
  .object({ errors: z.array(z.string()).exactOptional() })
  .meta({ ref: 'WorkflowStateRepresentation' })

export type WorkflowStateRepresentation = z.infer<typeof WorkflowStateRepresentationSchema>

export const WorkflowRepresentationSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    on: z.string().exactOptional(),
    schedule: WorkflowScheduleRepresentationSchema.exactOptional(),
    concurrency: WorkflowConcurrencyRepresentationSchema.exactOptional(),
    if: z.string().exactOptional(),
    steps: z.array(WorkflowStepRepresentationSchema).exactOptional(),
    state: WorkflowStateRepresentationSchema.exactOptional(),
    with: MultivaluedHashMapStringStringSchema.exactOptional(),
    cancelInProgress: z.string().exactOptional(),
    restartInProgress: z.string().exactOptional(),
  })
  .meta({ ref: 'WorkflowRepresentation' })

export type WorkflowRepresentation = z.infer<typeof WorkflowRepresentationSchema>
