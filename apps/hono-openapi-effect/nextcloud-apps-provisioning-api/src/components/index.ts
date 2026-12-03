import { Schema, SchemaTransformation } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  provisioning_api: Schema.Struct({
    version: Schema.String,
    AccountPropertyScopesVersion: Schema.Union([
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
    AccountPropertyScopesFederatedEnabled: Schema.Boolean,
    AccountPropertyScopesPublishedEnabled: Schema.Boolean,
  }),
}).annotate({ identifier: 'Capabilities' })

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const GroupDetailsSchema = Schema.Struct({
  id: Schema.String,
  displayname: Schema.String,
  usercount: Schema.Union([
    Schema.Boolean,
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
  ]),
  disabled: Schema.Union([
    Schema.Boolean,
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
  ]),
  canAdd: Schema.Boolean,
  canRemove: Schema.Boolean,
}).annotate({ identifier: 'GroupDetails' })

export type GroupDetails = Schema.Schema.Type<typeof GroupDetailsSchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OCSMeta' })

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const UserDetailsScopeSchema = Schema.Literals([
  'v2-private',
  'v2-local',
  'v2-federated',
  'v2-published',
]).annotate({ identifier: 'UserDetailsScope' })

export type UserDetailsScope = Schema.Schema.Type<typeof UserDetailsScopeSchema>

export const UserDetailsQuotaSchema = Schema.Struct({
  free: Schema.optionalKey(
    Schema.Union([
      Schema.Number,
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
    ]),
  ),
  quota: Schema.optionalKey(
    Schema.Union([
      Schema.Number,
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
      Schema.String,
    ]),
  ),
  relative: Schema.optionalKey(
    Schema.Union([
      Schema.Number,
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
    ]),
  ),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.Number,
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
    ]),
  ),
  used: Schema.optionalKey(
    Schema.Union([
      Schema.Number,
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
    ]),
  ),
}).annotate({ identifier: 'UserDetailsQuota' })

export type UserDetailsQuota = Schema.Schema.Type<typeof UserDetailsQuotaSchema>

export const UserDetailsSchema = Schema.Struct({
  additional_mail: Schema.Array(Schema.String),
  additional_mailScope: Schema.optionalKey(Schema.Array(UserDetailsScopeSchema)),
  address: Schema.String,
  addressScope: Schema.optionalKey(UserDetailsScopeSchema),
  avatarScope: Schema.optionalKey(UserDetailsScopeSchema),
  backend: Schema.String,
  backendCapabilities: Schema.Struct({
    setDisplayName: Schema.Boolean,
    setPassword: Schema.Boolean,
  }),
  biography: Schema.String,
  biographyScope: Schema.optionalKey(UserDetailsScopeSchema),
  'display-name': Schema.String,
  displayname: Schema.String,
  displaynameScope: Schema.optionalKey(UserDetailsScopeSchema),
  email: Schema.NullOr(Schema.String),
  emailScope: Schema.optionalKey(UserDetailsScopeSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  fediverse: Schema.String,
  fediverseScope: Schema.optionalKey(UserDetailsScopeSchema),
  groups: Schema.Array(Schema.String),
  headline: Schema.String,
  headlineScope: Schema.optionalKey(UserDetailsScopeSchema),
  id: Schema.String,
  language: Schema.String,
  firstLoginTimestamp: Schema.Union([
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
  lastLoginTimestamp: Schema.Union([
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
  lastLogin: Schema.Union([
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
  locale: Schema.String,
  manager: Schema.String,
  notify_email: Schema.NullOr(Schema.String),
  organisation: Schema.String,
  organisationScope: Schema.optionalKey(UserDetailsScopeSchema),
  phone: Schema.String,
  phoneScope: Schema.optionalKey(UserDetailsScopeSchema),
  profile_enabled: Schema.String,
  profile_enabledScope: Schema.optionalKey(UserDetailsScopeSchema),
  pronouns: Schema.String,
  pronounsScope: Schema.optionalKey(UserDetailsScopeSchema),
  quota: UserDetailsQuotaSchema,
  role: Schema.String,
  roleScope: Schema.optionalKey(UserDetailsScopeSchema),
  storageLocation: Schema.optionalKey(Schema.String),
  subadmin: Schema.Array(Schema.String),
  timezone: Schema.String,
  twitter: Schema.String,
  twitterScope: Schema.optionalKey(UserDetailsScopeSchema),
  bluesky: Schema.String,
  blueskyScope: Schema.optionalKey(UserDetailsScopeSchema),
  website: Schema.String,
  websiteScope: Schema.optionalKey(UserDetailsScopeSchema),
}).annotate({ identifier: 'UserDetails' })

export type UserDetails = Schema.Schema.Type<typeof UserDetailsSchema>

export const UserDetailsGroupDisplaynameSchema = Schema.Struct({
  id: Schema.String,
  displayname: Schema.String,
}).annotate({ identifier: 'UserDetailsGroupDisplayname' })

export type UserDetailsGroupDisplayname = Schema.Schema.Type<
  typeof UserDetailsGroupDisplaynameSchema
>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
