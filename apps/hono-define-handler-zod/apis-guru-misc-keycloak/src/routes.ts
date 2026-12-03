import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddressClaimSetSchema = z.object({
  country: z.string().exactOptional(),
  formatted: z.string().exactOptional(),
  locality: z.string().exactOptional(),
  postal_code: z.string().exactOptional(),
  region: z.string().exactOptional(),
  street_address: z.string().exactOptional(),
})

export type AddressClaimSet = z.infer<typeof AddressClaimSetSchema>

export const PermissionSchema = z.object({
  claims: z.any().exactOptional(),
  rsid: z.string().exactOptional(),
  rsname: z.string().exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
})

export type Permission = z.infer<typeof PermissionSchema>

export const AccessTokenAuthorizationSchema = z.object({
  permissions: z.array(PermissionSchema).exactOptional(),
})

export type AccessTokenAuthorization = z.infer<typeof AccessTokenAuthorizationSchema>

export const AccessTokenCertConfSchema = z.object({ 'x5t#S256': z.string().exactOptional() })

export type AccessTokenCertConf = z.infer<typeof AccessTokenCertConfSchema>

export const AccessTokenAccessSchema = z.object({
  roles: z.array(z.string()).exactOptional(),
  verify_caller: z.boolean().exactOptional(),
})

export type AccessTokenAccess = z.infer<typeof AccessTokenAccessSchema>

