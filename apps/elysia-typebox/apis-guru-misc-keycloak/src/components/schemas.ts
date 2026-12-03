import { t } from 'elysia'

export const AddressClaimSetSchema = t.Object({
  country: t.Optional(t.String()),
  formatted: t.Optional(t.String()),
  locality: t.Optional(t.String()),
  postal_code: t.Optional(t.String()),
  region: t.Optional(t.String()),
  street_address: t.Optional(t.String()),
})

export const PermissionSchema = t.Object({
  claims: t.Optional(t.Object({})),
  rsid: t.Optional(t.String()),
  rsname: t.Optional(t.String()),
  scopes: t.Optional(t.Array(t.String())),
})

export const AccessTokenAuthorizationSchema = t.Object({
  permissions: t.Optional(t.Array(PermissionSchema)),
})

export const AccessTokenCertConfSchema = t.Object({ 'x5t#S256': t.Optional(t.String()) })

export const AccessTokenAccessSchema = t.Object({
  roles: t.Optional(t.Array(t.String())),
  verify_caller: t.Optional(t.Boolean()),
})

export const AccessTokenSchema = t.Object({
  acr: t.Optional(t.String()),
  address: t.Optional(AddressClaimSetSchema),
  'allowed-origins': t.Optional(t.Array(t.String())),
  at_hash: t.Optional(t.String()),
  auth_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  authorization: t.Optional(AccessTokenAuthorizationSchema),
  azp: t.Optional(t.String()),
  birthdate: t.Optional(t.String()),
  c_hash: t.Optional(t.String()),
  category: t.Optional(
    t.UnionEnum(['INTERNAL', 'ACCESS', 'ID', 'ADMIN', 'USERINFO'], { default: undefined }),
  ),
  claims_locales: t.Optional(t.String()),
  cnf: t.Optional(AccessTokenCertConfSchema),
  email: t.Optional(t.String()),
  email_verified: t.Optional(t.Boolean()),
  exp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  family_name: t.Optional(t.String()),
  gender: t.Optional(t.String()),
  given_name: t.Optional(t.String()),
  iat: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  iss: t.Optional(t.String()),
  jti: t.Optional(t.String()),
  locale: t.Optional(t.String()),
  middle_name: t.Optional(t.String()),
  name: t.Optional(t.String()),
  nbf: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  nickname: t.Optional(t.String()),
  nonce: t.Optional(t.String()),
  otherClaims: t.Optional(t.Object({})),
  phone_number: t.Optional(t.String()),
  phone_number_verified: t.Optional(t.Boolean()),
  picture: t.Optional(t.String()),
  preferred_username: t.Optional(t.String()),
  profile: t.Optional(t.String()),
  realm_access: t.Optional(AccessTokenAccessSchema),
  s_hash: t.Optional(t.String()),
  scope: t.Optional(t.String()),
  session_state: t.Optional(t.String()),
  sub: t.Optional(t.String()),
  'trusted-certs': t.Optional(t.Array(t.String())),
  typ: t.Optional(t.String()),
  updated_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  website: t.Optional(t.String()),
  zoneinfo: t.Optional(t.String()),
})

export const AuthDetailsRepresentationSchema = t.Object({
  clientId: t.Optional(t.String()),
  ipAddress: t.Optional(t.String()),
  realmId: t.Optional(t.String()),
  userId: t.Optional(t.String()),
})

