import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AlertAnnotationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    annotationType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['annotationType', 'id', 'text', 'timestamp', 'userId'].includes(key),
    ),
  ),
)

export type AlertAnnotationInfo = Schema.Schema.Type<typeof AlertAnnotationInfoSchema>

export const EncodingSchema = Schema.Literals([0, 1])

export type Encoding = Schema.Schema.Type<typeof EncodingSchema>

export const AlertAttachmentSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    encoding: Schema.optionalKey(EncodingSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['content', 'contentType', 'encoding', 'id', 'name'].includes(key),
    ),
  ),
)

export type AlertAttachment = Schema.Schema.Type<typeof AlertAttachmentSchema>

export const AlertAttachmentInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    contentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['contentType', 'id', 'name'].includes(key)),
  ),
)

export type AlertAttachmentInfo = Schema.Schema.Type<typeof AlertAttachmentInfoSchema>

export const AlertAuditReportFileInfoSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type AlertAuditReportFileInfo = Schema.Schema.Type<typeof AlertAuditReportFileInfoSchema>

export const AlertCountsSchema = Schema.StructWithRest(
  Schema.Struct({
    acked: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    closed: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    end: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lastModified: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    start: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    unhandled: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['acked', 'closed', 'end', 'lastModified', 'start', 'unhandled'].includes(key),
    ),
  ),
)

export type AlertCounts = Schema.Schema.Type<typeof AlertCountsSchema>

export const AlertDeliveryStatusCodesSchema = Schema.Literals([
  0, 1, 2, 4, 6, 8, 22, 24, 26, 30, 31,
])

export type AlertDeliveryStatusCodes = Schema.Schema.Type<typeof AlertDeliveryStatusCodesSchema>

export const UserDeliveryStatusInfoCodesSchema = Schema.Literals([
  0, 1, 2, 4, 6, 8, 24, 26, 30, 31, 32,
])

export type UserDeliveryStatusInfoCodes = Schema.Schema.Type<
  typeof UserDeliveryStatusInfoCodesSchema
>

export const UserDeliveryStatusInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    statusCode: Schema.optionalKey(UserDeliveryStatusInfoCodesSchema),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['statusCode', 'userId'].includes(key)),
  ),
)

export type UserDeliveryStatusInfo = Schema.Schema.Type<typeof UserDeliveryStatusInfoSchema>

export const AlertDeliveryStatusInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    statusCode: Schema.optionalKey(AlertDeliveryStatusCodesSchema),
    users: Schema.optionalKey(Schema.NullOr(Schema.Array(UserDeliveryStatusInfoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['statusCode', 'users'].includes(key)),
  ),
)

export type AlertDeliveryStatusInfo = Schema.Schema.Type<typeof AlertDeliveryStatusInfoSchema>

export const AlertFilterActionsSchema = Schema.Literals([0, 1, 2])

export type AlertFilterActions = Schema.Schema.Type<typeof AlertFilterActionsSchema>

export const AlertFilterModesSchema = Schema.Literals([0, 1])

export type AlertFilterModes = Schema.Schema.Type<typeof AlertFilterModesSchema>

export const PagedResultsPublicContinuationTokenSchema = Schema.StructWithRest(
  Schema.Struct({
    nextPartitionKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nextRowKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nextTableName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['nextPartitionKey', 'nextRowKey', 'nextTableName'].includes(key),
    ),
  ),
)

export type PagedResultsPublicContinuationToken = Schema.Schema.Type<
  typeof PagedResultsPublicContinuationTokenSchema
>

export const AlertStatusCodesSchema = Schema.Literals([0, 1, 2, 4, 8, 16, 32])

export type AlertStatusCodes = Schema.Schema.Type<typeof AlertStatusCodesSchema>

export const AlertFilterPublicSchema = Schema.StructWithRest(
  Schema.Struct({
    alertIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    alertsAfterId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    categoryIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    continuationToken: Schema.optionalKey(PagedResultsPublicContinuationTokenSchema),
    maxCreationDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    minCreationDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    modifiedSince: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    showPersonalHiddenCategories: Schema.optionalKey(Schema.Boolean),
    statusCodes: Schema.optionalKey(AlertStatusCodesSchema),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    textToSearch: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'alertIds',
        'alertsAfterId',
        'categoryIds',
        'continuationToken',
        'maxCreationDate',
        'minCreationDate',
        'modifiedSince',
        'showPersonalHiddenCategories',
        'statusCodes',
        'teamId',
        'textToSearch',
      ].includes(key),
    ),
  ),
)

export type AlertFilterPublic = Schema.Schema.Type<typeof AlertFilterPublicSchema>

export const AlertHistoryInfoUserEntryTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7])

export type AlertHistoryInfoUserEntryType = Schema.Schema.Type<
  typeof AlertHistoryInfoUserEntryTypeSchema
>

export const AlertHistoryInfoEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    type: Schema.optionalKey(AlertHistoryInfoUserEntryTypeSchema),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'timestamp', 'type', 'userId'].includes(key)),
  ),
)

export type AlertHistoryInfoEntry = Schema.Schema.Type<typeof AlertHistoryInfoEntrySchema>

