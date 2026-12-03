import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LogicSchema = z.enum(['POSITIVE', 'NEGATIVE'])

export type Logic = z.infer<typeof LogicSchema>

export const DecisionStrategySchema = z.enum(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS'])

export type DecisionStrategy = z.infer<typeof DecisionStrategySchema>

export const ResourceOwnerRepresentationSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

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

export const ResourceRepresentationSchema: z.ZodType<ResourceRepresentationType> = z.object({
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

export type ResourceRepresentation = z.infer<typeof ResourceRepresentationSchema>

type ScopeRepresentationType = {
  id?: string
  name?: string
  iconUri?: string
  policies?: z.infer<typeof PolicyRepresentationSchema>[]
  resources?: z.infer<typeof ResourceRepresentationSchema>[]
  displayName?: string
}

export const ScopeRepresentationSchema: z.ZodType<ScopeRepresentationType> = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  iconUri: z.string().exactOptional(),
  policies: z.array(z.lazy(() => PolicyRepresentationSchema)).exactOptional(),
  resources: z.array(z.lazy(() => ResourceRepresentationSchema)).exactOptional(),
  displayName: z.string().exactOptional(),
})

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

export const PolicyRepresentationSchema: z.ZodType<PolicyRepresentationType> = z.object({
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

export type PolicyRepresentation = z.infer<typeof PolicyRepresentationSchema>

export const AbstractPolicyRepresentationSchema = z.object({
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

export type AbstractPolicyRepresentation = z.infer<typeof AbstractPolicyRepresentationSchema>

export const AccessSchema = z.object({
  roles: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  verify_caller: z.boolean().exactOptional(),
})

export type Access = z.infer<typeof AccessSchema>

export const PermissionSchema = z.object({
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

export type Permission = z.infer<typeof PermissionSchema>

export const AuthorizationSchema = z.object({
  permissions: z.array(PermissionSchema).exactOptional(),
})

export type Authorization = z.infer<typeof AuthorizationSchema>

export const ConfirmationSchema = z.object({
  'x5t#S256': z.string().exactOptional(),
  jkt: z.string().exactOptional(),
  'kc-jkt-type': z.string().exactOptional(),
})

export type Confirmation = z.infer<typeof ConfirmationSchema>

export const AuthorizationDetailsJSONRepresentationSchema = z.object({
  type: z.string().exactOptional(),
  locations: z.array(z.string()).exactOptional(),
  actions: z.array(z.string()).exactOptional(),
  datatypes: z.array(z.string()).exactOptional(),
  identifier: z.string().exactOptional(),
  privileges: z.array(z.string()).exactOptional(),
  customData: z.record(z.string(), z.any()).exactOptional(),
})

export type AuthorizationDetailsJSONRepresentation = z.infer<
  typeof AuthorizationDetailsJSONRepresentationSchema
>

export const AccessTokenSchema = z.object({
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

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = z.object({
  realmId: z.string().exactOptional(),
  clientId: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  ipAddress: z.string().exactOptional(),
})

export type AuthDetailsRepresentation = z.infer<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = z.object({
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

export type AdminEventRepresentation = z.infer<typeof AdminEventRepresentationSchema>

export const ProtocolMapperRepresentationSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  protocol: z.string().exactOptional(),
  protocolMapper: z.string().exactOptional(),
  consentRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
  consentText: z.string().meta({ deprecated: true }).exactOptional(),
  config: z.record(z.string(), z.string()).exactOptional(),
})

export type ProtocolMapperRepresentation = z.infer<typeof ProtocolMapperRepresentationSchema>

export const PolicyEnforcementModeSchema = z.enum(['ENFORCING', 'PERMISSIVE', 'DISABLED'])

export type PolicyEnforcementMode = z.infer<typeof PolicyEnforcementModeSchema>

export const ResourceTypeSchema = z.object({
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

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const AuthorizationSchemaSchema = z.object({
  resourceTypes: z.record(z.string(), ResourceTypeSchema).exactOptional(),
})

export type AuthorizationSchema = z.infer<typeof AuthorizationSchemaSchema>

export const ResourceServerRepresentationSchema = z.object({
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

export type ResourceServerRepresentation = z.infer<typeof ResourceServerRepresentationSchema>

export const ClaimRepresentationSchema = z.object({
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

export type ApplicationRepresentation = z.infer<typeof ApplicationRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = z.object({
  authenticatorConfig: z.string().exactOptional(),
  authenticator: z.string().exactOptional(),
  authenticatorFlow: z.boolean().exactOptional(),
  requirement: z.string().exactOptional(),
  priority: z.int32().exactOptional(),
  autheticatorFlow: z.boolean().meta({ deprecated: true }).exactOptional(),
  flowAlias: z.string().exactOptional(),
  userSetupAllowed: z.boolean().exactOptional(),
})

export type AuthenticationExecutionExportRepresentation = z.infer<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = z.object({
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

export type AuthenticationExecutionInfoRepresentation = z.infer<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = z.object({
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

export type AuthenticationExecutionRepresentation = z.infer<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = z.object({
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

export type AuthenticationFlowRepresentation = z.infer<
  typeof AuthenticationFlowRepresentationSchema
>

export const ConfigPropertyRepresentationSchema = z.object({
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

export type ConfigPropertyRepresentation = z.infer<typeof ConfigPropertyRepresentationSchema>

export const AuthenticatorConfigInfoRepresentationSchema = z.object({
  name: z.string().exactOptional(),
  providerId: z.string().exactOptional(),
  helpText: z.string().exactOptional(),
  properties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
})

export type AuthenticatorConfigInfoRepresentation = z.infer<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = z.object({
  id: z.string().exactOptional(),
  alias: z.string().exactOptional(),
  config: z.record(z.string(), z.string()).exactOptional(),
})

export type AuthenticatorConfigRepresentation = z.infer<
  typeof AuthenticatorConfigRepresentationSchema
>

export const BruteForceStrategySchema = z.enum(['LINEAR', 'MULTIPLE'])

export type BruteForceStrategy = z.infer<typeof BruteForceStrategySchema>

export const CertificateRepresentationSchema = z.object({
  privateKey: z.string().exactOptional(),
  publicKey: z.string().exactOptional(),
  certificate: z.string().exactOptional(),
  kid: z.string().exactOptional(),
  jwks: z.string().exactOptional(),
})

export type CertificateRepresentation = z.infer<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = z.object({
  expiration: z.int32().exactOptional(),
  count: z.int32().exactOptional(),
  webOrigins: z.array(z.string()).exactOptional(),
})

export type ClientInitialAccessCreatePresentation = z.infer<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = z.object({
  id: z.string().exactOptional(),
  token: z.string().exactOptional(),
  timestamp: z.int32().exactOptional(),
  expiration: z.int32().exactOptional(),
  count: z.int32().exactOptional(),
  remainingCount: z.int32().exactOptional(),
})

export type ClientInitialAccessPresentation = z.infer<typeof ClientInitialAccessPresentationSchema>

export const CompositesSchema = z.object({
  realm: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  client: z.record(z.string(), z.array(z.string())).exactOptional(),
  application: z.record(z.string(), z.array(z.string())).meta({ deprecated: true }).exactOptional(),
})

export type Composites = z.infer<typeof CompositesSchema>

export const RoleRepresentationSchema = z.object({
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

export type RoleRepresentation = z.infer<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = z.object({
  id: z.string().exactOptional(),
  client: z.string().exactOptional(),
  mappings: z.array(RoleRepresentationSchema).exactOptional(),
})

export type ClientMappingsRepresentation = z.infer<typeof ClientMappingsRepresentationSchema>

export const RawJsonValueSchema = z.object({
  value: z.any().exactOptional(),
  empty: z.boolean().exactOptional(),
})

export type RawJsonValue = z.infer<typeof RawJsonValueSchema>

export const ClientPolicyConditionRepresentationSchema = z.object({
  condition: z.string().exactOptional(),
  configuration: RawJsonValueSchema.meta({
    description: 'Configuration settings as a JSON object',
  }).exactOptional(),
})

export type ClientPolicyConditionRepresentation = z.infer<
  typeof ClientPolicyConditionRepresentationSchema
>

export const ClientPolicyRepresentationSchema = z.object({
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  mode: z.string().exactOptional(),
  conditions: z.array(ClientPolicyConditionRepresentationSchema).exactOptional(),
  profiles: z.array(z.string()).exactOptional(),
})

export type ClientPolicyRepresentation = z.infer<typeof ClientPolicyRepresentationSchema>

export const ClientPoliciesRepresentationSchema = z.object({
  policies: z.array(ClientPolicyRepresentationSchema).exactOptional(),
  globalPolicies: z.array(ClientPolicyRepresentationSchema).exactOptional(),
})

export type ClientPoliciesRepresentation = z.infer<typeof ClientPoliciesRepresentationSchema>

export const ClientPolicyExecutorRepresentationSchema = z.object({
  executor: z.string().exactOptional(),
  configuration: RawJsonValueSchema.meta({
    description: 'Configuration settings as a JSON object',
  }).exactOptional(),
})

export type ClientPolicyExecutorRepresentation = z.infer<
  typeof ClientPolicyExecutorRepresentationSchema
>

export const ClientProfileRepresentationSchema = z.object({
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  executors: z.array(ClientPolicyExecutorRepresentationSchema).exactOptional(),
})

export type ClientProfileRepresentation = z.infer<typeof ClientProfileRepresentationSchema>

export const ClientProfilesRepresentationSchema = z.object({
  profiles: z.array(ClientProfileRepresentationSchema).exactOptional(),
  globalProfiles: z.array(ClientProfileRepresentationSchema).exactOptional(),
})

export type ClientProfilesRepresentation = z.infer<typeof ClientProfilesRepresentationSchema>

export const ClientRepresentationSchema = z.object({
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

export type ClientRepresentation = z.infer<typeof ClientRepresentationSchema>

export const ClientScopeRepresentationSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  protocol: z.string().exactOptional(),
  attributes: z.record(z.string(), z.string()).exactOptional(),
  protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
})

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

export type ClientTemplateRepresentation = z.infer<typeof ClientTemplateRepresentationSchema>

export const PropertyConfigSchema = z.object({
  applicable: z.boolean().exactOptional(),
  value: z.any().exactOptional(),
})

export type PropertyConfig = z.infer<typeof PropertyConfigSchema>

export const ClientTypeRepresentationSchema = z.object({
  name: z.string().exactOptional(),
  provider: z.string().exactOptional(),
  parent: z.string().exactOptional(),
  config: z.record(z.string(), PropertyConfigSchema).exactOptional(),
})

export type ClientTypeRepresentation = z.infer<typeof ClientTypeRepresentationSchema>

export const ClientTypesRepresentationSchema = z.object({
  'client-types': z.array(ClientTypeRepresentationSchema).exactOptional(),
  'global-client-types': z.array(ClientTypeRepresentationSchema).exactOptional(),
})

export type ClientTypesRepresentation = z.infer<typeof ClientTypesRepresentationSchema>

export const MultivaluedHashMapStringStringSchema = z.record(z.string(), z.array(z.string()))

export type MultivaluedHashMapStringString = z.infer<typeof MultivaluedHashMapStringStringSchema>

type ComponentExportRepresentationType = {
  id?: string
  name?: string
  providerId?: string
  subType?: string
  subComponents?: z.infer<typeof MultivaluedHashMapStringComponentExportRepresentationSchema>
  config?: z.infer<typeof MultivaluedHashMapStringStringSchema>
}

export const ComponentExportRepresentationSchema: z.ZodType<ComponentExportRepresentationType> =
  z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    subType: z.string().exactOptional(),
    subComponents: z
      .lazy(() => MultivaluedHashMapStringComponentExportRepresentationSchema)
      .exactOptional(),
    config: MultivaluedHashMapStringStringSchema.exactOptional(),
  })

export type ComponentExportRepresentation = z.infer<typeof ComponentExportRepresentationSchema>

type MultivaluedHashMapStringComponentExportRepresentationType = {
  [key: string]: z.infer<typeof ComponentExportRepresentationSchema>[]
}

export const MultivaluedHashMapStringComponentExportRepresentationSchema: z.ZodType<MultivaluedHashMapStringComponentExportRepresentationType> =
  z.record(z.string(), z.array(z.lazy(() => ComponentExportRepresentationSchema)))

export type MultivaluedHashMapStringComponentExportRepresentation = z.infer<
  typeof MultivaluedHashMapStringComponentExportRepresentationSchema
>

export const ComponentRepresentationSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  providerId: z.string().exactOptional(),
  providerType: z.string().exactOptional(),
  parentId: z.string().exactOptional(),
  subType: z.string().exactOptional(),
  config: MultivaluedHashMapStringStringSchema.exactOptional(),
})

export type ComponentRepresentation = z.infer<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = z.object({
  id: z.string().exactOptional(),
  helpText: z.string().exactOptional(),
  properties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
  clientProperties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
  metadata: z.record(z.string(), z.any()).exactOptional(),
})

export type ComponentTypeRepresentation = z.infer<typeof ComponentTypeRepresentationSchema>

export const CredentialRepresentationSchema = z.object({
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

export type CredentialRepresentation = z.infer<typeof CredentialRepresentationSchema>

export const DecisionEffectSchema = z.enum(['PERMIT', 'DENY'])

export type DecisionEffect = z.infer<typeof DecisionEffectSchema>

type ErrorRepresentationType = {
  field?: string
  errorMessage?: string
  params?: { [key: string]: unknown }[]
  errors?: ErrorRepresentationType[]
}

export const ErrorRepresentationSchema: z.ZodType<ErrorRepresentationType> = z.object({
  field: z.string().exactOptional(),
  errorMessage: z.string().exactOptional(),
  params: z.array(z.any()).exactOptional(),
  errors: z.array(z.lazy(() => ErrorRepresentationSchema)).exactOptional(),
})

export type ErrorRepresentation = z.infer<typeof ErrorRepresentationSchema>

type PolicyResultRepresentationType = {
  policy?: z.infer<typeof PolicyRepresentationSchema>
  status?: z.infer<typeof DecisionEffectSchema>
  associatedPolicies?: PolicyResultRepresentationType[]
  scopes?: string[]
  resourceType?: string
}

export const PolicyResultRepresentationSchema: z.ZodType<PolicyResultRepresentationType> = z.object(
  {
    policy: PolicyRepresentationSchema.exactOptional(),
    status: DecisionEffectSchema.exactOptional(),
    associatedPolicies: z.array(z.lazy(() => PolicyResultRepresentationSchema)).exactOptional(),
    scopes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    resourceType: z.string().exactOptional(),
  },
)

export type PolicyResultRepresentation = z.infer<typeof PolicyResultRepresentationSchema>

export const EvaluationResultRepresentationSchema = z.object({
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

export type EvaluationResultRepresentation = z.infer<typeof EvaluationResultRepresentationSchema>

export const EventRepresentationSchema = z.object({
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

export type EventRepresentation = z.infer<typeof EventRepresentationSchema>

export const FederatedIdentityRepresentationSchema = z.object({
  identityProvider: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userName: z.string().exactOptional(),
})

export type FederatedIdentityRepresentation = z.infer<typeof FederatedIdentityRepresentationSchema>

export const GlobalRequestResultSchema = z.object({
  successRequests: z.array(z.string()).exactOptional(),
  failedRequests: z.array(z.string()).exactOptional(),
})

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

export const GroupRepresentationSchema: z.ZodType<GroupRepresentationType> = z.object({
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

export type GroupRepresentation = z.infer<typeof GroupRepresentationSchema>

export const IDTokenSchema = z.object({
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

export type IDToken = z.infer<typeof IDTokenSchema>

export const IdentityProviderMapperRepresentationSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  identityProviderAlias: z.string().exactOptional(),
  identityProviderMapper: z.string().exactOptional(),
  config: z.record(z.string(), z.string()).exactOptional(),
})

export type IdentityProviderMapperRepresentation = z.infer<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderMapperTypeRepresentationSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  category: z.string().exactOptional(),
  helpText: z.string().exactOptional(),
  properties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
})

export type IdentityProviderMapperTypeRepresentation = z.infer<
  typeof IdentityProviderMapperTypeRepresentationSchema
>

export const OrganizationIdentityProviderLinkRepresentationSchema = z.object({
  organizationId: z.string().exactOptional(),
  autoMembership: z.boolean().exactOptional(),
  membershipType: z.string().exactOptional(),
})

export type OrganizationIdentityProviderLinkRepresentation = z.infer<
  typeof OrganizationIdentityProviderLinkRepresentationSchema
>

export const IdentityProviderRepresentationSchema = z.object({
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
  organizationLinks: z.array(OrganizationIdentityProviderLinkRepresentationSchema).exactOptional(),
  config: z.record(z.string(), z.string()).exactOptional(),
  types: z.array(z.string()).exactOptional(),
  updateProfileFirstLogin: z.boolean().meta({ deprecated: true }).exactOptional(),
  organizationId: z.string().meta({ deprecated: true, writeOnly: true }).exactOptional(),
})

export type IdentityProviderRepresentation = z.infer<typeof IdentityProviderRepresentationSchema>

export const IssuedVerifiableCredentialRepresentationSchema = z.object({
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

export type IssuedVerifiableCredentialRepresentation = z.infer<
  typeof IssuedVerifiableCredentialRepresentationSchema
>

export const KeyUseSchema = z.enum(['SIG', 'ENC', 'JWT_SVID'])

export type KeyUse = z.infer<typeof KeyUseSchema>

export const KeyMetadataRepresentationSchema = z.object({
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

export type KeyMetadataRepresentation = z.infer<typeof KeyMetadataRepresentationSchema>

export const KeyStoreConfigSchema = z.object({
  realmCertificate: z.boolean().exactOptional(),
  storePassword: z.string().exactOptional(),
  keyPassword: z.string().exactOptional(),
  keyAlias: z.string().exactOptional(),
  realmAlias: z.string().exactOptional(),
  format: z.string().exactOptional(),
  keySize: z.int32().exactOptional(),
  validity: z.int32().exactOptional(),
})

export type KeyStoreConfig = z.infer<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationSchema = z.object({
  active: z.record(z.string(), z.string()).exactOptional(),
  keys: z.array(KeyMetadataRepresentationSchema).exactOptional(),
})

export type KeysMetadataRepresentation = z.infer<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = z.object({
  enabled: z.boolean().exactOptional(),
  resource: z.string().exactOptional(),
  scopePermissions: z.record(z.string(), z.string()).exactOptional(),
})

export type ManagementPermissionReference = z.infer<typeof ManagementPermissionReferenceSchema>

export const MappingsRepresentationSchema = z.object({
  realmMappings: z.array(RoleRepresentationSchema).exactOptional(),
  clientMappings: z.record(z.string(), ClientMappingsRepresentationSchema).exactOptional(),
})

export type MappingsRepresentation = z.infer<typeof MappingsRepresentationSchema>

export const UserProfileAttributeMetadataSchema = z.object({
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

export type UserProfileAttributeMetadata = z.infer<typeof UserProfileAttributeMetadataSchema>

export const UserProfileAttributeGroupMetadataSchema = z.object({
  name: z.string().exactOptional(),
  displayHeader: z.string().exactOptional(),
  displayDescription: z.string().exactOptional(),
  annotations: z.record(z.string(), z.any()).exactOptional(),
})

export type UserProfileAttributeGroupMetadata = z.infer<
  typeof UserProfileAttributeGroupMetadataSchema
>

export const UserProfileMetadataSchema = z.object({
  attributes: z.array(UserProfileAttributeMetadataSchema).exactOptional(),
  groups: z.array(UserProfileAttributeGroupMetadataSchema).exactOptional(),
})

export type UserProfileMetadata = z.infer<typeof UserProfileMetadataSchema>

export const UserConsentRepresentationSchema = z.object({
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

export type UserConsentRepresentation = z.infer<typeof UserConsentRepresentationSchema>

export const UserVerifiableCredentialRepresentationSchema = z.object({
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

export type UserVerifiableCredentialRepresentation = z.infer<
  typeof UserVerifiableCredentialRepresentationSchema
>

export const SocialLinkRepresentationSchema = z.object({
  socialProvider: z.string().exactOptional(),
  socialUserId: z.string().exactOptional(),
  socialUsername: z.string().exactOptional(),
})

export type SocialLinkRepresentation = z.infer<typeof SocialLinkRepresentationSchema>

export const MembershipTypeSchema = z.enum(['UNMANAGED', 'MANAGED'])

export type MembershipType = z.infer<typeof MembershipTypeSchema>

export const MemberRepresentationSchema = z.object({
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

export type OAuthClientRepresentation = z.infer<typeof OAuthClientRepresentationSchema>

export const OrganizationDomainRepresentationSchema = z.object({
  name: z.string().exactOptional(),
  verified: z.boolean().exactOptional(),
  identityProviderAlias: z.string().exactOptional(),
  autoRedirect: z.boolean().exactOptional(),
})

export type OrganizationDomainRepresentation = z.infer<
  typeof OrganizationDomainRepresentationSchema
>

export const StatusSchema = z.enum(['PENDING', 'EXPIRED'])

export type Status = z.infer<typeof StatusSchema>

export const OrganizationInvitationRepresentationSchema = z.object({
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

export type OrganizationInvitationRepresentation = z.infer<
  typeof OrganizationInvitationRepresentationSchema
>

export const OrganizationRepresentationSchema = z.object({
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

export type OrganizationRepresentation = z.infer<typeof OrganizationRepresentationSchema>

export const PolicyEvaluationRequestSchema = z.object({
  context: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
  resources: z.array(ResourceRepresentationSchema).exactOptional(),
  resourceType: z.string().exactOptional(),
  clientId: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  roleIds: z.array(z.string()).exactOptional(),
  entitlements: z.boolean().exactOptional(),
})

export type PolicyEvaluationRequest = z.infer<typeof PolicyEvaluationRequestSchema>

export const PolicyEvaluationResponseSchema = z.object({
  results: z.array(EvaluationResultRepresentationSchema).exactOptional(),
  entitlements: z.boolean().exactOptional(),
  status: DecisionEffectSchema.exactOptional(),
  rpt: AccessTokenSchema.exactOptional(),
})

export type PolicyEvaluationResponse = z.infer<typeof PolicyEvaluationResponseSchema>

export const PolicyProviderRepresentationSchema = z.object({
  type: z.string().exactOptional(),
  name: z.string().exactOptional(),
  group: z.string().exactOptional(),
  description: z.string().exactOptional(),
  code: z.string().exactOptional(),
})

export type PolicyProviderRepresentation = z.infer<typeof PolicyProviderRepresentationSchema>

export const ProtocolMapperEvaluationRepresentationSchema = z.object({
  mapperId: z.string().exactOptional(),
  mapperName: z.string().exactOptional(),
  containerId: z.string().exactOptional(),
  containerName: z.string().exactOptional(),
  containerType: z.string().exactOptional(),
  protocolMapper: z.string().exactOptional(),
})

export type ProtocolMapperEvaluationRepresentation = z.infer<
  typeof ProtocolMapperEvaluationRepresentationSchema
>

export const PublishedRealmRepresentationSchema = z.object({
  realm: z.string().exactOptional(),
  public_key: z.string().exactOptional(),
  'token-service': z.string().exactOptional(),
  'account-service': z.string().exactOptional(),
  'tokens-not-before': z.int32().exactOptional(),
})

export type PublishedRealmRepresentation = z.infer<typeof PublishedRealmRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = z.object({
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

export type RealmEventsConfigRepresentation = z.infer<typeof RealmEventsConfigRepresentationSchema>

export const RolesRepresentationSchema = z.object({
  realm: z.array(RoleRepresentationSchema).exactOptional(),
  client: z.record(z.string(), z.array(RoleRepresentationSchema)).exactOptional(),
  application: z
    .record(z.string(), z.array(RoleRepresentationSchema))
    .meta({ deprecated: true })
    .exactOptional(),
})

export type RolesRepresentation = z.infer<typeof RolesRepresentationSchema>

export const UserRepresentationSchema = z.object({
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

export type UserRepresentation = z.infer<typeof UserRepresentationSchema>

export const ScopeMappingRepresentationSchema = z.object({
  self: z.string().exactOptional(),
  client: z.string().exactOptional(),
  clientTemplate: z.string().meta({ deprecated: true }).exactOptional(),
  clientScope: z.string().exactOptional(),
  roles: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type ScopeMappingRepresentation = z.infer<typeof ScopeMappingRepresentationSchema>

export const UserFederationProviderRepresentationSchema = z.object({
  id: z.string().exactOptional(),
  displayName: z.string().exactOptional(),
  providerName: z.string().exactOptional(),
  config: z.record(z.string(), z.string()).exactOptional(),
  priority: z.int32().exactOptional(),
  fullSyncPeriod: z.int32().exactOptional(),
  changedSyncPeriod: z.int32().exactOptional(),
  lastSync: z.int32().exactOptional(),
})

export type UserFederationProviderRepresentation = z.infer<
  typeof UserFederationProviderRepresentationSchema
>

export const UserFederationMapperRepresentationSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  federationProviderDisplayName: z.string().exactOptional(),
  federationMapperType: z.string().exactOptional(),
  config: z.record(z.string(), z.string()).exactOptional(),
})

export type UserFederationMapperRepresentation = z.infer<
  typeof UserFederationMapperRepresentationSchema
>

export const RequiredActionProviderRepresentationSchema = z.object({
  alias: z.string().exactOptional(),
  name: z.string().exactOptional(),
  providerId: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  defaultAction: z.boolean().exactOptional(),
  priority: z.int32().exactOptional(),
  config: z.record(z.string(), z.string()).exactOptional(),
})

export type RequiredActionProviderRepresentation = z.infer<
  typeof RequiredActionProviderRepresentationSchema
>

export const RealmRepresentationSchema = z.object({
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
  applications: z.array(ApplicationRepresentationSchema).meta({ deprecated: true }).exactOptional(),
  oauthClients: z.array(OAuthClientRepresentationSchema).meta({ deprecated: true }).exactOptional(),
  clientTemplates: z
    .array(ClientTemplateRepresentationSchema)
    .meta({ deprecated: true })
    .exactOptional(),
  scimApiEnabled: z.boolean().exactOptional(),
})

export type RealmRepresentation = z.infer<typeof RealmRepresentationSchema>

export const RequiredActionConfigInfoRepresentationSchema = z.object({
  properties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
})

export type RequiredActionConfigInfoRepresentation = z.infer<
  typeof RequiredActionConfigInfoRepresentationSchema
>

export const RequiredActionConfigRepresentationSchema = z.object({
  config: z.record(z.string(), z.string()).exactOptional(),
})

export type RequiredActionConfigRepresentation = z.infer<
  typeof RequiredActionConfigRepresentationSchema
>

export const SamlExampleResponseSchema = z.object({ samlResponse: z.string().exactOptional() })

export type SamlExampleResponse = z.infer<typeof SamlExampleResponseSchema>

export const StepExecutionStatusSchema = z.enum(['COMPLETED', 'PENDING'])

export type StepExecutionStatus = z.infer<typeof StepExecutionStatusSchema>

export const UPAttributeRequiredSchema = z.object({
  roles: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  scopes: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type UPAttributeRequired = z.infer<typeof UPAttributeRequiredSchema>

export const UPAttributePermissionsSchema = z.object({
  view: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  edit: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type UPAttributePermissions = z.infer<typeof UPAttributePermissionsSchema>

export const UPAttributeSelectorSchema = z.object({
  scopes: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type UPAttributeSelector = z.infer<typeof UPAttributeSelectorSchema>

export const UPAttributeSchema = z.object({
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

export type UPAttribute = z.infer<typeof UPAttributeSchema>

export const UPGroupSchema = z.object({
  name: z.string().exactOptional(),
  displayHeader: z.string().exactOptional(),
  displayDescription: z.string().exactOptional(),
  annotations: z.record(z.string(), z.any()).exactOptional(),
})

export type UPGroup = z.infer<typeof UPGroupSchema>

export const UnmanagedAttributePolicySchema = z.enum(['ENABLED', 'ADMIN_VIEW', 'ADMIN_EDIT'])

export type UnmanagedAttributePolicy = z.infer<typeof UnmanagedAttributePolicySchema>

export const UPConfigSchema = z.object({
  attributes: z.array(UPAttributeSchema).exactOptional(),
  groups: z.array(UPGroupSchema).exactOptional(),
  unmanagedAttributePolicy: UnmanagedAttributePolicySchema.exactOptional(),
})

export type UPConfig = z.infer<typeof UPConfigSchema>

export const UserSessionRepresentationSchema = z.object({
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

export type UserSessionRepresentation = z.infer<typeof UserSessionRepresentationSchema>

export const VerifiableCredentialOfferActionConfigSchema = z.object({
  credentialConfigurationId: z.string().exactOptional(),
  clientId: z.string().exactOptional(),
  preAuthorized: z.boolean().exactOptional(),
})

export type VerifiableCredentialOfferActionConfig = z.infer<
  typeof VerifiableCredentialOfferActionConfigSchema
>

export const WorkflowConcurrencyRepresentationSchema = z.object({
  'cancel-in-progress': z.string().exactOptional(),
  'restart-in-progress': z.string().exactOptional(),
})

export type WorkflowConcurrencyRepresentation = z.infer<
  typeof WorkflowConcurrencyRepresentationSchema
>

export const WorkflowScheduleRepresentationSchema = z.object({
  after: z.string().exactOptional(),
  'batch-size': z.int32().exactOptional(),
})

export type WorkflowScheduleRepresentation = z.infer<typeof WorkflowScheduleRepresentationSchema>

export const WorkflowStepRepresentationSchema = z.object({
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

export type WorkflowStepRepresentation = z.infer<typeof WorkflowStepRepresentationSchema>

export const WorkflowStateRepresentationSchema = z.object({
  errors: z.array(z.string()).exactOptional(),
})

export type WorkflowStateRepresentation = z.infer<typeof WorkflowStateRepresentationSchema>

export const WorkflowRepresentationSchema = z.object({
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

export type WorkflowRepresentation = z.infer<typeof WorkflowRepresentationSchema>

export const getAdminRealmsHandler = defineHandler({
  query: z.object({ briefRepresentation: z.stringbool().default(false).exactOptional() }),
  response: z.array(RealmRepresentationSchema),
})

export const postAdminRealmsHandler = defineHandler({ json: z.file() })

export const getAdminRealmsRealmHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: RealmRepresentationSchema,
})

export const putAdminRealmsRealmHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: RealmRepresentationSchema,
})

export const deleteAdminRealmsRealmHandler = defineHandler({
  param: z.object({ realm: z.string() }),
})

export const getAdminRealmsRealmAdminEventsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    authClient: z.string().exactOptional(),
    authIpAddress: z.string().exactOptional(),
    authRealm: z.string().exactOptional(),
    authUser: z.string().exactOptional(),
    dateFrom: z.string().exactOptional(),
    dateTo: z.string().exactOptional(),
    direction: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    operationTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    resourcePath: z.string().exactOptional(),
    resourceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(AdminEventRepresentationSchema),
})

export const deleteAdminRealmsRealmAdminEventsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
})

export const deleteAdminRealmsRealmAttackDetectionBruteForceUsersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
})

export const getAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: z.object({ realm: z.string(), userId: z.string() }),
  response: z.record(z.string(), z.any()),
})

export const deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: z.object({ realm: z.string(), userId: z.string() }),
})

export const getAdminRealmsRealmAuthenticationAuthenticatorProvidersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.record(z.string(), z.any())),
})

export const getAdminRealmsRealmAuthenticationClientAuthenticatorProvidersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.record(z.string(), z.any())),
})

export const postAdminRealmsRealmAuthenticationConfigHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: AuthenticatorConfigRepresentationSchema,
})

export const getAdminRealmsRealmAuthenticationConfigDescriptionProviderIdHandler = defineHandler({
  param: z.object({ realm: z.string(), providerId: z.string() }),
  response: AuthenticatorConfigInfoRepresentationSchema,
})

export const getAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: AuthenticatorConfigRepresentationSchema,
})

export const putAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: AuthenticatorConfigRepresentationSchema,
})

export const deleteAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const postAdminRealmsRealmAuthenticationExecutionsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: AuthenticationExecutionRepresentationSchema,
})

export const getAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ realm: z.string(), executionId: z.string() }),
  response: AuthenticationExecutionRepresentationSchema,
})

export const deleteAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ realm: z.string(), executionId: z.string() }),
})

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigHandler = defineHandler({
  param: z.object({ realm: z.string(), executionId: z.string() }),
  json: AuthenticatorConfigRepresentationSchema,
})

export const getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigIdHandler = defineHandler({
  param: z.object({ realm: z.string(), executionId: z.string(), id: z.string() }),
  response: AuthenticatorConfigRepresentationSchema,
})

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler =
  defineHandler({ param: z.object({ realm: z.string(), executionId: z.string() }) })

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler =
  defineHandler({ param: z.object({ realm: z.string(), executionId: z.string() }) })

export const getAdminRealmsRealmAuthenticationFlowsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(AuthenticationFlowRepresentationSchema),
})

export const postAdminRealmsRealmAuthenticationFlowsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: AuthenticationFlowRepresentationSchema,
})

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyHandler = defineHandler({
  param: z.object({ realm: z.string(), flowAlias: z.string() }),
  json: z.record(z.string(), z.string()),
})

export const getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: z.object({ realm: z.string(), flowAlias: z.string() }),
  response: z.array(AuthenticationExecutionInfoRepresentationSchema),
})

export const putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: z.object({ realm: z.string(), flowAlias: z.string() }),
  json: AuthenticationExecutionInfoRepresentationSchema,
})

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler =
  defineHandler({
    param: z.object({ realm: z.string(), flowAlias: z.string() }),
    json: z.record(z.string(), z.any()),
  })

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler = defineHandler({
  param: z.object({ realm: z.string(), flowAlias: z.string() }),
  json: z.record(z.string(), z.any()),
})

export const getAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: AuthenticationFlowRepresentationSchema,
})

export const putAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: AuthenticationFlowRepresentationSchema,
})

export const deleteAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const getAdminRealmsRealmAuthenticationFormActionProvidersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.record(z.string(), z.any())),
})

export const getAdminRealmsRealmAuthenticationFormProvidersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.record(z.string(), z.any())),
})

export const getAdminRealmsRealmAuthenticationPerClientConfigDescriptionHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.record(z.string(), z.array(ConfigPropertyRepresentationSchema)),
})

export const postAdminRealmsRealmAuthenticationRegisterRequiredActionHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: z.record(z.string(), z.string()),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(RequiredActionProviderRepresentationSchema),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  response: RequiredActionProviderRepresentationSchema,
})

export const putAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  json: RequiredActionProviderRepresentationSchema,
})

export const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  response: RequiredActionConfigRepresentationSchema,
})

