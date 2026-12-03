import * as v from 'valibot'

export const SourceTypeSchema = v.pipe(
  v.object({ class: v.pipe(v.string(), v.minCodePoints(1)) }),
  v.metadata({ ref: 'SourceType' }),
)

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const PermissionPresetSchema = v.pipe(
  v.object({
    class: v.pipe(v.string(), v.minCodePoints(1)),
    display_name: v.pipe(v.string(), v.minCodePoints(1)),
    hint: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
  }),
  v.metadata({ ref: 'PermissionPreset' }),
)

export type PermissionPreset = v.InferOutput<typeof PermissionPresetSchema>

export const CapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      sharing: v.object({
        api_versions: v.array(v.literal('v1')),
        source_types: v.array(SourceTypeSchema),
        permission_presets: v.array(PermissionPresetSchema),
      }),
    }),
  ),
  v.metadata({ ref: 'Capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const IconSVGSchema = v.pipe(
  v.object({
    svg: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('An SVG using the currentColor value for dynamic theming.'),
    ),
  }),
  v.metadata({ ref: 'IconSVG' }),
)

export type IconSVG = v.InferOutput<typeof IconSVGSchema>

export const IconURLSchema = v.pipe(
  v.object({
    light: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('An absolute URL to an image suitable for light theme.'),
    ),
    dark: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('An absolute URL to an image suitable for dark theme.'),
    ),
  }),
  v.metadata({ ref: 'IconURL' }),
)

export type IconURL = v.InferOutput<typeof IconURLSchema>

export const IconSchema = v.pipe(
  v.union([IconSVGSchema, IconURLSchema]),
  v.metadata({ ref: 'Icon' }),
)

export type Icon = v.InferOutput<typeof IconSchema>

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const PermissionSchema = v.pipe(
  v.object({
    class: v.pipe(v.string(), v.minCodePoints(1)),
    source_class: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
    display_name: v.pipe(v.string(), v.minCodePoints(1)),
    hint: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
    priority: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(100n),
    ),
    presets: v.array(v.pipe(v.string(), v.minCodePoints(1))),
    enabled: v.boolean(),
  }),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PropertySchema = v.pipe(
  v.object({
    class: v.pipe(v.string(), v.minCodePoints(1)),
    display_name: v.pipe(v.string(), v.minCodePoints(1)),
    hint: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
    priority: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(100n),
    ),
    required: v.boolean(),
    advanced: v.boolean(),
    value: v.nullable(v.string()),
  }),
  v.metadata({ ref: 'Property' }),
)

export type Property = v.InferOutput<typeof PropertySchema>

export const PropertyBooleanSchema = v.pipe(
  v.intersect([PropertySchema, v.object({ type: v.literal('boolean') })]),
  v.metadata({ ref: 'PropertyBoolean' }),
)

export type PropertyBoolean = v.InferOutput<typeof PropertyBooleanSchema>

export const PropertyDateSchema = v.pipe(
  v.intersect([
    PropertySchema,
    v.object({
      type: v.literal('date'),
      min_date: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('ISO 8601'),
      ),
      max_date: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('ISO 8601'),
      ),
    }),
  ]),
  v.metadata({ ref: 'PropertyDate' }),
)

export type PropertyDate = v.InferOutput<typeof PropertyDateSchema>

export const PropertyEnumSchema = v.pipe(
  v.intersect([
    PropertySchema,
    v.object({
      type: v.literal('enum'),
      valid_values: v.pipe(v.array(v.string()), v.minLength(1)),
    }),
  ]),
  v.metadata({ ref: 'PropertyEnum' }),
)

export type PropertyEnum = v.InferOutput<typeof PropertyEnumSchema>

export const PropertyPasswordSchema = v.pipe(
  v.intersect([PropertySchema, v.object({ type: v.literal('password') })]),
  v.metadata({ ref: 'PropertyPassword' }),
)

export type PropertyPassword = v.InferOutput<typeof PropertyPasswordSchema>

export const PropertyStringSchema = v.pipe(
  v.intersect([
    PropertySchema,
    v.object({
      type: v.literal('string'),
      min_length: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      ),
      max_length: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'PropertyString' }),
)

export type PropertyString = v.InferOutput<typeof PropertyStringSchema>

export const UserSchema = v.pipe(
  v.object({
    user_id: v.pipe(v.string(), v.minCodePoints(1)),
    instance: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
    display_name: v.pipe(v.string(), v.minCodePoints(1)),
    icon: IconSchema,
  }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const RecipientSchema = v.pipe(
  v.object({
    class: v.pipe(v.string(), v.minCodePoints(1)),
    value: v.pipe(v.string(), v.minCodePoints(1)),
    instance: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
    display_name: v.pipe(v.string(), v.minCodePoints(1)),
    icon: v.nullable(IconSchema),
    secret: v.object({
      updatable: v.boolean(),
      value: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
    initiator: v.nullable(UserSchema),
    permissions: v.array(PermissionSchema),
  }),
  v.metadata({ ref: 'Recipient' }),
)

export type Recipient = v.InferOutput<typeof RecipientSchema>

export const StateSchema = v.pipe(
  v.picklist(['active', 'draft', 'deleted']),
  v.metadata({ ref: 'State' }),
)

export type State = v.InferOutput<typeof StateSchema>

export const UserStatusSchema = v.pipe(
  v.picklist(['pending', 'accepted', 'rejected']),
  v.metadata({ ref: 'UserStatus' }),
)

export type UserStatus = v.InferOutput<typeof UserStatusSchema>

export const SourceSchema = v.pipe(
  v.object({
    class: v.pipe(v.string(), v.minCodePoints(1)),
    value: v.pipe(v.string(), v.minCodePoints(1)),
    display_name: v.pipe(v.string(), v.minCodePoints(1)),
    icon: v.nullable(IconSchema),
  }),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const ShareSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.minCodePoints(1)),
    owner: UserSchema,
    last_updated: v.pipe(v.string(), v.description('Unix time in milliseconds')),
    state: StateSchema,
    user_status: v.nullable(UserStatusSchema),
    sources: v.array(SourceSchema),
    recipients: v.array(RecipientSchema),
    properties: v.array(
      v.union([
        PropertyDateSchema,
        PropertyEnumSchema,
        PropertyBooleanSchema,
        PropertyPasswordSchema,
        PropertyStringSchema,
      ]),
    ),
    permissions: v.array(PermissionSchema),
    permission_preset: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
  }),
  v.metadata({ ref: 'Share' }),
)

export type Share = v.InferOutput<typeof ShareSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