export const AccessTokenSchema = z.object({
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

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = z.object({
  clientId: z.string().exactOptional(),
  ipAddress: z.string().exactOptional(),
  realmId: z.string().exactOptional(),
  userId: z.string().exactOptional(),
})

export type AuthDetailsRepresentation = z.infer<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = z.object({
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

export type AdminEventRepresentation = z.infer<typeof AdminEventRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = z.object({
  authenticator: z.string().exactOptional(),
  authenticatorConfig: z.string().exactOptional(),
  authenticatorFlow: z.boolean().exactOptional(),
  autheticatorFlow: z.boolean().exactOptional(),
  flowAlias: z.string().exactOptional(),
  priority: z.int32().exactOptional(),
  requirement: z.string().exactOptional(),
  userSetupAllowed: z.boolean().exactOptional(),
})

export type AuthenticationExecutionExportRepresentation = z.infer<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = z.object({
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

export type AuthenticationExecutionInfoRepresentation = z.infer<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = z.object({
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

export type AuthenticationExecutionRepresentation = z.infer<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = z.object({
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

export type AuthenticationFlowRepresentation = z.infer<
  typeof AuthenticationFlowRepresentationSchema
>

export const ConfigPropertyRepresentationSchema = z.object({
  defaultValue: z.object({}).exactOptional(),
  helpText: z.string().exactOptional(),
  label: z.string().exactOptional(),
  name: z.string().exactOptional(),
  options: z.array(z.string()).exactOptional(),
  secret: z.boolean().exactOptional(),
  type: z.string().exactOptional(),
})

export type ConfigPropertyRepresentation = z.infer<typeof ConfigPropertyRepresentationSchema>

export const AuthenticatorConfigInfoRepresentationSchema = z.object({
  helpText: z.string().exactOptional(),
  name: z.string().exactOptional(),
  properties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
  providerId: z.string().exactOptional(),
})

export type AuthenticatorConfigInfoRepresentation = z.infer<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = z.object({
  alias: z.string().exactOptional(),
  config: z.any().exactOptional(),
  id: z.string().exactOptional(),
})

export type AuthenticatorConfigRepresentation = z.infer<
  typeof AuthenticatorConfigRepresentationSchema
>

export const CertificateRepresentationSchema = z.object({
  certificate: z.string().exactOptional(),
  kid: z.string().exactOptional(),
  privateKey: z.string().exactOptional(),
  publicKey: z.string().exactOptional(),
})

export type CertificateRepresentation = z.infer<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = z.object({
  count: z.int32().exactOptional(),
  expiration: z.int32().exactOptional(),
})

export type ClientInitialAccessCreatePresentation = z.infer<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = z.object({
  count: z.int32().exactOptional(),
  expiration: z.int32().exactOptional(),
  id: z.string().exactOptional(),
  remainingCount: z.int32().exactOptional(),
  timestamp: z.int32().exactOptional(),
  token: z.string().exactOptional(),
})

export type ClientInitialAccessPresentation = z.infer<typeof ClientInitialAccessPresentationSchema>

export const RoleRepresentationCompositesSchema = z.object({
  client: z.any().exactOptional(),
  realm: z.array(z.string()).exactOptional(),
})

export type RoleRepresentationComposites = z.infer<typeof RoleRepresentationCompositesSchema>

export const RoleRepresentationSchema = z.object({
  attributes: z.any().exactOptional(),
  clientRole: z.boolean().exactOptional(),
  composite: z.boolean().exactOptional(),
  composites: RoleRepresentationCompositesSchema.exactOptional(),
  containerId: z.string().exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type RoleRepresentation = z.infer<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = z.object({
  client: z.string().exactOptional(),
  id: z.string().exactOptional(),
  mappings: z.array(RoleRepresentationSchema).exactOptional(),
})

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

export const PolicyRepresentationSchema: z.ZodType<PolicyRepresentationType> = z.object({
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

export const ResourceRepresentationSchema: z.ZodType<ResourceRepresentationType> = z.object({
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

export type ResourceRepresentation = z.infer<typeof ResourceRepresentationSchema>

type ScopeRepresentationType = {
  displayName?: string
  iconUri?: string
  id?: string
  name?: string
  policies?: z.infer<typeof PolicyRepresentationSchema>[]
  resources?: z.infer<typeof ResourceRepresentationSchema>[]
}

export const ScopeRepresentationSchema: z.ZodType<ScopeRepresentationType> = z.object({
  displayName: z.string().exactOptional(),
  iconUri: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  policies: z.array(z.lazy(() => PolicyRepresentationSchema)).exactOptional(),
  resources: z.array(z.lazy(() => ResourceRepresentationSchema)).exactOptional(),
})

export type ScopeRepresentation = z.infer<typeof ScopeRepresentationSchema>

export const ResourceServerRepresentationSchema = z.object({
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

export type ResourceServerRepresentation = z.infer<typeof ResourceServerRepresentationSchema>

export const ProtocolMapperRepresentationSchema = z.object({
  config: z.any().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  protocol: z.string().exactOptional(),
  protocolMapper: z.string().exactOptional(),
})

export type ProtocolMapperRepresentation = z.infer<typeof ProtocolMapperRepresentationSchema>

export const ClientRepresentationSchema = z.object({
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

export type ClientRepresentation = z.infer<typeof ClientRepresentationSchema>

export const ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema = z.object({
  containerId: z.string().exactOptional(),
  containerName: z.string().exactOptional(),
  containerType: z.string().exactOptional(),
  mapperId: z.string().exactOptional(),
  mapperName: z.string().exactOptional(),
  protocolMapper: z.string().exactOptional(),
})

export type ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentation = z.infer<
  typeof ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema
>

export const ClientScopeRepresentationSchema = z.object({
  attributes: z.any().exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  protocol: z.string().exactOptional(),
  protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
})

export type ClientScopeRepresentation = z.infer<typeof ClientScopeRepresentationSchema>

export const MultivaluedHashMapSchema = z.object({
  empty: z.boolean().exactOptional(),
  loadFactor: z.float32().exactOptional(),
  threshold: z.int32().exactOptional(),
})

export type MultivaluedHashMap = z.infer<typeof MultivaluedHashMapSchema>

export const ComponentExportRepresentationSchema = z.object({
  config: MultivaluedHashMapSchema.exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  providerId: z.string().exactOptional(),
  subComponents: MultivaluedHashMapSchema.exactOptional(),
  subType: z.string().exactOptional(),
})

export type ComponentExportRepresentation = z.infer<typeof ComponentExportRepresentationSchema>

export const ComponentRepresentationSchema = z.object({
  config: MultivaluedHashMapSchema.exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  parentId: z.string().exactOptional(),
  providerId: z.string().exactOptional(),
  providerType: z.string().exactOptional(),
  subType: z.string().exactOptional(),
})

export type ComponentRepresentation = z.infer<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = z.object({
  helpText: z.string().exactOptional(),
  id: z.string().exactOptional(),
  metadata: z.any().exactOptional(),
  properties: z.array(ConfigPropertyRepresentationSchema).exactOptional(),
})

export type ComponentTypeRepresentation = z.infer<typeof ComponentTypeRepresentationSchema>

export const CredentialRepresentationSchema = z.object({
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

export type CredentialRepresentation = z.infer<typeof CredentialRepresentationSchema>

export const EventRepresentationSchema = z.object({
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

export type EventRepresentation = z.infer<typeof EventRepresentationSchema>

export const FederatedIdentityRepresentationSchema = z.object({
  identityProvider: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userName: z.string().exactOptional(),
})

export type FederatedIdentityRepresentation = z.infer<typeof FederatedIdentityRepresentationSchema>

export const GlobalRequestResultSchema = z.object({
  failedRequests: z.array(z.string()).exactOptional(),
  successRequests: z.array(z.string()).exactOptional(),
})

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

export const GroupRepresentationSchema: z.ZodType<GroupRepresentationType> = z.object({
  access: z.any().exactOptional(),
  attributes: z.any().exactOptional(),
  clientRoles: z.any().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  path: z.string().exactOptional(),
  realmRoles: z.array(z.string()).exactOptional(),
  subGroups: z.array(z.lazy(() => GroupRepresentationSchema)).exactOptional(),
})

export type GroupRepresentation = z.infer<typeof GroupRepresentationSchema>

export const IdentityProviderMapperRepresentationSchema = z.object({
  config: z.any().exactOptional(),
  id: z.string().exactOptional(),
  identityProviderAlias: z.string().exactOptional(),
  identityProviderMapper: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type IdentityProviderMapperRepresentation = z.infer<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderRepresentationSchema = z.object({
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

export type IdentityProviderRepresentation = z.infer<typeof IdentityProviderRepresentationSchema>

export const KeyStoreConfigSchema = z.object({
  format: z.string().exactOptional(),
  keyAlias: z.string().exactOptional(),
  keyPassword: z.string().exactOptional(),
  realmAlias: z.string().exactOptional(),
  realmCertificate: z.boolean().exactOptional(),
  storePassword: z.string().exactOptional(),
})

export type KeyStoreConfig = z.infer<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationKeyMetadataRepresentationSchema = z.object({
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

export type KeysMetadataRepresentationKeyMetadataRepresentation = z.infer<
  typeof KeysMetadataRepresentationKeyMetadataRepresentationSchema
>

export const KeysMetadataRepresentationSchema = z.object({
  active: z.any().exactOptional(),
  keys: z.array(KeysMetadataRepresentationKeyMetadataRepresentationSchema).exactOptional(),
})

export type KeysMetadataRepresentation = z.infer<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = z.object({
  enabled: z.boolean().exactOptional(),
  resource: z.string().exactOptional(),
  scopePermissions: z.any().exactOptional(),
})

export type ManagementPermissionReference = z.infer<typeof ManagementPermissionReferenceSchema>

export const MappingsRepresentationSchema = z.object({
  clientMappings: z.any().exactOptional(),
  realmMappings: z.array(RoleRepresentationSchema).exactOptional(),
})

export type MappingsRepresentation = z.infer<typeof MappingsRepresentationSchema>

export const MemoryInfoRepresentationSchema = z.object({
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

export type MemoryInfoRepresentation = z.infer<typeof MemoryInfoRepresentationSchema>

export const RolesRepresentationSchema = z.object({
  client: z.any().exactOptional(),
  realm: z.array(RoleRepresentationSchema).exactOptional(),
})

export type RolesRepresentation = z.infer<typeof RolesRepresentationSchema>

export const UserConsentRepresentationSchema = z.object({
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

export type UserConsentRepresentation = z.infer<typeof UserConsentRepresentationSchema>

export const UserRepresentationSchema = z.object({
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

export type UserRepresentation = z.infer<typeof UserRepresentationSchema>

export const PartialImportRepresentationSchema = z.object({
  clients: z.array(ClientRepresentationSchema).exactOptional(),
  groups: z.array(GroupRepresentationSchema).exactOptional(),
  identityProviders: z.array(IdentityProviderRepresentationSchema).exactOptional(),
  ifResourceExists: z.string().exactOptional(),
  policy: z.enum(['SKIP', 'OVERWRITE', 'FAIL']).exactOptional(),
  roles: RolesRepresentationSchema.exactOptional(),
  users: z.array(UserRepresentationSchema).exactOptional(),
})

export type PartialImportRepresentation = z.infer<typeof PartialImportRepresentationSchema>

export const PasswordPolicyTypeRepresentationSchema = z.object({
  configType: z.string().exactOptional(),
  defaultValue: z.string().exactOptional(),
  displayName: z.string().exactOptional(),
  id: z.string().exactOptional(),
  multipleSupported: z.boolean().exactOptional(),
})

export type PasswordPolicyTypeRepresentation = z.infer<
  typeof PasswordPolicyTypeRepresentationSchema
>

export const ProfileInfoRepresentationSchema = z.object({
  disabledFeatures: z.array(z.string()).exactOptional(),
  experimentalFeatures: z.array(z.string()).exactOptional(),
  name: z.string().exactOptional(),
  previewFeatures: z.array(z.string()).exactOptional(),
})

export type ProfileInfoRepresentation = z.infer<typeof ProfileInfoRepresentationSchema>

export const ProviderRepresentationSchema = z.object({
  operationalInfo: z.any().exactOptional(),
  order: z.int32().exactOptional(),
})

export type ProviderRepresentation = z.infer<typeof ProviderRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = z.object({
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

export type RealmEventsConfigRepresentation = z.infer<typeof RealmEventsConfigRepresentationSchema>

export const RequiredActionProviderRepresentationSchema = z.object({
  alias: z.string().exactOptional(),
  config: z.any().exactOptional(),
  defaultAction: z.boolean().exactOptional(),
  enabled: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  priority: z.int32().exactOptional(),
  providerId: z.string().exactOptional(),
})

export type RequiredActionProviderRepresentation = z.infer<
  typeof RequiredActionProviderRepresentationSchema
>

export const ScopeMappingRepresentationSchema = z.object({
  client: z.string().exactOptional(),
  clientScope: z.string().exactOptional(),
  roles: z.array(z.string()).exactOptional(),
  self: z.string().exactOptional(),
})

export type ScopeMappingRepresentation = z.infer<typeof ScopeMappingRepresentationSchema>

export const UserFederationMapperRepresentationSchema = z.object({
  config: z.any().exactOptional(),
  federationMapperType: z.string().exactOptional(),
  federationProviderDisplayName: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type UserFederationMapperRepresentation = z.infer<
  typeof UserFederationMapperRepresentationSchema
>

export const UserFederationProviderRepresentationSchema = z.object({
  changedSyncPeriod: z.int32().exactOptional(),
  config: z.any().exactOptional(),
  displayName: z.string().exactOptional(),
  fullSyncPeriod: z.int32().exactOptional(),
  id: z.string().exactOptional(),
  lastSync: z.int32().exactOptional(),
  priority: z.int32().exactOptional(),
  providerName: z.string().exactOptional(),
})

export type UserFederationProviderRepresentation = z.infer<
  typeof UserFederationProviderRepresentationSchema
>

export const RealmRepresentationSchema = z.object({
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

export type RealmRepresentation = z.infer<typeof RealmRepresentationSchema>

export const SystemInfoRepresentationSchema = z.object({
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

export type SystemInfoRepresentation = z.infer<typeof SystemInfoRepresentationSchema>

export const ServerInfoRepresentationSchema = z.object({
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

export type ServerInfoRepresentation = z.infer<typeof ServerInfoRepresentationSchema>

export const SpiInfoRepresentationSchema = z.object({
  internal: z.boolean().exactOptional(),
  providers: z.any().exactOptional(),
})

export type SpiInfoRepresentation = z.infer<typeof SpiInfoRepresentationSchema>

export const SynchronizationResultSchema = z.object({
  added: z.int32().exactOptional(),
  failed: z.int32().exactOptional(),
  ignored: z.boolean().exactOptional(),
  removed: z.int32().exactOptional(),
  status: z.string().exactOptional(),
  updated: z.int32().exactOptional(),
})

export type SynchronizationResult = z.infer<typeof SynchronizationResultSchema>

export const TestLdapConnectionRepresentationSchema = z.object({
  action: z.string().exactOptional(),
  bindCredential: z.string().exactOptional(),
  bindDn: z.string().exactOptional(),
  componentId: z.string().exactOptional(),
  connectionTimeout: z.string().exactOptional(),
  connectionUrl: z.string().exactOptional(),
  startTls: z.string().exactOptional(),
  useTruststoreSpi: z.string().exactOptional(),
})

export type TestLdapConnectionRepresentation = z.infer<
  typeof TestLdapConnectionRepresentationSchema
>

export const UserSessionRepresentationSchema = z.object({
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

export type UserSessionRepresentation = z.infer<typeof UserSessionRepresentationSchema>

export const AccessTokenSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getHandler = defineHandler({ response: ServerInfoRepresentationSchema })

export const postHandler = defineHandler({ json: RealmRepresentationSchema })

export const getIdNameHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.any(),
})

export const getRealmHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: RealmRepresentationSchema,
})

export const putRealmHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: RealmRepresentationSchema,
})

export const deleteRealmHandler = defineHandler({ param: z.object({ realm: z.string() }) })

export const getRealmAdminEventsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    authClient: z.string().exactOptional(),
    authIpAddress: z.string().exactOptional(),
    authRealm: z.string().exactOptional(),
    authUser: z.string().exactOptional(),
    dateFrom: z.string().exactOptional(),
    dateTo: z.string().exactOptional(),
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

export const deleteRealmAdminEventsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
})

export const deleteRealmAttackDetectionBruteForceUsersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
})

export const getRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: z.object({ realm: z.string(), userId: z.string() }),
  response: z.any(),
})

export const deleteRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: z.object({ realm: z.string(), userId: z.string() }),
})

export const getRealmAuthenticationAuthenticatorProvidersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.any()),
})

export const getRealmAuthenticationClientAuthenticatorProvidersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.any()),
})

export const getRealmAuthenticationConfigDescriptionProviderIdHandler = defineHandler({
  param: z.object({ realm: z.string(), providerId: z.string() }),
  response: AuthenticatorConfigInfoRepresentationSchema,
})

export const getRealmAuthenticationConfigIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: AuthenticatorConfigRepresentationSchema,
})

export const putRealmAuthenticationConfigIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: AuthenticatorConfigRepresentationSchema,
})

export const deleteRealmAuthenticationConfigIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const postRealmAuthenticationExecutionsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: AuthenticationExecutionRepresentationSchema,
})

export const getRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ realm: z.string(), executionId: z.string() }),
})

export const deleteRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ realm: z.string(), executionId: z.string() }),
})

export const postRealmAuthenticationExecutionsExecutionIdConfigHandler = defineHandler({
  param: z.object({ realm: z.string(), executionId: z.string() }),
  json: AuthenticatorConfigRepresentationSchema,
})

export const postRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler = defineHandler({
  param: z.object({ realm: z.string(), executionId: z.string() }),
})

export const postRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler = defineHandler({
  param: z.object({ realm: z.string(), executionId: z.string() }),
})

export const getRealmAuthenticationFlowsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(AuthenticationFlowRepresentationSchema),
})

export const postRealmAuthenticationFlowsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: AuthenticationFlowRepresentationSchema,
})

export const postRealmAuthenticationFlowsFlowAliasCopyHandler = defineHandler({
  param: z.object({ realm: z.string(), flowAlias: z.string() }),
  json: z.any(),
})

export const getRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: z.object({ realm: z.string(), flowAlias: z.string() }),
})

export const putRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: z.object({ realm: z.string(), flowAlias: z.string() }),
  json: AuthenticationExecutionInfoRepresentationSchema,
})

export const postRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler = defineHandler({
  param: z.object({ realm: z.string(), flowAlias: z.string() }),
  json: z.any(),
})

export const postRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler = defineHandler({
  param: z.object({ realm: z.string(), flowAlias: z.string() }),
  json: z.any(),
})

export const getRealmAuthenticationFlowsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: AuthenticationFlowRepresentationSchema,
})

export const putRealmAuthenticationFlowsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: AuthenticationFlowRepresentationSchema,
})

export const deleteRealmAuthenticationFlowsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const getRealmAuthenticationFormActionProvidersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.any()),
})

export const getRealmAuthenticationFormProvidersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.any()),
})

export const getRealmAuthenticationPerClientConfigDescriptionHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.any(),
})

export const postRealmAuthenticationRegisterRequiredActionHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: z.any(),
})

export const getRealmAuthenticationRequiredActionsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(RequiredActionProviderRepresentationSchema),
})

export const getRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  response: RequiredActionProviderRepresentationSchema,
})

export const putRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  json: RequiredActionProviderRepresentationSchema,
})

export const deleteRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
})

export const postRealmAuthenticationRequiredActionsAliasLowerPriorityHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
})

export const postRealmAuthenticationRequiredActionsAliasRaisePriorityHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
})

export const getRealmAuthenticationUnregisteredRequiredActionsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.any()),
})

export const postRealmClearKeysCacheHandler = defineHandler({
  param: z.object({ realm: z.string() }),
})

export const postRealmClearRealmCacheHandler = defineHandler({
  param: z.object({ realm: z.string() }),
})

export const postRealmClearUserCacheHandler = defineHandler({
  param: z.object({ realm: z.string() }),
})

export const postRealmClientDescriptionConverterHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: ClientRepresentationSchema,
})

export const getRealmClientRegistrationPolicyProvidersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(ComponentTypeRepresentationSchema),
})

export const getRealmClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(ClientScopeRepresentationSchema),
})