export const putAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  json: RequiredActionConfigRepresentationSchema,
})

export const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescriptionHandler =
  defineHandler({
    param: z.object({ realm: z.string(), alias: z.string() }),
    response: RequiredActionConfigInfoRepresentationSchema,
  })

export const postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriorityHandler =
  defineHandler({ param: z.object({ realm: z.string(), alias: z.string() }) })

export const postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriorityHandler =
  defineHandler({ param: z.object({ realm: z.string(), alias: z.string() }) })

export const getAdminRealmsRealmAuthenticationUnregisteredRequiredActionsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.record(z.string(), z.string())),
})

export const postAdminRealmsRealmClientDescriptionConverterHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: z.string(),
  response: ClientRepresentationSchema,
})

export const getAdminRealmsRealmClientPoliciesPoliciesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({ 'include-global-policies': z.stringbool().exactOptional() }),
  response: ClientPoliciesRepresentationSchema,
})

export const putAdminRealmsRealmClientPoliciesPoliciesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ClientPoliciesRepresentationSchema,
})

export const getAdminRealmsRealmClientPoliciesProfilesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({ 'include-global-profiles': z.stringbool().exactOptional() }),
  response: ClientProfilesRepresentationSchema,
})

export const putAdminRealmsRealmClientPoliciesProfilesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ClientProfilesRepresentationSchema,
})

