import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CapabilitiesSchema = type({
  user_status: type({
    enabled: 'boolean',
    restore: 'boolean',
    supports_emoji: 'boolean',
    supports_busy: 'boolean',
  }),
})

export type Capabilities = typeof CapabilitiesSchema.infer

export const ClearAtTimeTypeSchema = type("'day' | 'week'")

export type ClearAtTimeType = typeof ClearAtTimeTypeSchema.infer

export const ClearAtSchema = type({
  type: "'period' | 'end-of'",
  time: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or(ClearAtTimeTypeSchema),
})

export type ClearAt = typeof ClearAtSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const PredefinedSchema = type({
  id: 'string',
  icon: 'string',
  message: 'string',
  clearAt: type(ClearAtSchema).or('null'),
})

export type Predefined = typeof PredefinedSchema.infer

export const TypeSchema = type("'online' | 'away' | 'dnd' | 'busy' | 'offline' | 'invisible'")

export type Type = typeof TypeSchema.infer

export const PublicSchema = type({
  userId: 'string',
  message: 'string | null',
  icon: 'string | null',
  clearAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  status: TypeSchema,
})

export type Public = typeof PublicSchema.infer

export const PrivateSchema = type(PublicSchema).and(
  type({
    messageId: 'string | null',
    messageIsPredefined: 'boolean',
    statusIsUserDefined: 'boolean',
  }),
)

export type Private = typeof PrivateSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const putOcsV2PhpAppsUserStatusApiV1HeartbeatHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ status: type('string').describe('Only online, away') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsUserStatusApiV1PredefinedStatusesHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(PredefinedSchema).array() }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsUserStatusApiV1StatusesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        ).or('null'),
      ),
      'lastId?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        ).or('null'),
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
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(PublicSchema).array() }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsUserStatusApiV1StatusesUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: PublicSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsUserStatusApiV1UserStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsUserStatusApiV1UserStatusStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ statusType: type('string').describe('The new status type') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefinedHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      messageId: type('string').describe('ID of the predefined message'),
      'clearAt?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('When the message should be cleared'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustomHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'statusIcon?': type('string | null').describe('Icon of the status'),
      'message?': type('string | null').describe('Message of the status'),
      'clearAt?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('When the message should be cleared'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsUserStatusApiV1UserStatusMessageHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageIdHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type(PrivateSchema).or(type('unknown[]').and(type('unknown[] <= 0'))),
      }),
    })['~standard'],
  },
})
