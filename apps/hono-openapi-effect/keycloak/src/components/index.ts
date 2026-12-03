import { Schema, SchemaTransformation } from 'effect'

export const LogicSchema = Schema.Literals(['POSITIVE', 'NEGATIVE']).annotate({
  identifier: 'Logic',
})

export type Logic = Schema.Schema.Type<typeof LogicSchema>

export const DecisionStrategySchema = Schema.Literals([
  'AFFIRMATIVE',
  'UNANIMOUS',
  'CONSENSUS',
]).annotate({ identifier: 'DecisionStrategy' })

export type DecisionStrategy = Schema.Schema.Type<typeof DecisionStrategySchema>

export const ResourceOwnerRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ResourceOwnerRepresentation' })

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
  }).annotate({ identifier: 'ResourceRepresentation' })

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
  }).annotate({ identifier: 'ScopeRepresentation' })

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
  }).annotate({ identifier: 'PolicyRepresentation' })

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
}).annotate({ identifier: 'AbstractPolicyRepresentation' })

export type AbstractPolicyRepresentation = Schema.Schema.Type<
  typeof AbstractPolicyRepresentationSchema
>

export const AccessSchema = Schema.Struct({
  roles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  verify_caller: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'Access' })

export type Access = Schema.Schema.Type<typeof AccessSchema>

export const PermissionSchema = Schema.Struct({
  rsid: Schema.optionalKey(Schema.String),
  rsname: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  claims: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String).check(Schema.isUnique())),
  ),
}).annotate({ identifier: 'Permission' })

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const AuthorizationSchema = Schema.Struct({
  permissions: Schema.optionalKey(Schema.Array(PermissionSchema)),
}).annotate({ identifier: 'Authorization' })

export type Authorization = Schema.Schema.Type<typeof AuthorizationSchema>

export const ConfirmationSchema = Schema.Struct({
  'x5t#S256': Schema.optionalKey(Schema.String),
  jkt: Schema.optionalKey(Schema.String),
  'kc-jkt-type': Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Confirmation' })

export type Confirmation = Schema.Schema.Type<typeof ConfirmationSchema>

export const AuthorizationDetailsJSONRepresentationSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  locations: Schema.optionalKey(Schema.Array(Schema.String)),
  actions: Schema.optionalKey(Schema.Array(Schema.String)),
  datatypes: Schema.optionalKey(Schema.Array(Schema.String)),
  identifier: Schema.optionalKey(Schema.String),
  privileges: Schema.optionalKey(Schema.Array(Schema.String)),
  customData: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
}).annotate({ identifier: 'AuthorizationDetailsJSONRepresentation' })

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
}).annotate({ identifier: 'AccessToken' })

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = Schema.Struct({
  realmId: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AuthDetailsRepresentation' })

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
}).annotate({ identifier: 'AdminEventRepresentation' })

export type AdminEventRepresentation = Schema.Schema.Type<typeof AdminEventRepresentationSchema>

export const ProtocolMapperRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.String),
  protocolMapper: Schema.optionalKey(Schema.String),
  consentRequired: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  consentText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'ProtocolMapperRepresentation' })

export type ProtocolMapperRepresentation = Schema.Schema.Type<
  typeof ProtocolMapperRepresentationSchema
>

export const PolicyEnforcementModeSchema = Schema.Literals([
  'ENFORCING',
  'PERMISSIVE',
  'DISABLED',
]).annotate({ identifier: 'PolicyEnforcementMode' })

export type PolicyEnforcementMode = Schema.Schema.Type<typeof PolicyEnforcementModeSchema>

export const ResourceTypeSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  scopeAliases: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String).check(Schema.isUnique())),
  ),
  groupType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ResourceType' })

export type ResourceType = Schema.Schema.Type<typeof ResourceTypeSchema>

