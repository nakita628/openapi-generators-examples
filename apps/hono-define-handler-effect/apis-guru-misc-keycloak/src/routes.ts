import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AddressClaimSetSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  formatted: Schema.optionalKey(Schema.String),
  locality: Schema.optionalKey(Schema.String),
  postal_code: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  street_address: Schema.optionalKey(Schema.String),
})

export type AddressClaimSet = Schema.Schema.Type<typeof AddressClaimSetSchema>

export const PermissionSchema = Schema.Struct({
  claims: Schema.optionalKey(Schema.Unknown),
  rsid: Schema.optionalKey(Schema.String),
  rsname: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const AccessTokenAuthorizationSchema = Schema.Struct({
  permissions: Schema.optionalKey(Schema.Array(PermissionSchema)),
})

export type AccessTokenAuthorization = Schema.Schema.Type<typeof AccessTokenAuthorizationSchema>

export const AccessTokenCertConfSchema = Schema.Struct({
  'x5t#S256': Schema.optionalKey(Schema.String),
})

export type AccessTokenCertConf = Schema.Schema.Type<typeof AccessTokenCertConfSchema>

export const AccessTokenAccessSchema = Schema.Struct({
  roles: Schema.optionalKey(Schema.Array(Schema.String)),
  verify_caller: Schema.optionalKey(Schema.Boolean),
})

export type AccessTokenAccess = Schema.Schema.Type<typeof AccessTokenAccessSchema>

export const AccessTokenSchema = Schema.Struct({
  acr: Schema.optionalKey(Schema.String),
  address: Schema.optionalKey(AddressClaimSetSchema),
  'allowed-origins': Schema.optionalKey(Schema.Array(Schema.String)),
  at_hash: Schema.optionalKey(Schema.String),
  auth_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  authorization: Schema.optionalKey(AccessTokenAuthorizationSchema),
  azp: Schema.optionalKey(Schema.String),
  birthdate: Schema.optionalKey(Schema.String),
  c_hash: Schema.optionalKey(Schema.String),
  category: Schema.optionalKey(Schema.Literals(['INTERNAL', 'ACCESS', 'ID', 'ADMIN', 'USERINFO'])),
  claims_locales: Schema.optionalKey(Schema.String),
  cnf: Schema.optionalKey(AccessTokenCertConfSchema),
  email: Schema.optionalKey(Schema.String),
  email_verified: Schema.optionalKey(Schema.Boolean),
  exp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  family_name: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String),
  given_name: Schema.optionalKey(Schema.String),
  iat: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  iss: Schema.optionalKey(Schema.String),
  jti: Schema.optionalKey(Schema.String),
  locale: Schema.optionalKey(Schema.String),
  middle_name: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  nbf: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  nickname: Schema.optionalKey(Schema.String),
  nonce: Schema.optionalKey(Schema.String),
  otherClaims: Schema.optionalKey(Schema.Unknown),
  phone_number: Schema.optionalKey(Schema.String),
  phone_number_verified: Schema.optionalKey(Schema.Boolean),
  picture: Schema.optionalKey(Schema.String),
  preferred_username: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(Schema.String),
  realm_access: Schema.optionalKey(AccessTokenAccessSchema),
  s_hash: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  session_state: Schema.optionalKey(Schema.String),
  sub: Schema.optionalKey(Schema.String),
  'trusted-certs': Schema.optionalKey(Schema.Array(Schema.String)),
  typ: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  website: Schema.optionalKey(Schema.String),
  zoneinfo: Schema.optionalKey(Schema.String),
})

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
  realmId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
})

export type AuthDetailsRepresentation = Schema.Schema.Type<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = Schema.Struct({
  authDetails: Schema.optionalKey(AuthDetailsRepresentationSchema),
  error: Schema.optionalKey(Schema.String),
  operationType: Schema.optionalKey(Schema.String),
  realmId: Schema.optionalKey(Schema.String),
  representation: Schema.optionalKey(Schema.String),
  resourcePath: Schema.optionalKey(Schema.String),
  resourceType: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type AdminEventRepresentation = Schema.Schema.Type<typeof AdminEventRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = Schema.Struct({
  authenticator: Schema.optionalKey(Schema.String),
  authenticatorConfig: Schema.optionalKey(Schema.String),
  authenticatorFlow: Schema.optionalKey(Schema.Boolean),
  autheticatorFlow: Schema.optionalKey(Schema.Boolean),
  flowAlias: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  requirement: Schema.optionalKey(Schema.String),
  userSetupAllowed: Schema.optionalKey(Schema.Boolean),
})

export type AuthenticationExecutionExportRepresentation = Schema.Schema.Type<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  authenticationConfig: Schema.optionalKey(Schema.String),
  authenticationFlow: Schema.optionalKey(Schema.Boolean),
  configurable: Schema.optionalKey(Schema.Boolean),
  displayName: Schema.optionalKey(Schema.String),
  flowId: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  level: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  providerId: Schema.optionalKey(Schema.String),
  requirement: Schema.optionalKey(Schema.String),
  requirementChoices: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type AuthenticationExecutionInfoRepresentation = Schema.Schema.Type<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = Schema.Struct({
  authenticator: Schema.optionalKey(Schema.String),
  authenticatorConfig: Schema.optionalKey(Schema.String),
  authenticatorFlow: Schema.optionalKey(Schema.Boolean),
  autheticatorFlow: Schema.optionalKey(Schema.Boolean),
  flowId: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  parentFlow: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  requirement: Schema.optionalKey(Schema.String),
})

export type AuthenticationExecutionRepresentation = Schema.Schema.Type<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  authenticationExecutions: Schema.optionalKey(
    Schema.Array(AuthenticationExecutionExportRepresentationSchema),
  ),
  builtIn: Schema.optionalKey(Schema.Boolean),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  topLevel: Schema.optionalKey(Schema.Boolean),
})

export type AuthenticationFlowRepresentation = Schema.Schema.Type<
  typeof AuthenticationFlowRepresentationSchema
>

export const ConfigPropertyRepresentationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(Schema.Struct({})),
  helpText: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  options: Schema.optionalKey(Schema.Array(Schema.String)),
  secret: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
})

export type ConfigPropertyRepresentation = Schema.Schema.Type<
  typeof ConfigPropertyRepresentationSchema
>

export const AuthenticatorConfigInfoRepresentationSchema = Schema.Struct({
  helpText: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
  providerId: Schema.optionalKey(Schema.String),
})

export type AuthenticatorConfigInfoRepresentation = Schema.Schema.Type<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Unknown),
  id: Schema.optionalKey(Schema.String),
})