export const AlertHistoryInfoDetailedSchema = Schema.StructWithRest(
  Schema.Struct({
    acknowledged: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    acknowledgedgements: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    closed: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    closedBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    historyEntries: Schema.optionalKey(Schema.NullOr(Schema.Array(AlertHistoryInfoEntrySchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'acknowledged',
        'acknowledgedgements',
        'closed',
        'closedBy',
        'created',
        'historyEntries',
      ].includes(key),
    ),
  ),
)

export type AlertHistoryInfoDetailed = Schema.Schema.Type<typeof AlertHistoryInfoDetailedSchema>

export const EventSourceTypesSchema = Schema.Literals([0, 1, 2, 3, 4, 5])

export type EventSourceTypes = Schema.Schema.Type<typeof EventSourceTypesSchema>

export const EventParameterTypesSchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 100,
])

export type EventParameterTypes = Schema.Schema.Type<typeof EventParameterTypesSchema>

export const EventParameterInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    type: Schema.optionalKey(EventParameterTypesSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'order', 'type', 'value'].includes(key)),
  ),
)

export type EventParameterInfo = Schema.Schema.Type<typeof EventParameterInfoSchema>

export const AlertSeveritiesSchema = Schema.Literals([0, 1, 2])

export type AlertSeverities = Schema.Schema.Type<typeof AlertSeveritiesSchema>

export const AlertInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    annotations: Schema.optionalKey(Schema.NullOr(Schema.Array(AlertAnnotationInfoSchema))),
    attachments: Schema.optionalKey(Schema.NullOr(Schema.Array(AlertAttachmentSchema))),
    category: Schema.optionalKey(Schema.NullOr(Schema.String)),
    categoryId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    eventId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    eventSourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    eventSourceType: Schema.optionalKey(EventSourceTypesSchema),
    flags: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    history: Schema.optionalKey(AlertHistoryInfoDetailedSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    parameters: Schema.optionalKey(Schema.NullOr(Schema.Array(EventParameterInfoSchema))),
    severity: Schema.optionalKey(AlertSeveritiesSchema),
    status: Schema.optionalKey(AlertStatusCodesSchema),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'annotations',
        'attachments',
        'category',
        'categoryId',
        'eventId',
        'eventSourceId',
        'eventSourceType',
        'flags',
        'history',
        'id',
        'lastModified',
        'parameters',
        'severity',
        'status',
        'subscriptionId',
        'teamId',
        'text',
        'title',
      ].includes(key),
    ),
  ),
)

export type AlertInfo = Schema.Schema.Type<typeof AlertInfoSchema>

export const AlertNotificationInfoChannelTypeSchema = Schema.Literals([0, 1, 2, 4, 8, 16])

export type AlertNotificationInfoChannelType = Schema.Schema.Type<
  typeof AlertNotificationInfoChannelTypeSchema
>

export const AlertNotificationInfoMessageStatusSchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
])

export type AlertNotificationInfoMessageStatus = Schema.Schema.Type<
  typeof AlertNotificationInfoMessageStatusSchema
>

export const AlertNotificationInfoUserStatusSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6])

export type AlertNotificationInfoUserStatus = Schema.Schema.Type<
  typeof AlertNotificationInfoUserStatusSchema
>

export const AlertNotificationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(Schema.NullOr(Schema.String)),
    channelType: Schema.optionalKey(AlertNotificationInfoChannelTypeSchema),
    deviceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastUpdate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    messageStatus: Schema.optionalKey(AlertNotificationInfoMessageStatusSchema),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userStatus: Schema.optionalKey(AlertNotificationInfoUserStatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'channelType',
        'deviceName',
        'lastUpdate',
        'messageStatus',
        'userId',
        'userStatus',
      ].includes(key),
    ),
  ),
)

export type AlertNotificationInfo = Schema.Schema.Type<typeof AlertNotificationInfoSchema>

export const AlertReportSchema = Schema.StructWithRest(
  Schema.Struct({
    last24Hours: Schema.optionalKey(AlertCountsSchema),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    teamCurrentDuty: Schema.optionalKey(AlertCountsSchema),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    teamLastDuty: Schema.optionalKey(AlertCountsSchema),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userLastDutyChange: Schema.optionalKey(AlertCountsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'last24Hours',
        'subscriptionId',
        'teamCurrentDuty',
        'teamId',
        'teamLastDuty',
        'userId',
        'userLastDutyChange',
      ].includes(key),
    ),
  ),
)

export type AlertReport = Schema.Schema.Type<typeof AlertReportSchema>

export const AlertResponseModesSchema = Schema.Literals([2, 4])

export type AlertResponseModes = Schema.Schema.Type<typeof AlertResponseModesSchema>

export const TeamCategoryOptOutModesSchema = Schema.Literals([0, 1, 2])

export type TeamCategoryOptOutModes = Schema.Schema.Type<typeof TeamCategoryOptOutModesSchema>

export const PersistentNotificationModesSchema = Schema.Literals([0, 1])

export type PersistentNotificationModes = Schema.Schema.Type<
  typeof PersistentNotificationModesSchema
>

export const AlertSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    filterAction: Schema.optionalKey(AlertFilterActionsSchema),
    filterMode: Schema.optionalKey(AlertFilterModesSchema),
    optOutMode: Schema.optionalKey(TeamCategoryOptOutModesSchema),
    persistentNotificicationMode: Schema.optionalKey(PersistentNotificationModesSchema),
    responseMode: Schema.optionalKey(AlertResponseModesSchema),
    responseTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'filterAction',
        'filterMode',
        'optOutMode',
        'persistentNotificicationMode',
        'responseMode',
        'responseTime',
      ].includes(key),
    ),
  ),
)

export type AlertSettings = Schema.Schema.Type<typeof AlertSettingsSchema>

