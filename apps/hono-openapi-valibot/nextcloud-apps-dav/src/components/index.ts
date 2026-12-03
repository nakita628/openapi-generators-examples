import * as v from 'valibot'

export const CapabilitiesSchema = v.pipe(
  v.object({
    dav: v.object({
      chunking: v.string(),
      public_shares_chunking: v.boolean(),
      search_supports_creation_time: v.boolean(),
      search_supports_upload_time: v.boolean(),
      search_supports_last_activity: v.boolean(),
      bulkupload: v.optional(v.string()),
      'absence-supported': v.optional(v.boolean()),
      'absence-replacement': v.optional(v.boolean()),
    }),
  }),
  v.metadata({ ref: 'Capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const OutOfOfficeDataCommonSchema = v.pipe(
  v.object({
    userId: v.string(),
    message: v.string(),
    replacementUserId: v.nullable(v.string()),
    replacementUserDisplayName: v.nullable(v.string()),
  }),
  v.metadata({ ref: 'OutOfOfficeDataCommon' }),
)

export type OutOfOfficeDataCommon = v.InferOutput<typeof OutOfOfficeDataCommonSchema>

export const CurrentOutOfOfficeDataSchema = v.pipe(
  v.intersect([
    OutOfOfficeDataCommonSchema,
    v.object({
      id: v.string(),
      startDate: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      endDate: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      shortMessage: v.string(),
    }),
  ]),
  v.metadata({ ref: 'CurrentOutOfOfficeData' }),
)

export type CurrentOutOfOfficeData = v.InferOutput<typeof CurrentOutOfOfficeDataSchema>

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

export const OutOfOfficeDataSchema = v.pipe(
  v.intersect([
    OutOfOfficeDataCommonSchema,
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      firstDay: v.string(),
      lastDay: v.string(),
      status: v.string(),
    }),
  ]),
  v.metadata({ ref: 'OutOfOfficeData' }),
)

export type OutOfOfficeData = v.InferOutput<typeof OutOfOfficeDataSchema>

export const PendingFederatedCalendarSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    displayName: v.string(),
    color: v.nullable(v.string()),
    sharedBy: v.string(),
    sharedByDisplayName: v.string(),
    remoteUrl: v.string(),
    permissions: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    components: v.string(),
  }),
  v.metadata({ ref: 'PendingFederatedCalendar' }),
)

export type PendingFederatedCalendar = v.InferOutput<typeof PendingFederatedCalendarSchema>

export const UpcomingEventSchema = v.pipe(
  v.object({
    uri: v.string(),
    calendarUri: v.string(),
    start: v.nullable(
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
    summary: v.nullable(v.string()),
    location: v.nullable(v.string()),
  }),
  v.metadata({ ref: 'UpcomingEvent' }),
)

export type UpcomingEvent = v.InferOutput<typeof UpcomingEventSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