export type AuthenticatorConfigRepresentation = Schema.Schema.Type<
  typeof AuthenticatorConfigRepresentationSchema
>

export const CertificateRepresentationSchema = Schema.Struct({
  certificate: Schema.optionalKey(Schema.String),
  kid: Schema.optionalKey(Schema.String),
  privateKey: Schema.optionalKey(Schema.String),
  publicKey: Schema.optionalKey(Schema.String),
})

export type CertificateRepresentation = Schema.Schema.Type<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  expiration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ClientInitialAccessCreatePresentation = Schema.Schema.Type<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  expiration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(Schema.String),
  remainingCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  token: Schema.optionalKey(Schema.String),
})

export type ClientInitialAccessPresentation = Schema.Schema.Type<
  typeof ClientInitialAccessPresentationSchema
>

export const RoleRepresentationCompositesSchema = Schema.Struct({
  client: Schema.optionalKey(Schema.Unknown),
  realm: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type RoleRepresentationComposites = Schema.Schema.Type<
  typeof RoleRepresentationCompositesSchema
>

export const RoleRepresentationSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Unknown),
  clientRole: Schema.optionalKey(Schema.Boolean),
  composite: Schema.optionalKey(Schema.Boolean),
  composites: Schema.optionalKey(RoleRepresentationCompositesSchema),
  containerId: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type RoleRepresentation = Schema.Schema.Type<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = Schema.Struct({
  client: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  mappings: Schema.optionalKey(Schema.Array(RoleRepresentationSchema)),
})

export type ClientMappingsRepresentation = Schema.Schema.Type<
  typeof ClientMappingsRepresentationSchema
>

type PolicyRepresentationType = {
  config?: { [key: string]: unknown }
  decisionStrategy?: 'AFFIRMATIVE' | 'UNANIMOUS' | 'CONSENSUS'
  description?: string
  id?: string
  logic?: 'POSITIVE' | 'NEGATIVE'
  name?: string
  owner?: string
  policies?: readonly string[]
  resources?: readonly string[]
  resourcesData?: readonly Schema.Schema.Type<typeof ResourceRepresentationSchema>[]
  scopes?: readonly string[]
  scopesData?: readonly Schema.Schema.Type<typeof ScopeRepresentationSchema>[]
  type?: string
}

export const PolicyRepresentationSchema: Schema.Codec<PolicyRepresentationType, unknown> =
  Schema.Struct({
    config: Schema.optionalKey(Schema.Unknown),
    decisionStrategy: Schema.optionalKey(
      Schema.Literals(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS']),
    ),
    description: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.String),
    logic: Schema.optionalKey(Schema.Literals(['POSITIVE', 'NEGATIVE'])),
    name: Schema.optionalKey(Schema.String),
    owner: Schema.optionalKey(Schema.String),
    policies: Schema.optionalKey(Schema.Array(Schema.String)),
    resources: Schema.optionalKey(Schema.Array(Schema.String)),
    resourcesData: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => ResourceRepresentationSchema)),
    ),
    scopes: Schema.optionalKey(Schema.Array(Schema.String)),
    scopesData: Schema.optionalKey(Schema.Array(Schema.suspend(() => ScopeRepresentationSchema))),
    type: Schema.optionalKey(Schema.String),
  })

export type PolicyRepresentation = Schema.Schema.Type<typeof PolicyRepresentationSchema>

type ResourceRepresentationType = {
  attributes?: { [key: string]: unknown }
  displayName?: string
  icon_uri?: string
  id?: string
  name?: string
  ownerManagedAccess?: boolean
  scopes?: readonly Schema.Schema.Type<typeof ScopeRepresentationSchema>[]
  type?: string
  uris?: readonly string[]
}

export const ResourceRepresentationSchema: Schema.Codec<ResourceRepresentationType, unknown> =
  Schema.Struct({
    attributes: Schema.optionalKey(Schema.Unknown),
    displayName: Schema.optionalKey(Schema.String),
    icon_uri: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    ownerManagedAccess: Schema.optionalKey(Schema.Boolean),
    scopes: Schema.optionalKey(Schema.Array(Schema.suspend(() => ScopeRepresentationSchema))),
    type: Schema.optionalKey(Schema.String),
    uris: Schema.optionalKey(Schema.Array(Schema.String)),
  })

export type ResourceRepresentation = Schema.Schema.Type<typeof ResourceRepresentationSchema>

type ScopeRepresentationType = {
  displayName?: string
  iconUri?: string
  id?: string
  name?: string
  policies?: readonly Schema.Schema.Type<typeof PolicyRepresentationSchema>[]
  resources?: readonly Schema.Schema.Type<typeof ResourceRepresentationSchema>[]
}

export const ScopeRepresentationSchema: Schema.Codec<ScopeRepresentationType, unknown> =
  Schema.Struct({
    displayName: Schema.optionalKey(Schema.String),
    iconUri: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    policies: Schema.optionalKey(Schema.Array(Schema.suspend(() => PolicyRepresentationSchema))),
    resources: Schema.optionalKey(Schema.Array(Schema.suspend(() => ResourceRepresentationSchema))),
  })

export type ScopeRepresentation = Schema.Schema.Type<typeof ScopeRepresentationSchema>

