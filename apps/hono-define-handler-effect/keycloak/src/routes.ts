import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const LogicSchema = Schema.Literals(['POSITIVE', 'NEGATIVE'])

export type Logic = Schema.Schema.Type<typeof LogicSchema>

export const DecisionStrategySchema = Schema.Literals(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS'])

export type DecisionStrategy = Schema.Schema.Type<typeof DecisionStrategySchema>

export const ResourceOwnerRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type ResourceOwnerRepresentation = Schema.Schema.Type<
  typeof ResourceOwnerRepresentationSchema
>

type ResourceRepresentationType = {
  _id?: string
  name?: string
  uris?: readonly string[]
  type?: string
  scopes?: readonly Schema.Schema.Type<typeof ScopeRepresentationSchema>[]
  icon_uri?: string
  owner?: Schema.Schema.Type<typeof ResourceOwnerRepresentationSchema>
  ownerManagedAccess?: boolean
  displayName?: string
  attributes?: { [key: string]: readonly string[] }
  uri?: string
  scopesUma?: readonly Schema.Schema.Type<typeof ScopeRepresentationSchema>[]
}

export const ResourceRepresentationSchema: Schema.Codec<ResourceRepresentationType, unknown> =
  Schema.Struct({
    _id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    uris: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
    type: Schema.optionalKey(Schema.String),
    scopes: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => ScopeRepresentationSchema)).check(Schema.isUnique()),
    ),
    icon_uri: Schema.optionalKey(Schema.String),
    owner: Schema.optionalKey(ResourceOwnerRepresentationSchema.annotate({ readOnly: true })),
    ownerManagedAccess: Schema.optionalKey(Schema.Boolean),
    displayName: Schema.optionalKey(Schema.String),
    attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
    uri: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaDeprecated: true, writeOnly: true }),
    ),
    scopesUma: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => ScopeRepresentationSchema)).check(Schema.isUnique()),
    ),
  })

export type ResourceRepresentation = Schema.Schema.Type<typeof ResourceRepresentationSchema>

type ScopeRepresentationType = {
  id?: string
  name?: string
  iconUri?: string
  policies?: readonly Schema.Schema.Type<typeof PolicyRepresentationSchema>[]
  resources?: readonly Schema.Schema.Type<typeof ResourceRepresentationSchema>[]
  displayName?: string
}

export const ScopeRepresentationSchema: Schema.Codec<ScopeRepresentationType, unknown> =
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    iconUri: Schema.optionalKey(Schema.String),
    policies: Schema.optionalKey(Schema.Array(Schema.suspend(() => PolicyRepresentationSchema))),
    resources: Schema.optionalKey(Schema.Array(Schema.suspend(() => ResourceRepresentationSchema))),
    displayName: Schema.optionalKey(Schema.String),
  })

export type ScopeRepresentation = Schema.Schema.Type<typeof ScopeRepresentationSchema>

type PolicyRepresentationType = {
  id?: string
  name?: string
  description?: string
  type?: string
  policies?: readonly string[]
  resources?: readonly string[]
  scopes?: readonly string[]
  logic?: Schema.Schema.Type<typeof LogicSchema>
  decisionStrategy?: Schema.Schema.Type<typeof DecisionStrategySchema>
  owner?: string
  resourceType?: string
  resourcesData?: readonly Schema.Schema.Type<typeof ResourceRepresentationSchema>[]
  scopesData?: readonly Schema.Schema.Type<typeof ScopeRepresentationSchema>[]
  config?: { [key: string]: string }
}

export const PolicyRepresentationSchema: Schema.Codec<PolicyRepresentationType, unknown> =
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
    policies: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
    resources: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
    scopes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
    logic: Schema.optionalKey(LogicSchema),
    decisionStrategy: Schema.optionalKey(DecisionStrategySchema),
    owner: Schema.optionalKey(Schema.String),
    resourceType: Schema.optionalKey(Schema.String),
    resourcesData: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => ResourceRepresentationSchema)).check(Schema.isUnique()),
    ),
    scopesData: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => ScopeRepresentationSchema)).check(Schema.isUnique()),
    ),
    config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  })

export type PolicyRepresentation = Schema.Schema.Type<typeof PolicyRepresentationSchema>

export const AbstractPolicyRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  policies: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  resources: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  scopes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  logic: Schema.optionalKey(LogicSchema),
  decisionStrategy: Schema.optionalKey(DecisionStrategySchema),
  owner: Schema.optionalKey(Schema.String),
  resourceType: Schema.optionalKey(Schema.String),
  resourcesData: Schema.optionalKey(
    Schema.Array(ResourceRepresentationSchema).check(Schema.isUnique()),
  ),
  scopesData: Schema.optionalKey(Schema.Array(ScopeRepresentationSchema).check(Schema.isUnique())),
})

export type AbstractPolicyRepresentation = Schema.Schema.Type<
  typeof AbstractPolicyRepresentationSchema
>

export const AccessSchema = Schema.Struct({
  roles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  verify_caller: Schema.optionalKey(Schema.Boolean),
})

export type Access = Schema.Schema.Type<typeof AccessSchema>

export const PermissionSchema = Schema.Struct({
  rsid: Schema.optionalKey(Schema.String),
  rsname: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  claims: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String).check(Schema.isUnique())),
  ),
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const AuthorizationSchema = Schema.Struct({
  permissions: Schema.optionalKey(Schema.Array(PermissionSchema)),
})

export type Authorization = Schema.Schema.Type<typeof AuthorizationSchema>

export const ConfirmationSchema = Schema.Struct({
  'x5t#S256': Schema.optionalKey(Schema.String),
  jkt: Schema.optionalKey(Schema.String),
  'kc-jkt-type': Schema.optionalKey(Schema.String),
})

export type Confirmation = Schema.Schema.Type<typeof ConfirmationSchema>

export const AuthorizationDetailsJSONRepresentationSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  locations: Schema.optionalKey(Schema.Array(Schema.String)),
  actions: Schema.optionalKey(Schema.Array(Schema.String)),
  datatypes: Schema.optionalKey(Schema.Array(Schema.String)),
  identifier: Schema.optionalKey(Schema.String),
  privileges: Schema.optionalKey(Schema.Array(Schema.String)),
  customData: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
})

export type AuthorizationDetailsJSONRepresentation = Schema.Schema.Type<
  typeof AuthorizationDetailsJSONRepresentationSchema
>

export const AccessTokenSchema = Schema.Struct({
  jti: Schema.optionalKey(Schema.String),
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
  sub: Schema.optionalKey(Schema.String),
  typ: Schema.optionalKey(Schema.String),
  azp: Schema.optionalKey(Schema.String),
  otherClaims: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  nonce: Schema.optionalKey(Schema.String),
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
  sid: Schema.optionalKey(Schema.String),
  at_hash: Schema.optionalKey(Schema.String),
  c_hash: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  given_name: Schema.optionalKey(Schema.String),
  family_name: Schema.optionalKey(Schema.String),
  middle_name: Schema.optionalKey(Schema.String),
  nickname: Schema.optionalKey(Schema.String),
  preferred_username: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(Schema.String),
  picture: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  email_verified: Schema.optionalKey(Schema.Boolean),
  gender: Schema.optionalKey(Schema.String),
  birthdate: Schema.optionalKey(Schema.String),
  zoneinfo: Schema.optionalKey(Schema.String),
  locale: Schema.optionalKey(Schema.String),
  phone_number: Schema.optionalKey(Schema.String),
  phone_number_verified: Schema.optionalKey(Schema.Boolean),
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
  claims_locales: Schema.optionalKey(Schema.String),
  acr: Schema.optionalKey(Schema.String),
  s_hash: Schema.optionalKey(Schema.String),
  'trusted-certs': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  'allowed-origins': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  realm_access: Schema.optionalKey(AccessSchema),
  resource_access: Schema.optionalKey(
    Schema.Record(Schema.String, AccessSchema).annotate({ writeOnly: true }),
  ),
  authorization: Schema.optionalKey(AuthorizationSchema),
  cnf: Schema.optionalKey(ConfirmationSchema),
  scope: Schema.optionalKey(Schema.String),
  authorization_details: Schema.optionalKey(
    Schema.Array(AuthorizationDetailsJSONRepresentationSchema),
  ),
})

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = Schema.Struct({
  realmId: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
})

export type AuthDetailsRepresentation = Schema.Schema.Type<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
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
  realmId: Schema.optionalKey(Schema.String),
  authDetails: Schema.optionalKey(AuthDetailsRepresentationSchema),
  operationType: Schema.optionalKey(Schema.String),
  resourceType: Schema.optionalKey(Schema.String),
  resourcePath: Schema.optionalKey(Schema.String),
  representation: Schema.optionalKey(Schema.String),
  error: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type AdminEventRepresentation = Schema.Schema.Type<typeof AdminEventRepresentationSchema>

export const ProtocolMapperRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.String),
  protocolMapper: Schema.optionalKey(Schema.String),
  consentRequired: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  consentText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type ProtocolMapperRepresentation = Schema.Schema.Type<
  typeof ProtocolMapperRepresentationSchema
>

export const PolicyEnforcementModeSchema = Schema.Literals(['ENFORCING', 'PERMISSIVE', 'DISABLED'])

export type PolicyEnforcementMode = Schema.Schema.Type<typeof PolicyEnforcementModeSchema>

export const ResourceTypeSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  scopeAliases: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String).check(Schema.isUnique())),
  ),
  groupType: Schema.optionalKey(Schema.String),
})

export type ResourceType = Schema.Schema.Type<typeof ResourceTypeSchema>

export const AuthorizationSchemaSchema = Schema.Struct({
  resourceTypes: Schema.optionalKey(Schema.Record(Schema.String, ResourceTypeSchema)),
})

export type AuthorizationSchema = Schema.Schema.Type<typeof AuthorizationSchemaSchema>

export const ResourceServerRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  allowRemoteResourceManagement: Schema.optionalKey(Schema.Boolean),
  policyEnforcementMode: Schema.optionalKey(PolicyEnforcementModeSchema),
  resources: Schema.optionalKey(Schema.Array(ResourceRepresentationSchema)),
  policies: Schema.optionalKey(Schema.Array(PolicyRepresentationSchema)),
  scopes: Schema.optionalKey(Schema.Array(ScopeRepresentationSchema)),
  decisionStrategy: Schema.optionalKey(DecisionStrategySchema),
  authorizationSchema: Schema.optionalKey(AuthorizationSchemaSchema),
})

export type ResourceServerRepresentation = Schema.Schema.Type<
  typeof ResourceServerRepresentationSchema
>

export const ClaimRepresentationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.Boolean),
  username: Schema.optionalKey(Schema.Boolean),
  profile: Schema.optionalKey(Schema.Boolean),
  picture: Schema.optionalKey(Schema.Boolean),
  website: Schema.optionalKey(Schema.Boolean),
  email: Schema.optionalKey(Schema.Boolean),
  gender: Schema.optionalKey(Schema.Boolean),
  locale: Schema.optionalKey(Schema.Boolean),
  address: Schema.optionalKey(Schema.Boolean),
  phone: Schema.optionalKey(Schema.Boolean),
})

export type ClaimRepresentation = Schema.Schema.Type<typeof ClaimRepresentationSchema>