export const CategoryAugmentationTypeSchema = Schema.Literals([0, 1, 2, 3])

export type CategoryAugmentationType = Schema.Schema.Type<typeof CategoryAugmentationTypeSchema>

export const CategoryAugmentationSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(CategoryAugmentationTypeSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['enabled', 'name', 'type', 'value'].includes(key)),
  ),
)

export type CategoryAugmentation = Schema.Schema.Type<typeof CategoryAugmentationSchema>

export const KeywordMatchingTypeSchema = Schema.Literals([0, 1])

export type KeywordMatchingType = Schema.Schema.Type<typeof KeywordMatchingTypeSchema>

export const CategoryInfoOptionsSchema = Schema.Literals([0, 1, 2, 4, 8])

export type CategoryInfoOptions = Schema.Schema.Type<typeof CategoryInfoOptionsSchema>

export const CategoryInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    augmentations: Schema.optionalKey(Schema.NullOr(Schema.Array(CategoryAugmentationSchema))),
    color: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imageName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isDefault: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    keywordMatching: Schema.optionalKey(KeywordMatchingTypeSchema),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    lastMatch: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    options: Schema.optionalKey(CategoryInfoOptionsSchema),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'augmentations',
        'color',
        'id',
        'imageName',
        'isDefault',
        'keywordMatching',
        'keywords',
        'lastMatch',
        'name',
        'options',
        'order',
      ].includes(key),
    ),
  ),
)

export type CategoryInfo = Schema.Schema.Type<typeof CategoryInfoSchema>

export const CategoryMetricsSchema = Schema.StructWithRest(
  Schema.Struct({
    categoryId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last24Hours: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    lastAlert: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    subscriberCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['categoryId', 'last24Hours', 'lastAlert', 'subscriberCount'].includes(key),
    ),
  ),
)

export type CategoryMetrics = Schema.Schema.Type<typeof CategoryMetricsSchema>

export const CategorySubscriptionStatusSchema = Schema.Literals([0, 1, 2])

export type CategorySubscriptionStatus = Schema.Schema.Type<typeof CategorySubscriptionStatusSchema>

export const CategorySubscriptionInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(CategorySubscriptionStatusSchema),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['status', 'userId'].includes(key)),
  ),
)

export type CategorySubscriptionInfo = Schema.Schema.Type<typeof CategorySubscriptionInfoSchema>

export const StatusChangeScopeSchema = Schema.Literals([0, 1, 2])

export type StatusChangeScope = Schema.Schema.Type<typeof StatusChangeScopeSchema>

export const ChangeAlertStatusFilterInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    categoryIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    maxDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    minDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    scope: Schema.optionalKey(StatusChangeScopeSchema),
    teamIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['categoryIds', 'maxDate', 'minDate', 'scope', 'teamIds'].includes(key),
    ),
  ),
)

export type ChangeAlertStatusFilterInfo = Schema.Schema.Type<
  typeof ChangeAlertStatusFilterInfoSchema
>

export const ChangeAlertStatusInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'userId'].includes(key)),
  ),
)

export type ChangeAlertStatusInfo = Schema.Schema.Type<typeof ChangeAlertStatusInfoSchema>

export const ChangeAlertStatusMultipleInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    alertIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['alertIds', 'description', 'userId'].includes(key)),
  ),
)

export type ChangeAlertStatusMultipleInfo = Schema.Schema.Type<
  typeof ChangeAlertStatusMultipleInfoSchema
>

export const ChannelPriceInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    smsPerMessage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    voicePerMinute: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['smsPerMessage', 'voicePerMinute'].includes(key)),
  ),
)

export type ChannelPriceInfo = Schema.Schema.Type<typeof ChannelPriceInfoSchema>

export const ChannelTypesSchema = Schema.Literals([0, 1, 2, 4, 8, 16])

export type ChannelTypes = Schema.Schema.Type<typeof ChannelTypesSchema>

export const DeviceTypeSchema = Schema.Literals([0, 1, 2])

export type DeviceType = Schema.Schema.Type<typeof DeviceTypeSchema>

export const DeviceSchema = Schema.StructWithRest(
  Schema.Struct({
    appVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    deviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    osVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ringtone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ringtoneDisabled: Schema.optionalKey(Schema.Boolean),
    type: Schema.optionalKey(DeviceTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'appVersion',
        'deviceId',
        'name',
        'osVersion',
        'ringtone',
        'ringtoneDisabled',
        'type',
      ].includes(key),
    ),
  ),
)

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const ContactAddressInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(Schema.NullOr(Schema.String)),
    channel: Schema.optionalKey(ChannelTypesSchema),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    device: Schema.optionalKey(DeviceSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastUpdated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    options: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'channel',
        'created',
        'device',
        'id',
        'lastUpdated',
        'options',
        'userId',
      ].includes(key),
    ),
  ),
)

export type ContactAddressInfo = Schema.Schema.Type<typeof ContactAddressInfoSchema>

export const DeleteRangeInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    from: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    to: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['from', 'to'].includes(key))),
)

export type DeleteRangeInfo = Schema.Schema.Type<typeof DeleteRangeInfoSchema>

export const DutyAuditReportFileInfoSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type DutyAuditReportFileInfo = Schema.Schema.Type<typeof DutyAuditReportFileInfoSchema>

export const DutySummaryInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    dutyEnd: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    dutyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dutyStart: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['dutyEnd', 'dutyId', 'dutyStart'].includes(key)),
  ),
)