export const ResourceServerRepresentationSchema = Schema.Struct({
  allowRemoteResourceManagement: Schema.optionalKey(Schema.Boolean),
  clientId: Schema.optionalKey(Schema.String),
  decisionStrategy: Schema.optionalKey(Schema.Literals(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS'])),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  policies: Schema.optionalKey(Schema.Array(PolicyRepresentationSchema)),
  policyEnforcementMode: Schema.optionalKey(
    Schema.Literals(['ENFORCING', 'PERMISSIVE', 'DISABLED']),
  ),
  resources: Schema.optionalKey(Schema.Array(ResourceRepresentationSchema)),
  scopes: Schema.optionalKey(Schema.Array(ScopeRepresentationSchema)),
})

export type ResourceServerRepresentation = Schema.Schema.Type<
  typeof ResourceServerRepresentationSchema
>

export const ProtocolMapperRepresentationSchema = Schema.Struct({
  config: Schema.optionalKey(Schema.Unknown),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.String),
  protocolMapper: Schema.optionalKey(Schema.String),
})

export type ProtocolMapperRepresentation = Schema.Schema.Type<
  typeof ProtocolMapperRepresentationSchema
>

export const ClientRepresentationSchema = Schema.Struct({
  access: Schema.optionalKey(Schema.Unknown),
  adminUrl: Schema.optionalKey(Schema.String),
  alwaysDisplayInConsole: Schema.optionalKey(Schema.Boolean),
  attributes: Schema.optionalKey(Schema.Unknown),
  authenticationFlowBindingOverrides: Schema.optionalKey(Schema.Unknown),
  authorizationServicesEnabled: Schema.optionalKey(Schema.Boolean),
  authorizationSettings: Schema.optionalKey(ResourceServerRepresentationSchema),
  baseUrl: Schema.optionalKey(Schema.String),
  bearerOnly: Schema.optionalKey(Schema.Boolean),
  clientAuthenticatorType: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  consentRequired: Schema.optionalKey(Schema.Boolean),
  defaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  defaultRoles: Schema.optionalKey(Schema.Array(Schema.String)),
  description: Schema.optionalKey(Schema.String),
  directAccessGrantsEnabled: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean),
  frontchannelLogout: Schema.optionalKey(Schema.Boolean),
  fullScopeAllowed: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  implicitFlowEnabled: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  nodeReRegistrationTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  optionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  origin: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.String),
  protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
  publicClient: Schema.optionalKey(Schema.Boolean),
  redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
  registeredNodes: Schema.optionalKey(Schema.Unknown),
  registrationAccessToken: Schema.optionalKey(Schema.String),
  rootUrl: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  serviceAccountsEnabled: Schema.optionalKey(Schema.Boolean),
  standardFlowEnabled: Schema.optionalKey(Schema.Boolean),
  surrogateAuthRequired: Schema.optionalKey(Schema.Boolean),
  webOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ClientRepresentation = Schema.Schema.Type<typeof ClientRepresentationSchema>

export const ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema =
  Schema.Struct({
    containerId: Schema.optionalKey(Schema.String),
    containerName: Schema.optionalKey(Schema.String),
    containerType: Schema.optionalKey(Schema.String),
    mapperId: Schema.optionalKey(Schema.String),
    mapperName: Schema.optionalKey(Schema.String),
    protocolMapper: Schema.optionalKey(Schema.String),
  })

export type ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentation = Schema.Schema.Type<
  typeof ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema
>

export const ClientScopeRepresentationSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Unknown),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.String),
  protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
})

export type ClientScopeRepresentation = Schema.Schema.Type<typeof ClientScopeRepresentationSchema>

export const MultivaluedHashMapSchema = Schema.Struct({
  empty: Schema.optionalKey(Schema.Boolean),
  loadFactor: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  threshold: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type MultivaluedHashMap = Schema.Schema.Type<typeof MultivaluedHashMapSchema>

export const ComponentExportRepresentationSchema = Schema.Struct({
  config: Schema.optionalKey(MultivaluedHashMapSchema),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  subComponents: Schema.optionalKey(MultivaluedHashMapSchema),
  subType: Schema.optionalKey(Schema.String),
})

export type ComponentExportRepresentation = Schema.Schema.Type<
  typeof ComponentExportRepresentationSchema
>

export const ComponentRepresentationSchema = Schema.Struct({
  config: Schema.optionalKey(MultivaluedHashMapSchema),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  parentId: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  providerType: Schema.optionalKey(Schema.String),
  subType: Schema.optionalKey(Schema.String),
})

export type ComponentRepresentation = Schema.Schema.Type<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = Schema.Struct({
  helpText: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(Schema.Unknown),
  properties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
})

export type ComponentTypeRepresentation = Schema.Schema.Type<
  typeof ComponentTypeRepresentationSchema
>

export const CredentialRepresentationSchema = Schema.Struct({
  createdDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  credentialData: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  secretData: Schema.optionalKey(Schema.String),
  temporary: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
  userLabel: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type CredentialRepresentation = Schema.Schema.Type<typeof CredentialRepresentationSchema>

export const EventRepresentationSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(Schema.Unknown),
  error: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
  realmId: Schema.optionalKey(Schema.String),
  sessionId: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
})

export type EventRepresentation = Schema.Schema.Type<typeof EventRepresentationSchema>

export const FederatedIdentityRepresentationSchema = Schema.Struct({
  identityProvider: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userName: Schema.optionalKey(Schema.String),
})

export type FederatedIdentityRepresentation = Schema.Schema.Type<
  typeof FederatedIdentityRepresentationSchema
>

export const GlobalRequestResultSchema = Schema.Struct({
  failedRequests: Schema.optionalKey(Schema.Array(Schema.String)),
  successRequests: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type GlobalRequestResult = Schema.Schema.Type<typeof GlobalRequestResultSchema>

type GroupRepresentationType = {
  access?: { [key: string]: unknown }
  attributes?: { [key: string]: unknown }
  clientRoles?: { [key: string]: unknown }
  id?: string
  name?: string
  path?: string
  realmRoles?: readonly string[]
  subGroups?: readonly GroupRepresentationType[]
}

export const GroupRepresentationSchema: Schema.Codec<GroupRepresentationType, unknown> =
  Schema.Struct({
    access: Schema.optionalKey(Schema.Unknown),
    attributes: Schema.optionalKey(Schema.Unknown),
    clientRoles: Schema.optionalKey(Schema.Unknown),
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    path: Schema.optionalKey(Schema.String),
    realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
    subGroups: Schema.optionalKey(Schema.Array(Schema.suspend(() => GroupRepresentationSchema))),
  })

export type GroupRepresentation = Schema.Schema.Type<typeof GroupRepresentationSchema>

export const IdentityProviderMapperRepresentationSchema = Schema.Struct({
  config: Schema.optionalKey(Schema.Unknown),
  id: Schema.optionalKey(Schema.String),
  identityProviderAlias: Schema.optionalKey(Schema.String),
  identityProviderMapper: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type IdentityProviderMapperRepresentation = Schema.Schema.Type<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderRepresentationSchema = Schema.Struct({
  addReadTokenRoleOnCreate: Schema.optionalKey(Schema.Boolean),
  alias: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Unknown),
  displayName: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  firstBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
  internalId: Schema.optionalKey(Schema.String),
  linkOnly: Schema.optionalKey(Schema.Boolean),
  postBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  storeToken: Schema.optionalKey(Schema.Boolean),
  trustEmail: Schema.optionalKey(Schema.Boolean),
})

export type IdentityProviderRepresentation = Schema.Schema.Type<
  typeof IdentityProviderRepresentationSchema
>

export const KeyStoreConfigSchema = Schema.Struct({
  format: Schema.optionalKey(Schema.String),
  keyAlias: Schema.optionalKey(Schema.String),
  keyPassword: Schema.optionalKey(Schema.String),
  realmAlias: Schema.optionalKey(Schema.String),
  realmCertificate: Schema.optionalKey(Schema.Boolean),
  storePassword: Schema.optionalKey(Schema.String),
})

export type KeyStoreConfig = Schema.Schema.Type<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationKeyMetadataRepresentationSchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.String),
  certificate: Schema.optionalKey(Schema.String),
  kid: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  providerPriority: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  publicKey: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type KeysMetadataRepresentationKeyMetadataRepresentation = Schema.Schema.Type<
  typeof KeysMetadataRepresentationKeyMetadataRepresentationSchema
>

export const KeysMetadataRepresentationSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Unknown),
  keys: Schema.optionalKey(Schema.Array(KeysMetadataRepresentationKeyMetadataRepresentationSchema)),
})

export type KeysMetadataRepresentation = Schema.Schema.Type<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  resource: Schema.optionalKey(Schema.String),
  scopePermissions: Schema.optionalKey(Schema.Unknown),
})