export const ApplicationRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  rootUrl: Schema.optionalKey(Schema.String),
  adminUrl: Schema.optionalKey(Schema.String),
  baseUrl: Schema.optionalKey(Schema.String),
  surrogateAuthRequired: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean),
  alwaysDisplayInConsole: Schema.optionalKey(Schema.Boolean),
  clientAuthenticatorType: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  registrationAccessToken: Schema.optionalKey(Schema.String),
  defaultRoles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
  webOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
  notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  bearerOnly: Schema.optionalKey(Schema.Boolean),
  consentRequired: Schema.optionalKey(Schema.Boolean),
  standardFlowEnabled: Schema.optionalKey(Schema.Boolean),
  implicitFlowEnabled: Schema.optionalKey(Schema.Boolean),
  directAccessGrantsEnabled: Schema.optionalKey(Schema.Boolean),
  serviceAccountsEnabled: Schema.optionalKey(Schema.Boolean),
  authorizationServicesEnabled: Schema.optionalKey(Schema.Boolean),
  directGrantsOnly: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  publicClient: Schema.optionalKey(Schema.Boolean),
  frontchannelLogout: Schema.optionalKey(Schema.Boolean),
  protocol: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  authenticationFlowBindingOverrides: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String),
  ),
  fullScopeAllowed: Schema.optionalKey(Schema.Boolean),
  nodeReRegistrationTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  registeredNodes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
  protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
  clientTemplate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  useTemplateConfig: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  useTemplateScope: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  useTemplateMappers: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  defaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  optionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  authorizationSettings: Schema.optionalKey(ResourceServerRepresentationSchema),
  access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  origin: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  claims: Schema.optionalKey(ClaimRepresentationSchema.annotate({ jsonSchemaDeprecated: true })),
}).annotate({ jsonSchemaDeprecated: true })

export type ApplicationRepresentation = Schema.Schema.Type<typeof ApplicationRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = Schema.Struct({
  authenticatorConfig: Schema.optionalKey(Schema.String),
  authenticator: Schema.optionalKey(Schema.String),
  authenticatorFlow: Schema.optionalKey(Schema.Boolean),
  requirement: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  autheticatorFlow: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  flowAlias: Schema.optionalKey(Schema.String),
  userSetupAllowed: Schema.optionalKey(Schema.Boolean),
})

export type AuthenticationExecutionExportRepresentation = Schema.Schema.Type<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  requirement: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  alias: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  requirementChoices: Schema.optionalKey(Schema.Array(Schema.String)),
  configurable: Schema.optionalKey(Schema.Boolean),
  authenticationFlow: Schema.optionalKey(Schema.Boolean),
  providerId: Schema.optionalKey(Schema.String),
  authenticationConfig: Schema.optionalKey(Schema.String),
  flowId: Schema.optionalKey(Schema.String),
  level: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type AuthenticationExecutionInfoRepresentation = Schema.Schema.Type<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = Schema.Struct({
  authenticatorConfig: Schema.optionalKey(Schema.String),
  authenticator: Schema.optionalKey(Schema.String),
  authenticatorFlow: Schema.optionalKey(Schema.Boolean),
  requirement: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  autheticatorFlow: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  id: Schema.optionalKey(Schema.String),
  flowId: Schema.optionalKey(Schema.String),
  parentFlow: Schema.optionalKey(Schema.String),
})

export type AuthenticationExecutionRepresentation = Schema.Schema.Type<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  alias: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  topLevel: Schema.optionalKey(Schema.Boolean),
  builtIn: Schema.optionalKey(Schema.Boolean),
  authenticationExecutions: Schema.optionalKey(
    Schema.Array(AuthenticationExecutionExportRepresentationSchema),
  ),
})

export type AuthenticationFlowRepresentation = Schema.Schema.Type<
  typeof AuthenticationFlowRepresentationSchema
>

export const ConfigPropertyRepresentationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  helpText: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.Unknown),
  options: Schema.optionalKey(Schema.Array(Schema.String)),
  secret: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Boolean),
  readOnly: Schema.optionalKey(Schema.Boolean),
})

export type ConfigPropertyRepresentation = Schema.Schema.Type<
  typeof ConfigPropertyRepresentationSchema
>

export const AuthenticatorConfigInfoRepresentationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  helpText: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
})

export type AuthenticatorConfigInfoRepresentation = Schema.Schema.Type<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  alias: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type AuthenticatorConfigRepresentation = Schema.Schema.Type<
  typeof AuthenticatorConfigRepresentationSchema
>

export const BruteForceStrategySchema = Schema.Literals(['LINEAR', 'MULTIPLE'])

export type BruteForceStrategy = Schema.Schema.Type<typeof BruteForceStrategySchema>

export const CertificateRepresentationSchema = Schema.Struct({
  privateKey: Schema.optionalKey(Schema.String),
  publicKey: Schema.optionalKey(Schema.String),
  certificate: Schema.optionalKey(Schema.String),
  kid: Schema.optionalKey(Schema.String),
  jwks: Schema.optionalKey(Schema.String),
})

export type CertificateRepresentation = Schema.Schema.Type<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = Schema.Struct({
  expiration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  webOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ClientInitialAccessCreatePresentation = Schema.Schema.Type<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  expiration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  remainingCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ClientInitialAccessPresentation = Schema.Schema.Type<
  typeof ClientInitialAccessPresentationSchema
>

export const CompositesSchema = Schema.Struct({
  realm: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  client: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  application: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type Composites = Schema.Schema.Type<typeof CompositesSchema>

export const RoleRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  scopeParamRequired: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  composite: Schema.optionalKey(Schema.Boolean),
  composites: Schema.optionalKey(CompositesSchema),
  clientRole: Schema.optionalKey(Schema.Boolean),
  containerId: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

export type RoleRepresentation = Schema.Schema.Type<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  client: Schema.optionalKey(Schema.String),
  mappings: Schema.optionalKey(Schema.Array(RoleRepresentationSchema)),
})

export type ClientMappingsRepresentation = Schema.Schema.Type<
  typeof ClientMappingsRepresentationSchema
>

export const RawJsonValueSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Unknown),
  empty: Schema.optionalKey(Schema.Boolean),
})

export type RawJsonValue = Schema.Schema.Type<typeof RawJsonValueSchema>

export const ClientPolicyConditionRepresentationSchema = Schema.Struct({
  condition: Schema.optionalKey(Schema.String),
  configuration: Schema.optionalKey(
    RawJsonValueSchema.annotate({ description: 'Configuration settings as a JSON object' }),
  ),
})

export type ClientPolicyConditionRepresentation = Schema.Schema.Type<
  typeof ClientPolicyConditionRepresentationSchema
>

export const ClientPolicyRepresentationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  mode: Schema.optionalKey(Schema.String),
  conditions: Schema.optionalKey(Schema.Array(ClientPolicyConditionRepresentationSchema)),
  profiles: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ClientPolicyRepresentation = Schema.Schema.Type<typeof ClientPolicyRepresentationSchema>

export const ClientPoliciesRepresentationSchema = Schema.Struct({
  policies: Schema.optionalKey(Schema.Array(ClientPolicyRepresentationSchema)),
  globalPolicies: Schema.optionalKey(Schema.Array(ClientPolicyRepresentationSchema)),
})

export type ClientPoliciesRepresentation = Schema.Schema.Type<
  typeof ClientPoliciesRepresentationSchema
>

export const ClientPolicyExecutorRepresentationSchema = Schema.Struct({
  executor: Schema.optionalKey(Schema.String),
  configuration: Schema.optionalKey(
    RawJsonValueSchema.annotate({ description: 'Configuration settings as a JSON object' }),
  ),
})

export type ClientPolicyExecutorRepresentation = Schema.Schema.Type<
  typeof ClientPolicyExecutorRepresentationSchema
>

export const ClientProfileRepresentationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  executors: Schema.optionalKey(Schema.Array(ClientPolicyExecutorRepresentationSchema)),
})

export type ClientProfileRepresentation = Schema.Schema.Type<
  typeof ClientProfileRepresentationSchema
>

export const ClientProfilesRepresentationSchema = Schema.Struct({
  profiles: Schema.optionalKey(Schema.Array(ClientProfileRepresentationSchema)),
  globalProfiles: Schema.optionalKey(Schema.Array(ClientProfileRepresentationSchema)),
})

export type ClientProfilesRepresentation = Schema.Schema.Type<
  typeof ClientProfilesRepresentationSchema
>

export const ClientRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  rootUrl: Schema.optionalKey(Schema.String),
  adminUrl: Schema.optionalKey(Schema.String),
  baseUrl: Schema.optionalKey(Schema.String),
  surrogateAuthRequired: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean),
  alwaysDisplayInConsole: Schema.optionalKey(Schema.Boolean),
  clientAuthenticatorType: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  registrationAccessToken: Schema.optionalKey(Schema.String),
  defaultRoles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
  webOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
  notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  bearerOnly: Schema.optionalKey(Schema.Boolean),
  consentRequired: Schema.optionalKey(Schema.Boolean),
  standardFlowEnabled: Schema.optionalKey(Schema.Boolean),
  implicitFlowEnabled: Schema.optionalKey(Schema.Boolean),
  directAccessGrantsEnabled: Schema.optionalKey(Schema.Boolean),
  serviceAccountsEnabled: Schema.optionalKey(Schema.Boolean),
  authorizationServicesEnabled: Schema.optionalKey(Schema.Boolean),
  directGrantsOnly: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  publicClient: Schema.optionalKey(Schema.Boolean),
  frontchannelLogout: Schema.optionalKey(Schema.Boolean),
  protocol: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  authenticationFlowBindingOverrides: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String),
  ),
  fullScopeAllowed: Schema.optionalKey(Schema.Boolean),
  nodeReRegistrationTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  registeredNodes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
  protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
  clientTemplate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  useTemplateConfig: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  useTemplateScope: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  useTemplateMappers: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  defaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  optionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  authorizationSettings: Schema.optionalKey(ResourceServerRepresentationSchema),
  access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  origin: Schema.optionalKey(Schema.String),
})

export type ClientRepresentation = Schema.Schema.Type<typeof ClientRepresentationSchema>

export const ClientScopeRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
})

export type ClientScopeRepresentation = Schema.Schema.Type<typeof ClientScopeRepresentationSchema>

export const ClientTemplateRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.String),
  fullScopeAllowed: Schema.optionalKey(Schema.Boolean),
  bearerOnly: Schema.optionalKey(Schema.Boolean),
  consentRequired: Schema.optionalKey(Schema.Boolean),
  standardFlowEnabled: Schema.optionalKey(Schema.Boolean),
  implicitFlowEnabled: Schema.optionalKey(Schema.Boolean),
  directAccessGrantsEnabled: Schema.optionalKey(Schema.Boolean),
  serviceAccountsEnabled: Schema.optionalKey(Schema.Boolean),
  publicClient: Schema.optionalKey(Schema.Boolean),
  frontchannelLogout: Schema.optionalKey(Schema.Boolean),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
}).annotate({ jsonSchemaDeprecated: true })

export type ClientTemplateRepresentation = Schema.Schema.Type<
  typeof ClientTemplateRepresentationSchema
>