export type DutySummaryInfo = Schema.Schema.Type<typeof DutySummaryInfoSchema>

export const ErrorResponseContentBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    details: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['details', 'message'].includes(key)),
  ),
)

export type ErrorResponseContentBase = Schema.Schema.Type<typeof ErrorResponseContentBaseSchema>

export const ErrorResponseContentSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    details: Schema.optionalKey(Schema.NullOr(Schema.String)),
    errors: Schema.optionalKey(Schema.NullOr(Schema.Array(ErrorResponseContentBaseSchema))),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    requestId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['code', 'details', 'errors', 'message', 'requestId'].includes(key),
    ),
  ),
)

export type ErrorResponseContent = Schema.Schema.Type<typeof ErrorResponseContentSchema>

export const EventStatusCodesSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 1000])

export type EventStatusCodes = Schema.Schema.Type<typeof EventStatusCodesSchema>

export const EventFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    continuationToken: Schema.optionalKey(PagedResultsPublicContinuationTokenSchema),
    eventStatusCode: Schema.optionalKey(EventStatusCodesSchema),
    maxCreationDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    minCreationDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    modifiedSince: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    textToSearch: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'continuationToken',
        'eventStatusCode',
        'maxCreationDate',
        'minCreationDate',
        'modifiedSince',
        'teamId',
        'textToSearch',
      ].includes(key),
    ),
  ),
)

export type EventFilter = Schema.Schema.Type<typeof EventFilterSchema>

export const EventSeveritiesSchema = Schema.Literals([0, 1, 2])

export type EventSeverities = Schema.Schema.Type<typeof EventSeveritiesSchema>

export const EventSourceEndpointTypesSchema = Schema.Literals([0, 1, 2, 3])

export type EventSourceEndpointTypes = Schema.Schema.Type<typeof EventSourceEndpointTypesSchema>

export const EventSourceEndpointInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(Schema.NullOr(Schema.String)),
    groupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastEventRaised: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(EventSourceEndpointTypesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['address', 'groupId', 'lastEventRaised', 'subscriptionId', 'teamId', 'type'].includes(key),
    ),
  ),
)

export type EventSourceEndpointInfo = Schema.Schema.Type<typeof EventSourceEndpointInfoSchema>

export const ScriptDescriptionDataSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    scriptType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    shortDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'name', 'scriptType', 'shortDescription'].includes(key),
    ),
  ),
)

export type ScriptDescriptionData = Schema.Schema.Type<typeof ScriptDescriptionDataSchema>

export const ScriptLocalizationDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    configMetadata: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    data: Schema.optionalKey(ScriptDescriptionDataSchema),
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['configMetadata', 'data', 'language'].includes(key)),
  ),
)

export type ScriptLocalizationDetail = Schema.Schema.Type<typeof ScriptLocalizationDetailSchema>

export const InventoryScriptInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    config: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    data: Schema.optionalKey(ScriptDescriptionDataSchema),
    eventPattern: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    scriptId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    scriptLocalizationDetails: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ScriptLocalizationDetailSchema)),
    ),
    scriptName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    visibility: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'config',
        'data',
        'eventPattern',
        'scriptId',
        'scriptLocalizationDetails',
        'scriptName',
        'visibility',
      ].includes(key),
    ),
  ),
)

export type InventoryScriptInfo = Schema.Schema.Type<typeof InventoryScriptInfoSchema>

export const InvitedUserInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isInvite: Schema.optionalKey(Schema.Boolean),
    mail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    roleId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'isInvite', 'mail', 'name', 'roleId'].includes(key)),
  ),
)

export type InvitedUserInfo = Schema.Schema.Type<typeof InvitedUserInfoSchema>

export const OverviewAlertSchema = Schema.StructWithRest(
  Schema.Struct({
    alertDeliveryStatus: Schema.optionalKey(AlertDeliveryStatusInfoSchema),
    annotations: Schema.optionalKey(Schema.NullOr(Schema.Array(AlertAnnotationInfoSchema))),
    categoryId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    eventId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    flags: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    historyDetailed: Schema.optionalKey(AlertHistoryInfoDetailedSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    requiredAcknowledgements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    status: Schema.optionalKey(AlertStatusCodesSchema),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'alertDeliveryStatus',
        'annotations',
        'categoryId',
        'eventId',
        'flags',
        'historyDetailed',
        'id',
        'lastModified',
        'requiredAcknowledgements',
        'status',
        'subscriptionId',
        'teamId',
        'text',
        'title',
      ].includes(key),
    ),
  ),
)

export type OverviewAlert = Schema.Schema.Type<typeof OverviewAlertSchema>