export const getAdminRealmsRealmClientRegistrationPolicyProvidersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(ComponentTypeRepresentationSchema),
})

export const getAdminRealmsRealmClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(ClientScopeRepresentationSchema),
})

export const postAdminRealmsRealmClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ClientScopeRepresentationSchema,
})

export const getAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
  response: ClientScopeRepresentationSchema,
})

export const putAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
  json: ClientScopeRepresentationSchema,
})

export const deleteAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
})

export const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModelsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    json: z.array(ProtocolMapperRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    response: z.array(ProtocolMapperRepresentationSchema),
  })

export const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    json: ProtocolMapperRepresentationSchema,
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
    response: ProtocolMapperRepresentationSchema,
  })

export const putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
    json: ProtocolMapperRepresentationSchema,
  })

export const deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), protocol: z.string() }),
    response: z.array(ProtocolMapperRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    json: z.array(RoleRepresentationSchema),
  })

export const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    json: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler = defineHandler(
  {
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    json: z.array(RoleRepresentationSchema),
  },
)

export const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    json: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailableHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmCompositeHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientSessionStatsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.record(z.string(), z.string())),
})

export const getAdminRealmsRealmClientTemplatesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(ClientScopeRepresentationSchema),
})

export const postAdminRealmsRealmClientTemplatesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ClientScopeRepresentationSchema,
})