export const PropertyConfigSchema = Schema.Struct({
  applicable: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.Unknown),
})

export type PropertyConfig = Schema.Schema.Type<typeof PropertyConfigSchema>

export const ClientTypeRepresentationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  parent: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Record(Schema.String, PropertyConfigSchema)),
})

export type ClientTypeRepresentation = Schema.Schema.Type<typeof ClientTypeRepresentationSchema>

export const ClientTypesRepresentationSchema = Schema.Struct({
  'client-types': Schema.optionalKey(Schema.Array(ClientTypeRepresentationSchema)),
  'global-client-types': Schema.optionalKey(Schema.Array(ClientTypeRepresentationSchema)),
})

export type ClientTypesRepresentation = Schema.Schema.Type<typeof ClientTypesRepresentationSchema>

export const MultivaluedHashMapStringStringSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
)

export type MultivaluedHashMapStringString = Schema.Schema.Type<
  typeof MultivaluedHashMapStringStringSchema
>

type ComponentExportRepresentationType = {
  id?: string
  name?: string
  providerId?: string
  subType?: string
  subComponents?: Schema.Schema.Type<
    typeof MultivaluedHashMapStringComponentExportRepresentationSchema
  >
  config?: Schema.Schema.Type<typeof MultivaluedHashMapStringStringSchema>
}

export const ComponentExportRepresentationSchema: Schema.Codec<
  ComponentExportRepresentationType,
  unknown
> = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  subType: Schema.optionalKey(Schema.String),
  subComponents: Schema.optionalKey(
    Schema.suspend(() => MultivaluedHashMapStringComponentExportRepresentationSchema),
  ),
  config: Schema.optionalKey(MultivaluedHashMapStringStringSchema),
})

export type ComponentExportRepresentation = Schema.Schema.Type<
  typeof ComponentExportRepresentationSchema
>

type MultivaluedHashMapStringComponentExportRepresentationType = {
  [key: string]: readonly Schema.Schema.Type<typeof ComponentExportRepresentationSchema>[]
}

export const MultivaluedHashMapStringComponentExportRepresentationSchema: Schema.Codec<
  MultivaluedHashMapStringComponentExportRepresentationType,
  unknown
> = Schema.Record(
  Schema.String,
  Schema.Array(Schema.suspend(() => ComponentExportRepresentationSchema)),
)

export type MultivaluedHashMapStringComponentExportRepresentation = Schema.Schema.Type<
  typeof MultivaluedHashMapStringComponentExportRepresentationSchema
>

export const ComponentRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  providerType: Schema.optionalKey(Schema.String),
  parentId: Schema.optionalKey(Schema.String),
  subType: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(MultivaluedHashMapStringStringSchema),
})

export type ComponentRepresentation = Schema.Schema.Type<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  helpText: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
  clientProperties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
})

export type ComponentTypeRepresentation = Schema.Schema.Type<
  typeof ComponentTypeRepresentationSchema
>

export const CredentialRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  userLabel: Schema.optionalKey(Schema.String),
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
  secretData: Schema.optionalKey(Schema.String),
  credentialData: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  value: Schema.optionalKey(Schema.String),
  temporary: Schema.optionalKey(Schema.Boolean),
  device: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  hashedSaltedValue: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  salt: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  hashIterations: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
  ),
  counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
  ),
  algorithm: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  digits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
  ),
  period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
  ),
  config: Schema.optionalKey(
    MultivaluedHashMapStringStringSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  federationLink: Schema.optionalKey(Schema.String),
})

export type CredentialRepresentation = Schema.Schema.Type<typeof CredentialRepresentationSchema>

export const DecisionEffectSchema = Schema.Literals(['PERMIT', 'DENY'])

export type DecisionEffect = Schema.Schema.Type<typeof DecisionEffectSchema>

type ErrorRepresentationType = {
  field?: string
  errorMessage?: string
  params?: readonly { [key: string]: unknown }[]
  errors?: readonly ErrorRepresentationType[]
}

export const ErrorRepresentationSchema: Schema.Codec<ErrorRepresentationType, unknown> =
  Schema.Struct({
    field: Schema.optionalKey(Schema.String),
    errorMessage: Schema.optionalKey(Schema.String),
    params: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    errors: Schema.optionalKey(Schema.Array(Schema.suspend(() => ErrorRepresentationSchema))),
  })

export type ErrorRepresentation = Schema.Schema.Type<typeof ErrorRepresentationSchema>

type PolicyResultRepresentationType = {
  policy?: Schema.Schema.Type<typeof PolicyRepresentationSchema>
  status?: Schema.Schema.Type<typeof DecisionEffectSchema>
  associatedPolicies?: readonly PolicyResultRepresentationType[]
  scopes?: readonly string[]
  resourceType?: string
}

export const PolicyResultRepresentationSchema: Schema.Codec<
  PolicyResultRepresentationType,
  unknown
> = Schema.Struct({
  policy: Schema.optionalKey(PolicyRepresentationSchema),
  status: Schema.optionalKey(DecisionEffectSchema),
  associatedPolicies: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PolicyResultRepresentationSchema)),
  ),
  scopes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  resourceType: Schema.optionalKey(Schema.String),
})

export type PolicyResultRepresentation = Schema.Schema.Type<typeof PolicyResultRepresentationSchema>

export const EvaluationResultRepresentationSchema = Schema.Struct({
  resource: Schema.optionalKey(ResourceRepresentationSchema),
  scopes: Schema.optionalKey(Schema.Array(ScopeRepresentationSchema)),
  policies: Schema.optionalKey(
    Schema.Array(PolicyResultRepresentationSchema).check(Schema.isUnique()),
  ),
  status: Schema.optionalKey(DecisionEffectSchema),
  allowedScopes: Schema.optionalKey(
    Schema.Array(ScopeRepresentationSchema).check(Schema.isUnique()),
  ),
  deniedScopes: Schema.optionalKey(
    Schema.Array(ScopeRepresentationSchema).check(Schema.isUnique()),
  ),
})

export type EvaluationResultRepresentation = Schema.Schema.Type<
  typeof EvaluationResultRepresentationSchema
>

export const EventRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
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
  realmId: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  sessionId: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
  error: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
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
  successRequests: Schema.optionalKey(Schema.Array(Schema.String)),
  failedRequests: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type GlobalRequestResult = Schema.Schema.Type<typeof GlobalRequestResultSchema>

type GroupRepresentationType = {
  id?: string
  name?: string
  description?: string
  path?: string
  parentId?: string
  subGroupCount?: number
  subGroups?: readonly GroupRepresentationType[]
  attributes?: { [key: string]: readonly string[] }
  realmRoles?: readonly string[]
  clientRoles?: { [key: string]: readonly string[] }
  access?: { [key: string]: boolean }
}

export const GroupRepresentationSchema: Schema.Codec<GroupRepresentationType, unknown> =
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(Schema.String),
    path: Schema.optionalKey(Schema.String),
    parentId: Schema.optionalKey(Schema.String),
    subGroupCount: Schema.optionalKey(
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
    subGroups: Schema.optionalKey(Schema.Array(Schema.suspend(() => GroupRepresentationSchema))),
    attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
    realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
    clientRoles: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
    access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  })

export type GroupRepresentation = Schema.Schema.Type<typeof GroupRepresentationSchema>

export const IDTokenSchema = Schema.Struct({
  jti: Schema.optionalKey(Schema.String),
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
  sub: Schema.optionalKey(Schema.String),
  typ: Schema.optionalKey(Schema.String),
  azp: Schema.optionalKey(Schema.String),
  otherClaims: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  nonce: Schema.optionalKey(Schema.String),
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
  sid: Schema.optionalKey(Schema.String),
  at_hash: Schema.optionalKey(Schema.String),
  c_hash: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  given_name: Schema.optionalKey(Schema.String),
  family_name: Schema.optionalKey(Schema.String),
  middle_name: Schema.optionalKey(Schema.String),
  nickname: Schema.optionalKey(Schema.String),
  preferred_username: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(Schema.String),
  picture: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  email_verified: Schema.optionalKey(Schema.Boolean),
  gender: Schema.optionalKey(Schema.String),
  birthdate: Schema.optionalKey(Schema.String),
  zoneinfo: Schema.optionalKey(Schema.String),
  locale: Schema.optionalKey(Schema.String),
  phone_number: Schema.optionalKey(Schema.String),
  phone_number_verified: Schema.optionalKey(Schema.Boolean),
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
  claims_locales: Schema.optionalKey(Schema.String),
  acr: Schema.optionalKey(Schema.String),
  s_hash: Schema.optionalKey(Schema.String),
})

export type IDToken = Schema.Schema.Type<typeof IDTokenSchema>

export const IdentityProviderMapperRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  identityProviderAlias: Schema.optionalKey(Schema.String),
  identityProviderMapper: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type IdentityProviderMapperRepresentation = Schema.Schema.Type<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderMapperTypeRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  category: Schema.optionalKey(Schema.String),
  helpText: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
})

export type IdentityProviderMapperTypeRepresentation = Schema.Schema.Type<
  typeof IdentityProviderMapperTypeRepresentationSchema
>

export const OrganizationIdentityProviderLinkRepresentationSchema = Schema.Struct({
  organizationId: Schema.optionalKey(Schema.String),
  autoMembership: Schema.optionalKey(Schema.Boolean),
  membershipType: Schema.optionalKey(Schema.String),
})

export type OrganizationIdentityProviderLinkRepresentation = Schema.Schema.Type<
  typeof OrganizationIdentityProviderLinkRepresentationSchema
>

export const IdentityProviderRepresentationSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  internalId: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  updateProfileFirstLoginMode: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaDeprecated: true }),
  ),
  trustEmail: Schema.optionalKey(Schema.Boolean),
  storeToken: Schema.optionalKey(Schema.Boolean),
  addReadTokenRoleOnCreate: Schema.optionalKey(Schema.Boolean),
  authenticateByDefault: Schema.optionalKey(Schema.Boolean),
  linkOnly: Schema.optionalKey(Schema.Boolean),
  hideOnLogin: Schema.optionalKey(Schema.Boolean),
  firstBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
  postBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
  organizationLinks: Schema.optionalKey(
    Schema.Array(OrganizationIdentityProviderLinkRepresentationSchema),
  ),
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  types: Schema.optionalKey(Schema.Array(Schema.String)),
  updateProfileFirstLogin: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
  ),
  organizationId: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaDeprecated: true, writeOnly: true }),
  ),
})

export type IdentityProviderRepresentation = Schema.Schema.Type<
  typeof IdentityProviderRepresentationSchema
>

export const IssuedVerifiableCredentialRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  credentialType: Schema.optionalKey(Schema.String),
  issuedAt: Schema.optionalKey(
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
  expiresAt: Schema.optionalKey(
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
  clientId: Schema.optionalKey(Schema.String),
  clientName: Schema.optionalKey(Schema.String),
  clientBaseUrl: Schema.optionalKey(Schema.String),
  revision: Schema.optionalKey(Schema.String),
})

export type IssuedVerifiableCredentialRepresentation = Schema.Schema.Type<
  typeof IssuedVerifiableCredentialRepresentationSchema
>

export const KeyUseSchema = Schema.Literals(['SIG', 'ENC', 'JWT_SVID'])

