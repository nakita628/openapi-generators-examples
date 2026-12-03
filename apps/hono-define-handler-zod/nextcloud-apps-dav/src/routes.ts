import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CapabilitiesSchema = z.object({
  dav: z.object({
    chunking: z.string(),
    public_shares_chunking: z.boolean(),
    search_supports_creation_time: z.boolean(),
    search_supports_upload_time: z.boolean(),
    search_supports_last_activity: z.boolean(),
    bulkupload: z.string().exactOptional(),
    'absence-supported': z.boolean().exactOptional(),
    'absence-replacement': z.boolean().exactOptional(),
  }),
})

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const OutOfOfficeDataCommonSchema = z.object({
  userId: z.string(),
  message: z.string(),
  replacementUserId: z.string().nullable(),
  replacementUserDisplayName: z.string().nullable(),
})

export type OutOfOfficeDataCommon = z.infer<typeof OutOfOfficeDataCommonSchema>

export const CurrentOutOfOfficeDataSchema = z.intersection(
  OutOfOfficeDataCommonSchema,
  z.object({
    id: z.string(),
    startDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    endDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    shortMessage: z.string(),
  }),
)

export type CurrentOutOfOfficeData = z.infer<typeof CurrentOutOfOfficeDataSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const OutOfOfficeDataSchema = z.intersection(
  OutOfOfficeDataCommonSchema,
  z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    firstDay: z.string(),
    lastDay: z.string(),
    status: z.string(),
  }),
)

export type OutOfOfficeData = z.infer<typeof OutOfOfficeDataSchema>

export const PendingFederatedCalendarSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  displayName: z.string(),
  color: z.string().nullable(),
  sharedBy: z.string(),
  sharedByDisplayName: z.string(),
  remoteUrl: z.string(),
  permissions: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  components: z.string(),
})

export type PendingFederatedCalendar = z.infer<typeof PendingFederatedCalendarSchema>

export const UpcomingEventSchema = z.object({
  uri: z.string(),
  calendarUri: z.string(),
  start: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable(),
  summary: z.string().nullable(),
  location: z.string().nullable(),
})

export type UpcomingEvent = z.infer<typeof UpcomingEventSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postOcsV2PhpAppsDavApiV1DirectHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    fileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the file' }),
    expirationTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Duration until the link expires' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }),
  }),
})

export const getOcsV2PhpAppsDavApiV1FederatedCalendarsPendingHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(PendingFederatedCalendarSchema) }),
  }),
})

export const postOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const deleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsDavApiV1EventsUpcomingHandler = defineHandler({
  query: z.object({ location: z.string().nullable().default(null).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ events: z.array(UpcomingEventSchema) }),
    }),
  }),
})

export const getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNowHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }),
  }),
})

export const getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }),
})

export const postOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    firstDay: z.string().meta({ description: 'First day of the absence in format `YYYY-MM-DD`' }),
    lastDay: z.string().meta({ description: 'Last day of the absence in format `YYYY-MM-DD`' }),
    status: z
      .string()
      .meta({ description: 'Short text that is set as user status during the absence' }),
    message: z
      .string()
      .meta({ description: 'Longer multiline message that is shown to others during the absence' }),
    replacementUserId: z
      .string()
      .nullable()
      .meta({ description: 'User id of the replacement user' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }),
})

export const deleteOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpCalendarExportHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    target: z.string().meta({ description: 'calendar id' }),
    type: z.string().nullable().default(null).meta({ description: 'data format' }).exactOptional(),
    options: z
      .object({
        rangeStart: z.string(),
        rangeCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      })
      .meta({ description: 'configuration options' })
      .exactOptional(),
    user: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'system user id' })
      .exactOptional(),
  }),
})

export const postOcsV2PhpCalendarImportHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    transaction: z.string().meta({ description: 'client generated transaction id' }),
    target: z.string().meta({ description: 'calendar id' }),
    options: z
      .object({
        format: z.string().exactOptional(),
        validation: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
          .exactOptional(),
        errors: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .exactOptional(),
        supersede: z.boolean().exactOptional(),
        showCreated: z.boolean().exactOptional(),
        showUpdated: z.boolean().exactOptional(),
        showSkipped: z.boolean().exactOptional(),
        showErrors: z.boolean().exactOptional(),
      })
      .meta({ description: 'configuration options' }),
    data: z.string().meta({ description: 'calendar data' }),
    user: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'system user id' })
      .exactOptional(),
  }),
})

export const postOcsV2PhpContactsImportHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    transaction: z.string().meta({ description: 'client generated transaction id' }),
    target: z.string().meta({ description: 'address book id' }),
    options: z
      .object({
        format: z.string().exactOptional(),
        validation: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
          .exactOptional(),
        errors: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .exactOptional(),
        supersede: z.boolean().exactOptional(),
      })
      .meta({ description: 'configuration options' }),
    data: z.string().meta({ description: 'contacts data' }),
    user: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'system user id' })
      .exactOptional(),
  }),
})
