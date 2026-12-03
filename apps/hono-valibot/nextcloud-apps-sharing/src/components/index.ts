import * as v from 'valibot'

export const SourceTypeSchema = v.object({ class: v.pipe(v.string(), v.minCodePoints(1)) })

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const PermissionPresetSchema = v.object({
  class: v.pipe(v.string(), v.minCodePoints(1)),
  display_name: v.pipe(v.string(), v.minCodePoints(1)),
  hint: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
})

export type PermissionPreset = v.InferOutput<typeof PermissionPresetSchema>

export const CapabilitiesSchema = v.partial(
  v.object({
    sharing: v.object({
      api_versions: v.array(v.literal('v1')),
      source_types: v.array(SourceTypeSchema),
      permission_presets: v.array(PermissionPresetSchema),
    }),
  }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const IconSVGSchema = v.object({
  svg: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('An SVG using the currentColor value for dynamic theming.'),
  ),
})

export type IconSVG = v.InferOutput<typeof IconSVGSchema>

export const IconURLSchema = v.object({
  light: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('An absolute URL to an image suitable for light theme.'),
  ),
  dark: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('An absolute URL to an image suitable for dark theme.'),
  ),
})

export type IconURL = v.InferOutput<typeof IconURLSchema>

export const IconSchema = v.union([IconSVGSchema, IconURLSchema])

export type Icon = v.InferOutput<typeof IconSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const PermissionSchema = v.object({
  class: v.pipe(v.string(), v.minCodePoints(1)),
  source_class: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
  display_name: v.pipe(v.string(), v.minCodePoints(1)),
  hint: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
  priority: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(1n),
    v.maxValue(100n),
  ),
  presets: v.array(v.pipe(v.string(), v.minCodePoints(1))),
  enabled: v.boolean(),
})

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PropertySchema = v.object({
  class: v.pipe(v.string(), v.minCodePoints(1)),
  display_name: v.pipe(v.string(), v.minCodePoints(1)),
  hint: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
  priority: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(1n),
    v.maxValue(100n),
  ),
  required: v.boolean(),
  advanced: v.boolean(),
  value: v.nullable(v.string()),
})

export type Property = v.InferOutput<typeof PropertySchema>

export const PropertyBooleanSchema = v.intersect([
  PropertySchema,
  v.object({ type: v.literal('boolean') }),
])

export type PropertyBoolean = v.InferOutput<typeof PropertyBooleanSchema>

export const PropertyDateSchema = v.intersect([
  PropertySchema,
  v.object({
    type: v.literal('date'),
    min_date: v.pipe(v.nullable(v.pipe(v.string(), v.minCodePoints(1))), v.description('ISO 8601')),
    max_date: v.pipe(v.nullable(v.pipe(v.string(), v.minCodePoints(1))), v.description('ISO 8601')),
  }),
])

export type PropertyDate = v.InferOutput<typeof PropertyDateSchema>

export const PropertyEnumSchema = v.intersect([
  PropertySchema,
  v.object({ type: v.literal('enum'), valid_values: v.pipe(v.array(v.string()), v.minLength(1)) }),
])

export type PropertyEnum = v.InferOutput<typeof PropertyEnumSchema>

export const PropertyPasswordSchema = v.intersect([
  PropertySchema,
  v.object({ type: v.literal('password') }),
])

export type PropertyPassword = v.InferOutput<typeof PropertyPasswordSchema>

export const PropertyStringSchema = v.intersect([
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
])

export type PropertyString = v.InferOutput<typeof PropertyStringSchema>

export const UserSchema = v.object({
  user_id: v.pipe(v.string(), v.minCodePoints(1)),
  instance: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
  display_name: v.pipe(v.string(), v.minCodePoints(1)),
  icon: IconSchema,
})

export type User = v.InferOutput<typeof UserSchema>

export const RecipientSchema = v.object({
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
})

export type Recipient = v.InferOutput<typeof RecipientSchema>

export const StateSchema = v.picklist(['active', 'draft', 'deleted'])

export type State = v.InferOutput<typeof StateSchema>

export const UserStatusSchema = v.picklist(['pending', 'accepted', 'rejected'])

export type UserStatus = v.InferOutput<typeof UserStatusSchema>

export const SourceSchema = v.object({
  class: v.pipe(v.string(), v.minCodePoints(1)),
  value: v.pipe(v.string(), v.minCodePoints(1)),
  display_name: v.pipe(v.string(), v.minCodePoints(1)),
  icon: v.nullable(IconSchema),
})

export type Source = v.InferOutput<typeof SourceSchema>

export const ShareSchema = v.object({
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
})

export type Share = v.InferOutput<typeof ShareSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