export type KeyUse = Schema.Schema.Type<typeof KeyUseSchema>

export const KeyMetadataRepresentationSchema = Schema.Struct({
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
  kid: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  algorithm: Schema.optionalKey(Schema.String),
  publicKey: Schema.optionalKey(Schema.String),
  certificate: Schema.optionalKey(Schema.String),
  use: Schema.optionalKey(KeyUseSchema),
  validTo: Schema.optionalKey(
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

export type KeyMetadataRepresentation = Schema.Schema.Type<typeof KeyMetadataRepresentationSchema>

export const KeyStoreConfigSchema = Schema.Struct({
  realmCertificate: Schema.optionalKey(Schema.Boolean),
  storePassword: Schema.optionalKey(Schema.String),
  keyPassword: Schema.optionalKey(Schema.String),
  keyAlias: Schema.optionalKey(Schema.String),
  realmAlias: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(Schema.String),
  keySize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  validity: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type KeyStoreConfig = Schema.Schema.Type<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  keys: Schema.optionalKey(Schema.Array(KeyMetadataRepresentationSchema)),
})

export type KeysMetadataRepresentation = Schema.Schema.Type<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  resource: Schema.optionalKey(Schema.String),
  scopePermissions: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type ManagementPermissionReference = Schema.Schema.Type<
  typeof ManagementPermissionReferenceSchema
>

export const MappingsRepresentationSchema = Schema.Struct({
  realmMappings: Schema.optionalKey(Schema.Array(RoleRepresentationSchema)),
  clientMappings: Schema.optionalKey(
    Schema.Record(Schema.String, ClientMappingsRepresentationSchema),
  ),
})

export type MappingsRepresentation = Schema.Schema.Type<typeof MappingsRepresentationSchema>

export const UserProfileAttributeMetadataSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  required: Schema.optionalKey(Schema.Boolean),
  readOnly: Schema.optionalKey(Schema.Boolean),
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  validators: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Unknown)),
  ),
  group: Schema.optionalKey(Schema.String),
  multivalued: Schema.optionalKey(Schema.Boolean),
  defaultValue: Schema.optionalKey(Schema.String),
})

export type UserProfileAttributeMetadata = Schema.Schema.Type<
  typeof UserProfileAttributeMetadataSchema
>

export const UserProfileAttributeGroupMetadataSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  displayHeader: Schema.optionalKey(Schema.String),
  displayDescription: Schema.optionalKey(Schema.String),
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
})

export type UserProfileAttributeGroupMetadata = Schema.Schema.Type<
  typeof UserProfileAttributeGroupMetadataSchema
>

export const UserProfileMetadataSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(UserProfileAttributeMetadataSchema)),
  groups: Schema.optionalKey(Schema.Array(UserProfileAttributeGroupMetadataSchema)),
})

export type UserProfileMetadata = Schema.Schema.Type<typeof UserProfileMetadataSchema>

export const UserConsentRepresentationSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  grantedClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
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
  grantedRealmRoles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
})

export type UserConsentRepresentation = Schema.Schema.Type<typeof UserConsentRepresentationSchema>

export const UserVerifiableCredentialRepresentationSchema = Schema.Struct({
  credentialScopeName: Schema.optionalKey(Schema.String),
  credentialConfigurationId: Schema.optionalKey(Schema.String),
  revision: Schema.optionalKey(Schema.String),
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
  updatedDate: Schema.optionalKey(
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
  userAttributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

export type UserVerifiableCredentialRepresentation = Schema.Schema.Type<
  typeof UserVerifiableCredentialRepresentationSchema
>

export const SocialLinkRepresentationSchema = Schema.Struct({
  socialProvider: Schema.optionalKey(Schema.String),
  socialUserId: Schema.optionalKey(Schema.String),
  socialUsername: Schema.optionalKey(Schema.String),
})

export type SocialLinkRepresentation = Schema.Schema.Type<typeof SocialLinkRepresentationSchema>

export const MembershipTypeSchema = Schema.Literals(['UNMANAGED', 'MANAGED'])

export type MembershipType = Schema.Schema.Type<typeof MembershipTypeSchema>

export const MemberRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  emailVerified: Schema.optionalKey(Schema.Boolean),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  userProfileMetadata: Schema.optionalKey(UserProfileMetadataSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  self: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(Schema.String),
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
  totp: Schema.optionalKey(Schema.Boolean),
  federationLink: Schema.optionalKey(Schema.String),
  serviceAccountClientId: Schema.optionalKey(Schema.String),
  credentials: Schema.optionalKey(Schema.Array(CredentialRepresentationSchema)),
  disableableCredentialTypes: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  requiredActions: Schema.optionalKey(Schema.Array(Schema.String)),
  federatedIdentities: Schema.optionalKey(Schema.Array(FederatedIdentityRepresentationSchema)),
  realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
  clientRoles: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  clientConsents: Schema.optionalKey(Schema.Array(UserConsentRepresentationSchema)),
  notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  verifiableCredentials: Schema.optionalKey(
    Schema.Array(UserVerifiableCredentialRepresentationSchema),
  ),
  issuedVerifiableCredentials: Schema.optionalKey(
    Schema.Array(IssuedVerifiableCredentialRepresentationSchema),
  ),
  applicationRoles: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      jsonSchemaDeprecated: true,
    }),
  ),
  socialLinks: Schema.optionalKey(
    Schema.Array(SocialLinkRepresentationSchema).annotate({ jsonSchemaDeprecated: true }),
  ),
  groups: Schema.optionalKey(Schema.Array(Schema.String)),
  access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  membershipType: Schema.optionalKey(MembershipTypeSchema),
})

export type MemberRepresentation = Schema.Schema.Type<typeof MemberRepresentationSchema>

export const OAuthClientRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  rootUrl: Schema.optionalKey(Schema.String),
  adminUrl: Schema.optionalKey(Schema.String),
  baseUrl: Schema.optionalKey(Schema.String),
  surrogateAuthRequired: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean),
  alwaysDisplayInConsole: Schema.optionalKey(Schema.Boolean),
  clientAuthenticatorType: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  registrationAccessToken: Schema.optionalKey(Schema.String),
  defaultRoles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
  webOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
  notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  bearerOnly: Schema.optionalKey(Schema.Boolean),
  consentRequired: Schema.optionalKey(Schema.Boolean),
  standardFlowEnabled: Schema.optionalKey(Schema.Boolean),
  implicitFlowEnabled: Schema.optionalKey(Schema.Boolean),
  directAccessGrantsEnabled: Schema.optionalKey(Schema.Boolean),
  serviceAccountsEnabled: Schema.optionalKey(Schema.Boolean),
  authorizationServicesEnabled: Schema.optionalKey(Schema.Boolean),
  directGrantsOnly: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  publicClient: Schema.optionalKey(Schema.Boolean),
  frontchannelLogout: Schema.optionalKey(Schema.Boolean),
  protocol: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  authenticationFlowBindingOverrides: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String),
  ),
  fullScopeAllowed: Schema.optionalKey(Schema.Boolean),
  nodeReRegistrationTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  registeredNodes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
  protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
  clientTemplate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  useTemplateConfig: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  useTemplateScope: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  useTemplateMappers: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  defaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  optionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  authorizationSettings: Schema.optionalKey(ResourceServerRepresentationSchema),
  access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  origin: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  claims: Schema.optionalKey(ClaimRepresentationSchema.annotate({ jsonSchemaDeprecated: true })),
}).annotate({ jsonSchemaDeprecated: true })

export type OAuthClientRepresentation = Schema.Schema.Type<typeof OAuthClientRepresentationSchema>

export const OrganizationDomainRepresentationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  verified: Schema.optionalKey(Schema.Boolean),
  identityProviderAlias: Schema.optionalKey(Schema.String),
  autoRedirect: Schema.optionalKey(Schema.Boolean),
})

export type OrganizationDomainRepresentation = Schema.Schema.Type<
  typeof OrganizationDomainRepresentationSchema
>

export const StatusSchema = Schema.Literals(['PENDING', 'EXPIRED'])

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OrganizationInvitationRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  organizationId: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  sentDate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  expiresAt: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  status: Schema.optionalKey(StatusSchema),
  inviteLink: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
})

export type OrganizationInvitationRepresentation = Schema.Schema.Type<
  typeof OrganizationInvitationRepresentationSchema
>

export const OrganizationRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  alias: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  description: Schema.optionalKey(Schema.String),
  redirectUrl: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  domains: Schema.optionalKey(
    Schema.Array(OrganizationDomainRepresentationSchema).check(Schema.isUnique()),
  ),
  members: Schema.optionalKey(Schema.Array(MemberRepresentationSchema)),
  identityProviders: Schema.optionalKey(Schema.Array(IdentityProviderRepresentationSchema)),
  groups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
})

export type OrganizationRepresentation = Schema.Schema.Type<typeof OrganizationRepresentationSchema>

export const PolicyEvaluationRequestSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
  ),
  resources: Schema.optionalKey(Schema.Array(ResourceRepresentationSchema)),
  resourceType: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  roleIds: Schema.optionalKey(Schema.Array(Schema.String)),
  entitlements: Schema.optionalKey(Schema.Boolean),
})

export type PolicyEvaluationRequest = Schema.Schema.Type<typeof PolicyEvaluationRequestSchema>

export const PolicyEvaluationResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(EvaluationResultRepresentationSchema)),
  entitlements: Schema.optionalKey(Schema.Boolean),
  status: Schema.optionalKey(DecisionEffectSchema),
  rpt: Schema.optionalKey(AccessTokenSchema),
})

export type PolicyEvaluationResponse = Schema.Schema.Type<typeof PolicyEvaluationResponseSchema>

export const PolicyProviderRepresentationSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  group: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
})

export type PolicyProviderRepresentation = Schema.Schema.Type<
  typeof PolicyProviderRepresentationSchema
>

export const ProtocolMapperEvaluationRepresentationSchema = Schema.Struct({
  mapperId: Schema.optionalKey(Schema.String),
  mapperName: Schema.optionalKey(Schema.String),
  containerId: Schema.optionalKey(Schema.String),
  containerName: Schema.optionalKey(Schema.String),
  containerType: Schema.optionalKey(Schema.String),
  protocolMapper: Schema.optionalKey(Schema.String),
})

export type ProtocolMapperEvaluationRepresentation = Schema.Schema.Type<
  typeof ProtocolMapperEvaluationRepresentationSchema
>