export const AdminEventRepresentationSchema = t.Object({
  authDetails: t.Optional(AuthDetailsRepresentationSchema),
  error: t.Optional(t.String()),
  operationType: t.Optional(t.String()),
  realmId: t.Optional(t.String()),
  representation: t.Optional(t.String()),
  resourcePath: t.Optional(t.String()),
  resourceType: t.Optional(t.String()),
  time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AuthenticationExecutionExportRepresentationSchema = t.Object({
  authenticator: t.Optional(t.String()),
  authenticatorConfig: t.Optional(t.String()),
  authenticatorFlow: t.Optional(t.Boolean()),
  autheticatorFlow: t.Optional(t.Boolean()),
  flowAlias: t.Optional(t.String()),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  requirement: t.Optional(t.String()),
  userSetupAllowed: t.Optional(t.Boolean()),
})

export const AuthenticationExecutionInfoRepresentationSchema = t.Object({
  alias: t.Optional(t.String()),
  authenticationConfig: t.Optional(t.String()),
  authenticationFlow: t.Optional(t.Boolean()),
  configurable: t.Optional(t.Boolean()),
  displayName: t.Optional(t.String()),
  flowId: t.Optional(t.String()),
  id: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  level: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  providerId: t.Optional(t.String()),
  requirement: t.Optional(t.String()),
  requirementChoices: t.Optional(t.Array(t.String())),
})

export const AuthenticationExecutionRepresentationSchema = t.Object({
  authenticator: t.Optional(t.String()),
  authenticatorConfig: t.Optional(t.String()),
  authenticatorFlow: t.Optional(t.Boolean()),
  autheticatorFlow: t.Optional(t.Boolean()),
  flowId: t.Optional(t.String()),
  id: t.Optional(t.String()),
  parentFlow: t.Optional(t.String()),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  requirement: t.Optional(t.String()),
})

export const AuthenticationFlowRepresentationSchema = t.Object({
  alias: t.Optional(t.String()),
  authenticationExecutions: t.Optional(t.Array(AuthenticationExecutionExportRepresentationSchema)),
  builtIn: t.Optional(t.Boolean()),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  providerId: t.Optional(t.String()),
  topLevel: t.Optional(t.Boolean()),
})

export const ConfigPropertyRepresentationSchema = t.Object({
  defaultValue: t.Optional(t.Object({})),
  helpText: t.Optional(t.String()),
  label: t.Optional(t.String()),
  name: t.Optional(t.String()),
  options: t.Optional(t.Array(t.String())),
  secret: t.Optional(t.Boolean()),
  type: t.Optional(t.String()),
})

export const AuthenticatorConfigInfoRepresentationSchema = t.Object({
  helpText: t.Optional(t.String()),
  name: t.Optional(t.String()),
  properties: t.Optional(t.Array(ConfigPropertyRepresentationSchema)),
  providerId: t.Optional(t.String()),
})

export const AuthenticatorConfigRepresentationSchema = t.Object({
  alias: t.Optional(t.String()),
  config: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
})

export const CertificateRepresentationSchema = t.Object({
  certificate: t.Optional(t.String()),
  kid: t.Optional(t.String()),
  privateKey: t.Optional(t.String()),
  publicKey: t.Optional(t.String()),
})

export const ClientInitialAccessCreatePresentationSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  expiration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ClientInitialAccessPresentationSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  expiration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  id: t.Optional(t.String()),
  remainingCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  timestamp: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  token: t.Optional(t.String()),
})

export const RoleRepresentationCompositesSchema = t.Object({
  client: t.Optional(t.Object({})),
  realm: t.Optional(t.Array(t.String())),
})

