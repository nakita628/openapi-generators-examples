import { type } from 'arktype'

export const SourceTypeSchema = type({
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type SourceTypeSchema = typeof SourceTypeSchema.infer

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
})

export type PermissionPresetSchema = typeof PermissionPresetSchema.infer

export const CapabilitiesSchema = type({
  'sharing?': type({
    api_versions: "'v1'[]",
    source_types: type(SourceTypeSchema).array(),
    permission_presets: type(PermissionPresetSchema).array(),
  }),
})

export type CapabilitiesSchema = typeof CapabilitiesSchema.infer

export const IconSVGSchema = type({
  svg: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An SVG using the currentColor value for dynamic theming.'),
})

export type IconSVGSchema = typeof IconSVGSchema.infer

export const IconURLSchema = type({
  light: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An absolute URL to an image suitable for light theme.'),
  dark: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An absolute URL to an image suitable for dark theme.'),
})

export type IconURLSchema = typeof IconURLSchema.infer

export const IconSchema = type(IconSVGSchema).or(IconURLSchema)

export type IconSchema = typeof IconSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMetaSchema = typeof OCSMetaSchema.infer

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
})

export type PermissionSchema = typeof PermissionSchema.infer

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
})

export type PropertySchema = typeof PropertySchema.infer

export const PropertyBooleanSchema = type(PropertySchema).and(type({ type: "'boolean'" }))

export type PropertyBooleanSchema = typeof PropertyBooleanSchema.infer

export const PropertyDateSchema = type(PropertySchema).and(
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

export type PropertyDateSchema = typeof PropertyDateSchema.infer

export const PropertyEnumSchema = type(PropertySchema).and(
  type({ type: "'enum'", valid_values: type('string[]').and(type('unknown[] >= 1')) }),
)

export type PropertyEnumSchema = typeof PropertyEnumSchema.infer

export const PropertyPasswordSchema = type(PropertySchema).and(type({ type: "'password'" }))

export type PropertyPasswordSchema = typeof PropertyPasswordSchema.infer

export const PropertyStringSchema = type(PropertySchema).and(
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

export type PropertyStringSchema = typeof PropertyStringSchema.infer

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
})

export type UserSchema = typeof UserSchema.infer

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
})

export type RecipientSchema = typeof RecipientSchema.infer

export const StateSchema = type("'active' | 'draft' | 'deleted'")

export type StateSchema = typeof StateSchema.infer

export const UserStatusSchema = type("'pending' | 'accepted' | 'rejected'")

export type UserStatusSchema = typeof UserStatusSchema.infer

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
})

export type SourceSchema = typeof SourceSchema.infer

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
})

export type ShareSchema = typeof ShareSchema.infer
