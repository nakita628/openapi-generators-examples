import { Type, type Static } from 'typebox'

export const SourceTypeSchema = Type.Object(
  { class: Type.String({ minLength: 1 }) },
  { ref: 'SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const PermissionPresetSchema = Type.Object(
  {
    class: Type.String({ minLength: 1 }),
    display_name: Type.String({ minLength: 1 }),
    hint: Type.Union([Type.String({ minLength: 1 }), Type.Null()]),
  },
  { ref: 'PermissionPreset' },
)

export type PermissionPreset = Static<typeof PermissionPresetSchema>

export const CapabilitiesSchema = Type.Object(
  {
    sharing: Type.Optional(
      Type.Object({
        api_versions: Type.Array(Type.Literal('v1')),
        source_types: Type.Array(SourceTypeSchema),
        permission_presets: Type.Array(PermissionPresetSchema),
      }),
    ),
  },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const IconSVGSchema = Type.Object(
  {
    svg: Type.String({
      minLength: 1,
      description: 'An SVG using the currentColor value for dynamic theming.',
    }),
  },
  { ref: 'IconSVG' },
)

export type IconSVG = Static<typeof IconSVGSchema>

export const IconURLSchema = Type.Object(
  {
    light: Type.String({
      minLength: 1,
      description: 'An absolute URL to an image suitable for light theme.',
    }),
    dark: Type.String({
      minLength: 1,
      description: 'An absolute URL to an image suitable for dark theme.',
    }),
  },
  { ref: 'IconURL' },
)

export type IconURL = Static<typeof IconURLSchema>

export const IconSchema = Type.Union([IconSVGSchema, IconURLSchema], { ref: 'Icon' })

export type Icon = Static<typeof IconSchema>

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

export const PermissionSchema = Type.Object(
  {
    class: Type.String({ minLength: 1 }),
    source_class: Type.Union([Type.String({ minLength: 1 }), Type.Null()]),
    display_name: Type.String({ minLength: 1 }),
    hint: Type.Union([Type.String({ minLength: 1 }), Type.Null()]),
    priority: Type.Integer({ minimum: 1, maximum: 100 }),
    presets: Type.Array(Type.String({ minLength: 1 })),
    enabled: Type.Boolean(),
  },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const PropertySchema = Type.Object(
  {
    class: Type.String({ minLength: 1 }),
    display_name: Type.String({ minLength: 1 }),
    hint: Type.Union([Type.String({ minLength: 1 }), Type.Null()]),
    priority: Type.Integer({ minimum: 1, maximum: 100 }),
    required: Type.Boolean(),
    advanced: Type.Boolean(),
    value: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'Property' },
)

export type Property = Static<typeof PropertySchema>

export const PropertyBooleanSchema = Type.Intersect(
  [PropertySchema, Type.Object({ type: Type.Literal('boolean') })],
  { ref: 'PropertyBoolean' },
)

export type PropertyBoolean = Static<typeof PropertyBooleanSchema>

export const PropertyDateSchema = Type.Intersect(
  [
    PropertySchema,
    Type.Object({
      type: Type.Literal('date'),
      min_date: Type.Union([Type.String({ minLength: 1, description: 'ISO 8601' }), Type.Null()]),
      max_date: Type.Union([Type.String({ minLength: 1, description: 'ISO 8601' }), Type.Null()]),
    }),
  ],
  { ref: 'PropertyDate' },
)

export type PropertyDate = Static<typeof PropertyDateSchema>

export const PropertyEnumSchema = Type.Intersect(
  [
    PropertySchema,
    Type.Object({
      type: Type.Literal('enum'),
      valid_values: Type.Array(Type.String(), { minItems: 1 }),
    }),
  ],
  { ref: 'PropertyEnum' },
)

export type PropertyEnum = Static<typeof PropertyEnumSchema>

export const PropertyPasswordSchema = Type.Intersect(
  [PropertySchema, Type.Object({ type: Type.Literal('password') })],
  { ref: 'PropertyPassword' },
)

export type PropertyPassword = Static<typeof PropertyPasswordSchema>

export const PropertyStringSchema = Type.Intersect(
  [
    PropertySchema,
    Type.Object({
      type: Type.Literal('string'),
      min_length: Type.Union([Type.Integer({ minimum: 1 }), Type.Null()]),
      max_length: Type.Union([Type.Integer({ minimum: 1 }), Type.Null()]),
    }),
  ],
  { ref: 'PropertyString' },
)

export type PropertyString = Static<typeof PropertyStringSchema>

export const UserSchema = Type.Object(
  {
    user_id: Type.String({ minLength: 1 }),
    instance: Type.Union([Type.String({ minLength: 1 }), Type.Null()]),
    display_name: Type.String({ minLength: 1 }),
    icon: IconSchema,
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const RecipientSchema = Type.Object(
  {
    class: Type.String({ minLength: 1 }),
    value: Type.String({ minLength: 1 }),
    instance: Type.Union([Type.String({ minLength: 1 }), Type.Null()]),
    display_name: Type.String({ minLength: 1 }),
    icon: Type.Union([IconSchema, Type.Null()]),
    secret: Type.Object({
      updatable: Type.Boolean(),
      value: Type.Optional(Type.String({ minLength: 1 })),
      url: Type.Optional(Type.String({ minLength: 1 })),
    }),
    initiator: Type.Union([UserSchema, Type.Null()]),
    permissions: Type.Array(PermissionSchema),
  },
  { ref: 'Recipient' },
)

export type Recipient = Static<typeof RecipientSchema>

export const StateSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('draft'), Type.Literal('deleted')],
  { ref: 'State' },
)

export type State = Static<typeof StateSchema>

export const UserStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('accepted'), Type.Literal('rejected')],
  { ref: 'UserStatus' },
)

export type UserStatus = Static<typeof UserStatusSchema>

export const SourceSchema = Type.Object(
  {
    class: Type.String({ minLength: 1 }),
    value: Type.String({ minLength: 1 }),
    display_name: Type.String({ minLength: 1 }),
    icon: Type.Union([IconSchema, Type.Null()]),
  },
  { ref: 'Source' },
)

export type Source = Static<typeof SourceSchema>

export const ShareSchema = Type.Object(
  {
    id: Type.String({ minLength: 1 }),
    owner: UserSchema,
    last_updated: Type.String({ description: 'Unix time in milliseconds' }),
    state: StateSchema,
    user_status: Type.Union([UserStatusSchema, Type.Null()]),
    sources: Type.Array(SourceSchema),
    recipients: Type.Array(RecipientSchema),
    properties: Type.Array(
      Type.Union([
        PropertyDateSchema,
        PropertyEnumSchema,
        PropertyBooleanSchema,
        PropertyPasswordSchema,
        PropertyStringSchema,
      ]),
    ),
    permissions: Type.Array(PermissionSchema),
    permission_preset: Type.Union([Type.String({ minLength: 1 }), Type.Null()]),
  },
  { ref: 'Share' },
)

export type Share = Static<typeof ShareSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