export const RoleRepresentationSchema = t.Object({
  attributes: t.Optional(t.Object({})),
  clientRole: t.Optional(t.Boolean()),
  composite: t.Optional(t.Boolean()),
  composites: t.Optional(RoleRepresentationCompositesSchema),
  containerId: t.Optional(t.String()),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const ClientMappingsRepresentationSchema = t.Object({
  client: t.Optional(t.String()),
  id: t.Optional(t.String()),
  mappings: t.Optional(t.Array(RoleRepresentationSchema)),
})

const ScopeRepresentationModule = t.Module({
  ScopeRepresentation: t.Object({
    displayName: t.Optional(t.String()),
    iconUri: t.Optional(t.String()),
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    policies: t.Optional(t.Array(t.Ref('PolicyRepresentation'))),
    resources: t.Optional(t.Array(t.Ref('ResourceRepresentation'))),
  }),
  ResourceRepresentation: t.Object({
    attributes: t.Optional(t.Object({})),
    displayName: t.Optional(t.String()),
    icon_uri: t.Optional(t.String()),
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    ownerManagedAccess: t.Optional(t.Boolean()),
    scopes: t.Optional(t.Array(t.Ref('ScopeRepresentation'))),
    type: t.Optional(t.String()),
    uris: t.Optional(t.Array(t.String())),
  }),
  PolicyRepresentation: t.Object({
    config: t.Optional(t.Object({})),
    decisionStrategy: t.Optional(
      t.UnionEnum(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS'], { default: undefined }),
    ),
    description: t.Optional(t.String()),
    id: t.Optional(t.String()),
    logic: t.Optional(t.UnionEnum(['POSITIVE', 'NEGATIVE'], { default: undefined })),
    name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
    policies: t.Optional(t.Array(t.String())),
    resources: t.Optional(t.Array(t.String())),
    resourcesData: t.Optional(t.Array(t.Ref('ResourceRepresentation'))),
    scopes: t.Optional(t.Array(t.String())),
    scopesData: t.Optional(t.Array(t.Ref('ScopeRepresentation'))),
    type: t.Optional(t.String()),
  }),
})

export const ScopeRepresentationSchema = ScopeRepresentationModule.Import('ScopeRepresentation')

export const ResourceRepresentationSchema =
  ScopeRepresentationModule.Import('ResourceRepresentation')

export const PolicyRepresentationSchema = ScopeRepresentationModule.Import('PolicyRepresentation')

export const ResourceServerRepresentationSchema = t.Object({
  allowRemoteResourceManagement: t.Optional(t.Boolean()),
  clientId: t.Optional(t.String()),
  decisionStrategy: t.Optional(
    t.UnionEnum(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS'], { default: undefined }),
  ),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  policies: t.Optional(t.Array(PolicyRepresentationSchema)),
  policyEnforcementMode: t.Optional(
    t.UnionEnum(['ENFORCING', 'PERMISSIVE', 'DISABLED'], { default: undefined }),
  ),
  resources: t.Optional(t.Array(ResourceRepresentationSchema)),
  scopes: t.Optional(t.Array(ScopeRepresentationSchema)),
})

export const ProtocolMapperRepresentationSchema = t.Object({
  config: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  protocol: t.Optional(t.String()),
  protocolMapper: t.Optional(t.String()),
})

export const ClientRepresentationSchema = t.Object({
  access: t.Optional(t.Object({})),
  adminUrl: t.Optional(t.String()),
  alwaysDisplayInConsole: t.Optional(t.Boolean()),
  attributes: t.Optional(t.Object({})),
  authenticationFlowBindingOverrides: t.Optional(t.Object({})),
  authorizationServicesEnabled: t.Optional(t.Boolean()),
  authorizationSettings: t.Optional(ResourceServerRepresentationSchema),
  baseUrl: t.Optional(t.String()),
  bearerOnly: t.Optional(t.Boolean()),
  clientAuthenticatorType: t.Optional(t.String()),
  clientId: t.Optional(t.String()),
  consentRequired: t.Optional(t.Boolean()),
  defaultClientScopes: t.Optional(t.Array(t.String())),
  defaultRoles: t.Optional(t.Array(t.String())),
  description: t.Optional(t.String()),
  directAccessGrantsEnabled: t.Optional(t.Boolean()),
  enabled: t.Optional(t.Boolean()),
  frontchannelLogout: t.Optional(t.Boolean()),
  fullScopeAllowed: t.Optional(t.Boolean()),
  id: t.Optional(t.String()),
  implicitFlowEnabled: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  nodeReRegistrationTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  notBefore: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  optionalClientScopes: t.Optional(t.Array(t.String())),
  origin: t.Optional(t.String()),
  protocol: t.Optional(t.String()),
  protocolMappers: t.Optional(t.Array(ProtocolMapperRepresentationSchema)),
  publicClient: t.Optional(t.Boolean()),
  redirectUris: t.Optional(t.Array(t.String())),
  registeredNodes: t.Optional(t.Object({})),
  registrationAccessToken: t.Optional(t.String()),
  rootUrl: t.Optional(t.String()),
  secret: t.Optional(t.String()),
  serviceAccountsEnabled: t.Optional(t.Boolean()),
  standardFlowEnabled: t.Optional(t.Boolean()),
  surrogateAuthRequired: t.Optional(t.Boolean()),
  webOrigins: t.Optional(t.Array(t.String())),
})

export const ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema = t.Object({
  containerId: t.Optional(t.String()),
  containerName: t.Optional(t.String()),
  containerType: t.Optional(t.String()),
  mapperId: t.Optional(t.String()),
  mapperName: t.Optional(t.String()),
  protocolMapper: t.Optional(t.String()),
})

export const ClientScopeRepresentationSchema = t.Object({
  attributes: t.Optional(t.Object({})),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  protocol: t.Optional(t.String()),
  protocolMappers: t.Optional(t.Array(ProtocolMapperRepresentationSchema)),
})

export const MultivaluedHashMapSchema = t.Object({
  empty: t.Optional(t.Boolean()),
  loadFactor: t.Optional(t.Number({ format: 'float' })),
  threshold: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ComponentExportRepresentationSchema = t.Object({
  config: t.Optional(MultivaluedHashMapSchema),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  providerId: t.Optional(t.String()),
  subComponents: t.Optional(MultivaluedHashMapSchema),
  subType: t.Optional(t.String()),
})

export const ComponentRepresentationSchema = t.Object({
  config: t.Optional(MultivaluedHashMapSchema),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  parentId: t.Optional(t.String()),
  providerId: t.Optional(t.String()),
  providerType: t.Optional(t.String()),
  subType: t.Optional(t.String()),
})

export const ComponentTypeRepresentationSchema = t.Object({
  helpText: t.Optional(t.String()),
  id: t.Optional(t.String()),
  metadata: t.Optional(t.Object({})),
  properties: t.Optional(t.Array(ConfigPropertyRepresentationSchema)),
})

export const CredentialRepresentationSchema = t.Object({
  createdDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  credentialData: t.Optional(t.String()),
  id: t.Optional(t.String()),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  secretData: t.Optional(t.String()),
  temporary: t.Optional(t.Boolean()),
  type: t.Optional(t.String()),
  userLabel: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const EventRepresentationSchema = t.Object({
  clientId: t.Optional(t.String()),
  details: t.Optional(t.Object({})),
  error: t.Optional(t.String()),
  ipAddress: t.Optional(t.String()),
  realmId: t.Optional(t.String()),
  sessionId: t.Optional(t.String()),
  time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
  userId: t.Optional(t.String()),
})

export const FederatedIdentityRepresentationSchema = t.Object({
  identityProvider: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userName: t.Optional(t.String()),
})

export const GlobalRequestResultSchema = t.Object({
  failedRequests: t.Optional(t.Array(t.String())),
  successRequests: t.Optional(t.Array(t.String())),
})

export const GroupRepresentationSchema = t.Recursive((Self) =>
  t.Object({
    access: t.Optional(t.Object({})),
    attributes: t.Optional(t.Object({})),
    clientRoles: t.Optional(t.Object({})),
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    path: t.Optional(t.String()),
    realmRoles: t.Optional(t.Array(t.String())),
    subGroups: t.Optional(t.Array(Self)),
  }),
)

export const IdentityProviderMapperRepresentationSchema = t.Object({
  config: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  identityProviderAlias: t.Optional(t.String()),
  identityProviderMapper: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const IdentityProviderRepresentationSchema = t.Object({
  addReadTokenRoleOnCreate: t.Optional(t.Boolean()),
  alias: t.Optional(t.String()),
  config: t.Optional(t.Object({})),
  displayName: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  firstBrokerLoginFlowAlias: t.Optional(t.String()),
  internalId: t.Optional(t.String()),
  linkOnly: t.Optional(t.Boolean()),
  postBrokerLoginFlowAlias: t.Optional(t.String()),
  providerId: t.Optional(t.String()),
  storeToken: t.Optional(t.Boolean()),
  trustEmail: t.Optional(t.Boolean()),
})

export const KeyStoreConfigSchema = t.Object({
  format: t.Optional(t.String()),
  keyAlias: t.Optional(t.String()),
  keyPassword: t.Optional(t.String()),
  realmAlias: t.Optional(t.String()),
  realmCertificate: t.Optional(t.Boolean()),
  storePassword: t.Optional(t.String()),
})

export const KeysMetadataRepresentationKeyMetadataRepresentationSchema = t.Object({
  algorithm: t.Optional(t.String()),
  certificate: t.Optional(t.String()),
  kid: t.Optional(t.String()),
  providerId: t.Optional(t.String()),
  providerPriority: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  publicKey: t.Optional(t.String()),
  status: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const KeysMetadataRepresentationSchema = t.Object({
  active: t.Optional(t.Object({})),
  keys: t.Optional(t.Array(KeysMetadataRepresentationKeyMetadataRepresentationSchema)),
})

export const ManagementPermissionReferenceSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  resource: t.Optional(t.String()),
  scopePermissions: t.Optional(t.Object({})),
})

export const MappingsRepresentationSchema = t.Object({
  clientMappings: t.Optional(t.Object({})),
  realmMappings: t.Optional(t.Array(RoleRepresentationSchema)),
})

export const MemoryInfoRepresentationSchema = t.Object({
  free: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  freeFormated: t.Optional(t.String()),
  freePercentage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalFormated: t.Optional(t.String()),
  used: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  usedFormated: t.Optional(t.String()),
})

export const RolesRepresentationSchema = t.Object({
  client: t.Optional(t.Object({})),
  realm: t.Optional(t.Array(RoleRepresentationSchema)),
})

export const UserConsentRepresentationSchema = t.Object({
  clientId: t.Optional(t.String()),
  createdDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  grantedClientScopes: t.Optional(t.Array(t.String())),
  lastUpdatedDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const UserRepresentationSchema = t.Object({
  access: t.Optional(t.Object({})),
  attributes: t.Optional(t.Object({})),
  clientConsents: t.Optional(t.Array(UserConsentRepresentationSchema)),
  clientRoles: t.Optional(t.Object({})),
  createdTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  credentials: t.Optional(t.Array(CredentialRepresentationSchema)),
  disableableCredentialTypes: t.Optional(t.Array(t.String())),
  email: t.Optional(t.String()),
  emailVerified: t.Optional(t.Boolean()),
  enabled: t.Optional(t.Boolean()),
  federatedIdentities: t.Optional(t.Array(FederatedIdentityRepresentationSchema)),
  federationLink: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  groups: t.Optional(t.Array(t.String())),
  id: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  notBefore: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  origin: t.Optional(t.String()),
  realmRoles: t.Optional(t.Array(t.String())),
  requiredActions: t.Optional(t.Array(t.String())),
  self: t.Optional(t.String()),
  serviceAccountClientId: t.Optional(t.String()),
  username: t.Optional(t.String()),
})

export const PartialImportRepresentationSchema = t.Object({
  clients: t.Optional(t.Array(ClientRepresentationSchema)),
  groups: t.Optional(t.Array(GroupRepresentationSchema)),
  identityProviders: t.Optional(t.Array(IdentityProviderRepresentationSchema)),
  ifResourceExists: t.Optional(t.String()),
  policy: t.Optional(t.UnionEnum(['SKIP', 'OVERWRITE', 'FAIL'], { default: undefined })),
  roles: t.Optional(RolesRepresentationSchema),
  users: t.Optional(t.Array(UserRepresentationSchema)),
})

export const PasswordPolicyTypeRepresentationSchema = t.Object({
  configType: t.Optional(t.String()),
  defaultValue: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  multipleSupported: t.Optional(t.Boolean()),
})

export const ProfileInfoRepresentationSchema = t.Object({
  disabledFeatures: t.Optional(t.Array(t.String())),
  experimentalFeatures: t.Optional(t.Array(t.String())),
  name: t.Optional(t.String()),
  previewFeatures: t.Optional(t.Array(t.String())),
})

export const ProviderRepresentationSchema = t.Object({
  operationalInfo: t.Optional(t.Object({})),
  order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const RealmEventsConfigRepresentationSchema = t.Object({
  adminEventsDetailsEnabled: t.Optional(t.Boolean()),
  adminEventsEnabled: t.Optional(t.Boolean()),
  enabledEventTypes: t.Optional(t.Array(t.String())),
  eventsEnabled: t.Optional(t.Boolean()),
  eventsExpiration: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  eventsListeners: t.Optional(t.Array(t.String())),
})

export const RequiredActionProviderRepresentationSchema = t.Object({
  alias: t.Optional(t.String()),
  config: t.Optional(t.Object({})),
  defaultAction: t.Optional(t.Boolean()),
  enabled: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  providerId: t.Optional(t.String()),
})

export const ScopeMappingRepresentationSchema = t.Object({
  client: t.Optional(t.String()),
  clientScope: t.Optional(t.String()),
  roles: t.Optional(t.Array(t.String())),
  self: t.Optional(t.String()),
})

export const UserFederationMapperRepresentationSchema = t.Object({
  config: t.Optional(t.Object({})),
  federationMapperType: t.Optional(t.String()),
  federationProviderDisplayName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const UserFederationProviderRepresentationSchema = t.Object({
  changedSyncPeriod: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  config: t.Optional(t.Object({})),
  displayName: t.Optional(t.String()),
  fullSyncPeriod: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  id: t.Optional(t.String()),
  lastSync: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  providerName: t.Optional(t.String()),
})

export const RealmRepresentationSchema = t.Object({
  accessCodeLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  accessCodeLifespanLogin: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  accessCodeLifespanUserAction: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  accessTokenLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  accessTokenLifespanForImplicitFlow: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  accountTheme: t.Optional(t.String()),
  actionTokenGeneratedByAdminLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  actionTokenGeneratedByUserLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  adminEventsDetailsEnabled: t.Optional(t.Boolean()),
  adminEventsEnabled: t.Optional(t.Boolean()),
  adminTheme: t.Optional(t.String()),
  attributes: t.Optional(t.Object({})),
  authenticationFlows: t.Optional(t.Array(AuthenticationFlowRepresentationSchema)),
  authenticatorConfig: t.Optional(t.Array(AuthenticatorConfigRepresentationSchema)),
  browserFlow: t.Optional(t.String()),
  browserSecurityHeaders: t.Optional(t.Object({})),
  bruteForceProtected: t.Optional(t.Boolean()),
  clientAuthenticationFlow: t.Optional(t.String()),
  clientScopeMappings: t.Optional(t.Object({})),
  clientScopes: t.Optional(t.Array(ClientScopeRepresentationSchema)),
  clientSessionIdleTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  clientSessionMaxLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  clients: t.Optional(t.Array(ClientRepresentationSchema)),
  components: t.Optional(MultivaluedHashMapSchema),
  defaultDefaultClientScopes: t.Optional(t.Array(t.String())),
  defaultGroups: t.Optional(t.Array(t.String())),
  defaultLocale: t.Optional(t.String()),
  defaultOptionalClientScopes: t.Optional(t.Array(t.String())),
  defaultRoles: t.Optional(t.Array(t.String())),
  defaultSignatureAlgorithm: t.Optional(t.String()),
  directGrantFlow: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  displayNameHtml: t.Optional(t.String()),
  dockerAuthenticationFlow: t.Optional(t.String()),
  duplicateEmailsAllowed: t.Optional(t.Boolean()),
  editUsernameAllowed: t.Optional(t.Boolean()),
  emailTheme: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  enabledEventTypes: t.Optional(t.Array(t.String())),
  eventsEnabled: t.Optional(t.Boolean()),
  eventsExpiration: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  eventsListeners: t.Optional(t.Array(t.String())),
  failureFactor: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  federatedUsers: t.Optional(t.Array(UserRepresentationSchema)),
  groups: t.Optional(t.Array(GroupRepresentationSchema)),
  id: t.Optional(t.String()),
  identityProviderMappers: t.Optional(t.Array(IdentityProviderMapperRepresentationSchema)),
  identityProviders: t.Optional(t.Array(IdentityProviderRepresentationSchema)),
  internationalizationEnabled: t.Optional(t.Boolean()),
  keycloakVersion: t.Optional(t.String()),
  loginTheme: t.Optional(t.String()),
  loginWithEmailAllowed: t.Optional(t.Boolean()),
  maxDeltaTimeSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  maxFailureWaitSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  minimumQuickLoginWaitSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  notBefore: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  offlineSessionIdleTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  offlineSessionMaxLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  offlineSessionMaxLifespanEnabled: t.Optional(t.Boolean()),
  otpPolicyAlgorithm: t.Optional(t.String()),
  otpPolicyDigits: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  otpPolicyInitialCounter: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  otpPolicyLookAheadWindow: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  otpPolicyPeriod: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  otpPolicyType: t.Optional(t.String()),
  otpSupportedApplications: t.Optional(t.Array(t.String())),
  passwordPolicy: t.Optional(t.String()),
  permanentLockout: t.Optional(t.Boolean()),
  protocolMappers: t.Optional(t.Array(ProtocolMapperRepresentationSchema)),
  quickLoginCheckMilliSeconds: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  realm: t.Optional(t.String()),
  refreshTokenMaxReuse: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  registrationAllowed: t.Optional(t.Boolean()),
  registrationEmailAsUsername: t.Optional(t.Boolean()),
  registrationFlow: t.Optional(t.String()),
  rememberMe: t.Optional(t.Boolean()),
  requiredActions: t.Optional(t.Array(RequiredActionProviderRepresentationSchema)),
  resetCredentialsFlow: t.Optional(t.String()),
  resetPasswordAllowed: t.Optional(t.Boolean()),
  revokeRefreshToken: t.Optional(t.Boolean()),
  roles: t.Optional(RolesRepresentationSchema),
  scopeMappings: t.Optional(t.Array(ScopeMappingRepresentationSchema)),
  smtpServer: t.Optional(t.Object({})),
  sslRequired: t.Optional(t.String()),
  ssoSessionIdleTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ssoSessionIdleTimeoutRememberMe: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ssoSessionMaxLifespan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ssoSessionMaxLifespanRememberMe: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  supportedLocales: t.Optional(t.Array(t.String())),
  userFederationMappers: t.Optional(t.Array(UserFederationMapperRepresentationSchema)),
  userFederationProviders: t.Optional(t.Array(UserFederationProviderRepresentationSchema)),
  userManagedAccessAllowed: t.Optional(t.Boolean()),
  users: t.Optional(t.Array(UserRepresentationSchema)),
  verifyEmail: t.Optional(t.Boolean()),
  waitIncrementSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  webAuthnPolicyAcceptableAaguids: t.Optional(t.Array(t.String())),
  webAuthnPolicyAttestationConveyancePreference: t.Optional(t.String()),
  webAuthnPolicyAuthenticatorAttachment: t.Optional(t.String()),
  webAuthnPolicyAvoidSameAuthenticatorRegister: t.Optional(t.Boolean()),
  webAuthnPolicyCreateTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  webAuthnPolicyPasswordlessAcceptableAaguids: t.Optional(t.Array(t.String())),
  webAuthnPolicyPasswordlessAttestationConveyancePreference: t.Optional(t.String()),
  webAuthnPolicyPasswordlessAuthenticatorAttachment: t.Optional(t.String()),
  webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: t.Optional(t.Boolean()),
  webAuthnPolicyPasswordlessCreateTimeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  webAuthnPolicyPasswordlessRequireResidentKey: t.Optional(t.String()),
  webAuthnPolicyPasswordlessRpEntityName: t.Optional(t.String()),
  webAuthnPolicyPasswordlessRpId: t.Optional(t.String()),
  webAuthnPolicyPasswordlessSignatureAlgorithms: t.Optional(t.Array(t.String())),
  webAuthnPolicyPasswordlessUserVerificationRequirement: t.Optional(t.String()),
  webAuthnPolicyRequireResidentKey: t.Optional(t.String()),
  webAuthnPolicyRpEntityName: t.Optional(t.String()),
  webAuthnPolicyRpId: t.Optional(t.String()),
  webAuthnPolicySignatureAlgorithms: t.Optional(t.Array(t.String())),
  webAuthnPolicyUserVerificationRequirement: t.Optional(t.String()),
})

export const SystemInfoRepresentationSchema = t.Object({
  fileEncoding: t.Optional(t.String()),
  javaHome: t.Optional(t.String()),
  javaRuntime: t.Optional(t.String()),
  javaVendor: t.Optional(t.String()),
  javaVersion: t.Optional(t.String()),
  javaVm: t.Optional(t.String()),
  javaVmVersion: t.Optional(t.String()),
  osArchitecture: t.Optional(t.String()),
  osName: t.Optional(t.String()),
  osVersion: t.Optional(t.String()),
  serverTime: t.Optional(t.String()),
  uptime: t.Optional(t.String()),
  uptimeMillis: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  userDir: t.Optional(t.String()),
  userLocale: t.Optional(t.String()),
  userName: t.Optional(t.String()),
  userTimezone: t.Optional(t.String()),
  version: t.Optional(t.String()),
})

export const ServerInfoRepresentationSchema = t.Object({
  builtinProtocolMappers: t.Optional(t.Object({})),
  clientImporters: t.Optional(t.Array(t.Object({}))),
  clientInstallations: t.Optional(t.Object({})),
  componentTypes: t.Optional(t.Object({})),
  enums: t.Optional(t.Object({})),
  identityProviders: t.Optional(t.Array(t.Object({}))),
  memoryInfo: t.Optional(MemoryInfoRepresentationSchema),
  passwordPolicies: t.Optional(t.Array(PasswordPolicyTypeRepresentationSchema)),
  profileInfo: t.Optional(ProfileInfoRepresentationSchema),
  protocolMapperTypes: t.Optional(t.Object({})),
  providers: t.Optional(t.Object({})),
  socialProviders: t.Optional(t.Array(t.Object({}))),
  systemInfo: t.Optional(SystemInfoRepresentationSchema),
  themes: t.Optional(t.Object({})),
})

export const SpiInfoRepresentationSchema = t.Object({
  internal: t.Optional(t.Boolean()),
  providers: t.Optional(t.Object({})),
})

export const SynchronizationResultSchema = t.Object({
  added: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  failed: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ignored: t.Optional(t.Boolean()),
  removed: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  status: t.Optional(t.String()),
  updated: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const TestLdapConnectionRepresentationSchema = t.Object({
  action: t.Optional(t.String()),
  bindCredential: t.Optional(t.String()),
  bindDn: t.Optional(t.String()),
  componentId: t.Optional(t.String()),
  connectionTimeout: t.Optional(t.String()),
  connectionUrl: t.Optional(t.String()),
  startTls: t.Optional(t.String()),
  useTruststoreSpi: t.Optional(t.String()),
})

export const UserSessionRepresentationSchema = t.Object({
  clients: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  ipAddress: t.Optional(t.String()),
  lastAccess: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  start: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  userId: t.Optional(t.String()),
  username: t.Optional(t.String()),
})