export const OverviewAlertPagedResultsPublicSchema = Schema.StructWithRest(
  Schema.Struct({
    continuationToken: Schema.optionalKey(PagedResultsPublicContinuationTokenSchema),
    hasMore: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    results: Schema.optionalKey(Schema.NullOr(Schema.Array(OverviewAlertSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['continuationToken', 'hasMore', 'results'].includes(key)),
  ),
)

export type OverviewAlertPagedResultsPublic = Schema.Schema.Type<
  typeof OverviewAlertPagedResultsPublicSchema
>

export const OverviewEventSchema = Schema.StructWithRest(
  Schema.Struct({
    acknowledgedAlerts: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    alertId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    categoryId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    closedAlerts: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    creationTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    eventSourceType: Schema.optionalKey(EventSourceTypesSchema),
    eventStatus: Schema.optionalKey(EventStatusCodesSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    severity: Schema.optionalKey(EventSeveritiesSchema),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'acknowledgedAlerts',
        'alertId',
        'categoryId',
        'closedAlerts',
        'creationTime',
        'eventSourceType',
        'eventStatus',
        'id',
        'lastModified',
        'severity',
        'teamId',
        'text',
        'title',
      ].includes(key),
    ),
  ),
)

export type OverviewEvent = Schema.Schema.Type<typeof OverviewEventSchema>

export const OverviewEventPagedResultsPublicSchema = Schema.StructWithRest(
  Schema.Struct({
    continuationToken: Schema.optionalKey(PagedResultsPublicContinuationTokenSchema),
    hasMore: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    results: Schema.optionalKey(Schema.NullOr(Schema.Array(OverviewEventSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['continuationToken', 'hasMore', 'results'].includes(key)),
  ),
)

export type OverviewEventPagedResultsPublic = Schema.Schema.Type<
  typeof OverviewEventPagedResultsPublicSchema
>

export const PrepaidBalanceInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    balance: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    latestTopUp: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    pendingTransaction: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balance', 'latestTopUp', 'pendingTransaction'].includes(key),
    ),
  ),
)

export type PrepaidBalanceInfo = Schema.Schema.Type<typeof PrepaidBalanceInfoSchema>

export const PrepaidSettingsInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    topUpAmount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    topUpEnabled: Schema.optionalKey(Schema.Boolean),
    topUpLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['topUpAmount', 'topUpEnabled', 'topUpLimit'].includes(key)),
  ),
)

export type PrepaidSettingsInfo = Schema.Schema.Type<typeof PrepaidSettingsInfoSchema>

export const PrepaidTransactionInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    autoTopUpId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    credits: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    currency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    modified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    packageCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    transactionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'autoTopUpId',
        'created',
        'createdBy',
        'credits',
        'currency',
        'modified',
        'packageCode',
        'status',
        'statusCode',
        'subscriptionId',
        'transactionId',
      ].includes(key),
    ),
  ),
)

export type PrepaidTransactionInfo = Schema.Schema.Type<typeof PrepaidTransactionInfoSchema>

export const RaiseAlertInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    attachments: Schema.optionalKey(Schema.NullOr(Schema.Array(AlertAttachmentSchema))),
    category: Schema.optionalKey(Schema.NullOr(Schema.String)),
    externalId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    flags: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    parameters: Schema.optionalKey(Schema.NullOr(Schema.Array(EventParameterInfoSchema))),
    severity: Schema.optionalKey(AlertSeveritiesSchema),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'attachments',
        'category',
        'externalId',
        'flags',
        'parameters',
        'severity',
        'text',
        'title',
      ].includes(key),
    ),
  ),
)

export type RaiseAlertInfo = Schema.Schema.Type<typeof RaiseAlertInfoSchema>

export const ScheduleInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    end: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    options: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    start: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['end', 'id', 'options', 'start', 'userId'].includes(key)),
  ),
)

export type ScheduleInfo = Schema.Schema.Type<typeof ScheduleInfoSchema>

export const ScriptInstanceCustomUserDataSchema = Schema.StructWithRest(
  Schema.Struct({
    customScriptDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customScriptName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instanceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    scriptId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['customScriptDescription', 'customScriptName', 'instanceId', 'scriptId'].includes(key),
    ),
  ),
)

export type ScriptInstanceCustomUserData = Schema.Schema.Type<
  typeof ScriptInstanceCustomUserDataSchema
>

export const ScriptInstanceInfoRuntimeStatusSchema = Schema.Literals([0, 1, 2, 3, -1])

export type ScriptInstanceInfoRuntimeStatus = Schema.Schema.Type<
  typeof ScriptInstanceInfoRuntimeStatusSchema
>

export const ScriptInstanceInfoRuntimeInformationModelSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(ScriptInstanceInfoRuntimeStatusSchema),
    statusMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['status', 'statusMessage'].includes(key)),
  ),
)

export type ScriptInstanceInfoRuntimeInformationModel = Schema.Schema.Type<
  typeof ScriptInstanceInfoRuntimeInformationModelSchema
>

export const ScriptInstanceDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    config: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    customScriptDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customScriptName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enabled: Schema.optionalKey(Schema.Boolean),
    eventPattern: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    instanceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastModified: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    runtimeInformation: Schema.optionalKey(ScriptInstanceInfoRuntimeInformationModelSchema),
    scriptId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    scriptName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'config',
        'customScriptDescription',
        'customScriptName',
        'enabled',
        'eventPattern',
        'instanceId',
        'lastModified',
        'runtimeInformation',
        'scriptId',
        'scriptName',
        'subscriptionId',
        'teamId',
      ].includes(key),
    ),
  ),
)

export type ScriptInstanceDetails = Schema.Schema.Type<typeof ScriptInstanceDetailsSchema>

export const StringItemsWrapperSchema = Schema.StructWithRest(
  Schema.Struct({ items: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))

export type StringItemsWrapper = Schema.Schema.Type<typeof StringItemsWrapperSchema>

export const SubscriptionFeatureSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'type', 'value'].includes(key)),
  ),
)

export type SubscriptionFeature = Schema.Schema.Type<typeof SubscriptionFeatureSchema>