export const getAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
  response: ClientScopeRepresentationSchema,
})

export const putAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
  json: ClientScopeRepresentationSchema,
})

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
})

export const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModelsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    json: z.array(ProtocolMapperRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    response: z.array(ProtocolMapperRepresentationSchema),
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    json: ProtocolMapperRepresentationSchema,
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
    response: ProtocolMapperRepresentationSchema,
  })

export const putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
    json: ProtocolMapperRepresentationSchema,
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), protocol: z.string() }),
    response: z.array(ProtocolMapperRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    json: z.array(RoleRepresentationSchema),
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    json: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    json: z.array(RoleRepresentationSchema),
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    json: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailableHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmCompositeHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-scope-id': z.string() }),
    query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientTypesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: ClientTypesRepresentationSchema,
})

export const putAdminRealmsRealmClientTypesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ClientTypesRepresentationSchema,
})

export const getAdminRealmsRealmClientsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    clientId: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    search: z.stringbool().default(false).exactOptional(),
    viewableOnly: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(ClientRepresentationSchema),
})

export const postAdminRealmsRealmClientsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ClientRepresentationSchema,
})

export const getAdminRealmsRealmClientsInitialAccessHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(ClientInitialAccessPresentationSchema),
})

export const postAdminRealmsRealmClientsInitialAccessHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ClientInitialAccessCreatePresentationSchema,
  response: ClientInitialAccessCreatePresentationSchema,
})

