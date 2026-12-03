import * as z from 'zod'

export const CapabilitiesSchema = z
  .object({
    user_status: z.object({
      enabled: z.boolean(),
      restore: z.boolean(),
      supports_emoji: z.boolean(),
      supports_busy: z.boolean(),
    }),
  })
  .meta({ ref: 'Capabilities' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const ClearAtTimeTypeSchema = z.enum(['day', 'week']).meta({ ref: 'ClearAtTimeType' })

export type ClearAtTimeType = z.infer<typeof ClearAtTimeTypeSchema>

export const ClearAtSchema = z
  .object({
    type: z.enum(['period', 'end-of']),
    time: z.union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      ClearAtTimeTypeSchema,
    ]),
  })
  .meta({ ref: 'ClearAt' })

export type ClearAt = z.infer<typeof ClearAtSchema>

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

export const PredefinedSchema = z
  .object({
    id: z.string(),
    icon: z.string(),
    message: z.string(),
    clearAt: ClearAtSchema.nullable(),
  })
  .meta({ ref: 'Predefined' })

export type Predefined = z.infer<typeof PredefinedSchema>

export const TypeSchema = z
  .enum(['online', 'away', 'dnd', 'busy', 'offline', 'invisible'])
  .meta({ ref: 'Type' })

export type Type = z.infer<typeof TypeSchema>

export const PublicSchema = z
  .object({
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
  .meta({ ref: 'Public' })

export type Public = z.infer<typeof PublicSchema>

export const PrivateSchema = z
  .intersection(
    PublicSchema,
    z.object({
      messageId: z.string().nullable(),
      messageIsPredefined: z.boolean(),
      statusIsUserDefined: z.boolean(),
    }),
  )
  .meta({ ref: 'Private' })

export type Private = z.infer<typeof PrivateSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