export const postRealmClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ClientScopeRepresentationSchema,
})

export const getRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: z.object({ realm: z.string(), id1: z.string(), id2: z.string() }),
  response: ProtocolMapperRepresentationSchema,
})

export const putRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: z.object({ realm: z.string(), id1: z.string(), id2: z.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const deleteRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: z.object({ realm: z.string(), id1: z.string(), id2: z.string() }),
})

export const getRealmClientScopesIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: ClientScopeRepresentationSchema,
})

export const putRealmClientScopesIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: ClientScopeRepresentationSchema,
})

export const deleteRealmClientScopesIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const postRealmClientScopesIdProtocolMappersAddModelsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.array(ProtocolMapperRepresentationSchema),
})

export const getRealmClientScopesIdProtocolMappersModelsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(ProtocolMapperRepresentationSchema),
})

export const postRealmClientScopesIdProtocolMappersModelsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const getRealmClientScopesIdProtocolMappersProtocolProtocolHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), protocol: z.string() }),
  response: z.array(ProtocolMapperRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: MappingsRepresentationSchema,
})

export const getRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsClientsClientAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsClientsClientCompositeHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsRealmAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsRealmCompositeHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmClientSessionStatsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.any()),
})

export const getRealmClientsHandler = defineHandler({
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
    search: z.stringbool().exactOptional(),
    viewableOnly: z.stringbool().exactOptional(),
  }),
  response: z.array(ClientRepresentationSchema),
})

