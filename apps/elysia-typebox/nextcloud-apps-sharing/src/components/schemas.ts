import { t } from 'elysia'

export const SourceTypeSchema = t.Object({ class: t.String({ minLength: 1 }) })

export const PermissionPresetSchema = t.Object({
  class: t.String({ minLength: 1 }),
  display_name: t.String({ minLength: 1 }),
  hint: t.Union([t.String({ minLength: 1 }), t.Null()]),
})

export const CapabilitiesSchema = t.Object({
  sharing: t.Optional(
    t.Object({
      api_versions: t.Array(t.Literal('v1')),
      source_types: t.Array(SourceTypeSchema),
      permission_presets: t.Array(PermissionPresetSchema),
    }),
  ),
})

export const IconSVGSchema = t.Object({
  svg: t.String({
    minLength: 1,
    description: 'An SVG using the currentColor value for dynamic theming.',
  }),
})

export const IconURLSchema = t.Object({
  light: t.String({
    minLength: 1,
    description: 'An absolute URL to an image suitable for light theme.',
  }),
  dark: t.String({
    minLength: 1,
    description: 'An absolute URL to an image suitable for dark theme.',
  }),
})

export const IconSchema = t.Union([IconSVGSchema, IconURLSchema])

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const PermissionSchema = t.Object({
  class: t.String({ minLength: 1 }),
  source_class: t.Union([t.String({ minLength: 1 }), t.Null()]),
  display_name: t.String({ minLength: 1 }),
  hint: t.Union([t.String({ minLength: 1 }), t.Null()]),
  priority: t.Integer({ format: 'int64', minimum: 1, maximum: 100 }),
  presets: t.Array(t.String({ minLength: 1 })),
  enabled: t.Boolean(),
})

export const PropertySchema = t.Object({
  class: t.String({ minLength: 1 }),
  display_name: t.String({ minLength: 1 }),
  hint: t.Union([t.String({ minLength: 1 }), t.Null()]),
  priority: t.Integer({ format: 'int64', minimum: 1, maximum: 100 }),
  required: t.Boolean(),
  advanced: t.Boolean(),
  value: t.Union([t.String(), t.Null()]),
})

export const PropertyBooleanSchema = t.Intersect([
  PropertySchema,
  t.Object({ type: t.Literal('boolean') }),
])

export const PropertyDateSchema = t.Intersect([
  PropertySchema,
  t.Object({
    type: t.Literal('date'),
    min_date: t.Union([t.String({ minLength: 1, description: 'ISO 8601' }), t.Null()]),
    max_date: t.Union([t.String({ minLength: 1, description: 'ISO 8601' }), t.Null()]),
  }),
])

export const PropertyEnumSchema = t.Intersect([
  PropertySchema,
  t.Object({ type: t.Literal('enum'), valid_values: t.Array(t.String(), { minItems: 1 }) }),
])

export const PropertyPasswordSchema = t.Intersect([
  PropertySchema,
  t.Object({ type: t.Literal('password') }),
])

export const PropertyStringSchema = t.Intersect([
  PropertySchema,
  t.Object({
    type: t.Literal('string'),
    min_length: t.Union([
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
      t.Null(),
    ]),
    max_length: t.Union([
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
      t.Null(),
    ]),
  }),
])

export const UserSchema = t.Object({
  user_id: t.String({ minLength: 1 }),
  instance: t.Union([t.String({ minLength: 1 }), t.Null()]),
  display_name: t.String({ minLength: 1 }),
  icon: IconSchema,
})

export const RecipientSchema = t.Object({
  class: t.String({ minLength: 1 }),
  value: t.String({ minLength: 1 }),
  instance: t.Union([t.String({ minLength: 1 }), t.Null()]),
  display_name: t.String({ minLength: 1 }),
  icon: t.Union([IconSchema, t.Null()]),
  secret: t.Object({
    updatable: t.Boolean(),
    value: t.Optional(t.String({ minLength: 1 })),
    url: t.Optional(t.String({ minLength: 1 })),
  }),
  initiator: t.Union([UserSchema, t.Null()]),
  permissions: t.Array(PermissionSchema),
})

export const StateSchema = t.UnionEnum(['active', 'draft', 'deleted'], { default: undefined })

export const UserStatusSchema = t.UnionEnum(['pending', 'accepted', 'rejected'], {
  default: undefined,
})

export const SourceSchema = t.Object({
  class: t.String({ minLength: 1 }),
  value: t.String({ minLength: 1 }),
  display_name: t.String({ minLength: 1 }),
  icon: t.Union([IconSchema, t.Null()]),
})

export const ShareSchema = t.Object({
  id: t.String({ minLength: 1 }),
  owner: UserSchema,
  last_updated: t.String({ description: 'Unix time in milliseconds' }),
  state: StateSchema,
  user_status: t.Union([UserStatusSchema, t.Null()]),
  sources: t.Array(SourceSchema),
  recipients: t.Array(RecipientSchema),
  properties: t.Array(
    t.Union([
      PropertyDateSchema,
      PropertyEnumSchema,
      PropertyBooleanSchema,
      PropertyPasswordSchema,
      PropertyStringSchema,
    ]),
  ),
  permissions: t.Array(PermissionSchema),
  permission_preset: t.Union([t.String({ minLength: 1 }), t.Null()]),
})
