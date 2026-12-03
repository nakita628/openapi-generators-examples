import * as z from 'zod'

export const CapabilitiesSchema = z.object({
  user_status: z.object({
    enabled: z.boolean(),
    restore: z.boolean(),
    supports_emoji: z.boolean(),
    supports_busy: z.boolean(),
  }),
})

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const ClearAtTimeTypeSchema = z.enum(['day', 'week'])

export type ClearAtTimeType = z.infer<typeof ClearAtTimeTypeSchema>

export const ClearAtSchema = z.object({
  type: z.enum(['period', 'end-of']),
  time: z.union([
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    ClearAtTimeTypeSchema,
  ]),
})

export type ClearAt = z.infer<typeof ClearAtSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const PredefinedSchema = z.object({
  id: z.string(),
  icon: z.string(),
  message: z.string(),
  clearAt: ClearAtSchema.nullable(),
})

export type Predefined = z.infer<typeof PredefinedSchema>

export const TypeSchema = z.enum(['online', 'away', 'dnd', 'busy', 'offline', 'invisible'])

export type Type = z.infer<typeof TypeSchema>

export const PublicSchema = z.object({
  userId: z.string(),
  message: z.string().nullable(),
  icon: z.string().nullable(),
  clearAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable(),
  status: TypeSchema,
})

export type Public = z.infer<typeof PublicSchema>

export const PrivateSchema = z.intersection(
  PublicSchema,
  z.object({
    messageId: z.string().nullable(),
    messageIsPredefined: z.boolean(),
    statusIsUserDefined: z.boolean(),
  }),
)

export type Private = z.infer<typeof PrivateSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