export const postRealmClientsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ClientRepresentationSchema,
})

export const getRealmClientsInitialAccessHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(ClientInitialAccessPresentationSchema),
})

export const postRealmClientsInitialAccessHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ClientInitialAccessCreatePresentationSchema,
  response: ClientInitialAccessPresentationSchema,
})

export const deleteRealmClientsInitialAccessIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const getRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: z.object({ realm: z.string(), id1: z.string(), id2: z.string() }),
  response: ProtocolMapperRepresentationSchema,
})

export const putRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: z.object({ realm: z.string(), id1: z.string(), id2: z.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const deleteRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: z.object({ realm: z.string(), id1: z.string(), id2: z.string() }),
})

export const getRealmClientsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: ClientRepresentationSchema,
})

export const putRealmClientsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: ClientRepresentationSchema,
})

export const deleteRealmClientsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const getRealmClientsIdCertificatesAttrHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), attr: z.string() }),
  response: CertificateRepresentationSchema,
})

export const postRealmClientsIdCertificatesAttrDownloadHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), attr: z.string() }),
  json: KeyStoreConfigSchema,
})

export const postRealmClientsIdCertificatesAttrGenerateHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), attr: z.string() }),
  response: CertificateRepresentationSchema,
})

export const postRealmClientsIdCertificatesAttrGenerateAndDownloadHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), attr: z.string() }),
  json: KeyStoreConfigSchema,
})