export const SubscriptionInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    branchId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    currency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    externalAccountId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nextBilling: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ownerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    planCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    planState: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    referralEnabled: Schema.optionalKey(Schema.Boolean),
    status: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'branchId',
        'country',
        'currency',
        'externalAccountId',
        'id',
        'name',
        'nextBilling',
        'ownerId',
        'planCode',
        'planState',
        'referralEnabled',
        'status',
      ].includes(key),
    ),
  ),
)

export type SubscriptionInfo = Schema.Schema.Type<typeof SubscriptionInfoSchema>

export const SubscriptionProfileSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

export type SubscriptionProfile = Schema.Schema.Type<typeof SubscriptionProfileSchema>

export const TeamDutySummaryInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    dutyAssistEnabled: Schema.optionalKey(Schema.Boolean),
    dutySummaries: Schema.optionalKey(Schema.NullOr(Schema.Array(DutySummaryInfoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['dutyAssistEnabled', 'dutySummaries'].includes(key)),
  ),
)

export type TeamDutySummaryInfo = Schema.Schema.Type<typeof TeamDutySummaryInfoSchema>

export const TeamInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'memberIds', 'name', 'subscriptionId', 'timezone'].includes(key),
    ),
  ),
)

export type TeamInfo = Schema.Schema.Type<typeof TeamInfoSchema>

export const TeamProfileSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

export type TeamProfile = Schema.Schema.Type<typeof TeamProfileSchema>

export const TeamSetupProgressSchema = Schema.StructWithRest(
  Schema.Struct({
    completedSteps: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['completedSteps', 'teamId', 'timestamp'].includes(key)),
  ),
)

export type TeamSetupProgress = Schema.Schema.Type<typeof TeamSetupProgressSchema>

export const UpdatePasswordInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    currentPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
    newPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currentPassword', 'newPassword'].includes(key)),
  ),
)

export type UpdatePasswordInfo = Schema.Schema.Type<typeof UpdatePasswordInfoSchema>

export const UserDutyInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    lastStatusChange: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    onDuty: Schema.optionalKey(Schema.Boolean),
    onManagerDuty: Schema.optionalKey(Schema.Boolean),
    overdue: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['lastStatusChange', 'onDuty', 'onManagerDuty', 'overdue'].includes(key),
    ),
  ),
)

export type UserDutyInfo = Schema.Schema.Type<typeof UserDutyInfoSchema>

export const UserImageSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentDisposition: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentEncoding: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastModified: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'content',
        'contentDisposition',
        'contentEncoding',
        'contentType',
        'lastModified',
        'name',
      ].includes(key),
    ),
  ),
)

export type UserImage = Schema.Schema.Type<typeof UserImageSchema>

export const UserInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    colorIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    contactAddresses: Schema.optionalKey(Schema.NullOr(Schema.Array(ContactAddressInfoSchema))),
    dutyInfo: Schema.optionalKey(UserDutyInfoSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isDeactivated: Schema.optionalKey(Schema.Boolean),
    isInvite: Schema.optionalKey(Schema.Boolean),
    mail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    roleId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timeZone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userImageLastModified: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'colorIndex',
        'contactAddresses',
        'dutyInfo',
        'id',
        'isDeactivated',
        'isInvite',
        'mail',
        'name',
        'roleId',
        'subscriptionId',
        'timeZone',
        'userImageLastModified',
      ].includes(key),
    ),
  ),
)

export type UserInfo = Schema.Schema.Type<typeof UserInfoSchema>

export const UserInvitationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    inviterId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userMail: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['inviterId', 'userMail'].includes(key)),
  ),
)

export type UserInvitationInfo = Schema.Schema.Type<typeof UserInvitationInfoSchema>

export const UserInvitationResultSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    invitedUser: Schema.optionalKey(InvitedUserInfoSchema),
    success: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['errorCode', 'errorMessage', 'invitedUser', 'success'].includes(key),
    ),
  ),
)

export type UserInvitationResult = Schema.Schema.Type<typeof UserInvitationResultSchema>

export const UserInviteSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    roleId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'roleId'].includes(key)),
  ),
)

export type UserInvite = Schema.Schema.Type<typeof UserInviteSchema>

export const UserLicenseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    currentUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isFree: Schema.optionalKey(Schema.Boolean),
    isTrial: Schema.optionalKey(Schema.Boolean),
    licensedUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    planCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['currentUsers', 'isFree', 'isTrial', 'licensedUsers', 'planCode'].includes(key),
    ),
  ),
)

export type UserLicenseInfo = Schema.Schema.Type<typeof UserLicenseInfoSchema>

export const UserMembershipSchema = Schema.StructWithRest(
  Schema.Struct({
    isValid: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    roleId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['isValid', 'roleId', 'teamId'].includes(key)),
  ),
)

export type UserMembership = Schema.Schema.Type<typeof UserMembershipSchema>

export const UserProfileSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

export type UserProfile = Schema.Schema.Type<typeof UserProfileSchema>

export const UserSetupProgressSchema = Schema.StructWithRest(
  Schema.Struct({
    completedSteps: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['completedSteps', 'timestamp', 'userId'].includes(key)),
  ),
)

export type UserSetupProgress = Schema.Schema.Type<typeof UserSetupProgressSchema>

export const UsersInvitationSchema = Schema.StructWithRest(
  Schema.Struct({
    inviterId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    invites: Schema.optionalKey(Schema.NullOr(Schema.Array(UserInviteSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['inviterId', 'invites'].includes(key)),
  ),
)

export type UsersInvitation = Schema.Schema.Type<typeof UsersInvitationSchema>

export const WebhookBaseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    externalAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['externalAddress', 'name', 'teamId'].includes(key)),
  ),
)

