import { defineHandler } from 'hono/factory'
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

export const putOcsV2PhpAppsUserStatusApiV1HeartbeatHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ status: z.string().meta({ description: 'Only online, away' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
})

export const getOcsV2PhpAppsUserStatusApiV1PredefinedStatusesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(PredefinedSchema) }) }),
})

export const getOcsV2PhpAppsUserStatusApiV1StatusesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64()).nullable().default(null),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64().min(0n)).nullable().default(null),
      )
      .exactOptional(),
    lastId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64().min(0n)).nullable().default(null),
      )
      .exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(PublicSchema) }) }),
})

export const getOcsV2PhpAppsUserStatusApiV1StatusesUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PublicSchema }) }),
})

export const getOcsV2PhpAppsUserStatusApiV1UserStatusHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
})

export const putOcsV2PhpAppsUserStatusApiV1UserStatusStatusHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ statusType: z.string().meta({ description: 'The new status type' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
})

export const putOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefinedHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    messageId: z.string().meta({ description: 'ID of the predefined message' }),
    clearAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'When the message should be cleared' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
})

export const putOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustomHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    statusIcon: z.string().nullable().meta({ description: 'Icon of the status' }).exactOptional(),
    message: z.string().nullable().meta({ description: 'Message of the status' }).exactOptional(),
    clearAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'When the message should be cleared' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
})

export const deleteOcsV2PhpAppsUserStatusApiV1UserStatusMessageHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageIdHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.union([PrivateSchema, z.array(z.any()).max(0)]) }),
  }),
})
