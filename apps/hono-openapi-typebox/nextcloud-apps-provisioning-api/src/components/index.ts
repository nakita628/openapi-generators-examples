import { Type, type Static } from 'typebox'

export const CapabilitiesSchema = Type.Object(
  {
    provisioning_api: Type.Object({
      version: Type.String(),
      AccountPropertyScopesVersion: Type.Integer(),
      AccountPropertyScopesFederatedEnabled: Type.Boolean(),
      AccountPropertyScopesPublishedEnabled: Type.Boolean(),
    }),
  },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const GroupDetailsSchema = Type.Object(
  {
    id: Type.String(),
    displayname: Type.String(),
    usercount: Type.Union([Type.Boolean(), Type.Integer()]),
    disabled: Type.Union([Type.Boolean(), Type.Integer()]),
    canAdd: Type.Boolean(),
    canRemove: Type.Boolean(),
  },
  { ref: 'GroupDetails' },
)

export type GroupDetails = Static<typeof GroupDetailsSchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const UserDetailsScopeSchema = Type.Union(
  [
    Type.Literal('v2-private'),
    Type.Literal('v2-local'),
    Type.Literal('v2-federated'),
    Type.Literal('v2-published'),
  ],
  { ref: 'UserDetailsScope' },
)

export type UserDetailsScope = Static<typeof UserDetailsScopeSchema>

export const UserDetailsQuotaSchema = Type.Object(
  {
    free: Type.Optional(Type.Union([Type.Number(), Type.Integer()])),
    quota: Type.Optional(Type.Union([Type.Number(), Type.Integer(), Type.String()])),
    relative: Type.Optional(Type.Union([Type.Number(), Type.Integer()])),
    total: Type.Optional(Type.Union([Type.Number(), Type.Integer()])),
    used: Type.Optional(Type.Union([Type.Number(), Type.Integer()])),
  },
  { ref: 'UserDetailsQuota' },
)

export type UserDetailsQuota = Static<typeof UserDetailsQuotaSchema>

export const UserDetailsSchema = Type.Object(
  {
    additional_mail: Type.Array(Type.String()),
    additional_mailScope: Type.Optional(Type.Array(UserDetailsScopeSchema)),
    address: Type.String(),
    addressScope: Type.Optional(UserDetailsScopeSchema),
    avatarScope: Type.Optional(UserDetailsScopeSchema),
    backend: Type.String(),
    backendCapabilities: Type.Object({
      setDisplayName: Type.Boolean(),
      setPassword: Type.Boolean(),
    }),
    biography: Type.String(),
    biographyScope: Type.Optional(UserDetailsScopeSchema),
    'display-name': Type.String(),
    displayname: Type.String(),
    displaynameScope: Type.Optional(UserDetailsScopeSchema),
    email: Type.Union([Type.String(), Type.Null()]),
    emailScope: Type.Optional(UserDetailsScopeSchema),
    enabled: Type.Optional(Type.Boolean()),
    fediverse: Type.String(),
    fediverseScope: Type.Optional(UserDetailsScopeSchema),
    groups: Type.Array(Type.String()),
    headline: Type.String(),
    headlineScope: Type.Optional(UserDetailsScopeSchema),
    id: Type.String(),
    language: Type.String(),
    firstLoginTimestamp: Type.Integer(),
    lastLoginTimestamp: Type.Integer(),
    lastLogin: Type.Integer(),
    locale: Type.String(),
    manager: Type.String(),
    notify_email: Type.Union([Type.String(), Type.Null()]),
    organisation: Type.String(),
    organisationScope: Type.Optional(UserDetailsScopeSchema),
    phone: Type.String(),
    phoneScope: Type.Optional(UserDetailsScopeSchema),
    profile_enabled: Type.String(),
    profile_enabledScope: Type.Optional(UserDetailsScopeSchema),
    pronouns: Type.String(),
    pronounsScope: Type.Optional(UserDetailsScopeSchema),
    quota: UserDetailsQuotaSchema,
    role: Type.String(),
    roleScope: Type.Optional(UserDetailsScopeSchema),
    storageLocation: Type.Optional(Type.String()),
    subadmin: Type.Array(Type.String()),
    timezone: Type.String(),
    twitter: Type.String(),
    twitterScope: Type.Optional(UserDetailsScopeSchema),
    bluesky: Type.String(),
    blueskyScope: Type.Optional(UserDetailsScopeSchema),
    website: Type.String(),
    websiteScope: Type.Optional(UserDetailsScopeSchema),
  },
  { ref: 'UserDetails' },
)

export type UserDetails = Static<typeof UserDetailsSchema>

export const UserDetailsGroupDisplaynameSchema = Type.Object(
  { id: Type.String(), displayname: Type.String() },
  { ref: 'UserDetailsGroupDisplayname' },
)

export type UserDetailsGroupDisplayname = Static<typeof UserDetailsGroupDisplaynameSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