export const PublishedRealmRepresentationSchema = Schema.Struct({
  realm: Schema.optionalKey(Schema.String),
  public_key: Schema.optionalKey(Schema.String),
  'token-service': Schema.optionalKey(Schema.String),
  'account-service': Schema.optionalKey(Schema.String),
  'tokens-not-before': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PublishedRealmRepresentation = Schema.Schema.Type<
  typeof PublishedRealmRepresentationSchema
>

export const RealmEventsConfigRepresentationSchema = Schema.Struct({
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
  enabledEventTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  adminEventsEnabled: Schema.optionalKey(Schema.Boolean),
  adminEventsDetailsEnabled: Schema.optionalKey(Schema.Boolean),
})

export type RealmEventsConfigRepresentation = Schema.Schema.Type<
  typeof RealmEventsConfigRepresentationSchema
>

export const RolesRepresentationSchema = Schema.Struct({
  realm: Schema.optionalKey(Schema.Array(RoleRepresentationSchema)),
  client: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(RoleRepresentationSchema))),
  application: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(RoleRepresentationSchema)).annotate({
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type RolesRepresentation = Schema.Schema.Type<typeof RolesRepresentationSchema>

export const UserRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  emailVerified: Schema.optionalKey(Schema.Boolean),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  userProfileMetadata: Schema.optionalKey(UserProfileMetadataSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  self: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(Schema.String),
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
  totp: Schema.optionalKey(Schema.Boolean),
  federationLink: Schema.optionalKey(Schema.String),
  serviceAccountClientId: Schema.optionalKey(Schema.String),
  credentials: Schema.optionalKey(Schema.Array(CredentialRepresentationSchema)),
  disableableCredentialTypes: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  requiredActions: Schema.optionalKey(Schema.Array(Schema.String)),
  federatedIdentities: Schema.optionalKey(Schema.Array(FederatedIdentityRepresentationSchema)),
  realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
  clientRoles: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  clientConsents: Schema.optionalKey(Schema.Array(UserConsentRepresentationSchema)),
  notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  verifiableCredentials: Schema.optionalKey(
    Schema.Array(UserVerifiableCredentialRepresentationSchema),
  ),
  issuedVerifiableCredentials: Schema.optionalKey(
    Schema.Array(IssuedVerifiableCredentialRepresentationSchema),
  ),
  applicationRoles: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      jsonSchemaDeprecated: true,
    }),
  ),
  socialLinks: Schema.optionalKey(
    Schema.Array(SocialLinkRepresentationSchema).annotate({ jsonSchemaDeprecated: true }),
  ),
  groups: Schema.optionalKey(Schema.Array(Schema.String)),
  access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
})

export type UserRepresentation = Schema.Schema.Type<typeof UserRepresentationSchema>

export const ScopeMappingRepresentationSchema = Schema.Struct({
  self: Schema.optionalKey(Schema.String),
  client: Schema.optionalKey(Schema.String),
  clientTemplate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  clientScope: Schema.optionalKey(Schema.String),
  roles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export type ScopeMappingRepresentation = Schema.Schema.Type<typeof ScopeMappingRepresentationSchema>

export const UserFederationProviderRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  providerName: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  fullSyncPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  changedSyncPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  lastSync: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type UserFederationProviderRepresentation = Schema.Schema.Type<
  typeof UserFederationProviderRepresentationSchema
>

export const UserFederationMapperRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  federationProviderDisplayName: Schema.optionalKey(Schema.String),
  federationMapperType: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type UserFederationMapperRepresentation = Schema.Schema.Type<
  typeof UserFederationMapperRepresentationSchema
>

export const RequiredActionProviderRepresentationSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  defaultAction: Schema.optionalKey(Schema.Boolean),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type RequiredActionProviderRepresentation = Schema.Schema.Type<
  typeof RequiredActionProviderRepresentationSchema
>

export const RealmRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  realm: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  displayNameHtml: Schema.optionalKey(Schema.String),
  notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  defaultSignatureAlgorithm: Schema.optionalKey(Schema.String),
  revokeRefreshToken: Schema.optionalKey(Schema.Boolean),
  refreshTokenMaxReuse: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accessTokenLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accessTokenLifespanForImplicitFlow: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ssoSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ssoSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ssoSessionIdleTimeoutRememberMe: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ssoSessionMaxLifespanRememberMe: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offlineSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offlineSessionMaxLifespanEnabled: Schema.optionalKey(Schema.Boolean),
  offlineSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  clientSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  clientSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  clientOfflineSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  clientOfflineSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accessCodeLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accessCodeLifespanUserAction: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accessCodeLifespanLogin: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  actionTokenGeneratedByAdminLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  actionTokenGeneratedByUserLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  oauth2DeviceCodeLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  oauth2DevicePollingInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  enabled: Schema.optionalKey(Schema.Boolean),
  sslRequired: Schema.optionalKey(Schema.String),
  passwordCredentialGrantAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
  ),
  registrationAllowed: Schema.optionalKey(Schema.Boolean),
  registrationEmailAsUsername: Schema.optionalKey(Schema.Boolean),
  rememberMe: Schema.optionalKey(Schema.Boolean),
  verifyEmail: Schema.optionalKey(Schema.Boolean),
  loginWithEmailAllowed: Schema.optionalKey(Schema.Boolean),
  duplicateEmailsAllowed: Schema.optionalKey(Schema.Boolean),
  resetPasswordAllowed: Schema.optionalKey(Schema.Boolean),
  editUsernameAllowed: Schema.optionalKey(Schema.Boolean),
  userCacheEnabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  realmCacheEnabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  bruteForceProtected: Schema.optionalKey(Schema.Boolean),
  permanentLockout: Schema.optionalKey(Schema.Boolean),
  maxTemporaryLockouts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  bruteForceStrategy: Schema.optionalKey(BruteForceStrategySchema),
  maxFailureWaitSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  minimumQuickLoginWaitSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  waitIncrementSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
  maxDeltaTimeSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  failureFactor: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  maxSecondaryAuthFailures: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  privateKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  publicKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  certificate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  codeSecret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  roles: Schema.optionalKey(RolesRepresentationSchema),
  groups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
  defaultRoles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  defaultRole: Schema.optionalKey(RoleRepresentationSchema),
  adminPermissionsClient: Schema.optionalKey(ClientRepresentationSchema),
  defaultGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  requiredCredentials: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()).annotate({ jsonSchemaDeprecated: true }),
  ),
  passwordPolicy: Schema.optionalKey(Schema.String),
  otpPolicyType: Schema.optionalKey(Schema.String),
  otpPolicyAlgorithm: Schema.optionalKey(Schema.String),
  otpPolicyInitialCounter: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  otpPolicyDigits: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  otpPolicyLookAheadWindow: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  otpPolicyPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  otpPolicyCodeReusable: Schema.optionalKey(Schema.Boolean),
  otpSupportedApplications: Schema.optionalKey(Schema.Array(Schema.String)),
  localizationTexts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
  ),
  webAuthnPolicyRpEntityName: Schema.optionalKey(Schema.String),
  webAuthnPolicySignatureAlgorithms: Schema.optionalKey(Schema.Array(Schema.String)),
  webAuthnPolicyRpId: Schema.optionalKey(Schema.String),
  webAuthnPolicyAttestationConveyancePreference: Schema.optionalKey(Schema.String),
  webAuthnPolicyAuthenticatorAttachment: Schema.optionalKey(Schema.String),
  webAuthnPolicyRequireResidentKey: Schema.optionalKey(Schema.String),
  webAuthnPolicyResidentKey: Schema.optionalKey(Schema.String),
  webAuthnPolicyUserVerificationRequirement: Schema.optionalKey(Schema.String),
  webAuthnPolicyCreateTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  webAuthnPolicyAvoidSameAuthenticatorRegister: Schema.optionalKey(Schema.Boolean),
  webAuthnPolicyAcceptableAaguids: Schema.optionalKey(Schema.Array(Schema.String)),
  webAuthnPolicyExtraOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
  webAuthnPolicyPasswordlessRpEntityName: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessSignatureAlgorithms: Schema.optionalKey(Schema.Array(Schema.String)),
  webAuthnPolicyPasswordlessRpId: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessAttestationConveyancePreference: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessAuthenticatorAttachment: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessRequireResidentKey: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessResidentKey: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessUserVerificationRequirement: Schema.optionalKey(Schema.String),
  webAuthnPolicyPasswordlessCreateTimeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()),
  ),
  webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: Schema.optionalKey(Schema.Boolean),
  webAuthnPolicyPasswordlessAcceptableAaguids: Schema.optionalKey(Schema.Array(Schema.String)),
  webAuthnPolicyPasswordlessExtraOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
  webAuthnPolicyPasswordlessPasskeysEnabled: Schema.optionalKey(Schema.Boolean),
  webAuthnPolicyPasswordlessMediation: Schema.optionalKey(Schema.String),
  clientProfiles: Schema.optionalKey(ClientProfilesRepresentationSchema),
  clientPolicies: Schema.optionalKey(ClientPoliciesRepresentationSchema),
  users: Schema.optionalKey(Schema.Array(UserRepresentationSchema)),
  federatedUsers: Schema.optionalKey(Schema.Array(UserRepresentationSchema)),
  scopeMappings: Schema.optionalKey(Schema.Array(ScopeMappingRepresentationSchema)),
  clientScopeMappings: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(ScopeMappingRepresentationSchema)),
  ),
  clients: Schema.optionalKey(Schema.Array(ClientRepresentationSchema)),
  clientScopes: Schema.optionalKey(Schema.Array(ClientScopeRepresentationSchema)),
  defaultDefaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  defaultOptionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  browserSecurityHeaders: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  smtpServer: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  userFederationProviders: Schema.optionalKey(
    Schema.Array(UserFederationProviderRepresentationSchema),
  ),
  userFederationMappers: Schema.optionalKey(Schema.Array(UserFederationMapperRepresentationSchema)),
  loginTheme: Schema.optionalKey(Schema.String),
  accountTheme: Schema.optionalKey(Schema.String),
  adminTheme: Schema.optionalKey(Schema.String),
  emailTheme: Schema.optionalKey(Schema.String),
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
  enabledEventTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  adminEventsEnabled: Schema.optionalKey(Schema.Boolean),
  adminEventsDetailsEnabled: Schema.optionalKey(Schema.Boolean),
  identityProviders: Schema.optionalKey(Schema.Array(IdentityProviderRepresentationSchema)),
  identityProviderMappers: Schema.optionalKey(
    Schema.Array(IdentityProviderMapperRepresentationSchema),
  ),
  protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
  components: Schema.optionalKey(MultivaluedHashMapStringComponentExportRepresentationSchema),
  internationalizationEnabled: Schema.optionalKey(Schema.Boolean),
  supportedLocales: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  defaultLocale: Schema.optionalKey(Schema.String),
  authenticationFlows: Schema.optionalKey(Schema.Array(AuthenticationFlowRepresentationSchema)),
  authenticatorConfig: Schema.optionalKey(Schema.Array(AuthenticatorConfigRepresentationSchema)),
  requiredActions: Schema.optionalKey(Schema.Array(RequiredActionProviderRepresentationSchema)),
  browserFlow: Schema.optionalKey(Schema.String),
  registrationFlow: Schema.optionalKey(Schema.String),
  directGrantFlow: Schema.optionalKey(Schema.String),
  resetCredentialsFlow: Schema.optionalKey(Schema.String),
  clientAuthenticationFlow: Schema.optionalKey(Schema.String),
  dockerAuthenticationFlow: Schema.optionalKey(Schema.String),
  firstBrokerLoginFlow: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  keycloakVersion: Schema.optionalKey(Schema.String),
  userManagedAccessAllowed: Schema.optionalKey(Schema.Boolean),
  organizationsEnabled: Schema.optionalKey(Schema.Boolean),
  organizations: Schema.optionalKey(Schema.Array(OrganizationRepresentationSchema)),
  verifiableCredentialsEnabled: Schema.optionalKey(Schema.Boolean),
  adminPermissionsEnabled: Schema.optionalKey(Schema.Boolean),
  social: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  updateProfileOnInitialSocialLogin: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
  ),
  socialProviders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  applicationScopeMappings: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(ScopeMappingRepresentationSchema)).annotate({
      jsonSchemaDeprecated: true,
    }),
  ),
  applications: Schema.optionalKey(
    Schema.Array(ApplicationRepresentationSchema).annotate({ jsonSchemaDeprecated: true }),
  ),
  oauthClients: Schema.optionalKey(
    Schema.Array(OAuthClientRepresentationSchema).annotate({ jsonSchemaDeprecated: true }),
  ),
  clientTemplates: Schema.optionalKey(
    Schema.Array(ClientTemplateRepresentationSchema).annotate({ jsonSchemaDeprecated: true }),
  ),
  scimApiEnabled: Schema.optionalKey(Schema.Boolean),
})