export type WebhookBaseInfo = Schema.Schema.Type<typeof WebhookBaseInfoSchema>

export const WebhookInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean),
    externalAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['enabled', 'externalAddress', 'id', 'name', 'subscriptionId', 'teamId'].includes(key),
    ),
  ),
)

export type WebhookInfo = Schema.Schema.Type<typeof WebhookInfoSchema>

export const Oauth2SecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://connect.signl4.com/identity/connect/authorize',
      refreshUrl: 'https://connect.signl4.com/identity/connect/token',
      scopes: {
        offline_access: 'Access write operations',
        public_api_read: 'Access write operations',
        public_api_write: 'Access read operations',
      },
      tokenUrl: 'https://connect.signl4.com/identity/connect/token',
    },
  },
  type: 'oauth2',
}

export const postAlertsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RaiseAlertInfoSchema),
  response: Schema.toStandardSchemaV1(AlertInfoSchema),
})

export const postAlertsAcknowledgeAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ChangeAlertStatusFilterInfoSchema),
})

export const postAlertsAcknowledgeMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema),
})

export const postAlertsCloseAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ChangeAlertStatusFilterInfoSchema),
})

export const postAlertsCloseMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema),
})

export const postAlertsPagedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      userId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AlertFilterPublicSchema),
  response: Schema.toStandardSchemaV1(OverviewAlertPagedResultsPublicSchema),
})

export const getAlertsReportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(AlertReportSchema),
})

export const postAlertsUndoAcknowledgeMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema),
})

export const postAlertsUndoCloseMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema),
})

export const getAlertsAlertIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
  response: Schema.toStandardSchemaV1(AlertInfoSchema),
})

export const postAlertsAlertIdAcknowledgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
  json: Schema.toStandardSchemaV1(ChangeAlertStatusInfoSchema),
  response: Schema.toStandardSchemaV1(AlertInfoSchema),
})

export const postAlertsAlertIdAnnotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
  json: Schema.toStandardSchemaV1(AlertAnnotationInfoSchema),
  response: Schema.toStandardSchemaV1(AlertAnnotationInfoSchema),
})

export const getAlertsAlertIdAnnotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AlertAnnotationInfoSchema)),
})

export const getAlertsAlertIdAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AlertAttachmentInfoSchema)),
})

export const getAlertsAlertIdAttachmentsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ alertId: Schema.String, attachmentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      scale: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const postAlertsAlertIdCloseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
  json: Schema.toStandardSchemaV1(ChangeAlertStatusInfoSchema),
  response: Schema.toStandardSchemaV1(AlertInfoSchema),
})

export const getAlertsAlertIdNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AlertNotificationInfoSchema)),
})

export const getAlertsAlertIdOverviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
  response: Schema.toStandardSchemaV1(OverviewAlertSchema),
})

export const postAlertsAlertIdUndoAcknowledgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
  json: Schema.toStandardSchemaV1(ChangeAlertStatusInfoSchema),
  response: Schema.toStandardSchemaV1(OverviewAlertSchema),
})

export const postAlertsAlertIdUndoCloseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
  json: Schema.toStandardSchemaV1(ChangeAlertStatusInfoSchema),
  response: Schema.toStandardSchemaV1(OverviewAlertSchema),
})

export const getCategoriesImagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getCategoriesTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(CategoryInfoSchema)),
})

export const postCategoriesTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  json: Schema.toStandardSchemaV1(CategoryInfoSchema),
  response: Schema.toStandardSchemaV1(CategoryInfoSchema),
})

export const getCategoriesTeamIdMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(CategoryMetricsSchema)),
})

export const getCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CategoryInfoSchema),
})

export const putCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CategoryInfoSchema),
  response: Schema.toStandardSchemaV1(CategoryInfoSchema),
})

export const deleteCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
  ),
})

export const getCategoriesTeamIdCategoryIdMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CategoryMetricsSchema),
})

export const getCategoriesTeamIdCategoryIdSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema)),
})

export const postCategoriesTeamIdCategoryIdSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema)),
})

export const postEventsPagedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EventFilterSchema),
  response: Schema.toStandardSchemaV1(OverviewEventPagedResultsPublicSchema),
})

export const getEventsEventIdOverviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String })),
  response: Schema.toStandardSchemaV1(OverviewEventSchema),
})

export const getEventsEventIdParametersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(EventParameterInfoSchema)),
})

export const getPrepaidBalanceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PrepaidBalanceInfoSchema),
})

export const getPrepaidSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema),
})

export const putPrepaidSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema),
  response: Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema),
})

export const getPrepaidTransactionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PrepaidTransactionInfoSchema)),
})

export const getScriptsInstancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ScriptInstanceDetailsSchema)),
})

export const postScriptsInstancesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema),
  response: Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema),
})

export const getScriptsInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
  response: Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema),
})

export const putScriptsInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
  json: Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema),
  response: Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema),
})

export const deleteScriptsInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
})

export const putScriptsInstancesInstanceIdDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
  json: Schema.toStandardSchemaV1(ScriptInstanceCustomUserDataSchema),
  response: Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema),
})

export const postScriptsInstancesInstanceIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
  response: Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema),
})

export const postScriptsInstancesInstanceIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
  response: Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema),
})

