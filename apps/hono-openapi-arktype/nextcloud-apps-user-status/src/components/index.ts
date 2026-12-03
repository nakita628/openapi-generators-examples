import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CapabilitiesSchema = type({
  user_status: type({
    enabled: 'boolean',
    restore: 'boolean',
    supports_emoji: 'boolean',
    supports_busy: 'boolean',
  }),
}).configure({ ref: 'Capabilities' })

export type Capabilities = typeof CapabilitiesSchema.infer

export const ClearAtTimeTypeSchema = type("'day' | 'week'").configure({ ref: 'ClearAtTimeType' })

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
}).configure({ ref: 'ClearAt' })

export type ClearAt = typeof ClearAtSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
}).configure({ ref: 'OCSMeta' })

export type OCSMeta = typeof OCSMetaSchema.infer

export const PredefinedSchema = type({
  id: 'string',
  icon: 'string',
  message: 'string',
  clearAt: type(ClearAtSchema).or('null'),
}).configure({ ref: 'Predefined' })

export type Predefined = typeof PredefinedSchema.infer

export const TypeSchema = type(
  "'online' | 'away' | 'dnd' | 'busy' | 'offline' | 'invisible'",
).configure({ ref: 'Type' })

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
}).configure({ ref: 'Public' })

export type Public = typeof PublicSchema.infer

export const PrivateSchema = type(PublicSchema)
  .and(
    type({
      messageId: 'string | null',
      messageIsPredefined: 'boolean',
      statusIsUserDefined: 'boolean',
    }),
  )
  .configure({ ref: 'Private' })

export type Private = typeof PrivateSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