export const postRealmClientsIdCertificatesAttrUploadHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), attr: z.string() }),
  response: CertificateRepresentationSchema,
})

export const postRealmClientsIdCertificatesAttrUploadCertificateHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), attr: z.string() }),
  response: CertificateRepresentationSchema,
})

export const getRealmClientsIdClientSecretHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: CredentialRepresentationSchema,
})

export const postRealmClientsIdClientSecretHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: CredentialRepresentationSchema,
})

export const getRealmClientsIdDefaultClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(ClientScopeRepresentationSchema),
})

export const putRealmClientsIdDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() }),
})

export const deleteRealmClientsIdDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() }),
})

export const getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  query: z.object({ scope: z.string().exactOptional(), userId: z.string().exactOptional() }),
  response: AccessTokenSchema,
})

export const getRealmClientsIdEvaluateScopesProtocolMappersHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  query: z.object({ scope: z.string().exactOptional() }),
  response: z.array(ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema),
})

export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler =
  defineHandler({
    param: z.object({ realm: z.string(), id: z.string(), roleContainerId: z.string() }),
    query: z.object({ scope: z.string().exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler =
  defineHandler({
    param: z.object({ realm: z.string(), id: z.string(), roleContainerId: z.string() }),
    query: z.object({ scope: z.string().exactOptional() }),
    response: z.array(RoleRepresentationSchema),
  })

export const getRealmClientsIdInstallationProvidersProviderIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), providerId: z.string() }),
})

export const getRealmClientsIdManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmClientsIdManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const postRealmClientsIdNodesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.any(),
})

export const deleteRealmClientsIdNodesNodeHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), node: z.string() }),
})

export const getRealmClientsIdOfflineSessionCountHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.any(),
})

export const getRealmClientsIdOfflineSessionsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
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
  }),
  response: z.array(UserSessionRepresentationSchema),
})

export const getRealmClientsIdOptionalClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(ClientScopeRepresentationSchema),
})

export const putRealmClientsIdOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() }),
})

export const deleteRealmClientsIdOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() }),
})

export const postRealmClientsIdProtocolMappersAddModelsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.array(ProtocolMapperRepresentationSchema),
})

export const getRealmClientsIdProtocolMappersModelsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(ProtocolMapperRepresentationSchema),
})

export const postRealmClientsIdProtocolMappersModelsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: ProtocolMapperRepresentationSchema,
})

export const getRealmClientsIdProtocolMappersProtocolProtocolHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), protocol: z.string() }),
  response: z.array(ProtocolMapperRepresentationSchema),
})

export const postRealmClientsIdPushRevocationHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: GlobalRequestResultSchema,
})

export const postRealmClientsIdRegistrationAccessTokenHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: ClientRepresentationSchema,
})

export const getRealmClientsIdRolesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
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
    search: z.string().exactOptional(),
  }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmClientsIdRolesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: RoleRepresentationSchema,
})

export const getRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }),
  response: RoleRepresentationSchema,
})

export const putRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }),
  json: RoleRepresentationSchema,
})

export const deleteRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }),
})

export const getRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getRealmClientsIdRolesRoleNameCompositesClientsClientHandler = defineHandler({
  param: z.object({
    realm: z.string(),
    id: z.string(),
    'role-name': z.string(),
    client: z.string(),
  }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmClientsIdRolesRoleNameCompositesRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmClientsIdRolesRoleNameGroupsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }),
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
  response: z.array(GroupRepresentationSchema),
})

export const getRealmClientsIdRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmClientsIdRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmClientsIdRolesRoleNameUsersHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }),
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
  }),
  response: z.array(UserRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: MappingsRepresentationSchema,
})

export const getRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsClientsClientAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsClientsClientCompositeHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsRealmAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsRealmCompositeHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmClientsIdServiceAccountUserHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: UserRepresentationSchema,
})

export const getRealmClientsIdSessionCountHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.any(),
})

export const getRealmClientsIdTestNodesAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: GlobalRequestResultSchema,
})

export const getRealmClientsIdUserSessionsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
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
  }),
  response: z.array(UserSessionRepresentationSchema),
})

export const getRealmComponentsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    name: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: z.array(ComponentRepresentationSchema),
})

export const postRealmComponentsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ComponentRepresentationSchema,
})

export const getRealmComponentsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: ComponentRepresentationSchema,
})

export const putRealmComponentsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: ComponentRepresentationSchema,
})