export const AuthorizationSchemaSchema = Schema.Struct({
  resourceTypes: Schema.optionalKey(Schema.Record(Schema.String, ResourceTypeSchema)),
}).annotate({ identifier: 'AuthorizationSchema' })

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
}).annotate({ identifier: 'ResourceServerRepresentation' })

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
}).annotate({ identifier: 'ClaimRepresentation' })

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
})
  .annotate({ jsonSchemaDeprecated: true })
  .annotate({ identifier: 'ApplicationRepresentation' })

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
}).annotate({ identifier: 'AuthenticationExecutionExportRepresentation' })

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
}).annotate({ identifier: 'AuthenticationExecutionInfoRepresentation' })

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
}).annotate({ identifier: 'AuthenticationExecutionRepresentation' })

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
}).annotate({ identifier: 'AuthenticationFlowRepresentation' })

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
}).annotate({ identifier: 'ConfigPropertyRepresentation' })

export type ConfigPropertyRepresentation = Schema.Schema.Type<
  typeof ConfigPropertyRepresentationSchema
>

export const AuthenticatorConfigInfoRepresentationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  providerId: Schema.optionalKey(Schema.String),
  helpText: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
}).annotate({ identifier: 'AuthenticatorConfigInfoRepresentation' })

export type AuthenticatorConfigInfoRepresentation = Schema.Schema.Type<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  alias: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'AuthenticatorConfigRepresentation' })

export type AuthenticatorConfigRepresentation = Schema.Schema.Type<
  typeof AuthenticatorConfigRepresentationSchema
>

export const BruteForceStrategySchema = Schema.Literals(['LINEAR', 'MULTIPLE']).annotate({
  identifier: 'BruteForceStrategy',
})

export type BruteForceStrategy = Schema.Schema.Type<typeof BruteForceStrategySchema>

export const CertificateRepresentationSchema = Schema.Struct({
  privateKey: Schema.optionalKey(Schema.String),
  publicKey: Schema.optionalKey(Schema.String),
  certificate: Schema.optionalKey(Schema.String),
  kid: Schema.optionalKey(Schema.String),
  jwks: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CertificateRepresentation' })

export type CertificateRepresentation = Schema.Schema.Type<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = Schema.Struct({
  expiration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  webOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'ClientInitialAccessCreatePresentation' })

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
}).annotate({ identifier: 'ClientInitialAccessPresentation' })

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
}).annotate({ identifier: 'Composites' })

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
}).annotate({ identifier: 'RoleRepresentation' })

export type RoleRepresentation = Schema.Schema.Type<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  client: Schema.optionalKey(Schema.String),
  mappings: Schema.optionalKey(Schema.Array(RoleRepresentationSchema)),
}).annotate({ identifier: 'ClientMappingsRepresentation' })

export type ClientMappingsRepresentation = Schema.Schema.Type<
  typeof ClientMappingsRepresentationSchema
>

export const RawJsonValueSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Unknown),
  empty: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'RawJsonValue' })

export type RawJsonValue = Schema.Schema.Type<typeof RawJsonValueSchema>

export const ClientPolicyConditionRepresentationSchema = Schema.Struct({
  condition: Schema.optionalKey(Schema.String),
  configuration: Schema.optionalKey(
    RawJsonValueSchema.annotate({ description: 'Configuration settings as a JSON object' }),
  ),
}).annotate({ identifier: 'ClientPolicyConditionRepresentation' })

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
}).annotate({ identifier: 'ClientPolicyRepresentation' })

export type ClientPolicyRepresentation = Schema.Schema.Type<typeof ClientPolicyRepresentationSchema>

export const ClientPoliciesRepresentationSchema = Schema.Struct({
  policies: Schema.optionalKey(Schema.Array(ClientPolicyRepresentationSchema)),
  globalPolicies: Schema.optionalKey(Schema.Array(ClientPolicyRepresentationSchema)),
}).annotate({ identifier: 'ClientPoliciesRepresentation' })

export type ClientPoliciesRepresentation = Schema.Schema.Type<
  typeof ClientPoliciesRepresentationSchema
>

export const ClientPolicyExecutorRepresentationSchema = Schema.Struct({
  executor: Schema.optionalKey(Schema.String),
  configuration: Schema.optionalKey(
    RawJsonValueSchema.annotate({ description: 'Configuration settings as a JSON object' }),
  ),
}).annotate({ identifier: 'ClientPolicyExecutorRepresentation' })