export type RealmRepresentation = Schema.Schema.Type<typeof RealmRepresentationSchema>

export const RequiredActionConfigInfoRepresentationSchema = Schema.Struct({
  properties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
})

export type RequiredActionConfigInfoRepresentation = Schema.Schema.Type<
  typeof RequiredActionConfigInfoRepresentationSchema
>

export const RequiredActionConfigRepresentationSchema = Schema.Struct({
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type RequiredActionConfigRepresentation = Schema.Schema.Type<
  typeof RequiredActionConfigRepresentationSchema
>

export const SamlExampleResponseSchema = Schema.Struct({
  samlResponse: Schema.optionalKey(Schema.String),
})

export type SamlExampleResponse = Schema.Schema.Type<typeof SamlExampleResponseSchema>

export const StepExecutionStatusSchema = Schema.Literals(['COMPLETED', 'PENDING'])

export type StepExecutionStatus = Schema.Schema.Type<typeof StepExecutionStatusSchema>

export const UPAttributeRequiredSchema = Schema.Struct({
  roles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  scopes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export type UPAttributeRequired = Schema.Schema.Type<typeof UPAttributeRequiredSchema>

export const UPAttributePermissionsSchema = Schema.Struct({
  view: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  edit: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export type UPAttributePermissions = Schema.Schema.Type<typeof UPAttributePermissionsSchema>

export const UPAttributeSelectorSchema = Schema.Struct({
  scopes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export type UPAttributeSelector = Schema.Schema.Type<typeof UPAttributeSelectorSchema>

export const UPAttributeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  validations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Unknown)),
  ),
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  required: Schema.optionalKey(UPAttributeRequiredSchema),
  permissions: Schema.optionalKey(UPAttributePermissionsSchema),
  selector: Schema.optionalKey(UPAttributeSelectorSchema),
  group: Schema.optionalKey(Schema.String),
  multivalued: Schema.optionalKey(Schema.Boolean),
  defaultValue: Schema.optionalKey(Schema.String),
})

export type UPAttribute = Schema.Schema.Type<typeof UPAttributeSchema>

export const UPGroupSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  displayHeader: Schema.optionalKey(Schema.String),
  displayDescription: Schema.optionalKey(Schema.String),
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
})

export type UPGroup = Schema.Schema.Type<typeof UPGroupSchema>

export const UnmanagedAttributePolicySchema = Schema.Literals([
  'ENABLED',
  'ADMIN_VIEW',
  'ADMIN_EDIT',
])

export type UnmanagedAttributePolicy = Schema.Schema.Type<typeof UnmanagedAttributePolicySchema>

export const UPConfigSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(UPAttributeSchema)),
  groups: Schema.optionalKey(Schema.Array(UPGroupSchema)),
  unmanagedAttributePolicy: Schema.optionalKey(UnmanagedAttributePolicySchema),
})

export type UPConfig = Schema.Schema.Type<typeof UPConfigSchema>

export const UserSessionRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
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
  rememberMe: Schema.optionalKey(Schema.Boolean),
  clients: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  transientUser: Schema.optionalKey(Schema.Boolean),
})

export type UserSessionRepresentation = Schema.Schema.Type<typeof UserSessionRepresentationSchema>

export const VerifiableCredentialOfferActionConfigSchema = Schema.Struct({
  credentialConfigurationId: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  preAuthorized: Schema.optionalKey(Schema.Boolean),
})

export type VerifiableCredentialOfferActionConfig = Schema.Schema.Type<
  typeof VerifiableCredentialOfferActionConfigSchema
>

export const WorkflowConcurrencyRepresentationSchema = Schema.Struct({
  'cancel-in-progress': Schema.optionalKey(Schema.String),
  'restart-in-progress': Schema.optionalKey(Schema.String),
})

export type WorkflowConcurrencyRepresentation = Schema.Schema.Type<
  typeof WorkflowConcurrencyRepresentationSchema
>

export const WorkflowScheduleRepresentationSchema = Schema.Struct({
  after: Schema.optionalKey(Schema.String),
  'batch-size': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type WorkflowScheduleRepresentation = Schema.Schema.Type<
  typeof WorkflowScheduleRepresentationSchema
>

export const WorkflowStepRepresentationSchema = Schema.Struct({
  uses: Schema.optionalKey(Schema.String),
  after: Schema.optionalKey(Schema.String),
  'scheduled-at': Schema.optionalKey(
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
  status: Schema.optionalKey(StepExecutionStatusSchema),
  id: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(MultivaluedHashMapStringStringSchema),
})

export type WorkflowStepRepresentation = Schema.Schema.Type<typeof WorkflowStepRepresentationSchema>

export const WorkflowStateRepresentationSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type WorkflowStateRepresentation = Schema.Schema.Type<
  typeof WorkflowStateRepresentationSchema
>

export const WorkflowRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  on: Schema.optionalKey(Schema.String),
  schedule: Schema.optionalKey(WorkflowScheduleRepresentationSchema),
  concurrency: Schema.optionalKey(WorkflowConcurrencyRepresentationSchema),
  if: Schema.optionalKey(Schema.String),
  steps: Schema.optionalKey(Schema.Array(WorkflowStepRepresentationSchema)),
  state: Schema.optionalKey(WorkflowStateRepresentationSchema),
  with: Schema.optionalKey(MultivaluedHashMapStringStringSchema),
  cancelInProgress: Schema.optionalKey(Schema.String),
  restartInProgress: Schema.optionalKey(Schema.String),
})

export type WorkflowRepresentation = Schema.Schema.Type<typeof WorkflowRepresentationSchema>

export const getAdminRealmsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RealmRepresentationSchema)),
})

export const postAdminRealmsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getAdminRealmsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(RealmRepresentationSchema),
})

export const putAdminRealmsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(RealmRepresentationSchema),
})

export const deleteAdminRealmsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const getAdminRealmsRealmAdminEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authClient: Schema.optionalKey(Schema.String),
      authIpAddress: Schema.optionalKey(Schema.String),
      authRealm: Schema.optionalKey(Schema.String),
      authUser: Schema.optionalKey(Schema.String),
      dateFrom: Schema.optionalKey(Schema.String),
      dateTo: Schema.optionalKey(Schema.String),
      direction: Schema.optionalKey(Schema.String),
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

export const deleteAdminRealmsRealmAdminEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const deleteAdminRealmsRealmAttackDetectionBruteForceUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const getAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
})

export const deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
})

export const getAdminRealmsRealmAuthenticationAuthenticatorProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
})

export const getAdminRealmsRealmAuthenticationClientAuthenticatorProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
})

export const postAdminRealmsRealmAuthenticationConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema),
})

export const getAdminRealmsRealmAuthenticationConfigDescriptionProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, providerId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AuthenticatorConfigInfoRepresentationSchema),
})

export const getAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema),
})

export const putAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema),
})

export const deleteAdminRealmsRealmAuthenticationConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const postAdminRealmsRealmAuthenticationExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(AuthenticationExecutionRepresentationSchema),
})

export const getAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AuthenticationExecutionRepresentationSchema),
})

export const deleteAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
  ),
})

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema),
})

export const getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, executionId: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema),
})

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
    ),
  })

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
    ),
  })

export const getAdminRealmsRealmAuthenticationFlowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AuthenticationFlowRepresentationSchema)),
})

export const postAdminRealmsRealmAuthenticationFlowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema),
})

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, flowAlias: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, flowAlias: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(AuthenticationExecutionInfoRepresentationSchema),
  ),
})

export const putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, flowAlias: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AuthenticationExecutionInfoRepresentationSchema),
})

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, flowAlias: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
  })

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, flowAlias: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
})

export const getAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema),
})

export const putAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema),
})

export const deleteAdminRealmsRealmAuthenticationFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const getAdminRealmsRealmAuthenticationFormActionProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
})

export const getAdminRealmsRealmAuthenticationFormProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
})

export const getAdminRealmsRealmAuthenticationPerClientConfigDescriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Array(ConfigPropertyRepresentationSchema)),
  ),
})

export const postAdminRealmsRealmAuthenticationRegisterRequiredActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RequiredActionProviderRepresentationSchema)),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  response: Schema.toStandardSchemaV1(RequiredActionProviderRepresentationSchema),
})

export const putAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  json: Schema.toStandardSchemaV1(RequiredActionProviderRepresentationSchema),
})

export const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  response: Schema.toStandardSchemaV1(RequiredActionConfigRepresentationSchema),
})

export const putAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  json: Schema.toStandardSchemaV1(RequiredActionConfigRepresentationSchema),
})

export const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
})

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescriptionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    response: Schema.toStandardSchemaV1(RequiredActionConfigInfoRepresentationSchema),
  })

export const postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriorityHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  })

export const postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriorityHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  })

export const getAdminRealmsRealmAuthenticationUnregisteredRequiredActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.String))),
})

export const postAdminRealmsRealmClientDescriptionConverterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(ClientRepresentationSchema),
})

export const getAdminRealmsRealmClientPoliciesPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'include-global-policies': Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ClientPoliciesRepresentationSchema),
})

export const putAdminRealmsRealmClientPoliciesPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientPoliciesRepresentationSchema),
})

export const getAdminRealmsRealmClientPoliciesProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'include-global-profiles': Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ClientProfilesRepresentationSchema),
})

export const putAdminRealmsRealmClientPoliciesProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientProfilesRepresentationSchema),
})

export const getAdminRealmsRealmClientRegistrationPolicyProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ComponentTypeRepresentationSchema)),
})

export const getAdminRealmsRealmClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)),
})

export const postAdminRealmsRealmClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientScopeRepresentationSchema),
})

export const getAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ClientScopeRepresentationSchema),
})

export const putAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ClientScopeRepresentationSchema),
})

export const deleteAdminRealmsRealmClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
  ),
})

export const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModelsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
  })

export const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String, id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
  })

export const putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String, id: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
  })

export const deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String, id: Schema.String }),
    ),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        protocol: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MappingsRepresentationSchema),
})

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        client: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        client: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        client: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        client: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        client: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  },
)

export const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailableHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmCompositeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientSessionStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.String))),
})

export const getAdminRealmsRealmClientTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)),
})

export const postAdminRealmsRealmClientTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientScopeRepresentationSchema),
})

export const getAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ClientScopeRepresentationSchema),
})

export const putAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ClientScopeRepresentationSchema),
})

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
  ),
})