export type ManagementPermissionReference = Schema.Schema.Type<
  typeof ManagementPermissionReferenceSchema
>

export const MappingsRepresentationSchema = Schema.Struct({
  clientMappings: Schema.optionalKey(Schema.Unknown),
  realmMappings: Schema.optionalKey(Schema.Array(RoleRepresentationSchema)),
})

export type MappingsRepresentation = Schema.Schema.Type<typeof MappingsRepresentationSchema>

export const MemoryInfoRepresentationSchema = Schema.Struct({
  free: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  freeFormated: Schema.optionalKey(Schema.String),
  freePercentage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  totalFormated: Schema.optionalKey(Schema.String),
  used: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  usedFormated: Schema.optionalKey(Schema.String),
})

export type MemoryInfoRepresentation = Schema.Schema.Type<typeof MemoryInfoRepresentationSchema>

export const RolesRepresentationSchema = Schema.Struct({
  client: Schema.optionalKey(Schema.Unknown),
  realm: Schema.optionalKey(Schema.Array(RoleRepresentationSchema)),
})

export type RolesRepresentation = Schema.Schema.Type<typeof RolesRepresentationSchema>

export const UserConsentRepresentationSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  createdDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  grantedClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  lastUpdatedDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type UserConsentRepresentation = Schema.Schema.Type<typeof UserConsentRepresentationSchema>

export const UserRepresentationSchema = Schema.Struct({
  access: Schema.optionalKey(Schema.Unknown),
  attributes: Schema.optionalKey(Schema.Unknown),
  clientConsents: Schema.optionalKey(Schema.Array(UserConsentRepresentationSchema)),
  clientRoles: Schema.optionalKey(Schema.Unknown),
  createdTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  credentials: Schema.optionalKey(Schema.Array(CredentialRepresentationSchema)),
  disableableCredentialTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  email: Schema.optionalKey(Schema.String),
  emailVerified: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean),
  federatedIdentities: Schema.optionalKey(Schema.Array(FederatedIdentityRepresentationSchema)),
  federationLink: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  groups: Schema.optionalKey(Schema.Array(Schema.String)),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  origin: Schema.optionalKey(Schema.String),
  realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
  requiredActions: Schema.optionalKey(Schema.Array(Schema.String)),
  self: Schema.optionalKey(Schema.String),
  serviceAccountClientId: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
})

export type UserRepresentation = Schema.Schema.Type<typeof UserRepresentationSchema>

export const PartialImportRepresentationSchema = Schema.Struct({
  clients: Schema.optionalKey(Schema.Array(ClientRepresentationSchema)),
  groups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
  identityProviders: Schema.optionalKey(Schema.Array(IdentityProviderRepresentationSchema)),
  ifResourceExists: Schema.optionalKey(Schema.String),
  policy: Schema.optionalKey(Schema.Literals(['SKIP', 'OVERWRITE', 'FAIL'])),
  roles: Schema.optionalKey(RolesRepresentationSchema),
  users: Schema.optionalKey(Schema.Array(UserRepresentationSchema)),
})

export type PartialImportRepresentation = Schema.Schema.Type<
  typeof PartialImportRepresentationSchema
>

export const PasswordPolicyTypeRepresentationSchema = Schema.Struct({
  configType: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  multipleSupported: Schema.optionalKey(Schema.Boolean),
})

export type PasswordPolicyTypeRepresentation = Schema.Schema.Type<
  typeof PasswordPolicyTypeRepresentationSchema
>