export type ClientPolicyExecutorRepresentation = Schema.Schema.Type<
  typeof ClientPolicyExecutorRepresentationSchema
>

export const ClientProfileRepresentationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  executors: Schema.optionalKey(Schema.Array(ClientPolicyExecutorRepresentationSchema)),
}).annotate({ identifier: 'ClientProfileRepresentation' })

export type ClientProfileRepresentation = Schema.Schema.Type<
  typeof ClientProfileRepresentationSchema
>

export const ClientProfilesRepresentationSchema = Schema.Struct({
  profiles: Schema.optionalKey(Schema.Array(ClientProfileRepresentationSchema)),
  globalProfiles: Schema.optionalKey(Schema.Array(ClientProfileRepresentationSchema)),
}).annotate({ identifier: 'ClientProfilesRepresentation' })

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
}).annotate({ identifier: 'ClientRepresentation' })

export type ClientRepresentation = Schema.Schema.Type<typeof ClientRepresentationSchema>

export const ClientScopeRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
}).annotate({ identifier: 'ClientScopeRepresentation' })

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
})
  .annotate({ jsonSchemaDeprecated: true })
  .annotate({ identifier: 'ClientTemplateRepresentation' })

export type ClientTemplateRepresentation = Schema.Schema.Type<
  typeof ClientTemplateRepresentationSchema
>

export const PropertyConfigSchema = Schema.Struct({
  applicable: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.Unknown),
}).annotate({ identifier: 'PropertyConfig' })

export type PropertyConfig = Schema.Schema.Type<typeof PropertyConfigSchema>

export const ClientTypeRepresentationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  parent: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Record(Schema.String, PropertyConfigSchema)),
}).annotate({ identifier: 'ClientTypeRepresentation' })

export type ClientTypeRepresentation = Schema.Schema.Type<typeof ClientTypeRepresentationSchema>

export const ClientTypesRepresentationSchema = Schema.Struct({
  'client-types': Schema.optionalKey(Schema.Array(ClientTypeRepresentationSchema)),
  'global-client-types': Schema.optionalKey(Schema.Array(ClientTypeRepresentationSchema)),
}).annotate({ identifier: 'ClientTypesRepresentation' })

export type ClientTypesRepresentation = Schema.Schema.Type<typeof ClientTypesRepresentationSchema>

export const MultivaluedHashMapStringStringSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
).annotate({ identifier: 'MultivaluedHashMapStringString' })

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
}).annotate({ identifier: 'ComponentExportRepresentation' })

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
).annotate({ identifier: 'MultivaluedHashMapStringComponentExportRepresentation' })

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
}).annotate({ identifier: 'ComponentRepresentation' })

export type ComponentRepresentation = Schema.Schema.Type<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  helpText: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
  clientProperties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
}).annotate({ identifier: 'ComponentTypeRepresentation' })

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
}).annotate({ identifier: 'CredentialRepresentation' })

export type CredentialRepresentation = Schema.Schema.Type<typeof CredentialRepresentationSchema>

export const DecisionEffectSchema = Schema.Literals(['PERMIT', 'DENY']).annotate({
  identifier: 'DecisionEffect',
})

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
  }).annotate({ identifier: 'ErrorRepresentation' })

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
}).annotate({ identifier: 'PolicyResultRepresentation' })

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
}).annotate({ identifier: 'EvaluationResultRepresentation' })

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
}).annotate({ identifier: 'EventRepresentation' })

export type EventRepresentation = Schema.Schema.Type<typeof EventRepresentationSchema>

export const FederatedIdentityRepresentationSchema = Schema.Struct({
  identityProvider: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FederatedIdentityRepresentation' })

export type FederatedIdentityRepresentation = Schema.Schema.Type<
  typeof FederatedIdentityRepresentationSchema
>

export const GlobalRequestResultSchema = Schema.Struct({
  successRequests: Schema.optionalKey(Schema.Array(Schema.String)),
  failedRequests: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'GlobalRequestResult' })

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
  }).annotate({ identifier: 'GroupRepresentation' })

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
}).annotate({ identifier: 'IDToken' })

