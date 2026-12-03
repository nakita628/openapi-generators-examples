import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CapabilitiesSchema = type({
  dav: type({
    chunking: 'string',
    public_shares_chunking: 'boolean',
    search_supports_creation_time: 'boolean',
    search_supports_upload_time: 'boolean',
    search_supports_last_activity: 'boolean',
    'bulkupload?': 'string',
    'absence-supported?': 'boolean',
    'absence-replacement?': 'boolean',
  }),
}).configure({ ref: 'Capabilities' })

export type Capabilities = typeof CapabilitiesSchema.infer

export const OutOfOfficeDataCommonSchema = type({
  userId: 'string',
  message: 'string',
  replacementUserId: 'string | null',
  replacementUserDisplayName: 'string | null',
}).configure({ ref: 'OutOfOfficeDataCommon' })

export type OutOfOfficeDataCommon = typeof OutOfOfficeDataCommonSchema.infer

export const CurrentOutOfOfficeDataSchema = type(OutOfOfficeDataCommonSchema)
  .and(
    type({
      id: 'string',
      startDate: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      endDate: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      shortMessage: 'string',
    }),
  )
  .configure({ ref: 'CurrentOutOfOfficeData' })

export type CurrentOutOfOfficeData = typeof CurrentOutOfOfficeDataSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
}).configure({ ref: 'OCSMeta' })

export type OCSMeta = typeof OCSMetaSchema.infer

export const OutOfOfficeDataSchema = type(OutOfOfficeDataCommonSchema)
  .and(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      firstDay: 'string',
      lastDay: 'string',
      status: 'string',
    }),
  )
  .configure({ ref: 'OutOfOfficeData' })

export type OutOfOfficeData = typeof OutOfOfficeDataSchema.infer

export const PendingFederatedCalendarSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  displayName: 'string',
  color: 'string | null',
  sharedBy: 'string',
  sharedByDisplayName: 'string',
  remoteUrl: 'string',
  permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  components: 'string',
}).configure({ ref: 'PendingFederatedCalendar' })

export type PendingFederatedCalendar = typeof PendingFederatedCalendarSchema.infer

export const UpcomingEventSchema = type({
  uri: 'string',
  calendarUri: 'string',
  start: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  summary: 'string | null',
  location: 'string | null',
}).configure({ ref: 'UpcomingEvent' })

export type UpcomingEvent = typeof UpcomingEventSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