export const ProfileInfoRepresentationSchema = Schema.Struct({
  disabledFeatures: Schema.optionalKey(Schema.Array(Schema.String)),
  experimentalFeatures: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  previewFeatures: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ProfileInfoRepresentation = Schema.Schema.Type<typeof ProfileInfoRepresentationSchema>

export const ProviderRepresentationSchema = Schema.Struct({
  operationalInfo: Schema.optionalKey(Schema.Unknown),
  order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ProviderRepresentation = Schema.Schema.Type<typeof ProviderRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = Schema.Struct({
  adminEventsDetailsEnabled: Schema.optionalKey(Schema.Boolean),
  adminEventsEnabled: Schema.optionalKey(Schema.Boolean),
  enabledEventTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  eventsEnabled: Schema.optionalKey(Schema.Boolean),
  eventsExpiration: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  eventsListeners: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type RealmEventsConfigRepresentation = Schema.Schema.Type<
  typeof RealmEventsConfigRepresentationSchema
>

export const RequiredActionProviderRepresentationSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Unknown),
  defaultAction: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  providerId: Schema.optionalKey(Schema.String),
})

export type RequiredActionProviderRepresentation = Schema.Schema.Type<
  typeof RequiredActionProviderRepresentationSchema
>

export const ScopeMappingRepresentationSchema = Schema.Struct({
  client: Schema.optionalKey(Schema.String),
  clientScope: Schema.optionalKey(Schema.String),
  roles: Schema.optionalKey(Schema.Array(Schema.String)),
  self: Schema.optionalKey(Schema.String),
})

export type ScopeMappingRepresentation = Schema.Schema.Type<typeof ScopeMappingRepresentationSchema>

export const UserFederationMapperRepresentationSchema = Schema.Struct({
  config: Schema.optionalKey(Schema.Unknown),
  federationMapperType: Schema.optionalKey(Schema.String),
  federationProviderDisplayName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type UserFederationMapperRepresentation = Schema.Schema.Type<
  typeof UserFederationMapperRepresentationSchema
>

export const UserFederationProviderRepresentationSchema = Schema.Struct({
  changedSyncPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  config: Schema.optionalKey(Schema.Unknown),
  displayName: Schema.optionalKey(Schema.String),
  fullSyncPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(Schema.String),
  lastSync: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  providerName: Schema.optionalKey(Schema.String),
})

export type UserFederationProviderRepresentation = Schema.Schema.Type<
  typeof UserFederationProviderRepresentationSchema
>

export const RealmRepresentationSchema = Schema.Struct({
  accessCodeLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accessCodeLifespanLogin: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accessCodeLifespanUserAction: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accessTokenLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accessTokenLifespanForImplicitFlow: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accountTheme: Schema.optionalKey(Schema.String),
  actionTokenGeneratedByAdminLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  actionTokenGeneratedByUserLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  adminEventsDetailsEnabled: Schema.optionalKey(Schema.Boolean),
  adminEventsEnabled: Schema.optionalKey(Schema.Boolean),
  adminTheme: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Unknown),
  authenticationFlows: Schema.optionalKey(Schema.Array(AuthenticationFlowRepresentationSchema)),
  authenticatorConfig: Schema.optionalKey(Schema.Array(AuthenticatorConfigRepresentationSchema)),
  browserFlow: Schema.optionalKey(Schema.String),
  browserSecurityHeaders: Schema.optionalKey(Schema.Unknown),
  bruteForceProtected: Schema.optionalKey(Schema.Boolean),
  clientAuthenticationFlow: Schema.optionalKey(Schema.String),
  clientScopeMappings: Schema.optionalKey(Schema.Unknown),
  clientScopes: Schema.optionalKey(Schema.Array(ClientScopeRepresentationSchema)),
  clientSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  clientSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  clients: Schema.optionalKey(Schema.Array(ClientRepresentationSchema)),
  components: Schema.optionalKey(MultivaluedHashMapSchema),
  defaultDefaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  defaultGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  defaultLocale: Schema.optionalKey(Schema.String),
  defaultOptionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  defaultRoles: Schema.optionalKey(Schema.Array(Schema.String)),
  defaultSignatureAlgorithm: Schema.optionalKey(Schema.String),
  directGrantFlow: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  displayNameHtml: Schema.optionalKey(Schema.String),
  dockerAuthenticationFlow: Schema.optionalKey(Schema.String),
  duplicateEmailsAllowed: Schema.optionalKey(Schema.Boolean),
  editUsernameAllowed: Schema.optionalKey(Schema.Boolean),
  emailTheme: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  enabledEventTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  eventsEnabled: Schema.optionalKey(Schema.Boolean),
  eventsExpiration: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  eventsListeners: Schema.optionalKey(Schema.Array(Schema.String)),
  failureFactor: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  federatedUsers: Schema.optionalKey(Schema.Array(UserRepresentationSchema)),
  groups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
  id: Schema.optionalKey(Schema.String),
  identityProviderMappers: Schema.optionalKey(
    Schema.Array(IdentityProviderMapperRepresentationSchema),
  ),
  identityProviders: Schema.optionalKey(Schema.Array(IdentityProviderRepresentationSchema)),
  internationalizationEnabled: Schema.optionalKey(Schema.Boolean),
  keycloakVersion: Schema.optionalKey(Schema.String),
  loginTheme: Schema.optionalKey(Schema.String),
  loginWithEmailAllowed: Schema.optionalKey(Schema.Boolean),
  maxDeltaTimeSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  maxFailureWaitSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  minimumQuickLoginWaitSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offlineSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offlineSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offlineSessionMaxLifespanEnabled: Schema.optionalKey(Schema.Boolean),
  otpPolicyAlgorithm: Schema.optionalKey(Schema.String),
  otpPolicyDigits: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  otpPolicyInitialCounter: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  otpPolicyLookAheadWindow: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  otpPolicyPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  otpPolicyType: Schema.optionalKey(Schema.String),
  otpSupportedApplications: Schema.optionalKey(Schema.Array(Schema.String)),
  passwordPolicy: Schema.optionalKey(Schema.String),
  permanentLockout: Schema.optionalKey(Schema.Boolean),
  protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
  quickLoginCheckMilliSeconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  realm: Schema.optionalKey(Schema.String),
  refreshTokenMaxReuse: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  registrationAllowed: Schema.optionalKey(Schema.Boolean),
  registrationEmailAsUsername: Schema.optionalKey(Schema.Boolean),
  registrationFlow: Schema.optionalKey(Schema.String),
  rememberMe: Schema.optionalKey(Schema.Boolean),
  requiredActions: Schema.optionalKey(Schema.Array(RequiredActionProviderRepresentationSchema)),
  resetCredentialsFlow: Schema.optionalKey(Schema.String),
  resetPasswordAllowed: Schema.optionalKey(Schema.Boolean),
  revokeRefreshToken: Schema.optionalKey(Schema.Boolean),
  roles: Schema.optionalKey(RolesRepresentationSchema),
  scopeMappings: Schema.optionalKey(Schema.Array(ScopeMappingRepresentationSchema)),
  smtpServer: Schema.optionalKey(Schema.Unknown),
  sslRequired: Schema.optionalKey(Schema.String),
  ssoSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ssoSessionIdleTimeoutRememberMe: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ssoSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ssoSessionMaxLifespanRememberMe: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  supportedLocales: Schema.optionalKey(Schema.Array(Schema.String)),
  userFederationMappers: Schema.optionalKey(Schema.Array(UserFederationMapperRepresentationSchema)),
  userFederationProviders: Schema.optionalKey(
    Schema.Array(UserFederationProviderRepresentationSchema),
  ),
  userManagedAccessAllowed: Schema.optionalKey(Schema.Boolean),
  users: Schema.optionalKey(Schema.Array(UserRepresentationSchema)),
  verifyEmail: Schema.optionalKey(Schema.Boolean),
  waitIncrementSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  webAuthnPolicyAcceptableAaguids: Schema.optionalKey(Schema.Array(Schema.String)),
  webAuthnPolicyAttestationConveyancePreference: Schema.optionalKey(Schema.String),
  webAuthnPolicyAuthenticatorAttachment: Schema.optionalKey(Schema.String),
  webAuthnPolicyAvoidSameAuthenticatorRegister: Schema.optionalKey(Schema.Boolean),
  webAuthnPolicyCreateTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  webAuthnPolicyPasswordlessAcceptableAaguids: Schema.optionalKey(Schema.Array(Schema.String)),
  webAuthnPolicyPasswordlessAttestationConveyancePreference: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessAuthenticatorAttachment: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: Schema.optionalKey(Schema.Boolean),
  webAuthnPolicyPasswordlessCreateTimeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()),
  ),
  webAuthnPolicyPasswordlessRequireResidentKey: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessRpEntityName: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessRpId: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessSignatureAlgorithms: Schema.optionalKey(Schema.Array(Schema.String)),
  webAuthnPolicyPasswordlessUserVerificationRequirement: Schema.optionalKey(Schema.String),
  webAuthnPolicyRequireResidentKey: Schema.optionalKey(Schema.String),
  webAuthnPolicyRpEntityName: Schema.optionalKey(Schema.String),
  webAuthnPolicyRpId: Schema.optionalKey(Schema.String),
  webAuthnPolicySignatureAlgorithms: Schema.optionalKey(Schema.Array(Schema.String)),
  webAuthnPolicyUserVerificationRequirement: Schema.optionalKey(Schema.String),
})

export type RealmRepresentation = Schema.Schema.Type<typeof RealmRepresentationSchema>

export const SystemInfoRepresentationSchema = Schema.Struct({
  fileEncoding: Schema.optionalKey(Schema.String),
  javaHome: Schema.optionalKey(Schema.String),
  javaRuntime: Schema.optionalKey(Schema.String),
  javaVendor: Schema.optionalKey(Schema.String),
  javaVersion: Schema.optionalKey(Schema.String),
  javaVm: Schema.optionalKey(Schema.String),
  javaVmVersion: Schema.optionalKey(Schema.String),
  osArchitecture: Schema.optionalKey(Schema.String),
  osName: Schema.optionalKey(Schema.String),
  osVersion: Schema.optionalKey(Schema.String),
  serverTime: Schema.optionalKey(Schema.String),
  uptime: Schema.optionalKey(Schema.String),
  uptimeMillis: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  userDir: Schema.optionalKey(Schema.String),
  userLocale: Schema.optionalKey(Schema.String),
  userName: Schema.optionalKey(Schema.String),
  userTimezone: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
})

export type SystemInfoRepresentation = Schema.Schema.Type<typeof SystemInfoRepresentationSchema>

export const ServerInfoRepresentationSchema = Schema.Struct({
  builtinProtocolMappers: Schema.optionalKey(Schema.Unknown),
  clientImporters: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  clientInstallations: Schema.optionalKey(Schema.Unknown),
  componentTypes: Schema.optionalKey(Schema.Unknown),
  enums: Schema.optionalKey(Schema.Unknown),
  identityProviders: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  memoryInfo: Schema.optionalKey(MemoryInfoRepresentationSchema),
  passwordPolicies: Schema.optionalKey(Schema.Array(PasswordPolicyTypeRepresentationSchema)),
  profileInfo: Schema.optionalKey(ProfileInfoRepresentationSchema),
  protocolMapperTypes: Schema.optionalKey(Schema.Unknown),
  providers: Schema.optionalKey(Schema.Unknown),
  socialProviders: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  systemInfo: Schema.optionalKey(SystemInfoRepresentationSchema),
  themes: Schema.optionalKey(Schema.Unknown),
})

export type ServerInfoRepresentation = Schema.Schema.Type<typeof ServerInfoRepresentationSchema>

export const SpiInfoRepresentationSchema = Schema.Struct({
  internal: Schema.optionalKey(Schema.Boolean),
  providers: Schema.optionalKey(Schema.Unknown),
})

export type SpiInfoRepresentation = Schema.Schema.Type<typeof SpiInfoRepresentationSchema>

export const SynchronizationResultSchema = Schema.Struct({
  added: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  failed: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ignored: Schema.optionalKey(Schema.Boolean),
  removed: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  status: Schema.optionalKey(Schema.String),
  updated: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SynchronizationResult = Schema.Schema.Type<typeof SynchronizationResultSchema>

export const TestLdapConnectionRepresentationSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.String),
  bindCredential: Schema.optionalKey(Schema.String),
  bindDn: Schema.optionalKey(Schema.String),
  componentId: Schema.optionalKey(Schema.String),
  connectionTimeout: Schema.optionalKey(Schema.String),
  connectionUrl: Schema.optionalKey(Schema.String),
  startTls: Schema.optionalKey(Schema.String),
  useTruststoreSpi: Schema.optionalKey(Schema.String),
})

export type TestLdapConnectionRepresentation = Schema.Schema.Type<
  typeof TestLdapConnectionRepresentationSchema
>

export const UserSessionRepresentationSchema = Schema.Struct({
  clients: Schema.optionalKey(Schema.Unknown),
  id: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
  lastAccess: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  start: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  userId: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
})

export type UserSessionRepresentation = Schema.Schema.Type<typeof UserSessionRepresentationSchema>

export const AccessTokenSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerInfoRepresentationSchema),
})