export const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModelsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String, id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
  })

export const putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String, id: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String, id: Schema.String }),
    ),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        protocol: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MappingsRepresentationSchema),
})

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        client: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        client: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        client: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        client: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-scope-id': Schema.String,
        client: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailableHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmCompositeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientTypesRepresentationSchema),
})

export const putAdminRealmsRealmClientTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientTypesRepresentationSchema),
})

export const getAdminRealmsRealmClientsHandler = defineHandler({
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
      q: Schema.optionalKey(Schema.String),
      search: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      viewableOnly: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientRepresentationSchema)),
})

export const postAdminRealmsRealmClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientRepresentationSchema),
})

export const getAdminRealmsRealmClientsInitialAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientInitialAccessPresentationSchema)),
})

export const postAdminRealmsRealmClientsInitialAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientInitialAccessCreatePresentationSchema),
  response: Schema.toStandardSchemaV1(ClientInitialAccessCreatePresentationSchema),
})

export const deleteAdminRealmsRealmClientsInitialAccessIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const getAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ClientRepresentationSchema),
})

export const putAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ClientRepresentationSchema),
})

export const deleteAdminRealmsRealmClientsClientUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ResourceServerRepresentationSchema),
})

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ResourceServerRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ResourceServerRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        fields: Schema.optionalKey(Schema.String),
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
        max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        name: Schema.optionalKey(Schema.String),
        owner: Schema.optionalKey(Schema.String),
        permission: Schema.optionalKey(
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
        policyId: Schema.optionalKey(Schema.String),
        resource: Schema.optionalKey(Schema.String),
        resourceType: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(AbstractPolicyRepresentationSchema)),
  })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.String),
  })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(PolicyEvaluationRequestSchema),
    response: Schema.toStandardSchemaV1(PolicyEvaluationResponseSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProvidersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(PolicyProviderRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearchHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        fields: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(AbstractPolicyRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(Schema.String),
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
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      name: Schema.optionalKey(Schema.String),
      owner: Schema.optionalKey(Schema.String),
      permission: Schema.optionalKey(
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
      policyId: Schema.optionalKey(Schema.String),
      resource: Schema.optionalKey(Schema.String),
      resourceType: Schema.optionalKey(Schema.String),
      scope: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AbstractPolicyRepresentationSchema)),
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(PolicyEvaluationRequestSchema),
    response: Schema.toStandardSchemaV1(PolicyEvaluationResponseSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProvidersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(PolicyProviderRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearchHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        fields: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(AbstractPolicyRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        _id: Schema.optionalKey(Schema.String),
        deep: Schema.optionalKey(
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
        exactName: Schema.optionalKey(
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
        matchingUri: Schema.optionalKey(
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
        max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        name: Schema.optionalKey(Schema.String),
        owner: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        uri: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(ResourceRepresentationSchema)),
  },
)

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        _id: Schema.optionalKey(Schema.String),
        deep: Schema.optionalKey(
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
        exactName: Schema.optionalKey(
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
        matchingUri: Schema.optionalKey(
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
        max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        name: Schema.optionalKey(Schema.String),
        owner: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        uri: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ResourceRepresentationSchema),
    response: Schema.toStandardSchemaV1(ResourceRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearchHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        _id: Schema.optionalKey(Schema.String),
        deep: Schema.optionalKey(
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
        exactName: Schema.optionalKey(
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
        matchingUri: Schema.optionalKey(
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
        max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        name: Schema.optionalKey(Schema.String),
        owner: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        uri: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ResourceRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'resource-id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        _id: Schema.optionalKey(Schema.String),
        deep: Schema.optionalKey(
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
        exactName: Schema.optionalKey(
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
        matchingUri: Schema.optionalKey(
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
        max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        name: Schema.optionalKey(Schema.String),
        owner: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        uri: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ResourceRepresentationSchema),
  })

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'resource-id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        _id: Schema.optionalKey(Schema.String),
        deep: Schema.optionalKey(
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
        exactName: Schema.optionalKey(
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
        matchingUri: Schema.optionalKey(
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
        max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        name: Schema.optionalKey(Schema.String),
        owner: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        uri: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ResourceRepresentationSchema),
  })

export const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'resource-id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        _id: Schema.optionalKey(Schema.String),
        deep: Schema.optionalKey(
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
        exactName: Schema.optionalKey(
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
        matchingUri: Schema.optionalKey(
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
        max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        name: Schema.optionalKey(Schema.String),
        owner: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        uri: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'resource-id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        _id: Schema.optionalKey(Schema.String),
        deep: Schema.optionalKey(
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
        exactName: Schema.optionalKey(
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
        matchingUri: Schema.optionalKey(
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
        max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        name: Schema.optionalKey(Schema.String),
        owner: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        uri: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'resource-id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        _id: Schema.optionalKey(Schema.String),
        deep: Schema.optionalKey(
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
        exactName: Schema.optionalKey(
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
        matchingUri: Schema.optionalKey(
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
        max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        name: Schema.optionalKey(Schema.String),
        owner: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        uri: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(PolicyRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'resource-id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        _id: Schema.optionalKey(Schema.String),
        deep: Schema.optionalKey(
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
        exactName: Schema.optionalKey(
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
        matchingUri: Schema.optionalKey(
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
        max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        name: Schema.optionalKey(Schema.String),
        owner: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        uri: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(ScopeRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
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
      name: Schema.optionalKey(Schema.String),
      scopeId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScopeRepresentationSchema)),
})

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ScopeRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearchHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(Schema.Array(ScopeRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'scope-id': Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(ScopeRepresentationSchema),
  })

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'scope-id': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ScopeRepresentationSchema),
  })

export const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'scope-id': Schema.String,
      }),
    ),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'scope-id': Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(PolicyRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResourcesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'scope-id': Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(ResourceRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettingsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(ResourceServerRepresentationSchema),
  },
)

export const getAdminRealmsRealmClientsClientUuidCertificatesAttrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CertificateRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(KeyStoreConfigSchema),
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CertificateRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownloadHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(KeyStoreConfigSchema),
  })

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CertificateRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(CertificateRepresentationSchema),
  })

export const getAdminRealmsRealmClientsClientUuidClientSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CredentialRepresentationSchema),
})

export const postAdminRealmsRealmClientsClientUuidClientSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CredentialRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CredentialRepresentationSchema),
})

export const deleteAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
})

export const getAdminRealmsRealmClientsClientUuidDefaultClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)),
})

export const putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        clientScopeId: Schema.String,
      }),
    ),
  })

export const deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        clientScopeId: Schema.String,
      }),
    ),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessTokenHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        audience: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        userId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(AccessTokenSchema),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdTokenHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        audience: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        userId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(IDTokenSchema),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponseHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        audience: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
        userId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(SamlExampleResponseSchema),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfoHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        scope: Schema.optionalKey(Schema.String),
        userId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Struct({})),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperEvaluationRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        roleContainerId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        roleContainerId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        providerId: Schema.String,
      }),
    ),
  })

export const getAdminRealmsRealmClientsClientUuidManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putAdminRealmsRealmClientsClientUuidManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const postAdminRealmsRealmClientsClientUuidNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const deleteAdminRealmsRealmClientsClientUuidNodesNodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, node: Schema.String }),
  ),
})

export const getAdminRealmsRealmClientsClientUuidOfflineSessionCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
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
  ),
})

export const getAdminRealmsRealmClientsClientUuidOfflineSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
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
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)),
})

export const getAdminRealmsRealmClientsClientUuidOptionalClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)),
})

export const putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        clientScopeId: Schema.String,
      }),
    ),
  })

export const deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        clientScopeId: Schema.String,
      }),
    ),
  })

export const postAdminRealmsRealmClientsClientUuidProtocolMappersAddModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
})

export const postAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
})

export const putAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema),
})

export const deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, id: Schema.String }),
  ),
})

export const getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocolHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        protocol: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)),
  })

export const postAdminRealmsRealmClientsClientUuidPushRevocationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GlobalRequestResultSchema),
})

export const postAdminRealmsRealmClientsClientUuidRegistrationAccessTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ClientRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmClientsClientUuidRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      'client-uuid': Schema.String,
      'role-name': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const putAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      'client-uuid': Schema.String,
      'role-name': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      'client-uuid': Schema.String,
      'role-name': Schema.String,
    }),
  ),
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      'client-uuid': Schema.String,
      'role-name': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      'client-uuid': Schema.String,
      'role-name': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      'client-uuid': Schema.String,
      'role-name': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuidHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'role-name': Schema.String,
        targetClientUuid: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealmHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'role-name': Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      'client-uuid': Schema.String,
      'role-name': Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'role-name': Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  })

export const putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'client-uuid': Schema.String,
        'role-name': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
    response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      'client-uuid': Schema.String,
      'role-name': Schema.String,
    }),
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
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)),
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MappingsRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, client: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, client: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  },
)

export const deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, client: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailableHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, client: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientCompositeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, client: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailableHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  },
)

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmCompositeHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  },
)

export const getAdminRealmsRealmClientsClientUuidServiceAccountUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(UserRepresentationSchema),
})

export const getAdminRealmsRealmClientsClientUuidSessionCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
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
  ),
})

export const getAdminRealmsRealmClientsClientUuidTestNodesAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GlobalRequestResultSchema),
})

export const getAdminRealmsRealmClientsClientUuidUserSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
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
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)),
})

export const getAdminRealmsRealmComponentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      parent: Schema.optionalKey(Schema.String),
      providerId: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ComponentRepresentationSchema)),
})

export const postAdminRealmsRealmComponentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ComponentRepresentationSchema),
})

export const getAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ComponentRepresentationSchema),
})

export const putAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(ComponentRepresentationSchema),
})

export const deleteAdminRealmsRealmComponentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const getAdminRealmsRealmComponentsIdSubComponentTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ComponentTypeRepresentationSchema)),
})

export const getAdminRealmsRealmCredentialRegistratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getAdminRealmsRealmDefaultDefaultClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)),
})

export const putAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const getAdminRealmsRealmDefaultGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const putAdminRealmsRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
})

export const deleteAdminRealmsRealmDefaultGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
})

export const getAdminRealmsRealmDefaultOptionalClientScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)),
})

export const putAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
  ),
})

export const getAdminRealmsRealmEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client: Schema.optionalKey(Schema.String),
      dateFrom: Schema.optionalKey(Schema.String),
      dateTo: Schema.optionalKey(Schema.String),
      direction: Schema.optionalKey(Schema.String),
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
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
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

export const deleteAdminRealmsRealmEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
})

export const getAdminRealmsRealmEventsConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(RealmEventsConfigRepresentationSchema),
})

export const putAdminRealmsRealmEventsConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(RealmEventsConfigRepresentationSchema),
})

export const getAdminRealmsRealmGroupByPathPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, path: Schema.String.check(Schema.isPattern(/.*/)) }),
  ),
  response: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const getAdminRealmsRealmGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      exact: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
      populateHierarchy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      q: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      subGroupsCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const postAdminRealmsRealmGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const getAdminRealmsRealmGroupsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      top: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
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
  ),
})

export const getAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const putAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const deleteAdminRealmsRealmGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
})