export type IDToken = Schema.Schema.Type<typeof IDTokenSchema>

export const IdentityProviderMapperRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  identityProviderAlias: Schema.optionalKey(Schema.String),
  identityProviderMapper: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'IdentityProviderMapperRepresentation' })

export type IdentityProviderMapperRepresentation = Schema.Schema.Type<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderMapperTypeRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  category: Schema.optionalKey(Schema.String),
  helpText: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
}).annotate({ identifier: 'IdentityProviderMapperTypeRepresentation' })

export type IdentityProviderMapperTypeRepresentation = Schema.Schema.Type<
  typeof IdentityProviderMapperTypeRepresentationSchema
>

export const OrganizationIdentityProviderLinkRepresentationSchema = Schema.Struct({
  organizationId: Schema.optionalKey(Schema.String),
  autoMembership: Schema.optionalKey(Schema.Boolean),
  membershipType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OrganizationIdentityProviderLinkRepresentation' })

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
}).annotate({ identifier: 'IdentityProviderRepresentation' })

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
}).annotate({ identifier: 'IssuedVerifiableCredentialRepresentation' })

export type IssuedVerifiableCredentialRepresentation = Schema.Schema.Type<
  typeof IssuedVerifiableCredentialRepresentationSchema
>

export const KeyUseSchema = Schema.Literals(['SIG', 'ENC', 'JWT_SVID']).annotate({
  identifier: 'KeyUse',
})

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
}).annotate({ identifier: 'KeyMetadataRepresentation' })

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
}).annotate({ identifier: 'KeyStoreConfig' })

export type KeyStoreConfig = Schema.Schema.Type<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  keys: Schema.optionalKey(Schema.Array(KeyMetadataRepresentationSchema)),
}).annotate({ identifier: 'KeysMetadataRepresentation' })

export type KeysMetadataRepresentation = Schema.Schema.Type<typeof KeysMetadataRepresentationSchema>

export const ManagementPermissionReferenceSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  resource: Schema.optionalKey(Schema.String),
  scopePermissions: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'ManagementPermissionReference' })

export type ManagementPermissionReference = Schema.Schema.Type<
  typeof ManagementPermissionReferenceSchema
>

export const MappingsRepresentationSchema = Schema.Struct({
  realmMappings: Schema.optionalKey(Schema.Array(RoleRepresentationSchema)),
  clientMappings: Schema.optionalKey(
    Schema.Record(Schema.String, ClientMappingsRepresentationSchema),
  ),
}).annotate({ identifier: 'MappingsRepresentation' })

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
}).annotate({ identifier: 'UserProfileAttributeMetadata' })

export type UserProfileAttributeMetadata = Schema.Schema.Type<
  typeof UserProfileAttributeMetadataSchema
>

export const UserProfileAttributeGroupMetadataSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  displayHeader: Schema.optionalKey(Schema.String),
  displayDescription: Schema.optionalKey(Schema.String),
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
}).annotate({ identifier: 'UserProfileAttributeGroupMetadata' })

export type UserProfileAttributeGroupMetadata = Schema.Schema.Type<
  typeof UserProfileAttributeGroupMetadataSchema
>

export const UserProfileMetadataSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(UserProfileAttributeMetadataSchema)),
  groups: Schema.optionalKey(Schema.Array(UserProfileAttributeGroupMetadataSchema)),
}).annotate({ identifier: 'UserProfileMetadata' })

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
}).annotate({ identifier: 'UserConsentRepresentation' })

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
}).annotate({ identifier: 'UserVerifiableCredentialRepresentation' })

export type UserVerifiableCredentialRepresentation = Schema.Schema.Type<
  typeof UserVerifiableCredentialRepresentationSchema
>

