import * as z from 'zod'

export const SourceTypeSchema = z.object({ class: z.string().min(1) }).meta({ ref: 'SourceType' })

export type SourceType = z.infer<typeof SourceTypeSchema>

export const PermissionPresetSchema = z
  .object({
    class: z.string().min(1),
    display_name: z.string().min(1),
    hint: z.string().min(1).nullable(),
  })
  .meta({ ref: 'PermissionPreset' })

export type PermissionPreset = z.infer<typeof PermissionPresetSchema>

export const CapabilitiesSchema = z
  .object({
    sharing: z
      .object({
        api_versions: z.array(z.literal('v1')),
        source_types: z.array(SourceTypeSchema),
        permission_presets: z.array(PermissionPresetSchema),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Capabilities' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const IconSVGSchema = z
  .object({
    svg: z
      .string()
      .min(1)
      .meta({ description: 'An SVG using the currentColor value for dynamic theming.' }),
  })
  .meta({ ref: 'IconSVG' })

export type IconSVG = z.infer<typeof IconSVGSchema>

export const IconURLSchema = z
  .object({
    light: z
      .string()
      .min(1)
      .meta({ description: 'An absolute URL to an image suitable for light theme.' }),
    dark: z
      .string()
      .min(1)
      .meta({ description: 'An absolute URL to an image suitable for dark theme.' }),
  })
  .meta({ ref: 'IconURL' })

export type IconURL = z.infer<typeof IconURLSchema>

export const IconSchema = z.union([IconSVGSchema, IconURLSchema]).meta({ ref: 'Icon' })

export type Icon = z.infer<typeof IconSchema>

export const OCSMetaSchema = z
  .object({
    status: z.string(),
    statuscode: z.int(),
    message: z.string().exactOptional(),
    totalitems: z.string().exactOptional(),
    itemsperpage: z.string().exactOptional(),
  })
  .meta({ ref: 'OCSMeta' })

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const PermissionSchema = z
  .object({
    class: z.string().min(1),
    source_class: z.string().min(1).nullable(),
    display_name: z.string().min(1),
    hint: z.string().min(1).nullable(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(100n)),
    presets: z.array(z.string().min(1)),
    enabled: z.boolean(),
  })
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const PropertySchema = z
  .object({
    class: z.string().min(1),
    display_name: z.string().min(1),
    hint: z.string().min(1).nullable(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(100n)),
    required: z.boolean(),
    advanced: z.boolean(),
    value: z.string().nullable(),
  })
  .meta({ ref: 'Property' })

export type Property = z.infer<typeof PropertySchema>

export const PropertyBooleanSchema = z
  .intersection(PropertySchema, z.object({ type: z.literal('boolean') }))
  .meta({ ref: 'PropertyBoolean' })

export type PropertyBoolean = z.infer<typeof PropertyBooleanSchema>

export const PropertyDateSchema = z
  .intersection(
    PropertySchema,
    z.object({
      type: z.literal('date'),
      min_date: z.string().min(1).nullable().meta({ description: 'ISO 8601' }),
      max_date: z.string().min(1).nullable().meta({ description: 'ISO 8601' }),
    }),
  )
  .meta({ ref: 'PropertyDate' })

export type PropertyDate = z.infer<typeof PropertyDateSchema>

export const PropertyEnumSchema = z
  .intersection(
    PropertySchema,
    z.object({ type: z.literal('enum'), valid_values: z.array(z.string()).min(1) }),
  )
  .meta({ ref: 'PropertyEnum' })

export type PropertyEnum = z.infer<typeof PropertyEnumSchema>

export const PropertyPasswordSchema = z
  .intersection(PropertySchema, z.object({ type: z.literal('password') }))
  .meta({ ref: 'PropertyPassword' })

export type PropertyPassword = z.infer<typeof PropertyPasswordSchema>

export const PropertyStringSchema = z
  .intersection(
    PropertySchema,
    z.object({
      type: z.literal('string'),
      min_length: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n))
        .nullable(),
      max_length: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n))
        .nullable(),
    }),
  )
  .meta({ ref: 'PropertyString' })

export type PropertyString = z.infer<typeof PropertyStringSchema>

export const UserSchema = z
  .object({
    user_id: z.string().min(1),
    instance: z.string().min(1).nullable(),
    display_name: z.string().min(1),
    icon: IconSchema,
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const RecipientSchema = z
  .object({
    class: z.string().min(1),
    value: z.string().min(1),
    instance: z.string().min(1).nullable(),
    display_name: z.string().min(1),
    icon: IconSchema.nullable(),
    secret: z.object({
      updatable: z.boolean(),
      value: z.string().min(1).exactOptional(),
      url: z.string().min(1).exactOptional(),
    }),
    initiator: UserSchema.nullable(),
    permissions: z.array(PermissionSchema),
  })
  .meta({ ref: 'Recipient' })

export type Recipient = z.infer<typeof RecipientSchema>

export const StateSchema = z.enum(['active', 'draft', 'deleted']).meta({ ref: 'State' })

export type State = z.infer<typeof StateSchema>

export const UserStatusSchema = z
  .enum(['pending', 'accepted', 'rejected'])
  .meta({ ref: 'UserStatus' })

export type UserStatus = z.infer<typeof UserStatusSchema>

export const SourceSchema = z
  .object({
    class: z.string().min(1),
    value: z.string().min(1),
    display_name: z.string().min(1),
    icon: IconSchema.nullable(),
  })
  .meta({ ref: 'Source' })

export type Source = z.infer<typeof SourceSchema>

export const ShareSchema = z
  .object({
    id: z.string().min(1),
    owner: UserSchema,
    last_updated: z.string().meta({ description: 'Unix time in milliseconds' }),
    state: StateSchema,
    user_status: UserStatusSchema.nullable(),
    sources: z.array(SourceSchema),
    recipients: z.array(RecipientSchema),
    properties: z.array(
      z.union([
        PropertyDateSchema,
        PropertyEnumSchema,
        PropertyBooleanSchema,
        PropertyPasswordSchema,
        PropertyStringSchema,
      ]),
    ),
    permissions: z.array(PermissionSchema),
    permission_preset: z.string().min(1).nullable(),
  })
  .meta({ ref: 'Share' })

export type Share = z.infer<typeof ShareSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
