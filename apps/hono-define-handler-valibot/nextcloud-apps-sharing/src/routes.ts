import { defineHandler } from 'hono/factory'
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

export const getOcsV2PhpAppsSharingApiV1RecipientsHandler = defineHandler({
  query: v.object({
    'filterRecipientTypeClasses[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(1))),
          ),
        ),
      ),
    ),
    query: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
      '10',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      '0',
    ),
    id: v.optional(v.nullable(v.string()), null),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RecipientSchema) }) }),
})

export const getOcsV2PhpAppsSharingApiV1SecretHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
})

export const postOcsV2PhpAppsSharingApiV1ShareHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdStateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ state: v.pipe(StateSchema, v.description('New state of the share')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdUserStatusHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    userStatus: v.pipe(UserStatusSchema, v.description('New user status for the share')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const postOcsV2PhpAppsSharingApiV1ShareIdSourceHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    class: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Type class of the source'),
    ),
    value: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Value of the source')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const deleteOcsV2PhpAppsSharingApiV1ShareIdSourceHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    class: v.pipe(v.string(), v.minCodePoints(1)),
    value: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const postOcsV2PhpAppsSharingApiV1ShareIdRecipientHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    class: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Type class of the recipient'),
    ),
    value: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Value of the recipient')),
    instance: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('Instance of the recipient'),
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const deleteOcsV2PhpAppsSharingApiV1ShareIdRecipientHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    class: v.pipe(v.string(), v.minCodePoints(1)),
    value: v.pipe(v.string(), v.minCodePoints(1)),
    instance: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdRecipientSecretHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    class: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Type class of the recipient'),
    ),
    value: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Value of the recipient')),
    instance: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('Instance of the recipient'),
      ),
    ),
    secret: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Secret of the recipient'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdPropertyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    class: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Type class of the property'),
    ),
    value: v.optional(v.pipe(v.nullable(v.string()), v.description('Value of the property'))),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdPermissionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    class: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Type class of the permission'),
    ),
    enabled: v.pipe(v.boolean(), v.description('Enabled state of the permission')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdRecipientPermissionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    recipientClass: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Type class of the recipient'),
    ),
    recipientValue: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Value of the recipient'),
    ),
    recipientInstance: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('Instance of the recipient'),
      ),
    ),
    permissionClass: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Type class of the permission'),
    ),
    enabled: v.pipe(v.boolean(), v.description('Enabled state of the permission')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const putOcsV2PhpAppsSharingApiV1ShareIdPermissionPresetHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    permissionPresetClass: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('New permission preset of the share'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const postOcsV2PhpAppsSharingApiV1ShareIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    secret: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Secret of the share')),
    arguments: v.pipe(
      v.optional(v.record(v.string(), v.object({})), {}),
      v.description('Arguments for accessing the share'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const deleteOcsV2PhpAppsSharingApiV1ShareIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getOcsV2PhpAppsSharingApiV1SharesHandler = defineHandler({
  query: v.object({
    filterSourceTypeClass: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
    filterSourceTypeValue: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
    filterState: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(StateSchema),
      ),
    ),
    filterUserStatus: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(UserStatusSchema),
      ),
    ),
    lastShareID: v.optional(v.nullable(v.string())),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
      '100',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }),
})