export const deleteAdminRealmsRealmClientsInitialAccessIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const getAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: ClientRepresentationSchema,
})

export const putAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: ClientRepresentationSchema,
})

export const deleteAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: ResourceServerRepresentationSchema,
})

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: ResourceServerRepresentationSchema,
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerImportHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: ResourceServerRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({
      fields: z.string().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      permission: z.stringbool().exactOptional(),
      policyId: z.string().exactOptional(),
      resource: z.string().exactOptional(),
      resourceType: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      type: z.string().exactOptional(),
    }),
    response: z.array(AbstractPolicyRepresentationSchema),
  })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    json: z.string(),
  })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluateHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    json: PolicyEvaluationRequestSchema,
    response: PolicyEvaluationResponseSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProvidersHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    response: z.array(PolicyProviderRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearchHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({ fields: z.string().exactOptional(), name: z.string().exactOptional() }),
    response: AbstractPolicyRepresentationSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    name: z.string().exactOptional(),
    owner: z.string().exactOptional(),
    permission: z.stringbool().exactOptional(),
    policyId: z.string().exactOptional(),
    resource: z.string().exactOptional(),
    resourceType: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: z.array(AbstractPolicyRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: z.string(),
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluateHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    json: PolicyEvaluationRequestSchema,
    response: PolicyEvaluationResponseSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProvidersHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    response: z.array(PolicyProviderRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearchHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({ fields: z.string().exactOptional(), name: z.string().exactOptional() }),
    response: AbstractPolicyRepresentationSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler = defineHandler(
  {
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({
      _id: z.string().exactOptional(),
      deep: z.stringbool().exactOptional(),
      exactName: z.stringbool().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      matchingUri: z.stringbool().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      type: z.string().exactOptional(),
      uri: z.string().exactOptional(),
    }),
    response: z.array(ResourceRepresentationSchema),
  },
)

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({
      _id: z.string().exactOptional(),
      deep: z.stringbool().exactOptional(),
      exactName: z.stringbool().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      matchingUri: z.stringbool().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      type: z.string().exactOptional(),
      uri: z.string().exactOptional(),
    }),
    json: ResourceRepresentationSchema,
    response: ResourceRepresentationSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearchHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({
      _id: z.string().exactOptional(),
      deep: z.stringbool().exactOptional(),
      exactName: z.stringbool().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      matchingUri: z.stringbool().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      type: z.string().exactOptional(),
      uri: z.string().exactOptional(),
    }),
    response: ResourceRepresentationSchema,
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    query: z.object({
      _id: z.string().exactOptional(),
      deep: z.stringbool().exactOptional(),
      exactName: z.stringbool().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      matchingUri: z.stringbool().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      type: z.string().exactOptional(),
      uri: z.string().exactOptional(),
    }),
    response: ResourceRepresentationSchema,
  })

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    query: z.object({
      _id: z.string().exactOptional(),
      deep: z.stringbool().exactOptional(),
      exactName: z.stringbool().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      matchingUri: z.stringbool().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      type: z.string().exactOptional(),
      uri: z.string().exactOptional(),
    }),
    json: ResourceRepresentationSchema,
  })