export const deleteRealmComponentsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const getRealmComponentsIdSubComponentTypesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  query: z.object({ type: z.string().exactOptional() }),
  response: z.array(ComponentTypeRepresentationSchema),
})

export const getRealmCredentialRegistratorsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(z.string()),
})

export const getRealmDefaultDefaultClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(ClientScopeRepresentationSchema),
})

export const putRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), clientScopeId: z.string() }),
})

export const deleteRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), clientScopeId: z.string() }),
})

export const getRealmDefaultGroupsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(GroupRepresentationSchema),
})

export const putRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), groupId: z.string() }),
})

export const deleteRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), groupId: z.string() }),
})

export const getRealmDefaultOptionalClientScopesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(ClientScopeRepresentationSchema),
})

export const putRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), clientScopeId: z.string() }),
})

export const deleteRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: z.object({ realm: z.string(), clientScopeId: z.string() }),
})

export const getRealmEventsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    client: z.string().exactOptional(),
    dateFrom: z.string().exactOptional(),
    dateTo: z.string().exactOptional(),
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

export const deleteRealmEventsHandler = defineHandler({ param: z.object({ realm: z.string() }) })

export const getRealmEventsConfigHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: RealmEventsConfigRepresentationSchema,
})

export const putRealmEventsConfigHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: RealmEventsConfigRepresentationSchema,
})

export const getRealmGroupByPathPathHandler = defineHandler({
  param: z.object({ realm: z.string(), path: z.string() }),
  response: GroupRepresentationSchema,
})

export const getRealmGroupsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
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
    search: z.string().exactOptional(),
  }),
  response: z.array(GroupRepresentationSchema),
})

export const postRealmGroupsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: GroupRepresentationSchema,
})

export const getRealmGroupsCountHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({ search: z.string().exactOptional(), top: z.stringbool().exactOptional() }),
  response: z.any(),
})

export const getRealmGroupsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: GroupRepresentationSchema,
})

export const putRealmGroupsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: GroupRepresentationSchema,
})

export const deleteRealmGroupsIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const postRealmGroupsIdChildrenHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: GroupRepresentationSchema,
})

export const getRealmGroupsIdManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmGroupsIdManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmGroupsIdMembersHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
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

export const getRealmGroupsIdRoleMappingsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: MappingsRepresentationSchema,
})

export const getRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsClientsClientAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsClientsClientCompositeHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmIdentityProviderImportConfigHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.any(),
})

export const getRealmIdentityProviderInstancesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: z.array(IdentityProviderRepresentationSchema),
})

export const postRealmIdentityProviderInstancesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: IdentityProviderRepresentationSchema,
})

export const getRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  response: IdentityProviderRepresentationSchema,
})

export const putRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  json: IdentityProviderRepresentationSchema,
})

export const deleteRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
})

export const getRealmIdentityProviderInstancesAliasExportHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  query: z.object({ format: z.string().exactOptional() }),
})

export const getRealmIdentityProviderInstancesAliasManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmIdentityProviderInstancesAliasManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmIdentityProviderInstancesAliasMapperTypesHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
})

export const getRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  response: z.array(IdentityProviderMapperRepresentationSchema),
})

export const postRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string() }),
  json: IdentityProviderMapperRepresentationSchema,
})

export const getRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string(), id: z.string() }),
  response: IdentityProviderMapperRepresentationSchema,
})

export const putRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string(), id: z.string() }),
  json: IdentityProviderMapperRepresentationSchema,
})

export const deleteRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: z.object({ realm: z.string(), alias: z.string(), id: z.string() }),
})

export const getRealmIdentityProviderProvidersProviderIdHandler = defineHandler({
  param: z.object({ realm: z.string(), provider_id: z.string() }),
})

export const getRealmKeysHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: KeysMetadataRepresentationSchema,
})

export const postRealmLogoutAllHandler = defineHandler({ param: z.object({ realm: z.string() }) })

export const postRealmPartialExportHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    exportClients: z.stringbool().exactOptional(),
    exportGroupsAndRoles: z.stringbool().exactOptional(),
  }),
  response: RealmRepresentationSchema,
})

export const postRealmPartialImportHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: PartialImportRepresentationSchema,
})

export const postRealmPushRevocationHandler = defineHandler({
  param: z.object({ realm: z.string() }),
})

export const getRealmRolesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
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
    search: z.string().exactOptional(),
  }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmRolesHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: RoleRepresentationSchema,
})

export const getRealmRolesByIdRoleIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  response: RoleRepresentationSchema,
})

export const putRealmRolesByIdRoleIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  json: RoleRepresentationSchema,
})

export const deleteRealmRolesByIdRoleIdHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
})

export const getRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getRealmRolesByIdRoleIdCompositesClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmRolesByIdRoleIdCompositesRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-id': z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  response: RoleRepresentationSchema,
})

export const putRealmRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  json: RoleRepresentationSchema,
})

export const deleteRealmRolesRoleNameHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
})