export const getScriptsInventoryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(InventoryScriptInfoSchema)),
})

export const getScriptsInventoryParsedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(InventoryScriptInfoSchema)),
})

export const getScriptsInventoryParsedScriptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema),
})

export const getSubscriptionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SubscriptionInfoSchema)),
})

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  response: Schema.toStandardSchemaV1(SubscriptionInfoSchema),
})

export const getSubscriptionsSubscriptionIdChannelPricesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  response: Schema.toStandardSchemaV1(ChannelPriceInfoSchema),
})

export const getSubscriptionsSubscriptionIdFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(SubscriptionFeatureSchema)),
})

export const getSubscriptionsSubscriptionIdPrepaidBalanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  response: Schema.toStandardSchemaV1(PrepaidBalanceInfoSchema),
})

export const getSubscriptionsSubscriptionIdPrepaidSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  response: Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema),
})

export const putSubscriptionsSubscriptionIdPrepaidSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  json: Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema),
  response: Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema),
})

export const getSubscriptionsSubscriptionIdPrepaidTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(PrepaidTransactionInfoSchema)),
})

export const putSubscriptionsSubscriptionIdProfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  json: Schema.toStandardSchemaV1(SubscriptionProfileSchema),
  response: Schema.toStandardSchemaV1(SubscriptionInfoSchema),
})

export const getSubscriptionsSubscriptionIdTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamInfoSchema)),
})

export const getSubscriptionsSubscriptionIdUserLicensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserLicenseInfoSchema),
})

export const getTeamsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TeamInfoSchema)),
})

export const getTeamsTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(TeamInfoSchema),
})

export const getTeamsTeamIdAlertReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AlertAuditReportFileInfoSchema)),
})

export const getTeamsTeamIdAlertReportsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, fileName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getTeamsTeamIdAlertSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(AlertSettingsSchema),
})

export const postTeamsTeamIdAlertSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  json: Schema.toStandardSchemaV1(AlertSettingsSchema),
  response: Schema.toStandardSchemaV1(AlertSettingsSchema),
})

export const getTeamsTeamIdDutyReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(DutyAuditReportFileInfoSchema)),
})

export const getTeamsTeamIdDutyReportsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, fileName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getTeamsTeamIdDutysummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lastTwoDuties: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamDutySummaryInfoSchema),
})

export const getTeamsTeamIdEventSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSourceEndpointInfoSchema)),
})

export const getTeamsTeamIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(InvitedUserInfoSchema)),
})

export const postTeamsTeamIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  json: Schema.toStandardSchemaV1(UsersInvitationSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(UserInvitationResultSchema)),
})

export const postTeamsTeamIdMembershipsResendInviteMailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  json: Schema.toStandardSchemaV1(UserInvitationInfoSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putTeamsTeamIdMembershipsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String, userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ requesterUserId: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UserMembershipSchema),
  response: Schema.toStandardSchemaV1(Schema.Union([UserInfoSchema, ErrorResponseContentSchema])),
})

export const deleteTeamsTeamIdMembershipsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String, userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ requesterUserId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putTeamsTeamIdProfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  json: Schema.toStandardSchemaV1(TeamProfileSchema),
  response: Schema.toStandardSchemaV1(TeamInfoSchema),
})

export const getTeamsTeamIdSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      UserId: Schema.optionalKey(Schema.String),
      MinDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScheduleInfoSchema)),
})

export const postTeamsTeamIdSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  json: Schema.toStandardSchemaV1(ScheduleInfoSchema),
  response: Schema.toStandardSchemaV1(ScheduleInfoSchema),
})

export const postTeamsTeamIdSchedulesDeleteRangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  json: Schema.toStandardSchemaV1(DeleteRangeInfoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(ScheduleInfoSchema)),
})

export const postTeamsTeamIdSchedulesMultipleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      overrideExisting: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(ScheduleInfoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(ScheduleInfoSchema)),
})

export const deleteTeamsTeamIdSchedulesDutyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String, dutyId: Schema.String })),
})

export const getTeamsTeamIdSchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, scheduleId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ScheduleInfoSchema),
})

export const getTeamsTeamIdSetupProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(TeamSetupProgressSchema),
})

export const getUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(UserInfoSchema)),
})

export const getUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserInfoSchema),
})

export const putUsersUserIdChangePasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdatePasswordInfoSchema),
})

export const postUsersUserIdCheckPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(StringItemsWrapperSchema),
  response: Schema.toStandardSchemaV1(UserImageSchema),
})

export const getUsersUserIdDutyStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserDutyInfoSchema),
})

export const getUsersUserIdImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      width: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserImageSchema),
})

export const postUsersUserIdImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const putUsersUserIdProfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(UserProfileSchema),
  response: Schema.toStandardSchemaV1(UserInfoSchema),
})

export const postUsersUserIdPunchInHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserDutyInfoSchema),
})

export const postUsersUserIdPunchInAsManagerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserDutyInfoSchema),
})

export const postUsersUserIdPunchOutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserDutyInfoSchema),
})

export const getUsersUserIdSetupProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSetupProgressSchema),
})

export const getWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(WebhookInfoSchema)),
})

export const postWebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebhookBaseInfoSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
  json: Schema.toStandardSchemaV1(WebhookBaseInfoSchema),
  response: Schema.toStandardSchemaV1(WebhookInfoSchema),
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
})

export const postWebhooksWebhookIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookInfoSchema),
})

export const postWebhooksWebhookIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookInfoSchema),
})