export const postHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RealmRepresentationSchema),
})

export const getIdNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(RealmRepresentationSchema),
})

export const putRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(RealmRepresentationSchema),
})

export const deleteRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const getRealmAdminEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authClient: Schema.optionalKey(Schema.String),
      authIpAddress: Schema.optionalKey(Schema.String),
      authRealm: Schema.optionalKey(Schema.String),
      authUser: Schema.optionalKey(Schema.String),
      dateFrom: Schema.optionalKey(Schema.String),
      dateTo: Schema.optionalKey(Schema.String),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      operationTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      resourcePath: Schema.optionalKey(Schema.String),
      resourceTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AdminEventRepresentationSchema)),
})

export const deleteRealmAdminEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const deleteRealmAttackDetectionBruteForceUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const getRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
})

export const getRealmAuthenticationAuthenticatorProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)),
})

export const getRealmAuthenticationClientAuthenticatorProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)),
})

export const getRealmAuthenticationConfigDescriptionProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, providerId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AuthenticatorConfigInfoRepresentationSchema),
})

export const getRealmAuthenticationConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema),
})

export const putRealmAuthenticationConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema),
})

export const deleteRealmAuthenticationConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const postRealmAuthenticationExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(AuthenticationExecutionRepresentationSchema),
})

export const getRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
  ),
})

export const deleteRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
  ),
})

export const postRealmAuthenticationExecutionsExecutionIdConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema),
})

export const postRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
  ),
})

export const postRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
  ),
})

export const getRealmAuthenticationFlowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AuthenticationFlowRepresentationSchema)),
})

export const postRealmAuthenticationFlowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema),
})