export const getRealmRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteRealmRolesRoleNameCompositesHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getRealmRolesRoleNameCompositesClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmRolesRoleNameCompositesRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmRolesRoleNameGroupsHandler = defineHandler({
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
      .exactOptional(),
  }),
  response: z.array(GroupRepresentationSchema),
})

export const getRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmRolesRoleNameUsersHandler = defineHandler({
  param: z.object({ realm: z.string(), 'role-name': z.string() }),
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
  }),
  response: z.array(UserRepresentationSchema),
})

export const deleteRealmSessionsSessionHandler = defineHandler({
  param: z.object({ realm: z.string(), session: z.string() }),
})

export const postRealmTestLDAPConnectionHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: TestLdapConnectionRepresentationSchema,
})

export const postRealmTestSMTPConnectionHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: z.any(),
})

export const getRealmUserStorageIdNameHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.any(),
})

export const postRealmUserStorageIdRemoveImportedUsersHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const postRealmUserStorageIdSyncHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  query: z.object({ action: z.string().exactOptional() }),
  response: SynchronizationResultSchema,
})

export const postRealmUserStorageIdUnlinkUsersHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const postRealmUserStorageParentIdMappersIdSyncHandler = defineHandler({
  param: z.object({ realm: z.string(), parentId: z.string(), id: z.string() }),
  query: z.object({ direction: z.string().exactOptional() }),
  response: SynchronizationResultSchema,
})

export const getRealmUsersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    briefRepresentation: z.stringbool().exactOptional(),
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
    username: z.string().exactOptional(),
  }),
  response: z.array(UserRepresentationSchema),
})

export const postRealmUsersHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: UserRepresentationSchema,
})

export const getRealmUsersManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  response: ManagementPermissionReferenceSchema,
})

export const putRealmUsersManagementPermissionsHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  json: ManagementPermissionReferenceSchema,
  response: ManagementPermissionReferenceSchema,
})

export const getRealmUsersCountHandler = defineHandler({
  param: z.object({ realm: z.string() }),
  query: z.object({
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    search: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
  response: z.int32(),
})

export const getRealmUsersIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: UserRepresentationSchema,
})

export const putRealmUsersIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: UserRepresentationSchema,
})

export const deleteRealmUsersIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const getRealmUsersIdConfiguredUserStorageCredentialTypesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(z.string()),
})

export const getRealmUsersIdConsentsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(z.any()),
})

export const deleteRealmUsersIdConsentsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
})

export const getRealmUsersIdCredentialsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(CredentialRepresentationSchema),
})

export const deleteRealmUsersIdCredentialsCredentialIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), credentialId: z.string() }),
})

export const postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler =
  defineHandler({
    param: z.object({
      realm: z.string(),
      id: z.string(),
      credentialId: z.string(),
      newPreviousCredentialId: z.string(),
    }),
  })

export const postRealmUsersIdCredentialsCredentialIdMoveToFirstHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), credentialId: z.string() }),
})

export const putRealmUsersIdCredentialsCredentialIdUserLabelHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), credentialId: z.string() }),
})

export const putRealmUsersIdDisableCredentialTypesHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.array(z.string()),
})

export const putRealmUsersIdExecuteActionsEmailHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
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

export const getRealmUsersIdFederatedIdentityHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(FederatedIdentityRepresentationSchema),
})

export const postRealmUsersIdFederatedIdentityProviderHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), provider: z.string() }),
  json: FederatedIdentityRepresentationSchema,
})

export const deleteRealmUsersIdFederatedIdentityProviderHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), provider: z.string() }),
})

export const getRealmUsersIdGroupsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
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
    search: z.string().exactOptional(),
  }),
  response: z.array(GroupRepresentationSchema),
})

export const getRealmUsersIdGroupsCountHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  query: z.object({ search: z.string().exactOptional() }),
  response: z.any(),
})

export const putRealmUsersIdGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), groupId: z.string() }),
})

export const deleteRealmUsersIdGroupsGroupIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), groupId: z.string() }),
})

export const postRealmUsersIdImpersonationHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.any(),
})

export const postRealmUsersIdLogoutHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
})

export const getRealmUsersIdOfflineSessionsClientIdHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), clientId: z.string() }),
  response: z.array(UserSessionRepresentationSchema),
})

export const putRealmUsersIdResetPasswordHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: CredentialRepresentationSchema,
})

export const getRealmUsersIdRoleMappingsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: MappingsRepresentationSchema,
})

export const getRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsClientsClientAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsClientsClientCompositeHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string(), client: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const postRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const deleteRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  json: z.array(RoleRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(RoleRepresentationSchema),
})

export const putRealmUsersIdSendVerifyEmailHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  query: z.object({
    client_id: z.string().exactOptional(),
    redirect_uri: z.string().exactOptional(),
  }),
})

export const getRealmUsersIdSessionsHandler = defineHandler({
  param: z.object({ realm: z.string(), id: z.string() }),
  response: z.array(UserSessionRepresentationSchema),
})
