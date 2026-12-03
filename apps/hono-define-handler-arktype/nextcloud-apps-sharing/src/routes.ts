import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SourceTypeSchema = type({
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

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
})

export type PermissionPreset = typeof PermissionPresetSchema.infer

export const CapabilitiesSchema = type({
  'sharing?': type({
    api_versions: "'v1'[]",
    source_types: type(SourceTypeSchema).array(),
    permission_presets: type(PermissionPresetSchema).array(),
  }),
})

export type Capabilities = typeof CapabilitiesSchema.infer

export const IconSVGSchema = type({
  svg: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An SVG using the currentColor value for dynamic theming.'),
})

export type IconSVG = typeof IconSVGSchema.infer

export const IconURLSchema = type({
  light: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An absolute URL to an image suitable for light theme.'),
  dark: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An absolute URL to an image suitable for dark theme.'),
})

export type IconURL = typeof IconURLSchema.infer

export const IconSchema = type(IconSVGSchema).or(IconURLSchema)

export type Icon = typeof IconSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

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
})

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
})

export type Property = typeof PropertySchema.infer

export const PropertyBooleanSchema = type(PropertySchema).and(type({ type: "'boolean'" }))

export type PropertyBoolean = typeof PropertyBooleanSchema.infer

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

export type PropertyDate = typeof PropertyDateSchema.infer

export const PropertyEnumSchema = type(PropertySchema).and(
  type({ type: "'enum'", valid_values: type('string[]').and(type('unknown[] >= 1')) }),
)

export type PropertyEnum = typeof PropertyEnumSchema.infer

export const PropertyPasswordSchema = type(PropertySchema).and(type({ type: "'password'" }))

export type PropertyPassword = typeof PropertyPasswordSchema.infer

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
})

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
})

export type Recipient = typeof RecipientSchema.infer

export const StateSchema = type("'active' | 'draft' | 'deleted'")

export type State = typeof StateSchema.infer

export const UserStatusSchema = type("'pending' | 'accepted' | 'rejected'")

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
})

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
})

export type Share = typeof ShareSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsSharingApiV1RecipientsHandler = defineHandler({
  query: {
    '~standard': type({
      'filterRecipientTypeClasses[]?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ).array(),
          ),
        ).or('null'),
      ),
      query: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'id?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(RecipientSchema).array() }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsSharingApiV1SecretHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'string' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSharingApiV1ShareHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSharingApiV1ShareIdStateHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ state: StateSchema.describe('New state of the share') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSharingApiV1ShareIdUserStatusHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ userStatus: UserStatusSchema.describe('New user status for the share') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSharingApiV1ShareIdSourceHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the source'),
      value: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Value of the source'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSharingApiV1ShareIdSourceHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      class: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      value: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSharingApiV1ShareIdRecipientHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the recipient'),
      value: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Value of the recipient'),
      'instance?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('Instance of the recipient'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSharingApiV1ShareIdRecipientHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      class: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      value: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'instance?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSharingApiV1ShareIdRecipientSecretHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the recipient'),
      value: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Value of the recipient'),
      'instance?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('Instance of the recipient'),
      secret: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Secret of the recipient'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSharingApiV1ShareIdPropertyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the property'),
      'value?': type('string | null').describe('Value of the property'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSharingApiV1ShareIdPermissionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the permission'),
      enabled: type('boolean').describe('Enabled state of the permission'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSharingApiV1ShareIdRecipientPermissionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      recipientClass: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the recipient'),
      recipientValue: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Value of the recipient'),
      'recipientInstance?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('Instance of the recipient'),
      permissionClass: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the permission'),
      enabled: type('boolean').describe('Enabled state of the permission'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSharingApiV1ShareIdPermissionPresetHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      permissionPresetClass: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('New permission preset of the share'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSharingApiV1ShareIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'secret?': type('string | null').describe('Secret of the share'),
      'arguments?': type({ '[string]': type({}) }).describe('Arguments for accessing the share'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSharingApiV1ShareIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSharingApiV1SharesHandler = defineHandler({
  query: {
    '~standard': type({
      'filterSourceTypeClass?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'filterSourceTypeValue?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'filterState?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(StateSchema).or('null'),
      ),
      'filterUserStatus?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(UserStatusSchema).or('null'),
      ),
      'lastShareID?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) })[
      '~standard'
    ],
  },
})