export const postRealmAuthenticationFlowsFlowAliasCopyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, flowAlias: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, flowAlias: Schema.String }),
  ),
})

export const putRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, flowAlias: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AuthenticationExecutionInfoRepresentationSchema),
})

export const postRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, flowAlias: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, flowAlias: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRealmAuthenticationFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema),
})

export const putRealmAuthenticationFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema),
})

export const deleteRealmAuthenticationFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const getRealmAuthenticationFormActionProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)),
})

export const getRealmAuthenticationFormProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)),
})

export const getRealmAuthenticationPerClientConfigDescriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postRealmAuthenticationRegisterRequiredActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRealmAuthenticationRequiredActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RequiredActionProviderRepresentationSchema)),
})

export const getRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  response: Schema.toStandardSchemaV1(RequiredActionProviderRepresentationSchema),
})

export const putRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  json: Schema.toStandardSchemaV1(RequiredActionProviderRepresentationSchema),
})

export const deleteRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
})

export const postRealmAuthenticationRequiredActionsAliasLowerPriorityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
})

export const postRealmAuthenticationRequiredActionsAliasRaisePriorityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
})

export const getRealmAuthenticationUnregisteredRequiredActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)),
})

export const postRealmClearKeysCacheHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const postRealmClearRealmCacheHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const postRealmClearUserCacheHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const postRealmClientDescriptionConverterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientRepresentationSchema),
})

export const getRealmClientRegistrationPolicyProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ComponentTypeRepresentationSchema)),
})

export const getRealmClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)),
})

export const postRealmClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientScopeRepresentationSchema),
})

export const getRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
})

export const putRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
})

export const deleteRealmClientScopesId1ProtocolMappersModelsId2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
  ),
})

export const getRealmClientScopesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientScopeRepresentationSchema),
})

export const putRealmClientScopesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientScopeRepresentationSchema),
})

export const deleteRealmClientScopesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const postRealmClientScopesIdProtocolMappersAddModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
})

export const getRealmClientScopesIdProtocolMappersModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
})

export const postRealmClientScopesIdProtocolMappersModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
})

export const getRealmClientScopesIdProtocolMappersProtocolProtocolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, protocol: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
})

export const getRealmClientScopesIdScopeMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(MappingsRepresentationSchema),
})

export const getRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteRealmClientScopesIdScopeMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientScopesIdScopeMappingsClientsClientAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientScopesIdScopeMappingsClientsClientCompositeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteRealmClientScopesIdScopeMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientScopesIdScopeMappingsRealmAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientScopesIdScopeMappingsRealmCompositeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientSessionStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)),
})

export const getRealmClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientId: Schema.optionalKey(Schema.String),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      viewableOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientRepresentationSchema)),
})

export const postRealmClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientRepresentationSchema),
})

export const getRealmClientsInitialAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientInitialAccessPresentationSchema)),
})

export const postRealmClientsInitialAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientInitialAccessCreatePresentationSchema),
  response: Schema.toStandardSchemaV1(ClientInitialAccessPresentationSchema),
})

export const deleteRealmClientsInitialAccessIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const getRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
})

export const putRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
})

export const deleteRealmClientsId1ProtocolMappersModelsId2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
  ),
})

export const getRealmClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientRepresentationSchema),
})

export const putRealmClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientRepresentationSchema),
})

export const deleteRealmClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const getRealmClientsIdCertificatesAttrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CertificateRepresentationSchema),
})

export const postRealmClientsIdCertificatesAttrDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(KeyStoreConfigSchema),
})

export const postRealmClientsIdCertificatesAttrGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CertificateRepresentationSchema),
})

export const postRealmClientsIdCertificatesAttrGenerateAndDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(KeyStoreConfigSchema),
})

export const postRealmClientsIdCertificatesAttrUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CertificateRepresentationSchema),
})

export const postRealmClientsIdCertificatesAttrUploadCertificateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CertificateRepresentationSchema),
})

export const getRealmClientsIdClientSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(CredentialRepresentationSchema),
})

export const postRealmClientsIdClientSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(CredentialRepresentationSchema),
})

export const getRealmClientsIdDefaultClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)),
})

export const putRealmClientsIdDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const deleteRealmClientsIdDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope: Schema.optionalKey(Schema.String),
      userId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccessTokenSchema),
})

export const getRealmClientsIdEvaluateScopesProtocolMappersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema),
  ),
})

export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, id: Schema.String, roleContainerId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, id: Schema.String, roleContainerId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getRealmClientsIdInstallationProvidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, providerId: Schema.String }),
  ),
})

export const getRealmClientsIdManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putRealmClientsIdManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const postRealmClientsIdNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteRealmClientsIdNodesNodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, node: Schema.String }),
  ),
})

export const getRealmClientsIdOfflineSessionCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRealmClientsIdOfflineSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)),
})

export const getRealmClientsIdOptionalClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)),
})

export const putRealmClientsIdOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const deleteRealmClientsIdOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const postRealmClientsIdProtocolMappersAddModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
})

export const getRealmClientsIdProtocolMappersModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
})

export const postRealmClientsIdProtocolMappersModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
})

export const getRealmClientsIdProtocolMappersProtocolProtocolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, protocol: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
})

export const postRealmClientsIdPushRevocationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(GlobalRequestResultSchema),
})

export const postRealmClientsIdRegistrationAccessTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientRepresentationSchema),
})

export const getRealmClientsIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmClientsIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const getRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const putRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const deleteRealmClientsIdRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
  ),
})

export const getRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteRealmClientsIdRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientsIdRolesRoleNameCompositesClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      id: Schema.String,
      'role-name': Schema.String,
      client: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientsIdRolesRoleNameCompositesRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientsIdRolesRoleNameGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const getRealmClientsIdRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putRealmClientsIdRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const getRealmClientsIdRolesRoleNameUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)),
})

export const getRealmClientsIdScopeMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(MappingsRepresentationSchema),
})

export const getRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteRealmClientsIdScopeMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientsIdScopeMappingsClientsClientAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientsIdScopeMappingsClientsClientCompositeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteRealmClientsIdScopeMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientsIdScopeMappingsRealmAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientsIdScopeMappingsRealmCompositeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmClientsIdServiceAccountUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserRepresentationSchema),
})

export const getRealmClientsIdSessionCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRealmClientsIdTestNodesAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(GlobalRequestResultSchema),
})

export const getRealmClientsIdUserSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)),
})

export const getRealmComponentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      parent: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ComponentRepresentationSchema)),
})

