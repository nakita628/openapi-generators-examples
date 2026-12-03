import { Type, type Static } from 'typebox'

export const CapabilitiesSchema = Type.Object(
  {
    dav: Type.Object({
      chunking: Type.String(),
      public_shares_chunking: Type.Boolean(),
      search_supports_creation_time: Type.Boolean(),
      search_supports_upload_time: Type.Boolean(),
      search_supports_last_activity: Type.Boolean(),
      bulkupload: Type.Optional(Type.String()),
      'absence-supported': Type.Optional(Type.Boolean()),
      'absence-replacement': Type.Optional(Type.Boolean()),
    }),
  },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const OutOfOfficeDataCommonSchema = Type.Object(
  {
    userId: Type.String(),
    message: Type.String(),
    replacementUserId: Type.Union([Type.String(), Type.Null()]),
    replacementUserDisplayName: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'OutOfOfficeDataCommon' },
)

export type OutOfOfficeDataCommon = Static<typeof OutOfOfficeDataCommonSchema>

export const CurrentOutOfOfficeDataSchema = Type.Intersect(
  [
    OutOfOfficeDataCommonSchema,
    Type.Object({
      id: Type.String(),
      startDate: Type.Integer(),
      endDate: Type.Integer(),
      shortMessage: Type.String(),
    }),
  ],
  { ref: 'CurrentOutOfOfficeData' },
)

export type CurrentOutOfOfficeData = Static<typeof CurrentOutOfOfficeDataSchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const OutOfOfficeDataSchema = Type.Intersect(
  [
    OutOfOfficeDataCommonSchema,
    Type.Object({
      id: Type.Integer(),
      firstDay: Type.String(),
      lastDay: Type.String(),
      status: Type.String(),
    }),
  ],
  { ref: 'OutOfOfficeData' },
)

export type OutOfOfficeData = Static<typeof OutOfOfficeDataSchema>

export const PendingFederatedCalendarSchema = Type.Object(
  {
    id: Type.Integer(),
    displayName: Type.String(),
    color: Type.Union([Type.String(), Type.Null()]),
    sharedBy: Type.String(),
    sharedByDisplayName: Type.String(),
    remoteUrl: Type.String(),
    permissions: Type.Integer(),
    components: Type.String(),
  },
  { ref: 'PendingFederatedCalendar' },
)

export type PendingFederatedCalendar = Static<typeof PendingFederatedCalendarSchema>

export const UpcomingEventSchema = Type.Object(
  {
    uri: Type.String(),
    calendarUri: Type.String(),
    start: Type.Union([Type.Integer(), Type.Null()]),
    summary: Type.Union([Type.String(), Type.Null()]),
    location: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'UpcomingEvent' },
)

export type UpcomingEvent = Static<typeof UpcomingEventSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
