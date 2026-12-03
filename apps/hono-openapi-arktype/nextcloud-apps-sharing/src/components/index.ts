import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SourceTypeSchema = type({
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'SourceType' })

export type SourceType = typeof SourceTypeSchema.infer

export const PermissionPresetSchema = type({
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  display_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  hint: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
}).configure({ ref: 'PermissionPreset' })

export type PermissionPreset = typeof PermissionPresetSchema.infer

export const CapabilitiesSchema = type({
  'sharing?': type({
    api_versions: "'v1'[]",
    source_types: type(SourceTypeSchema).array(),
    permission_presets: type(PermissionPresetSchema).array(),
  }),
}).configure({ ref: 'Capabilities' })

export type Capabilities = typeof CapabilitiesSchema.infer

export const IconSVGSchema = type({
  svg: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An SVG using the currentColor value for dynamic theming.'),
}).configure({ ref: 'IconSVG' })

export type IconSVG = typeof IconSVGSchema.infer

export const IconURLSchema = type({
  light: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An absolute URL to an image suitable for light theme.'),
  dark: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An absolute URL to an image suitable for dark theme.'),
}).configure({ ref: 'IconURL' })

export type IconURL = typeof IconURLSchema.infer

export const IconSchema = type(IconSVGSchema).or(IconURLSchema).configure({ ref: 'Icon' })

export type Icon = typeof IconSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
}).configure({ ref: 'OCSMeta' })

export type OCSMeta = typeof OCSMetaSchema.infer

export const PermissionSchema = type({
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  source_class: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  display_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  hint: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  priority: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
  presets: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  enabled: 'boolean',
}).configure({ ref: 'Permission' })

export type Permission = typeof PermissionSchema.infer

export const PropertySchema = type({
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  display_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  hint: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  priority: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
  required: 'boolean',
  advanced: 'boolean',
  value: 'string | null',
}).configure({ ref: 'Property' })

export type Property = typeof PropertySchema.infer

export const PropertyBooleanSchema = type(PropertySchema)
  .and(type({ type: "'boolean'" }))
  .configure({ ref: 'PropertyBoolean' })

export type PropertyBoolean = typeof PropertyBooleanSchema.infer

export const PropertyDateSchema = type(PropertySchema)
  .and(
    type({
      type: "'date'",
      min_date: type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('ISO 8601'),
      max_date: type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('ISO 8601'),
    }),
  )
  .configure({ ref: 'PropertyDate' })

export type PropertyDate = typeof PropertyDateSchema.infer

export const PropertyEnumSchema = type(PropertySchema)
  .and(type({ type: "'enum'", valid_values: type('string[]').and(type('unknown[] >= 1')) }))
  .configure({ ref: 'PropertyEnum' })

export type PropertyEnum = typeof PropertyEnumSchema.infer

export const PropertyPasswordSchema = type(PropertySchema)
  .and(type({ type: "'password'" }))
  .configure({ ref: 'PropertyPassword' })

export type PropertyPassword = typeof PropertyPasswordSchema.infer

export const PropertyStringSchema = type(PropertySchema)
  .and(
    type({
      type: "'string'",
      min_length: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      ).or('null'),
      max_length: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      ).or('null'),
    }),
  )
  .configure({ ref: 'PropertyString' })

export type PropertyString = typeof PropertyStringSchema.infer

export const UserSchema = type({
  user_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  instance: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  display_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  icon: IconSchema,
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const RecipientSchema = type({
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  instance: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  display_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  icon: type(IconSchema).or('null'),
  secret: type({
    updatable: 'boolean',
    'value?': type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    'url?': type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  }),
  initiator: type(UserSchema).or('null'),
  permissions: type(PermissionSchema).array(),
}).configure({ ref: 'Recipient' })

export type Recipient = typeof RecipientSchema.infer

export const StateSchema = type("'active' | 'draft' | 'deleted'").configure({ ref: 'State' })

export type State = typeof StateSchema.infer

export const UserStatusSchema = type("'pending' | 'accepted' | 'rejected'").configure({
  ref: 'UserStatus',
})

export type UserStatus = typeof UserStatusSchema.infer

export const SourceSchema = type({
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  display_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  icon: type(IconSchema).or('null'),
}).configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const ShareSchema = type({
  id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  owner: UserSchema,
  last_updated: type('string').describe('Unix time in milliseconds'),
  state: StateSchema,
  user_status: type(UserStatusSchema).or('null'),
  sources: type(SourceSchema).array(),
  recipients: type(RecipientSchema).array(),
  properties: type(
    type(
      type(type(type(PropertyDateSchema).or(PropertyEnumSchema)).or(PropertyBooleanSchema)).or(
        PropertyPasswordSchema,
      ),
    ).or(PropertyStringSchema),
  ).array(),
  permissions: type(PermissionSchema).array(),
  permission_preset: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
}).configure({ ref: 'Share' })

export type Share = typeof ShareSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