export const postRealmComponentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ComponentRepresentationSchema),
})

export const getRealmComponentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ComponentRepresentationSchema),
})

export const putRealmComponentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(ComponentRepresentationSchema),
})

export const deleteRealmComponentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const getRealmComponentsIdSubComponentTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ComponentTypeRepresentationSchema)),
})

export const getRealmCredentialRegistratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getRealmDefaultDefaultClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)),
})

export const putRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const deleteRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const getRealmDefaultGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const putRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
})

export const deleteRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
})

export const getRealmDefaultOptionalClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)),
})

export const putRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const deleteRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const getRealmEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client: Schema.optionalKey(Schema.String),
      dateFrom: Schema.optionalKey(Schema.String),
      dateTo: Schema.optionalKey(Schema.String),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      ipAddress: Schema.optionalKey(Schema.String),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      user: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventRepresentationSchema)),
})

export const deleteRealmEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const getRealmEventsConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(RealmEventsConfigRepresentationSchema),
})

export const putRealmEventsConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(RealmEventsConfigRepresentationSchema),
})

export const getRealmGroupByPathPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, path: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const getRealmGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const postRealmGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const getRealmGroupsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      top: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRealmGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const putRealmGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const deleteRealmGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const postRealmGroupsIdChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const getRealmGroupsIdManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putRealmGroupsIdManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const getRealmGroupsIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)),
})

export const getRealmGroupsIdRoleMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(MappingsRepresentationSchema),
})

export const getRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteRealmGroupsIdRoleMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmGroupsIdRoleMappingsClientsClientAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmGroupsIdRoleMappingsClientsClientCompositeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteRealmGroupsIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmGroupsIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmGroupsIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmIdentityProviderImportConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRealmIdentityProviderInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(IdentityProviderRepresentationSchema)),
})

export const postRealmIdentityProviderInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema),
})

export const getRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  response: Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema),
})

export const putRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  json: Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema),
})

export const deleteRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
})

export const getRealmIdentityProviderInstancesAliasExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
})

export const getRealmIdentityProviderInstancesAliasManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putRealmIdentityProviderInstancesAliasManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const getRealmIdentityProviderInstancesAliasMapperTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
})

export const getRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(IdentityProviderMapperRepresentationSchema)),
})

export const postRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  json: Schema.toStandardSchemaV1(IdentityProviderMapperRepresentationSchema),
})

export const getRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(IdentityProviderMapperRepresentationSchema),
})

export const putRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(IdentityProviderMapperRepresentationSchema),
})

export const deleteRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
  ),
})

export const getRealmIdentityProviderProvidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, provider_id: Schema.String }),
  ),
})

export const getRealmKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(KeysMetadataRepresentationSchema),
})

export const postRealmLogoutAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const postRealmPartialExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      exportClients: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      exportGroupsAndRoles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RealmRepresentationSchema),
})

export const postRealmPartialImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(PartialImportRepresentationSchema),
})

export const postRealmPushRevocationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const getRealmRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const getRealmRolesByIdRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const putRealmRolesByIdRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const deleteRealmRolesByIdRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
})

export const getRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmRolesByIdRoleIdCompositesClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmRolesByIdRoleIdCompositesRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const getRealmRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const putRealmRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const deleteRealmRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
})

export const getRealmRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteRealmRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmRolesRoleNameCompositesClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmRolesRoleNameCompositesRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmRolesRoleNameGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const getRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const getRealmRolesRoleNameUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)),
})

export const deleteRealmSessionsSessionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, session: Schema.String })),
})

export const postRealmTestLDAPConnectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(TestLdapConnectionRepresentationSchema),
})

export const postRealmTestSMTPConnectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRealmUserStorageIdNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postRealmUserStorageIdRemoveImportedUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const postRealmUserStorageIdSyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(SynchronizationResultSchema),
})

export const postRealmUserStorageIdUnlinkUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const postRealmUserStorageParentIdMappersIdSyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, parentId: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ direction: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(SynchronizationResultSchema),
})

export const getRealmUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      email: Schema.optionalKey(Schema.String),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      firstName: Schema.optionalKey(Schema.String),
      lastName: Schema.optionalKey(Schema.String),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      search: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)),
})

export const postRealmUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(UserRepresentationSchema),
})

export const getRealmUsersManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putRealmUsersManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const getRealmUsersCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String),
      firstName: Schema.optionalKey(Schema.String),
      lastName: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getRealmUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserRepresentationSchema),
})

export const putRealmUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(UserRepresentationSchema),
})

export const deleteRealmUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const getRealmUsersIdConfiguredUserStorageCredentialTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getRealmUsersIdConsentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)),
})

export const deleteRealmUsersIdConsentsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
})

export const getRealmUsersIdCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(CredentialRepresentationSchema)),
})

export const deleteRealmUsersIdCredentialsCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, credentialId: Schema.String }),
  ),
})

export const postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        id: Schema.String,
        credentialId: Schema.String,
        newPreviousCredentialId: Schema.String,
      }),
    ),
  })

export const postRealmUsersIdCredentialsCredentialIdMoveToFirstHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, credentialId: Schema.String }),
  ),
})

export const putRealmUsersIdCredentialsCredentialIdUserLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, credentialId: Schema.String }),
  ),
})

export const putRealmUsersIdDisableCredentialTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putRealmUsersIdExecuteActionsEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      lifespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      redirect_uri: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getRealmUsersIdFederatedIdentityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(FederatedIdentityRepresentationSchema)),
})

export const postRealmUsersIdFederatedIdentityProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, provider: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(FederatedIdentityRepresentationSchema),
})

export const deleteRealmUsersIdFederatedIdentityProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, provider: Schema.String }),
  ),
})

export const getRealmUsersIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const getRealmUsersIdGroupsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putRealmUsersIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, groupId: Schema.String }),
  ),
})

export const deleteRealmUsersIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, groupId: Schema.String }),
  ),
})

export const postRealmUsersIdImpersonationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postRealmUsersIdLogoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const getRealmUsersIdOfflineSessionsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)),
})

export const putRealmUsersIdResetPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(CredentialRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(MappingsRepresentationSchema),
})

export const getRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteRealmUsersIdRoleMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmUsersIdRoleMappingsClientsClientAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmUsersIdRoleMappingsClientsClientCompositeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteRealmUsersIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmUsersIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getRealmUsersIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const putRealmUsersIdSendVerifyEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      redirect_uri: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getRealmUsersIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)),
})
