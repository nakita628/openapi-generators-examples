import * as v from 'valibot'

export const CapabilitiesSchema = v.pipe(
  v.object({
    user_status: v.object({
      enabled: v.boolean(),
      restore: v.boolean(),
      supports_emoji: v.boolean(),
      supports_busy: v.boolean(),
    }),
  }),
  v.metadata({ ref: 'Capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const ClearAtTimeTypeSchema = v.pipe(
  v.picklist(['day', 'week']),
  v.metadata({ ref: 'ClearAtTimeType' }),
)

export type ClearAtTimeType = v.InferOutput<typeof ClearAtTimeTypeSchema>

export const ClearAtSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ClearAt' }),
)

export type ClearAt = v.InferOutput<typeof ClearAtSchema>

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const PredefinedSchema = v.pipe(
  v.object({
    id: v.string(),
    icon: v.string(),
    message: v.string(),
    clearAt: v.nullable(ClearAtSchema),
  }),
  v.metadata({ ref: 'Predefined' }),
)

export type Predefined = v.InferOutput<typeof PredefinedSchema>

export const TypeSchema = v.pipe(
  v.picklist(['online', 'away', 'dnd', 'busy', 'offline', 'invisible']),
  v.metadata({ ref: 'Type' }),
)

export type Type = v.InferOutput<typeof TypeSchema>

export const PublicSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Public' }),
)

export type Public = v.InferOutput<typeof PublicSchema>

export const PrivateSchema = v.pipe(
  v.intersect([
    PublicSchema,
    v.object({
      messageId: v.nullable(v.string()),
      messageIsPredefined: v.boolean(),
      statusIsUserDefined: v.boolean(),
    }),
  ]),
  v.metadata({ ref: 'Private' }),
)

export type Private = v.InferOutput<typeof PrivateSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