export const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    query: z.object({
      _id: z.string().exactOptional(),
      deep: z.stringbool().exactOptional(),
      exactName: z.stringbool().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      matchingUri: z.stringbool().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      type: z.string().exactOptional(),
      uri: z.string().exactOptional(),
    }),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributesHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    query: z.object({
      _id: z.string().exactOptional(),
      deep: z.stringbool().exactOptional(),
      exactName: z.stringbool().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      matchingUri: z.stringbool().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      type: z.string().exactOptional(),
      uri: z.string().exactOptional(),
    }),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissionsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    query: z.object({
      _id: z.string().exactOptional(),
      deep: z.stringbool().exactOptional(),
      exactName: z.stringbool().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      matchingUri: z.stringbool().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      type: z.string().exactOptional(),
      uri: z.string().exactOptional(),
    }),
    response: z.array(PolicyRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopesHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    query: z.object({
      _id: z.string().exactOptional(),
      deep: z.stringbool().exactOptional(),
      exactName: z.stringbool().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      matchingUri: z.stringbool().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      type: z.string().exactOptional(),
      uri: z.string().exactOptional(),
    }),
    response: z.array(ScopeRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  query: z.object({
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    scopeId: z.string().exactOptional(),
  }),
  response: z.array(ScopeRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: ScopeRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearchHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({ name: z.string().exactOptional() }),
    response: z.array(ScopeRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }),
    response: ScopeRepresentationSchema,
  })

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }),
    json: ScopeRepresentationSchema,
  })

export const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissionsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }),
    response: z.array(PolicyRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResourcesHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }),
    response: z.array(ResourceRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettingsHandler = defineHandler(
  {
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    response: ResourceServerRepresentationSchema,
  },
)

export const getAdminRealmsRealmClientsClientUuidCertificatesAttrHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
  response: CertificateRepresentationSchema,
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrDownloadHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
  json: KeyStoreConfigSchema,
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
  response: CertificateRepresentationSchema,
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownloadHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
    json: KeyStoreConfigSchema,
  })

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
  response: CertificateRepresentationSchema,
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificateHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
    response: CertificateRepresentationSchema,
  })

export const getAdminRealmsRealmClientsClientUuidClientSecretHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: CredentialRepresentationSchema,
})

export const postAdminRealmsRealmClientsClientUuidClientSecretHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: CredentialRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: CredentialRepresentationSchema,
})

export const deleteAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
})

export const getAdminRealmsRealmClientsClientUuidDefaultClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: z.array(ClientScopeRepresentationSchema),
})

export const putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }),
  })

export const deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessTokenHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({
      audience: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      userId: z.string().exactOptional(),
    }),
    response: AccessTokenSchema,
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdTokenHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({
      audience: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      userId: z.string().exactOptional(),
    }),
    response: IDTokenSchema,
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponseHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({
      audience: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      userId: z.string().exactOptional(),
    }),
    response: SamlExampleResponseSchema,
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfoHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({ scope: z.string().exactOptional(), userId: z.string().exactOptional() }),
    response: z.object({}),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappersHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({ scope: z.string().exactOptional() }),
    response: z.array(ProtocolMapperEvaluationRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), roleContainerId: z.string() }),
    query: z.object({ scope: z.string().exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), roleContainerId: z.string() }),
    query: z.object({ scope: z.string().exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), providerId: z.string() }),
  })

export const getAdminRealmsRealmClientsClientUuidManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putAdminRealmsRealmClientsClientUuidManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const postAdminRealmsRealmClientsClientUuidNodesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: z.record(z.string(), z.string()),
})

export const deleteAdminRealmsRealmClientsClientUuidNodesNodeHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), node: z.string() }),
})

export const getAdminRealmsRealmClientsClientUuidOfflineSessionCountHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: z.record(
    z.string(),
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
})

export const getAdminRealmsRealmClientsClientUuidOfflineSessionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  query: z.object({
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(UserSessionRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidOptionalClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: z.array(ClientScopeRepresentationSchema),
})

export const putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }),
  })

export const deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }),
  })

export const postAdminRealmsRealmClientsClientUuidProtocolMappersAddModelsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: z.array(ProtocolMapperRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: z.array(ProtocolMapperRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), id: z.string() }),
  response: ProtocolMapperRepresentationSchema,
})

export const putAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), id: z.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), id: z.string() }),
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), protocol: z.string() }),
    response: z.array(ProtocolMapperRepresentationSchema),
  })

export const postAdminRealmsRealmClientsClientUuidPushRevocationHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: GlobalRequestResultSchema,
})

export const postAdminRealmsRealmClientsClientUuidRegistrationAccessTokenHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: ClientRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidRolesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().default(true).exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidRolesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: RoleRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
  response: RoleRepresentationSchema,
})

export const putAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
  json: RoleRepresentationSchema,
})

export const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuidHandler =
  defineHandler({
    param: z.object({
      realm: z.string(),
      'client-uuid': z.string(),
      'role-name': z.string(),
      targetClientUuid: z.string(),
    }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealmHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameGroupsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().default(true).exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(GroupRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    response: ManagementPermissionReferenceSchema,
  })

export const putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    json: ManagementPermissionReferenceSchema,
    response: ManagementPermissionReferenceSchema,
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameUsersHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(UserRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler = defineHandler(
  {
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }),
    json: z.array(RoleRepresentationSchema),
  },
)

export const deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }),
    json: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }),
    query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailableHandler = defineHandler(
  {
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    response: z.array(RoleRepresentationSchema),
  },
)

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmCompositeHandler = defineHandler(
  {
    param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
    query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  },
)

export const getAdminRealmsRealmClientsClientUuidServiceAccountUserHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: UserRepresentationSchema,
})

export const getAdminRealmsRealmClientsClientUuidSessionCountHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: z.record(
    z.string(),
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
})

export const getAdminRealmsRealmClientsClientUuidTestNodesAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  response: GlobalRequestResultSchema,
})

export const getAdminRealmsRealmClientsClientUuidUserSessionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'client-uuid': z.string() }),
  query: z.object({
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(UserSessionRepresentationSchema),
})

export const getAdminRealmsRealmComponentsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    name: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    providerId: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: z.array(ComponentRepresentationSchema),
})

export const postAdminRealmsRealmComponentsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ComponentRepresentationSchema,
})

export const getAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: ComponentRepresentationSchema,
})

export const putAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: ComponentRepresentationSchema,
})

export const deleteAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const getAdminRealmsRealmComponentsIdSubComponentTypesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  query: z.object({ type: z.string().exactOptional() }),
  response: z.array(ComponentTypeRepresentationSchema),
})

export const getAdminRealmsRealmCredentialRegistratorsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.string()),
})

export const getAdminRealmsRealmDefaultDefaultClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(ClientScopeRepresentationSchema),
})

export const putAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), clientScopeId: z.string() }),
})

export const deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), clientScopeId: z.string() }),
})

export const getAdminRealmsRealmDefaultGroupsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(GroupRepresentationSchema),
})

export const putAdminRealmsRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), groupId: z.string() }),
})

export const deleteAdminRealmsRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), groupId: z.string() }),
})

export const getAdminRealmsRealmDefaultOptionalClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(ClientScopeRepresentationSchema),
})

export const putAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), clientScopeId: z.string() }),
})

export const deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), clientScopeId: z.string() }),
})

export const getAdminRealmsRealmEventsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    client: z.string().exactOptional(),
    dateFrom: z.string().exactOptional(),
    dateTo: z.string().exactOptional(),
    direction: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    ipAddress: z.string().exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    user: z.string().exactOptional(),
  }),
  response: z.array(EventRepresentationSchema),
})

export const deleteAdminRealmsRealmEventsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
})

export const getAdminRealmsRealmEventsConfigHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: RealmEventsConfigRepresentationSchema,
})

export const putAdminRealmsRealmEventsConfigHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: RealmEventsConfigRepresentationSchema,
})

export const getAdminRealmsRealmGroupByPathPathHandler = defineHandler({
  param: z.object({ realm: z.string(), path: z.string().regex(/.*/) }),
  response: GroupRepresentationSchema,
})

export const getAdminRealmsRealmGroupsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().default(true).exactOptional(),
    exact: z.stringbool().default(false).exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    populateHierarchy: z.stringbool().default(true).exactOptional(),
    q: z.string().exactOptional(),
    search: z.string().exactOptional(),
    subGroupsCount: z.stringbool().default(true).exactOptional(),
  }),
  response: z.array(GroupRepresentationSchema),
})

export const postAdminRealmsRealmGroupsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: GroupRepresentationSchema,
})

export const getAdminRealmsRealmGroupsCountHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    search: z.string().exactOptional(),
    top: z.stringbool().default(false).exactOptional(),
  }),
  response: z.record(
    z.string(),
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
})

export const getAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  response: GroupRepresentationSchema,
})

export const putAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  json: GroupRepresentationSchema,
})

export const deleteAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
})

export const getAdminRealmsRealmGroupsGroupIdChildrenHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().default(false).exactOptional(),
    exact: z.stringbool().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    search: z.string().exactOptional(),
    subGroupsCount: z.stringbool().default(true).exactOptional(),
  }),
  response: z.array(GroupRepresentationSchema),
})

export const postAdminRealmsRealmGroupsGroupIdChildrenHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  json: GroupRepresentationSchema,
})

export const getAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getAdminRealmsRealmGroupsGroupIdMembersHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(UserRepresentationSchema),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }),
    query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: z.object({ realm: z.string(), 'group-id': z.string() }),
  query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmIdentityProviderImportConfigHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: z.record(z.string(), z.any()),
  response: z.record(z.string(), z.string()),
})

export const getAdminRealmsRealmIdentityProviderInstancesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().exactOptional(),
    capability: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    realmOnly: z.stringbool().exactOptional(),
    search: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: z.array(IdentityProviderRepresentationSchema),
})

export const postAdminRealmsRealmIdentityProviderInstancesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: IdentityProviderRepresentationSchema,
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  response: IdentityProviderRepresentationSchema,
})

export const putAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  json: IdentityProviderRepresentationSchema,
})

export const deleteAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasExportHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  query: z.object({ format: z.string().exactOptional() }),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), alias: z.string() }),
    response: ManagementPermissionReferenceSchema,
  })

export const putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), alias: z.string() }),
    json: ManagementPermissionReferenceSchema,
    response: ManagementPermissionReferenceSchema,
  })

export const getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypesHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  response: z.array(IdentityProviderMapperRepresentationSchema),
})

export const postAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  json: IdentityProviderMapperRepresentationSchema,
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string(), id: z.string() }),
  response: IdentityProviderMapperRepresentationSchema,
})

export const putAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string(), id: z.string() }),
  json: IdentityProviderMapperRepresentationSchema,
})

export const deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string(), id: z.string() }),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeysHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  response: z.boolean(),
})

export const getAdminRealmsRealmIdentityProviderProvidersProviderIdHandler = defineHandler({
  param: z.object({ realm: z.string(), provider_id: z.string() }),
  response: z.object({}),
})

export const postAdminRealmsRealmIdentityProviderUploadCertificateHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: CertificateRepresentationSchema,
})

export const getAdminRealmsRealmKeysHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: KeysMetadataRepresentationSchema,
})

export const getAdminRealmsRealmLocalizationHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.string()),
})

export const getAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: z.object({ realm: z.string(), locale: z.string() }),
  query: z.object({ useRealmDefaultLocaleFallback: z.stringbool().exactOptional() }),
  response: z.record(z.string(), z.string()),
})

export const postAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: z.object({ realm: z.string(), locale: z.string() }),
  json: z.record(z.string(), z.string()),
})

export const deleteAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: z.object({ realm: z.string(), locale: z.string() }),
})

export const getAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: z.object({ realm: z.string(), key: z.string(), locale: z.string() }),
})

export const putAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: z.object({ realm: z.string(), key: z.string(), locale: z.string() }),
})

export const deleteAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: z.object({ realm: z.string(), key: z.string(), locale: z.string() }),
})

export const postAdminRealmsRealmLogoutAllHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: GlobalRequestResultSchema,
})

export const getAdminRealmsRealmOrganizationsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().default(true).exactOptional(),
    exact: z.stringbool().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    identityProvider: z.string().exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    q: z.string().exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.array(OrganizationRepresentationSchema),
})

export const postAdminRealmsRealmOrganizationsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: OrganizationRepresentationSchema,
})

export const getAdminRealmsRealmOrganizationsCountHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    exact: z.stringbool().exactOptional(),
    identityProvider: z.string().exactOptional(),
    q: z.string().exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export const getAdminRealmsRealmOrganizationsMembersMemberIdOrganizationsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'member-id': z.string() }),
  query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
  response: z.array(OrganizationRepresentationSchema),
})

export const getAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
  response: OrganizationRepresentationSchema,
})

export const putAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
  json: OrganizationRepresentationSchema,
})

export const deleteAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().default(true).exactOptional(),
    exact: z.stringbool().default(false).exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    populateHierarchy: z.stringbool().default(false).exactOptional(),
    q: z.string().exactOptional(),
    search: z.string().exactOptional(),
    subGroupsCount: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(GroupRepresentationSchema),
})

export const postAdminRealmsRealmOrganizationsOrgIdGroupsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
  json: GroupRepresentationSchema,
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPathHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), path: z.string().regex(/.*/) }),
  query: z.object({
    briefRepresentation: z.stringbool().default(true).exactOptional(),
    subGroupsCount: z.stringbool().default(false).exactOptional(),
  }),
  response: GroupRepresentationSchema,
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
  query: z.object({ subGroupsCount: z.stringbool().default(false).exactOptional() }),
  response: GroupRepresentationSchema,
})

export const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
  json: GroupRepresentationSchema,
})

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
  query: z.object({
    exact: z.stringbool().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    search: z.string().exactOptional(),
    subGroupsCount: z.stringbool().exactOptional(),
  }),
  response: z.array(GroupRepresentationSchema),
})

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
  json: GroupRepresentationSchema,
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(MemberRepresentationSchema),
})

export const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler = defineHandler(
  {
    param: z.object({
      realm: z.string(),
      'org-id': z.string(),
      'group-id': z.string(),
      userId: z.string(),
    }),
  },
)

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler =
  defineHandler({
    param: z.object({
      realm: z.string(),
      'org-id': z.string(),
      'group-id': z.string(),
      userId: z.string(),
    }),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: z.object({
      realm: z.string(),
      'org-id': z.string(),
      'group-id': z.string(),
      'client-id': z.string(),
    }),
    response: z.array(RoleRepresentationSchema),
  })

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: z.object({
      realm: z.string(),
      'org-id': z.string(),
      'group-id': z.string(),
      'client-id': z.string(),
    }),
    json: z.array(RoleRepresentationSchema),
  })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: z.object({
      realm: z.string(),
      'org-id': z.string(),
      'group-id': z.string(),
      'client-id': z.string(),
    }),
    json: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: z.object({
      realm: z.string(),
      'org-id': z.string(),
      'group-id': z.string(),
      'client-id': z.string(),
    }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: z.object({
      realm: z.string(),
      'org-id': z.string(),
      'group-id': z.string(),
      'client-id': z.string(),
    }),
    query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    json: z.array(RoleRepresentationSchema),
  })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    json: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailableHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmCompositeHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
  response: z.array(IdentityProviderRepresentationSchema),
})

export const postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
  json: z.string(),
})

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), alias: z.string() }),
  response: IdentityProviderRepresentationSchema,
})

export const putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), alias: z.string() }),
  json: OrganizationIdentityProviderLinkRepresentationSchema,
})

export const deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), alias: z.string() }),
})

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroupsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'org-id': z.string(), alias: z.string() }),
    query: z.object({
      briefRepresentation: z.stringbool().default(true).exactOptional(),
      exact: z.stringbool().default(false).exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      search: z.string().exactOptional(),
      subGroupsCount: z.stringbool().default(false).exactOptional(),
    }),
    response: z.array(GroupRepresentationSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdInvitationsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
  query: z.object({
    email: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    status: z.string().exactOptional(),
  }),
  response: z.array(OrganizationInvitationRepresentationSchema),
})

export const getAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), id: z.string() }),
  response: OrganizationInvitationRepresentationSchema,
})

export const deleteAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), id: z.string() }),
})

export const postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResendHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), id: z.string() }),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().default(true).exactOptional(),
    exact: z.stringbool().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    membershipType: z.string().exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.array(MemberRepresentationSchema),
})

