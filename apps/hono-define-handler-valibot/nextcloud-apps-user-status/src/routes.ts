import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CapabilitiesSchema = v.object({
  user_status: v.object({
    enabled: v.boolean(),
    restore: v.boolean(),
    supports_emoji: v.boolean(),
    supports_busy: v.boolean(),
  }),
})

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const ClearAtTimeTypeSchema = v.picklist(['day', 'week'])

export type ClearAtTimeType = v.InferOutput<typeof ClearAtTimeTypeSchema>

export const ClearAtSchema = v.object({
  type: v.picklist(['period', 'end-of']),
  time: v.union([
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ClearAtTimeTypeSchema,
  ]),
})

export type ClearAt = v.InferOutput<typeof ClearAtSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const PredefinedSchema = v.object({
  id: v.string(),
  icon: v.string(),
  message: v.string(),
  clearAt: v.nullable(ClearAtSchema),
})

export type Predefined = v.InferOutput<typeof PredefinedSchema>

export const TypeSchema = v.picklist(['online', 'away', 'dnd', 'busy', 'offline', 'invisible'])

export type Type = v.InferOutput<typeof TypeSchema>

export const PublicSchema = v.object({
  userId: v.string(),
  message: v.nullable(v.string()),
  icon: v.nullable(v.string()),
  clearAt: v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  status: TypeSchema,
})

export type Public = v.InferOutput<typeof PublicSchema>

export const PrivateSchema = v.intersect([
  PublicSchema,
  v.object({
    messageId: v.nullable(v.string()),
    messageIsPredefined: v.boolean(),
    statusIsUserDefined: v.boolean(),
  }),
])

export type Private = v.InferOutput<typeof PrivateSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const putOcsV2PhpAppsUserStatusApiV1HeartbeatHandler = defineHandler({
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
  json: v.object({ status: v.pipe(v.string(), v.description('Only online, away')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
})

export const getOcsV2PhpAppsUserStatusApiV1PredefinedStatusesHandler = defineHandler({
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(PredefinedSchema) }) }),
})

export const getOcsV2PhpAppsUserStatusApiV1StatusesHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      null,
    ),
    offset: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
      ),
      null,
    ),
    lastId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
      ),
      null,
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(PublicSchema) }) }),
})

export const getOcsV2PhpAppsUserStatusApiV1StatusesUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PublicSchema }) }),
})

export const getOcsV2PhpAppsUserStatusApiV1UserStatusHandler = defineHandler({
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
})

export const putOcsV2PhpAppsUserStatusApiV1UserStatusStatusHandler = defineHandler({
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
  json: v.object({ statusType: v.pipe(v.string(), v.description('The new status type')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
})

export const putOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefinedHandler = defineHandler({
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
    messageId: v.pipe(v.string(), v.description('ID of the predefined message')),
    clearAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('When the message should be cleared'),
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
})

export const putOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustomHandler = defineHandler({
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
  json: v.partial(
    v.object({
      statusIcon: v.pipe(v.nullable(v.string()), v.description('Icon of the status')),
      message: v.pipe(v.nullable(v.string()), v.description('Message of the status')),
      clearAt: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('When the message should be cleared'),
      ),
    }),
  ),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
})

export const deleteOcsV2PhpAppsUserStatusApiV1UserStatusMessageHandler = defineHandler({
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageIdHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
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
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.union([PrivateSchema, v.pipe(v.array(v.any()), v.maxLength(0))]),
    }),
  }),
})
