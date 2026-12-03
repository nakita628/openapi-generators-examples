import { t } from 'elysia'

export const CapabilitiesSchema = t.Object({
  provisioning_api: t.Object({
    version: t.String(),
    AccountPropertyScopesVersion: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    AccountPropertyScopesFederatedEnabled: t.Boolean(),
    AccountPropertyScopesPublishedEnabled: t.Boolean(),
  }),
})

export const GroupDetailsSchema = t.Object({
  id: t.String(),
  displayname: t.String(),
  usercount: t.Union([t.Boolean(), t.Integer({ format: 'int64', maximum: 9007199254740991 })]),
  disabled: t.Union([t.Boolean(), t.Integer({ format: 'int64', maximum: 9007199254740991 })]),
  canAdd: t.Boolean(),
  canRemove: t.Boolean(),
})

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const UserDetailsScopeSchema = t.UnionEnum(
  ['v2-private', 'v2-local', 'v2-federated', 'v2-published'],
  { default: undefined },
)

export const UserDetailsQuotaSchema = t.Object({
  free: t.Optional(
    t.Union([
      t.Number({ format: 'double' }),
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ]),
  ),
  quota: t.Optional(
    t.Union([
      t.Number({ format: 'double' }),
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.String(),
    ]),
  ),
  relative: t.Optional(
    t.Union([
      t.Number({ format: 'double' }),
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ]),
  ),
  total: t.Optional(
    t.Union([
      t.Number({ format: 'double' }),
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ]),
  ),
  used: t.Optional(
    t.Union([
      t.Number({ format: 'double' }),
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ]),
  ),
})

export const UserDetailsSchema = t.Object({
  additional_mail: t.Array(t.String()),
  additional_mailScope: t.Optional(t.Array(UserDetailsScopeSchema)),
  address: t.String(),
  addressScope: t.Optional(UserDetailsScopeSchema),
  avatarScope: t.Optional(UserDetailsScopeSchema),
  backend: t.String(),
  backendCapabilities: t.Object({ setDisplayName: t.Boolean(), setPassword: t.Boolean() }),
  biography: t.String(),
  biographyScope: t.Optional(UserDetailsScopeSchema),
  'display-name': t.String(),
  displayname: t.String(),
  displaynameScope: t.Optional(UserDetailsScopeSchema),
  email: t.Union([t.String(), t.Null()]),
  emailScope: t.Optional(UserDetailsScopeSchema),
  enabled: t.Optional(t.Boolean()),
  fediverse: t.String(),
  fediverseScope: t.Optional(UserDetailsScopeSchema),
  groups: t.Array(t.String()),
  headline: t.String(),
  headlineScope: t.Optional(UserDetailsScopeSchema),
  id: t.String(),
  language: t.String(),
  firstLoginTimestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  lastLoginTimestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  lastLogin: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  locale: t.String(),
  manager: t.String(),
  notify_email: t.Union([t.String(), t.Null()]),
  organisation: t.String(),
  organisationScope: t.Optional(UserDetailsScopeSchema),
  phone: t.String(),
  phoneScope: t.Optional(UserDetailsScopeSchema),
  profile_enabled: t.String(),
  profile_enabledScope: t.Optional(UserDetailsScopeSchema),
  pronouns: t.String(),
  pronounsScope: t.Optional(UserDetailsScopeSchema),
  quota: UserDetailsQuotaSchema,
  role: t.String(),
  roleScope: t.Optional(UserDetailsScopeSchema),
  storageLocation: t.Optional(t.String()),
  subadmin: t.Array(t.String()),
  timezone: t.String(),
  twitter: t.String(),
  twitterScope: t.Optional(UserDetailsScopeSchema),
  bluesky: t.String(),
  blueskyScope: t.Optional(UserDetailsScopeSchema),
  website: t.String(),
  websiteScope: t.Optional(UserDetailsScopeSchema),
})

export const UserDetailsGroupDisplaynameSchema = t.Object({
  id: t.String(),
  displayname: t.String(),
})