export const postAdminRealmsRealmOrganizationsOrgIdMembersHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
  json: z.string(),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersCountHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
  response: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export const postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserHandler = defineHandler(
  {
    param: z.object({ realm: z.string(), 'org-id': z.string() }),
    form: z.object({ id: z.string().exactOptional() }),
  },
)

export const postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string() }),
  query: z.object({ client_id: z.string().exactOptional() }),
  form: z.object({
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
  }),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }),
  response: MemberRepresentationSchema,
})

export const deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroupsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().default(true).exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.array(GroupRepresentationSchema),
})

export const putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipTypeHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }),
    json: MembershipTypeSchema,
  })

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizationsHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }),
    query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    response: z.array(OrganizationRepresentationSchema),
  })

export const postAdminRealmsRealmPartialExportHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    exportClients: z.stringbool().exactOptional(),
    exportGroupsAndRoles: z.stringbool().exactOptional(),
  }),
  response: RealmRepresentationSchema,
})

export const postAdminRealmsRealmPartialImportHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: z.file(),
  response: z.object({}),
})

export const postAdminRealmsRealmPushRevocationHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: GlobalRequestResultSchema,
})

export const getAdminRealmsRealmRolesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().default(true).exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmRolesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: RoleRepresentationSchema,
})

export const getAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  response: RoleRepresentationSchema,
})

export const putAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  json: RoleRepresentationSchema,
})

export const deleteAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  query: z.object({
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuidHandler = defineHandler({
  param: z.object({ realm: z.string(), clientUuid: z.string(), 'role-id': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  response: RoleRepresentationSchema,
})

export const putAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  json: RoleRepresentationSchema,
})

export const deleteAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
})

export const getAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuidHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'role-name': z.string(), targetClientUuid: z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmRolesRoleNameCompositesRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmRolesRoleNameGroupsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().default(true).exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(GroupRepresentationSchema),
})

export const getAdminRealmsRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putAdminRealmsRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getAdminRealmsRealmRolesRoleNameUsersHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(UserRepresentationSchema),
})

export const deleteAdminRealmsRealmSessionsSessionHandler = defineHandler({
  param: z.object({ realm: z.string(), session: z.string() }),
  query: z.object({ isOffline: z.stringbool().default(false).exactOptional() }),
})

export const postAdminRealmsRealmTestSMTPConnectionHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  form: z.object({ config: z.string().exactOptional() }),
  json: z.record(z.string(), z.string()),
})

export const getAdminRealmsRealmUsersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
    email: z.string().exactOptional(),
    emailVerified: z.stringbool().exactOptional(),
    enabled: z.stringbool().exactOptional(),
    exact: z.stringbool().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    firstName: z.string().exactOptional(),
    idpAlias: z.string().exactOptional(),
    idpUserId: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    search: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
  response: z.array(UserRepresentationSchema),
})

export const postAdminRealmsRealmUsersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: UserRepresentationSchema,
})

export const getAdminRealmsRealmUsersManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putAdminRealmsRealmUsersManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getAdminRealmsRealmUsersCountHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
    email: z.string().exactOptional(),
    emailVerified: z.stringbool().exactOptional(),
    enabled: z.stringbool().exactOptional(),
    exact: z.stringbool().exactOptional(),
    firstName: z.string().exactOptional(),
    idpAlias: z.string().exactOptional(),
    idpUserId: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    q: z.string().exactOptional(),
    search: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
  response: z.int32(),
})

export const getAdminRealmsRealmUsersProfileHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: UPConfigSchema,
})

export const putAdminRealmsRealmUsersProfileHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: UPConfigSchema,
  response: UPConfigSchema,
})

export const getAdminRealmsRealmUsersProfileMetadataHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: UserProfileMetadataSchema,
})

export const getAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  query: z.object({ userProfileMetadata: z.stringbool().exactOptional() }),
  response: UserRepresentationSchema,
})

export const putAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  json: UserRepresentationSchema,
})

export const deleteAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
})

export const getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypesHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'user-id': z.string() }),
    response: z.array(z.string()),
  })

export const getAdminRealmsRealmUsersUserIdConsentsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  response: z.array(z.record(z.string(), z.any())),
})

export const deleteAdminRealmsRealmUsersUserIdConsentsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string(), client: z.string() }),
})

export const getAdminRealmsRealmUsersUserIdCredentialsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  response: z.array(CredentialRepresentationSchema),
})

export const deleteAdminRealmsRealmUsersUserIdCredentialsCredentialIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string(), credentialId: z.string() }),
})

export const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler =
  defineHandler({
    param: z.object({
      realm: z.string(),
      'user-id': z.string(),
      credentialId: z.string(),
      newPreviousCredentialId: z.string(),
    }),
  })

export const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirstHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'user-id': z.string(), credentialId: z.string() }),
  })

export const putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string(), credentialId: z.string() }),
})

export const putAdminRealmsRealmUsersUserIdDisableCredentialTypesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  json: z.array(z.string()),
})

export const putAdminRealmsRealmUsersUserIdExecuteActionsEmailHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  query: z.object({
    client_id: z.string().exactOptional(),
    lifespan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    redirect_uri: z.string().exactOptional(),
  }),
  json: z.array(z.string()),
})

export const getAdminRealmsRealmUsersUserIdFederatedIdentityHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  response: z.array(FederatedIdentityRepresentationSchema),
})

export const postAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string(), provider: z.string() }),
  json: FederatedIdentityRepresentationSchema,
})

export const deleteAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string(), provider: z.string() }),
})

export const getAdminRealmsRealmUsersUserIdGroupsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().default(true).exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.array(GroupRepresentationSchema),
})

export const getAdminRealmsRealmUsersUserIdGroupsCountHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  query: z.object({ search: z.string().exactOptional() }),
  response: z.record(
    z.string(),
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
})

export const putAdminRealmsRealmUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string(), groupId: z.string() }),
})

export const deleteAdminRealmsRealmUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string(), groupId: z.string() }),
})

export const postAdminRealmsRealmUsersUserIdImpersonationHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  response: z.record(z.string(), z.any()),
})

export const postAdminRealmsRealmUsersUserIdLogoutHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
})

export const getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuidHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string(), clientUuid: z.string() }),
  response: z.array(UserSessionRepresentationSchema),
})

export const putAdminRealmsRealmUsersUserIdResetPasswordHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  json: CredentialRepresentationSchema,
})

export const putAdminRealmsRealmUsersUserIdResetPasswordEmailHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  query: z.object({
    client_id: z.string().exactOptional(),
    redirect_uri: z.string().exactOptional(),
  }),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  response: MappingsRepresentationSchema,
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }),
    query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  query: z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
  response: z.array(RoleRepresentationSchema),
})

export const putAdminRealmsRealmUsersUserIdSendVerifyEmailHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  query: z.object({
    client_id: z.string().exactOptional(),
    lifespan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    redirect_uri: z.string().exactOptional(),
  }),
})

export const getAdminRealmsRealmUsersUserIdSessionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  response: z.array(UserSessionRepresentationSchema),
})

export const getAdminRealmsRealmUsersUserIdUnmanagedAttributesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'user-id': z.string() }),
  response: z.record(z.string(), z.array(z.string())),
})

export const getAdminRealmsRealmWorkflowsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    exact: z.stringbool().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: WorkflowRepresentationSchema,
})

export const postAdminRealmsRealmWorkflowsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: WorkflowRepresentationSchema,
})

export const postAdminRealmsRealmWorkflowsMigrateHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({ from: z.string().exactOptional(), to: z.string().exactOptional() }),
})

export const getAdminRealmsRealmWorkflowsScheduledResourceIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'resource-id': z.string() }),
  response: WorkflowRepresentationSchema,
})

export const getAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  query: z.object({ includeId: z.stringbool().exactOptional() }),
  response: WorkflowRepresentationSchema,
})

export const putAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: WorkflowRepresentationSchema,
})

export const deleteAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const postAdminRealmsRealmWorkflowsIdActivateTypeResourceIdHandler = defineHandler({
  param: z.object({
    realm: z.string(),
    id: z.string(),
    resourceId: z.string(),
    type: z.object({}),
  }),
  query: z.object({ notBefore: z.string().exactOptional() }),
})

export const postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceIdHandler = defineHandler({
  param: z.object({
    realm: z.string(),
    id: z.string(),
    resourceId: z.string(),
    type: z.object({}),
  }),
})
