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