export const getAdminRealmsRealmGroupsGroupIdChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      exact: Schema.optionalKey(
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
      first: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      search: Schema.optionalKey(Schema.String),
      subGroupsCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const postAdminRealmsRealmGroupsGroupIdChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const getAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const getAdminRealmsRealmGroupsGroupIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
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
  response: Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MappingsRepresentationSchema),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String, 'client-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String, 'client-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String, 'client-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'group-id': Schema.String,
        'client-id': Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'group-id': Schema.String,
        'client-id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'group-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmIdentityProviderImportConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const getAdminRealmsRealmIdentityProviderInstancesHandler = defineHandler({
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
      capability: Schema.optionalKey(Schema.String),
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
      realmOnly: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IdentityProviderRepresentationSchema)),
})

export const postAdminRealmsRealmIdentityProviderInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  response: Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema),
})

export const putAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  json: Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema),
})

export const deleteAdminRealmsRealmIdentityProviderInstancesAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  })

export const putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
    response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  })

export const getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(IdentityProviderMapperRepresentationSchema)),
})

export const postAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  json: Schema.toStandardSchemaV1(IdentityProviderMapperRepresentationSchema),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(IdentityProviderMapperRepresentationSchema),
})

export const putAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(IdentityProviderMapperRepresentationSchema),
})

export const deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
  ),
})

export const getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getAdminRealmsRealmIdentityProviderProvidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, provider_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postAdminRealmsRealmIdentityProviderUploadCertificateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(CertificateRepresentationSchema),
})

export const getAdminRealmsRealmKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(KeysMetadataRepresentationSchema),
})

export const getAdminRealmsRealmLocalizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, locale: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      useRealmDefaultLocaleFallback: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const postAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, locale: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const deleteAdminRealmsRealmLocalizationLocaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, locale: Schema.String })),
})

export const getAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, key: Schema.String, locale: Schema.String }),
  ),
})

export const putAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, key: Schema.String, locale: Schema.String }),
  ),
})

export const deleteAdminRealmsRealmLocalizationLocaleKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, key: Schema.String, locale: Schema.String }),
  ),
})

export const postAdminRealmsRealmLogoutAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(GlobalRequestResultSchema),
})

export const getAdminRealmsRealmOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      exact: Schema.optionalKey(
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
      first: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      identityProvider: Schema.optionalKey(Schema.String),
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      q: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationRepresentationSchema)),
})

export const postAdminRealmsRealmOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationRepresentationSchema),
})

export const getAdminRealmsRealmOrganizationsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      exact: Schema.optionalKey(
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
      identityProvider: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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

export const getAdminRealmsRealmOrganizationsMembersMemberIdOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'member-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationRepresentationSchema)),
})

export const getAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationRepresentationSchema),
})

export const putAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(OrganizationRepresentationSchema),
})

export const deleteAdminRealmsRealmOrganizationsOrgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      exact: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
      populateHierarchy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      q: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      subGroupsCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const postAdminRealmsRealmOrganizationsOrgIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      'org-id': Schema.String,
      path: Schema.String.check(Schema.isPattern(/.*/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      subGroupsCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      subGroupsCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
  ),
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      exact: Schema.optionalKey(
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
      first: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      search: Schema.optionalKey(Schema.String),
      subGroupsCount: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(GroupRepresentationSchema),
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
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
  response: Schema.toStandardSchemaV1(Schema.Array(MemberRepresentationSchema)),
})

export const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'org-id': Schema.String,
        'group-id': Schema.String,
        userId: Schema.String,
      }),
    ),
  },
)

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'org-id': Schema.String,
        'group-id': Schema.String,
        userId: Schema.String,
      }),
    ),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MappingsRepresentationSchema),
})

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'org-id': Schema.String,
        'group-id': Schema.String,
        'client-id': Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'org-id': Schema.String,
        'group-id': Schema.String,
        'client-id': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'org-id': Schema.String,
        'group-id': Schema.String,
        'client-id': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'org-id': Schema.String,
        'group-id': Schema.String,
        'client-id': Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'org-id': Schema.String,
        'group-id': Schema.String,
        'client-id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailableHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmCompositeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IdentityProviderRepresentationSchema)),
})

export const postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
})

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, alias: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema),
})

export const putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, alias: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(OrganizationIdentityProviderLinkRepresentationSchema),
})

export const deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, alias: Schema.String }),
  ),
})

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroupsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, alias: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        exact: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
        q: Schema.optionalKey(Schema.String),
        search: Schema.optionalKey(Schema.String),
        subGroupsCount: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
  })

export const getAdminRealmsRealmOrganizationsOrgIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      status: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationInvitationRepresentationSchema)),
})

export const getAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationInvitationRepresentationSchema),
})

export const deleteAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, id: Schema.String }),
  ),
})

export const postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, id: Schema.String }),
  ),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      exact: Schema.optionalKey(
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
      first: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      membershipType: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MemberRepresentationSchema)),
})

export const postAdminRealmsRealmOrganizationsOrgIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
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

export const postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
    ),
    form: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
  },
)

export const postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String),
      firstName: Schema.optionalKey(Schema.String),
      lastName: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'member-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MemberRepresentationSchema),
})

export const deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'member-id': Schema.String }),
  ),
})

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'member-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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

export const putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'member-id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(MembershipTypeSchema),
  })

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'member-id': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(OrganizationRepresentationSchema)),
  })

export const postAdminRealmsRealmPartialExportHandler = defineHandler({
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

export const postAdminRealmsRealmPartialImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postAdminRealmsRealmPushRevocationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(GlobalRequestResultSchema),
})

export const getAdminRealmsRealmRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const getAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const putAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmRolesByIdRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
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
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteAdminRealmsRealmRolesByIdRoleIdCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, clientUuid: Schema.String, 'role-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmRolesByIdRoleIdCompositesRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const getAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const putAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RoleRepresentationSchema),
})

export const deleteAdminRealmsRealmRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
})

export const getAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteAdminRealmsRealmRolesRoleNameCompositesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuidHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'role-name': Schema.String,
        targetClientUuid: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmRolesRoleNameCompositesRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmRolesRoleNameGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)),
})

export const getAdminRealmsRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putAdminRealmsRealmRolesRoleNameManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const getAdminRealmsRealmRolesRoleNameUsersHandler = defineHandler({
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
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)),
})

export const deleteAdminRealmsRealmSessionsSessionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, session: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      isOffline: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postAdminRealmsRealmTestSMTPConnectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  form: Schema.toStandardSchemaV1(Schema.Struct({ config: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const getAdminRealmsRealmUsersHandler = defineHandler({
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
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      emailVerified: Schema.optionalKey(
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
      enabled: Schema.optionalKey(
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
      exact: Schema.optionalKey(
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
      firstName: Schema.optionalKey(Schema.String),
      idpAlias: Schema.optionalKey(Schema.String),
      idpUserId: Schema.optionalKey(Schema.String),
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
      q: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)),
})

export const postAdminRealmsRealmUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(UserRepresentationSchema),
})

export const getAdminRealmsRealmUsersManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const putAdminRealmsRealmUsersManagementPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
  response: Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema),
})

export const getAdminRealmsRealmUsersCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      emailVerified: Schema.optionalKey(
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
      enabled: Schema.optionalKey(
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
      exact: Schema.optionalKey(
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
      firstName: Schema.optionalKey(Schema.String),
      idpAlias: Schema.optionalKey(Schema.String),
      idpUserId: Schema.optionalKey(Schema.String),
      lastName: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getAdminRealmsRealmUsersProfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(UPConfigSchema),
})

export const putAdminRealmsRealmUsersProfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(UPConfigSchema),
  response: Schema.toStandardSchemaV1(UPConfigSchema),
})

export const getAdminRealmsRealmUsersProfileMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  response: Schema.toStandardSchemaV1(UserProfileMetadataSchema),
})

export const getAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userProfileMetadata: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(UserRepresentationSchema),
})

export const putAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UserRepresentationSchema),
})

export const deleteAdminRealmsRealmUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
})

export const getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  })

export const getAdminRealmsRealmUsersUserIdConsentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
})

export const deleteAdminRealmsRealmUsersUserIdConsentsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, client: Schema.String }),
  ),
})

export const getAdminRealmsRealmUsersUserIdCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CredentialRepresentationSchema)),
})

export const deleteAdminRealmsRealmUsersUserIdCredentialsCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, credentialId: Schema.String }),
  ),
})

export const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'user-id': Schema.String,
        credentialId: Schema.String,
        newPreviousCredentialId: Schema.String,
      }),
    ),
  })

export const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirstHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        realm: Schema.String,
        'user-id': Schema.String,
        credentialId: Schema.String,
      }),
    ),
  })

export const putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, credentialId: Schema.String }),
  ),
})

export const putAdminRealmsRealmUsersUserIdDisableCredentialTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putAdminRealmsRealmUsersUserIdExecuteActionsEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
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

export const getAdminRealmsRealmUsersUserIdFederatedIdentityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FederatedIdentityRepresentationSchema)),
})

export const postAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, provider: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(FederatedIdentityRepresentationSchema),
})

export const deleteAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, provider: Schema.String }),
  ),
})

export const getAdminRealmsRealmUsersUserIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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

export const getAdminRealmsRealmUsersUserIdGroupsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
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
  ),
})

export const putAdminRealmsRealmUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, groupId: Schema.String }),
  ),
})

export const deleteAdminRealmsRealmUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, groupId: Schema.String }),
  ),
})

export const postAdminRealmsRealmUsersUserIdImpersonationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
})

export const postAdminRealmsRealmUsersUserIdLogoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
})

export const getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, clientUuid: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)),
})

export const putAdminRealmsRealmUsersUserIdResetPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CredentialRepresentationSchema),
})

export const putAdminRealmsRealmUsersUserIdResetPasswordEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      redirect_uri: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MappingsRepresentationSchema),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, 'client-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, 'client-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, 'client-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailableHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, 'client-id': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdCompositeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, 'client-id': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        briefRepresentation: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
  })

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const postAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const deleteAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmCompositeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      briefRepresentation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)),
})

export const putAdminRealmsRealmUsersUserIdSendVerifyEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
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
})

export const getAdminRealmsRealmUsersUserIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)),
})

export const getAdminRealmsRealmUsersUserIdUnmanagedAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

export const getAdminRealmsRealmWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      exact: Schema.optionalKey(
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
      first: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WorkflowRepresentationSchema),
})

export const postAdminRealmsRealmWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  json: Schema.toStandardSchemaV1(WorkflowRepresentationSchema),
})

export const postAdminRealmsRealmWorkflowsMigrateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAdminRealmsRealmWorkflowsScheduledResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ realm: Schema.String, 'resource-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(WorkflowRepresentationSchema),
})

export const getAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeId: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(WorkflowRepresentationSchema),
})

export const putAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(WorkflowRepresentationSchema),
})

export const deleteAdminRealmsRealmWorkflowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
})

export const postAdminRealmsRealmWorkflowsIdActivateTypeResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      id: Schema.String,
      resourceId: Schema.String,
      type: Schema.Struct({}),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ notBefore: Schema.optionalKey(Schema.String) })),
})

export const postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      realm: Schema.String,
      id: Schema.String,
      resourceId: Schema.String,
      type: Schema.Struct({}),
    }),
  ),
})