export const SocialLinkRepresentationSchema = Schema.Struct({
  socialProvider: Schema.optionalKey(Schema.String),
  socialUserId: Schema.optionalKey(Schema.String),
  socialUsername: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SocialLinkRepresentation' })

export type SocialLinkRepresentation = Schema.Schema.Type<typeof SocialLinkRepresentationSchema>

export const MembershipTypeSchema = Schema.Literals(['UNMANAGED', 'MANAGED']).annotate({
  identifier: 'MembershipType',
})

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
}).annotate({ identifier: 'MemberRepresentation' })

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
})
  .annotate({ jsonSchemaDeprecated: true })
  .annotate({ identifier: 'OAuthClientRepresentation' })

export type OAuthClientRepresentation = Schema.Schema.Type<typeof OAuthClientRepresentationSchema>

export const OrganizationDomainRepresentationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  verified: Schema.optionalKey(Schema.Boolean),
  identityProviderAlias: Schema.optionalKey(Schema.String),
  autoRedirect: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'OrganizationDomainRepresentation' })

export type OrganizationDomainRepresentation = Schema.Schema.Type<
  typeof OrganizationDomainRepresentationSchema
>

export const StatusSchema = Schema.Literals(['PENDING', 'EXPIRED']).annotate({
  identifier: 'Status',
})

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
}).annotate({ identifier: 'OrganizationInvitationRepresentation' })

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
}).annotate({ identifier: 'OrganizationRepresentation' })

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
}).annotate({ identifier: 'PolicyEvaluationRequest' })

export type PolicyEvaluationRequest = Schema.Schema.Type<typeof PolicyEvaluationRequestSchema>

export const PolicyEvaluationResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(EvaluationResultRepresentationSchema)),
  entitlements: Schema.optionalKey(Schema.Boolean),
  status: Schema.optionalKey(DecisionEffectSchema),
  rpt: Schema.optionalKey(AccessTokenSchema),
}).annotate({ identifier: 'PolicyEvaluationResponse' })

export type PolicyEvaluationResponse = Schema.Schema.Type<typeof PolicyEvaluationResponseSchema>

export const PolicyProviderRepresentationSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  group: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PolicyProviderRepresentation' })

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
}).annotate({ identifier: 'ProtocolMapperEvaluationRepresentation' })

export type ProtocolMapperEvaluationRepresentation = Schema.Schema.Type<
  typeof ProtocolMapperEvaluationRepresentationSchema
>

export const PublishedRealmRepresentationSchema = Schema.Struct({
  realm: Schema.optionalKey(Schema.String),
  public_key: Schema.optionalKey(Schema.String),
  'token-service': Schema.optionalKey(Schema.String),
  'account-service': Schema.optionalKey(Schema.String),
  'tokens-not-before': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'PublishedRealmRepresentation' })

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
}).annotate({ identifier: 'RealmEventsConfigRepresentation' })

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
}).annotate({ identifier: 'RolesRepresentation' })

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
}).annotate({ identifier: 'UserRepresentation' })

export type UserRepresentation = Schema.Schema.Type<typeof UserRepresentationSchema>

export const ScopeMappingRepresentationSchema = Schema.Struct({
  self: Schema.optionalKey(Schema.String),
  client: Schema.optionalKey(Schema.String),
  clientTemplate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  clientScope: Schema.optionalKey(Schema.String),
  roles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
}).annotate({ identifier: 'ScopeMappingRepresentation' })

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
}).annotate({ identifier: 'UserFederationProviderRepresentation' })

export type UserFederationProviderRepresentation = Schema.Schema.Type<
  typeof UserFederationProviderRepresentationSchema
>

export const UserFederationMapperRepresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  federationProviderDisplayName: Schema.optionalKey(Schema.String),
  federationMapperType: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'UserFederationMapperRepresentation' })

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
}).annotate({ identifier: 'RequiredActionProviderRepresentation' })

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
}).annotate({ identifier: 'RealmRepresentation' })

export type RealmRepresentation = Schema.Schema.Type<typeof RealmRepresentationSchema>

export const RequiredActionConfigInfoRepresentationSchema = Schema.Struct({
  properties: Schema.optionalKey(Schema.Array(ConfigPropertyRepresentationSchema)),
}).annotate({ identifier: 'RequiredActionConfigInfoRepresentation' })

