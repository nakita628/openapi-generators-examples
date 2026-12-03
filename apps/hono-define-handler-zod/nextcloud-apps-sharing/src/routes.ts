import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SourceTypeSchema = z.object({ class: z.string().min(1) })

export type SourceType = z.infer<typeof SourceTypeSchema>

export const PermissionPresetSchema = z.object({
  class: z.string().min(1),
  display_name: z.string().min(1),
  hint: z.string().min(1).nullable(),
})

export type PermissionPreset = z.infer<typeof PermissionPresetSchema>

export const CapabilitiesSchema = z.object({
  sharing: z
    .object({
      api_versions: z.array(z.literal('v1')),
      source_types: z.array(SourceTypeSchema),
      permission_presets: z.array(PermissionPresetSchema),
    })
    .exactOptional(),
})

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const IconSVGSchema = z.object({
  svg: z
    .string()
    .min(1)
    .meta({ description: 'An SVG using the currentColor value for dynamic theming.' }),
})

export type IconSVG = z.infer<typeof IconSVGSchema>

export const IconURLSchema = z.object({
  light: z
    .string()
    .min(1)
    .meta({ description: 'An absolute URL to an image suitable for light theme.' }),
  dark: z
    .string()
    .min(1)
    .meta({ description: 'An absolute URL to an image suitable for dark theme.' }),
})

export type IconURL = z.infer<typeof IconURLSchema>

export const IconSchema = z.union([IconSVGSchema, IconURLSchema])

export type Icon = z.infer<typeof IconSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const PermissionSchema = z.object({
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

export type Permission = z.infer<typeof PermissionSchema>

export const PropertySchema = z.object({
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

export type Property = z.infer<typeof PropertySchema>

export const PropertyBooleanSchema = z.intersection(
  PropertySchema,
  z.object({ type: z.literal('boolean') }),
)

export type PropertyBoolean = z.infer<typeof PropertyBooleanSchema>

export const PropertyDateSchema = z.intersection(
  PropertySchema,
  z.object({
    type: z.literal('date'),
    min_date: z.string().min(1).nullable().meta({ description: 'ISO 8601' }),
    max_date: z.string().min(1).nullable().meta({ description: 'ISO 8601' }),
  }),
)

export type PropertyDate = z.infer<typeof PropertyDateSchema>

export const PropertyEnumSchema = z.intersection(
  PropertySchema,
  z.object({ type: z.literal('enum'), valid_values: z.array(z.string()).min(1) }),
)

export type PropertyEnum = z.infer<typeof PropertyEnumSchema>

export const PropertyPasswordSchema = z.intersection(
  PropertySchema,
  z.object({ type: z.literal('password') }),
)

export type PropertyPassword = z.infer<typeof PropertyPasswordSchema>

export const PropertyStringSchema = z.intersection(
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

export type PropertyString = z.infer<typeof PropertyStringSchema>

export const UserSchema = z.object({
  user_id: z.string().min(1),
  instance: z.string().min(1).nullable(),
  display_name: z.string().min(1),
  icon: IconSchema,
})

export type User = z.infer<typeof UserSchema>

export const RecipientSchema = z.object({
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

export type Recipient = z.infer<typeof RecipientSchema>

export const StateSchema = z.enum(['active', 'draft', 'deleted'])

export type State = z.infer<typeof StateSchema>

export const UserStatusSchema = z.enum(['pending', 'accepted', 'rejected'])

export type UserStatus = z.infer<typeof UserStatusSchema>

export const SourceSchema = z.object({
  class: z.string().min(1),
  value: z.string().min(1),
  display_name: z.string().min(1),
  icon: IconSchema.nullable(),
})

export type Source = z.infer<typeof SourceSchema>

export const ShareSchema = z.object({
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

export type Share = z.infer<typeof ShareSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsSharingApiV1RecipientsHandler = defineHandler({
  query: z.object({
    'filterRecipientTypeClasses[]': z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1)),
          )
          .nullable(),
      )
      .exactOptional(),
    query: z.string(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(10n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    id: z.string().nullable().default(null).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RecipientSchema) }) }),
})

export const getOcsV2PhpAppsSharingApiV1SecretHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
})

export const postOcsV2PhpAppsSharingApiV1ShareHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdStateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ state: StateSchema.meta({ description: 'New state of the share' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdUserStatusHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    userStatus: UserStatusSchema.meta({ description: 'New user status for the share' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const postOcsV2PhpAppsSharingApiV1ShareIdSourceHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    class: z.string().min(1).meta({ description: 'Type class of the source' }),
    value: z.string().min(1).meta({ description: 'Value of the source' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const deleteOcsV2PhpAppsSharingApiV1ShareIdSourceHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ class: z.string().min(1), value: z.string().min(1) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const postOcsV2PhpAppsSharingApiV1ShareIdRecipientHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    class: z.string().min(1).meta({ description: 'Type class of the recipient' }),
    value: z.string().min(1).meta({ description: 'Value of the recipient' }),
    instance: z
      .string()
      .min(1)
      .nullable()
      .meta({ description: 'Instance of the recipient' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const deleteOcsV2PhpAppsSharingApiV1ShareIdRecipientHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    class: z.string().min(1),
    value: z.string().min(1),
    instance: z.string().min(1).nullable().exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdRecipientSecretHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    class: z.string().min(1).meta({ description: 'Type class of the recipient' }),
    value: z.string().min(1).meta({ description: 'Value of the recipient' }),
    instance: z
      .string()
      .min(1)
      .nullable()
      .meta({ description: 'Instance of the recipient' })
      .exactOptional(),
    secret: z.string().min(1).meta({ description: 'Secret of the recipient' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdPropertyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    class: z.string().min(1).meta({ description: 'Type class of the property' }),
    value: z.string().nullable().meta({ description: 'Value of the property' }).exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdPermissionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    class: z.string().min(1).meta({ description: 'Type class of the permission' }),
    enabled: z.boolean().meta({ description: 'Enabled state of the permission' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdRecipientPermissionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    recipientClass: z.string().min(1).meta({ description: 'Type class of the recipient' }),
    recipientValue: z.string().min(1).meta({ description: 'Value of the recipient' }),
    recipientInstance: z
      .string()
      .min(1)
      .nullable()
      .meta({ description: 'Instance of the recipient' })
      .exactOptional(),
    permissionClass: z.string().min(1).meta({ description: 'Type class of the permission' }),
    enabled: z.boolean().meta({ description: 'Enabled state of the permission' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdPermissionPresetHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    permissionPresetClass: z
      .string()
      .min(1)
      .meta({ description: 'New permission preset of the share' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const postOcsV2PhpAppsSharingApiV1ShareIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    secret: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Secret of the share' })
      .exactOptional(),
    arguments: z
      .record(z.string(), z.object({}))
      .default({})
      .meta({ description: 'Arguments for accessing the share' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const deleteOcsV2PhpAppsSharingApiV1ShareIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
})

export const getOcsV2PhpAppsSharingApiV1SharesHandler = defineHandler({
  query: z.object({
    filterSourceTypeClass: z.string().min(1).nullable().exactOptional(),
    filterSourceTypeValue: z.string().min(1).nullable().exactOptional(),
    filterState: z
      .preprocess((val) => (val === 'null' ? null : val), StateSchema.nullable())
      .exactOptional(),
    filterUserStatus: z
      .preprocess((val) => (val === 'null' ? null : val), UserStatusSchema.nullable())
      .exactOptional(),
    lastShareID: z.string().nullable().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(100n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }),
})
