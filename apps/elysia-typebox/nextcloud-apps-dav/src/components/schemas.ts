import { t } from 'elysia'

export const CapabilitiesSchema = t.Object({
  dav: t.Object({
    chunking: t.String(),
    public_shares_chunking: t.Boolean(),
    search_supports_creation_time: t.Boolean(),
    search_supports_upload_time: t.Boolean(),
    search_supports_last_activity: t.Boolean(),
    bulkupload: t.Optional(t.String()),
    'absence-supported': t.Optional(t.Boolean()),
    'absence-replacement': t.Optional(t.Boolean()),
  }),
})

export const OutOfOfficeDataCommonSchema = t.Object({
  userId: t.String(),
  message: t.String(),
  replacementUserId: t.Union([t.String(), t.Null()]),
  replacementUserDisplayName: t.Union([t.String(), t.Null()]),
})

export const CurrentOutOfOfficeDataSchema = t.Intersect([
  OutOfOfficeDataCommonSchema,
  t.Object({
    id: t.String(),
    startDate: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    endDate: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    shortMessage: t.String(),
  }),
])

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const OutOfOfficeDataSchema = t.Intersect([
  OutOfOfficeDataCommonSchema,
  t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    firstDay: t.String(),
    lastDay: t.String(),
    status: t.String(),
  }),
])

export const PendingFederatedCalendarSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  displayName: t.String(),
  color: t.Union([t.String(), t.Null()]),
  sharedBy: t.String(),
  sharedByDisplayName: t.String(),
  remoteUrl: t.String(),
  permissions: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  components: t.String(),
})

export const UpcomingEventSchema = t.Object({
  uri: t.String(),
  calendarUri: t.String(),
  start: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  summary: t.Union([t.String(), t.Null()]),
  location: t.Union([t.String(), t.Null()]),
})