export type RequiredActionConfigInfoRepresentation = Schema.Schema.Type<
  typeof RequiredActionConfigInfoRepresentationSchema
>

export const RequiredActionConfigRepresentationSchema = Schema.Struct({
  config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'RequiredActionConfigRepresentation' })

export type RequiredActionConfigRepresentation = Schema.Schema.Type<
  typeof RequiredActionConfigRepresentationSchema
>

export const SamlExampleResponseSchema = Schema.Struct({
  samlResponse: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SamlExampleResponse' })

export type SamlExampleResponse = Schema.Schema.Type<typeof SamlExampleResponseSchema>

export const StepExecutionStatusSchema = Schema.Literals(['COMPLETED', 'PENDING']).annotate({
  identifier: 'StepExecutionStatus',
})

export type StepExecutionStatus = Schema.Schema.Type<typeof StepExecutionStatusSchema>

export const UPAttributeRequiredSchema = Schema.Struct({
  roles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  scopes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
}).annotate({ identifier: 'UPAttributeRequired' })

export type UPAttributeRequired = Schema.Schema.Type<typeof UPAttributeRequiredSchema>

export const UPAttributePermissionsSchema = Schema.Struct({
  view: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  edit: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
}).annotate({ identifier: 'UPAttributePermissions' })

export type UPAttributePermissions = Schema.Schema.Type<typeof UPAttributePermissionsSchema>

export const UPAttributeSelectorSchema = Schema.Struct({
  scopes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
}).annotate({ identifier: 'UPAttributeSelector' })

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
}).annotate({ identifier: 'UPAttribute' })

export type UPAttribute = Schema.Schema.Type<typeof UPAttributeSchema>

export const UPGroupSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  displayHeader: Schema.optionalKey(Schema.String),
  displayDescription: Schema.optionalKey(Schema.String),
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
}).annotate({ identifier: 'UPGroup' })

export type UPGroup = Schema.Schema.Type<typeof UPGroupSchema>

export const UnmanagedAttributePolicySchema = Schema.Literals([
  'ENABLED',
  'ADMIN_VIEW',
  'ADMIN_EDIT',
]).annotate({ identifier: 'UnmanagedAttributePolicy' })

export type UnmanagedAttributePolicy = Schema.Schema.Type<typeof UnmanagedAttributePolicySchema>

export const UPConfigSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(UPAttributeSchema)),
  groups: Schema.optionalKey(Schema.Array(UPGroupSchema)),
  unmanagedAttributePolicy: Schema.optionalKey(UnmanagedAttributePolicySchema),
}).annotate({ identifier: 'UPConfig' })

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
}).annotate({ identifier: 'UserSessionRepresentation' })

export type UserSessionRepresentation = Schema.Schema.Type<typeof UserSessionRepresentationSchema>

export const VerifiableCredentialOfferActionConfigSchema = Schema.Struct({
  credentialConfigurationId: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  preAuthorized: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'VerifiableCredentialOfferActionConfig' })

export type VerifiableCredentialOfferActionConfig = Schema.Schema.Type<
  typeof VerifiableCredentialOfferActionConfigSchema
>

export const WorkflowConcurrencyRepresentationSchema = Schema.Struct({
  'cancel-in-progress': Schema.optionalKey(Schema.String),
  'restart-in-progress': Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'WorkflowConcurrencyRepresentation' })

export type WorkflowConcurrencyRepresentation = Schema.Schema.Type<
  typeof WorkflowConcurrencyRepresentationSchema
>

export const WorkflowScheduleRepresentationSchema = Schema.Struct({
  after: Schema.optionalKey(Schema.String),
  'batch-size': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'WorkflowScheduleRepresentation' })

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
}).annotate({ identifier: 'WorkflowStepRepresentation' })

export type WorkflowStepRepresentation = Schema.Schema.Type<typeof WorkflowStepRepresentationSchema>

export const WorkflowStateRepresentationSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'WorkflowStateRepresentation' })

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
}).annotate({ identifier: 'WorkflowRepresentation' })

export type WorkflowRepresentation = Schema.Schema.Type<typeof WorkflowRepresentationSchema>
