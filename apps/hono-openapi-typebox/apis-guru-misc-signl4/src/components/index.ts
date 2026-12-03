import { Type, type Static } from 'typebox'

export const AlertAnnotationInfoSchema = Type.Object(
  {
    annotationType: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AlertAnnotationInfo', additionalProperties: false },
)

export type AlertAnnotationInfo = Static<typeof AlertAnnotationInfoSchema>

export const EncodingSchema = Type.Union([Type.Literal(0), Type.Literal(1)], { ref: 'Encoding' })

export type Encoding = Static<typeof EncodingSchema>

export const AlertAttachmentSchema = Type.Object(
  {
    content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    encoding: Type.Optional(EncodingSchema),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AlertAttachment', additionalProperties: false },
)

export type AlertAttachment = Static<typeof AlertAttachmentSchema>

export const AlertAttachmentInfoSchema = Type.Object(
  {
    contentType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AlertAttachmentInfo', additionalProperties: false },
)

export type AlertAttachmentInfo = Static<typeof AlertAttachmentInfoSchema>

export const AlertAuditReportFileInfoSchema = Type.Object(
  {},
  { ref: 'AlertAuditReportFileInfo', additionalProperties: false },
)

export type AlertAuditReportFileInfo = Static<typeof AlertAuditReportFileInfoSchema>

export const AlertCountsSchema = Type.Object(
  {
    acked: Type.Optional(Type.Integer()),
    closed: Type.Optional(Type.Integer()),
    end: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    lastModified: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    start: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    unhandled: Type.Optional(Type.Integer()),
  },
  { ref: 'AlertCounts', additionalProperties: false },
)

export type AlertCounts = Static<typeof AlertCountsSchema>

export const AlertDeliveryStatusCodesSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(4),
    Type.Literal(6),
    Type.Literal(8),
    Type.Literal(22),
    Type.Literal(24),
    Type.Literal(26),
    Type.Literal(30),
    Type.Literal(31),
  ],
  { ref: 'AlertDeliveryStatusCodes' },
)

export type AlertDeliveryStatusCodes = Static<typeof AlertDeliveryStatusCodesSchema>

export const UserDeliveryStatusInfoCodesSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(4),
    Type.Literal(6),
    Type.Literal(8),
    Type.Literal(24),
    Type.Literal(26),
    Type.Literal(30),
    Type.Literal(31),
    Type.Literal(32),
  ],
  { ref: 'UserDeliveryStatusInfoCodes' },
)

export type UserDeliveryStatusInfoCodes = Static<typeof UserDeliveryStatusInfoCodesSchema>

export const UserDeliveryStatusInfoSchema = Type.Object(
  {
    statusCode: Type.Optional(UserDeliveryStatusInfoCodesSchema),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UserDeliveryStatusInfo', additionalProperties: false },
)

export type UserDeliveryStatusInfo = Static<typeof UserDeliveryStatusInfoSchema>

export const AlertDeliveryStatusInfoSchema = Type.Object(
  {
    statusCode: Type.Optional(AlertDeliveryStatusCodesSchema),
    users: Type.Optional(Type.Union([Type.Array(UserDeliveryStatusInfoSchema), Type.Null()])),
  },
  { ref: 'AlertDeliveryStatusInfo', additionalProperties: false },
)

export type AlertDeliveryStatusInfo = Static<typeof AlertDeliveryStatusInfoSchema>

export const AlertFilterActionsSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'AlertFilterActions' },
)

export type AlertFilterActions = Static<typeof AlertFilterActionsSchema>

export const AlertFilterModesSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'AlertFilterModes',
})

export type AlertFilterModes = Static<typeof AlertFilterModesSchema>

export const PagedResultsPublicContinuationTokenSchema = Type.Object(
  {
    nextPartitionKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nextRowKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nextTableName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PagedResultsPublicContinuationToken', additionalProperties: false },
)

export type PagedResultsPublicContinuationToken = Static<
  typeof PagedResultsPublicContinuationTokenSchema
>

export const AlertStatusCodesSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(4),
    Type.Literal(8),
    Type.Literal(16),
    Type.Literal(32),
  ],
  { ref: 'AlertStatusCodes' },
)

export type AlertStatusCodes = Static<typeof AlertStatusCodesSchema>

export const AlertFilterPublicSchema = Type.Object(
  {
    alertIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    alertsAfterId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    categoryIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    continuationToken: Type.Optional(PagedResultsPublicContinuationTokenSchema),
    maxCreationDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    minCreationDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    modifiedSince: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    showPersonalHiddenCategories: Type.Optional(Type.Boolean()),
    statusCodes: Type.Optional(AlertStatusCodesSchema),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    textToSearch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AlertFilterPublic', additionalProperties: false },
)

export type AlertFilterPublic = Static<typeof AlertFilterPublicSchema>

export const AlertHistoryInfoUserEntryTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
  ],
  { ref: 'AlertHistoryInfoUserEntryType' },
)

export type AlertHistoryInfoUserEntryType = Static<typeof AlertHistoryInfoUserEntryTypeSchema>

export const AlertHistoryInfoEntrySchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    type: Type.Optional(AlertHistoryInfoUserEntryTypeSchema),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AlertHistoryInfoEntry', additionalProperties: false },
)

export type AlertHistoryInfoEntry = Static<typeof AlertHistoryInfoEntrySchema>

export const AlertHistoryInfoDetailedSchema = Type.Object(
  {
    acknowledged: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    acknowledgedgements: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    closed: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    closedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    historyEntries: Type.Optional(
      Type.Union([Type.Array(AlertHistoryInfoEntrySchema), Type.Null()]),
    ),
  },
  { ref: 'AlertHistoryInfoDetailed', additionalProperties: false },
)

export type AlertHistoryInfoDetailed = Static<typeof AlertHistoryInfoDetailedSchema>

export const EventSourceTypesSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
  ],
  { ref: 'EventSourceTypes' },
)

export type EventSourceTypes = Static<typeof EventSourceTypesSchema>

export const EventParameterTypesSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
    Type.Literal(14),
    Type.Literal(15),
    Type.Literal(16),
    Type.Literal(17),
    Type.Literal(100),
  ],
  { ref: 'EventParameterTypes' },
)

export type EventParameterTypes = Static<typeof EventParameterTypesSchema>

export const EventParameterInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    type: Type.Optional(EventParameterTypesSchema),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EventParameterInfo', additionalProperties: false },
)

export type EventParameterInfo = Static<typeof EventParameterInfoSchema>

export const AlertSeveritiesSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'AlertSeverities' },
)

export type AlertSeverities = Static<typeof AlertSeveritiesSchema>

export const AlertInfoSchema = Type.Object(
  {
    annotations: Type.Optional(Type.Union([Type.Array(AlertAnnotationInfoSchema), Type.Null()])),
    attachments: Type.Optional(Type.Union([Type.Array(AlertAttachmentSchema), Type.Null()])),
    category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    categoryId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventSourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventSourceType: Type.Optional(EventSourceTypesSchema),
    flags: Type.Optional(Type.Integer()),
    history: Type.Optional(AlertHistoryInfoDetailedSchema),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastModified: Type.Optional(Type.String({ format: 'date-time' })),
    parameters: Type.Optional(Type.Union([Type.Array(EventParameterInfoSchema), Type.Null()])),
    severity: Type.Optional(AlertSeveritiesSchema),
    status: Type.Optional(AlertStatusCodesSchema),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AlertInfo', additionalProperties: false },
)

export type AlertInfo = Static<typeof AlertInfoSchema>

export const AlertNotificationInfoChannelTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(4),
    Type.Literal(8),
    Type.Literal(16),
  ],
  { ref: 'AlertNotificationInfoChannelType' },
)

export type AlertNotificationInfoChannelType = Static<typeof AlertNotificationInfoChannelTypeSchema>

export const AlertNotificationInfoMessageStatusSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
  ],
  { ref: 'AlertNotificationInfoMessageStatus' },
)

export type AlertNotificationInfoMessageStatus = Static<
  typeof AlertNotificationInfoMessageStatusSchema
>

export const AlertNotificationInfoUserStatusSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
  ],
  { ref: 'AlertNotificationInfoUserStatus' },
)

export type AlertNotificationInfoUserStatus = Static<typeof AlertNotificationInfoUserStatusSchema>

export const AlertNotificationInfoSchema = Type.Object(
  {
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    channelType: Type.Optional(AlertNotificationInfoChannelTypeSchema),
    deviceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    messageStatus: Type.Optional(AlertNotificationInfoMessageStatusSchema),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userStatus: Type.Optional(AlertNotificationInfoUserStatusSchema),
  },
  { ref: 'AlertNotificationInfo', additionalProperties: false },
)

export type AlertNotificationInfo = Static<typeof AlertNotificationInfoSchema>

export const AlertReportSchema = Type.Object(
  {
    last24Hours: Type.Optional(AlertCountsSchema),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    teamCurrentDuty: Type.Optional(AlertCountsSchema),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    teamLastDuty: Type.Optional(AlertCountsSchema),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userLastDutyChange: Type.Optional(AlertCountsSchema),
  },
  { ref: 'AlertReport', additionalProperties: false },
)

export type AlertReport = Static<typeof AlertReportSchema>

export const AlertResponseModesSchema = Type.Union([Type.Literal(2), Type.Literal(4)], {
  ref: 'AlertResponseModes',
})

export type AlertResponseModes = Static<typeof AlertResponseModesSchema>

export const TeamCategoryOptOutModesSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'TeamCategoryOptOutModes' },
)

export type TeamCategoryOptOutModes = Static<typeof TeamCategoryOptOutModesSchema>

export const PersistentNotificationModesSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'PersistentNotificationModes',
})

export type PersistentNotificationModes = Static<typeof PersistentNotificationModesSchema>

export const AlertSettingsSchema = Type.Object(
  {
    filterAction: Type.Optional(AlertFilterActionsSchema),
    filterMode: Type.Optional(AlertFilterModesSchema),
    optOutMode: Type.Optional(TeamCategoryOptOutModesSchema),
    persistentNotificicationMode: Type.Optional(PersistentNotificationModesSchema),
    responseMode: Type.Optional(AlertResponseModesSchema),
    responseTime: Type.Optional(Type.Integer()),
  },
  { ref: 'AlertSettings', additionalProperties: false },
)

export type AlertSettings = Static<typeof AlertSettingsSchema>

export const CategoryAugmentationTypeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'CategoryAugmentationType' },
)

export type CategoryAugmentationType = Static<typeof CategoryAugmentationTypeSchema>

export const CategoryAugmentationSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(CategoryAugmentationTypeSchema),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CategoryAugmentation', additionalProperties: false },
)

export type CategoryAugmentation = Static<typeof CategoryAugmentationSchema>

export const KeywordMatchingTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'KeywordMatchingType',
})

export type KeywordMatchingType = Static<typeof KeywordMatchingTypeSchema>

export const CategoryInfoOptionsSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(4), Type.Literal(8)],
  { ref: 'CategoryInfoOptions' },
)

export type CategoryInfoOptions = Static<typeof CategoryInfoOptionsSchema>

export const CategoryInfoSchema = Type.Object(
  {
    augmentations: Type.Optional(Type.Union([Type.Array(CategoryAugmentationSchema), Type.Null()])),
    color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imageName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isDefault: Type.Optional(Type.Boolean({ readOnly: true })),
    keywordMatching: Type.Optional(KeywordMatchingTypeSchema),
    keywords: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    lastMatch: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    options: Type.Optional(CategoryInfoOptionsSchema),
    order: Type.Optional(Type.Integer()),
  },
  { ref: 'CategoryInfo', additionalProperties: false },
)

export type CategoryInfo = Static<typeof CategoryInfoSchema>

export const CategoryMetricsSchema = Type.Object(
  {
    categoryId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last24Hours: Type.Optional(Type.Integer()),
    lastAlert: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    subscriberCount: Type.Optional(Type.Integer()),
  },
  { ref: 'CategoryMetrics', additionalProperties: false },
)

export type CategoryMetrics = Static<typeof CategoryMetricsSchema>

export const CategorySubscriptionStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'CategorySubscriptionStatus' },
)

export type CategorySubscriptionStatus = Static<typeof CategorySubscriptionStatusSchema>

export const CategorySubscriptionInfoSchema = Type.Object(
  {
    status: Type.Optional(CategorySubscriptionStatusSchema),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CategorySubscriptionInfo', additionalProperties: false },
)

export type CategorySubscriptionInfo = Static<typeof CategorySubscriptionInfoSchema>

export const StatusChangeScopeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'StatusChangeScope' },
)

export type StatusChangeScope = Static<typeof StatusChangeScopeSchema>

export const ChangeAlertStatusFilterInfoSchema = Type.Object(
  {
    categoryIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    maxDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    minDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    scope: Type.Optional(StatusChangeScopeSchema),
    teamIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'ChangeAlertStatusFilterInfo', additionalProperties: false },
)

export type ChangeAlertStatusFilterInfo = Static<typeof ChangeAlertStatusFilterInfoSchema>

export const ChangeAlertStatusInfoSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ChangeAlertStatusInfo', additionalProperties: false },
)

export type ChangeAlertStatusInfo = Static<typeof ChangeAlertStatusInfoSchema>

export const ChangeAlertStatusMultipleInfoSchema = Type.Object(
  {
    alertIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ChangeAlertStatusMultipleInfo', additionalProperties: false },
)

export type ChangeAlertStatusMultipleInfo = Static<typeof ChangeAlertStatusMultipleInfoSchema>

export const ChannelPriceInfoSchema = Type.Object(
  { smsPerMessage: Type.Optional(Type.Integer()), voicePerMinute: Type.Optional(Type.Integer()) },
  { ref: 'ChannelPriceInfo', additionalProperties: false },
)

export type ChannelPriceInfo = Static<typeof ChannelPriceInfoSchema>

export const ChannelTypesSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(4),
    Type.Literal(8),
    Type.Literal(16),
  ],
  { ref: 'ChannelTypes' },
)

export type ChannelTypes = Static<typeof ChannelTypesSchema>

export const DeviceTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'DeviceType',
})

export type DeviceType = Static<typeof DeviceTypeSchema>

export const DeviceSchema = Type.Object(
  {
    appVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    deviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    osVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ringtone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ringtoneDisabled: Type.Optional(Type.Boolean()),
    type: Type.Optional(DeviceTypeSchema),
  },
  { ref: 'Device', additionalProperties: false },
)

export type Device = Static<typeof DeviceSchema>

export const ContactAddressInfoSchema = Type.Object(
  {
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    channel: Type.Optional(ChannelTypesSchema),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    device: Type.Optional(DeviceSchema),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdated: Type.Optional(Type.String({ format: 'date-time' })),
    options: Type.Optional(Type.Integer()),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ContactAddressInfo', additionalProperties: false },
)

export type ContactAddressInfo = Static<typeof ContactAddressInfoSchema>

export const DeleteRangeInfoSchema = Type.Object(
  {
    from: Type.Optional(Type.String({ format: 'date-time' })),
    to: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'DeleteRangeInfo', additionalProperties: false },
)

export type DeleteRangeInfo = Static<typeof DeleteRangeInfoSchema>

export const DutyAuditReportFileInfoSchema = Type.Object(
  {},
  { ref: 'DutyAuditReportFileInfo', additionalProperties: false },
)

export type DutyAuditReportFileInfo = Static<typeof DutyAuditReportFileInfoSchema>

export const DutySummaryInfoSchema = Type.Object(
  {
    dutyEnd: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    dutyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dutyStart: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'DutySummaryInfo', additionalProperties: false },
)

export type DutySummaryInfo = Static<typeof DutySummaryInfoSchema>

export const ErrorResponseContentBaseSchema = Type.Object(
  {
    details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ErrorResponseContentBase', additionalProperties: false },
)

export type ErrorResponseContentBase = Static<typeof ErrorResponseContentBaseSchema>

export const ErrorResponseContentSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    errors: Type.Optional(Type.Union([Type.Array(ErrorResponseContentBaseSchema), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requestId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ErrorResponseContent', additionalProperties: false },
)

export type ErrorResponseContent = Static<typeof ErrorResponseContentSchema>

export const EventStatusCodesSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(1000),
  ],
  { ref: 'EventStatusCodes' },
)

export type EventStatusCodes = Static<typeof EventStatusCodesSchema>

export const EventFilterSchema = Type.Object(
  {
    continuationToken: Type.Optional(PagedResultsPublicContinuationTokenSchema),
    eventStatusCode: Type.Optional(EventStatusCodesSchema),
    maxCreationDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    minCreationDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    modifiedSince: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    textToSearch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EventFilter', additionalProperties: false },
)

export type EventFilter = Static<typeof EventFilterSchema>

export const EventSeveritiesSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'EventSeverities' },
)

export type EventSeverities = Static<typeof EventSeveritiesSchema>

export const EventSourceEndpointTypesSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'EventSourceEndpointTypes' },
)

export type EventSourceEndpointTypes = Static<typeof EventSourceEndpointTypesSchema>

export const EventSourceEndpointInfoSchema = Type.Object(
  {
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    groupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastEventRaised: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(EventSourceEndpointTypesSchema),
  },
  { ref: 'EventSourceEndpointInfo', additionalProperties: false },
)

export type EventSourceEndpointInfo = Static<typeof EventSourceEndpointInfoSchema>

export const ScriptDescriptionDataSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scriptType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    shortDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScriptDescriptionData', additionalProperties: false },
)

export type ScriptDescriptionData = Static<typeof ScriptDescriptionDataSchema>

export const ScriptLocalizationDetailSchema = Type.Object(
  {
    configMetadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    data: Type.Optional(ScriptDescriptionDataSchema),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScriptLocalizationDetail', additionalProperties: false },
)

export type ScriptLocalizationDetail = Static<typeof ScriptLocalizationDetailSchema>

export const InventoryScriptInfoSchema = Type.Object(
  {
    config: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    data: Type.Optional(ScriptDescriptionDataSchema),
    eventPattern: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    scriptId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scriptLocalizationDetails: Type.Optional(
      Type.Union([Type.Array(ScriptLocalizationDetailSchema), Type.Null()]),
    ),
    scriptName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    visibility: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'InventoryScriptInfo', additionalProperties: false },
)

export type InventoryScriptInfo = Static<typeof InventoryScriptInfoSchema>

export const InvitedUserInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isInvite: Type.Optional(Type.Boolean()),
    mail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    roleId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'InvitedUserInfo', additionalProperties: false },
)

export type InvitedUserInfo = Static<typeof InvitedUserInfoSchema>

export const OverviewAlertSchema = Type.Object(
  {
    alertDeliveryStatus: Type.Optional(AlertDeliveryStatusInfoSchema),
    annotations: Type.Optional(Type.Union([Type.Array(AlertAnnotationInfoSchema), Type.Null()])),
    categoryId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    flags: Type.Optional(Type.Integer()),
    historyDetailed: Type.Optional(AlertHistoryInfoDetailedSchema),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastModified: Type.Optional(Type.String({ format: 'date-time' })),
    requiredAcknowledgements: Type.Optional(Type.Integer()),
    status: Type.Optional(AlertStatusCodesSchema),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'OverviewAlert', additionalProperties: false },
)

export type OverviewAlert = Static<typeof OverviewAlertSchema>

export const OverviewAlertPagedResultsPublicSchema = Type.Object(
  {
    continuationToken: Type.Optional(PagedResultsPublicContinuationTokenSchema),
    hasMore: Type.Optional(Type.Boolean({ readOnly: true })),
    results: Type.Optional(Type.Union([Type.Array(OverviewAlertSchema), Type.Null()])),
  },
  { ref: 'OverviewAlertPagedResultsPublic', additionalProperties: false },
)

export type OverviewAlertPagedResultsPublic = Static<typeof OverviewAlertPagedResultsPublicSchema>

export const OverviewEventSchema = Type.Object(
  {
    acknowledgedAlerts: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    alertId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    categoryId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    closedAlerts: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    creationTime: Type.Optional(Type.String({ format: 'date-time' })),
    eventSourceType: Type.Optional(EventSourceTypesSchema),
    eventStatus: Type.Optional(EventStatusCodesSchema),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastModified: Type.Optional(Type.String({ format: 'date-time' })),
    severity: Type.Optional(EventSeveritiesSchema),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'OverviewEvent', additionalProperties: false },
)

export type OverviewEvent = Static<typeof OverviewEventSchema>

export const OverviewEventPagedResultsPublicSchema = Type.Object(
  {
    continuationToken: Type.Optional(PagedResultsPublicContinuationTokenSchema),
    hasMore: Type.Optional(Type.Boolean({ readOnly: true })),
    results: Type.Optional(Type.Union([Type.Array(OverviewEventSchema), Type.Null()])),
  },
  { ref: 'OverviewEventPagedResultsPublic', additionalProperties: false },
)

export type OverviewEventPagedResultsPublic = Static<typeof OverviewEventPagedResultsPublicSchema>

export const PrepaidBalanceInfoSchema = Type.Object(
  {
    balance: Type.Optional(Type.Integer()),
    latestTopUp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    pendingTransaction: Type.Optional(Type.Boolean()),
  },
  { ref: 'PrepaidBalanceInfo', additionalProperties: false },
)

export type PrepaidBalanceInfo = Static<typeof PrepaidBalanceInfoSchema>

export const PrepaidSettingsInfoSchema = Type.Object(
  {
    topUpAmount: Type.Optional(Type.Integer()),
    topUpEnabled: Type.Optional(Type.Boolean()),
    topUpLimit: Type.Optional(Type.Integer()),
  },
  { ref: 'PrepaidSettingsInfo', additionalProperties: false },
)

export type PrepaidSettingsInfo = Static<typeof PrepaidSettingsInfoSchema>

export const PrepaidTransactionInfoSchema = Type.Object(
  {
    autoTopUpId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    credits: Type.Optional(Type.Integer()),
    currency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    modified: Type.Optional(Type.String({ format: 'date-time' })),
    packageCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statusCode: Type.Optional(Type.Integer()),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transactionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PrepaidTransactionInfo', additionalProperties: false },
)

export type PrepaidTransactionInfo = Static<typeof PrepaidTransactionInfoSchema>

export const RaiseAlertInfoSchema = Type.Object(
  {
    attachments: Type.Optional(Type.Union([Type.Array(AlertAttachmentSchema), Type.Null()])),
    category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    flags: Type.Optional(Type.Integer()),
    parameters: Type.Optional(Type.Union([Type.Array(EventParameterInfoSchema), Type.Null()])),
    severity: Type.Optional(AlertSeveritiesSchema),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RaiseAlertInfo', additionalProperties: false },
)

export type RaiseAlertInfo = Static<typeof RaiseAlertInfoSchema>

export const ScheduleInfoSchema = Type.Object(
  {
    end: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    options: Type.Optional(Type.Integer()),
    start: Type.Optional(Type.String({ format: 'date-time' })),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleInfo', additionalProperties: false },
)

export type ScheduleInfo = Static<typeof ScheduleInfoSchema>

export const ScriptInstanceCustomUserDataSchema = Type.Object(
  {
    customScriptDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customScriptName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instanceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scriptId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScriptInstanceCustomUserData', additionalProperties: false },
)

export type ScriptInstanceCustomUserData = Static<typeof ScriptInstanceCustomUserDataSchema>

export const ScriptInstanceInfoRuntimeStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(-1)],
  { ref: 'ScriptInstanceInfoRuntimeStatus' },
)

export type ScriptInstanceInfoRuntimeStatus = Static<typeof ScriptInstanceInfoRuntimeStatusSchema>

export const ScriptInstanceInfoRuntimeInformationModelSchema = Type.Object(
  {
    status: Type.Optional(ScriptInstanceInfoRuntimeStatusSchema),
    statusMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScriptInstanceInfoRuntimeInformationModel', additionalProperties: false },
)

export type ScriptInstanceInfoRuntimeInformationModel = Static<
  typeof ScriptInstanceInfoRuntimeInformationModelSchema
>

export const ScriptInstanceDetailsSchema = Type.Object(
  {
    config: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    customScriptDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customScriptName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enabled: Type.Optional(Type.Boolean()),
    eventPattern: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    instanceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastModified: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    runtimeInformation: Type.Optional(ScriptInstanceInfoRuntimeInformationModelSchema),
    scriptId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scriptName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScriptInstanceDetails', additionalProperties: false },
)

export type ScriptInstanceDetails = Static<typeof ScriptInstanceDetailsSchema>

export const StringItemsWrapperSchema = Type.Object(
  { items: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])) },
  { ref: 'StringItemsWrapper', additionalProperties: false },
)

export type StringItemsWrapper = Static<typeof StringItemsWrapperSchema>

export const SubscriptionFeatureSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Integer()),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionFeature', additionalProperties: false },
)

export type SubscriptionFeature = Static<typeof SubscriptionFeatureSchema>

export const SubscriptionInfoSchema = Type.Object(
  {
    branchId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    currency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    externalAccountId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nextBilling: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    planCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    planState: Type.Optional(Type.Integer()),
    referralEnabled: Type.Optional(Type.Boolean()),
    status: Type.Optional(Type.Integer()),
  },
  { ref: 'SubscriptionInfo', additionalProperties: false },
)

export type SubscriptionInfo = Static<typeof SubscriptionInfoSchema>

export const SubscriptionProfileSchema = Type.Object(
  { name: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'SubscriptionProfile', additionalProperties: false },
)

export type SubscriptionProfile = Static<typeof SubscriptionProfileSchema>

export const TeamDutySummaryInfoSchema = Type.Object(
  {
    dutyAssistEnabled: Type.Optional(Type.Boolean()),
    dutySummaries: Type.Optional(Type.Union([Type.Array(DutySummaryInfoSchema), Type.Null()])),
  },
  { ref: 'TeamDutySummaryInfo', additionalProperties: false },
)

export type TeamDutySummaryInfo = Static<typeof TeamDutySummaryInfoSchema>

export const TeamInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memberIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TeamInfo', additionalProperties: false },
)

export type TeamInfo = Static<typeof TeamInfoSchema>

export const TeamProfileSchema = Type.Object(
  { name: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'TeamProfile', additionalProperties: false },
)

export type TeamProfile = Static<typeof TeamProfileSchema>

export const TeamSetupProgressSchema = Type.Object(
  {
    completedSteps: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'TeamSetupProgress', additionalProperties: false },
)

export type TeamSetupProgress = Static<typeof TeamSetupProgressSchema>

export const UpdatePasswordInfoSchema = Type.Object(
  {
    currentPassword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    newPassword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdatePasswordInfo', additionalProperties: false },
)

export type UpdatePasswordInfo = Static<typeof UpdatePasswordInfoSchema>

export const UserDutyInfoSchema = Type.Object(
  {
    lastStatusChange: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    onDuty: Type.Optional(Type.Boolean()),
    onManagerDuty: Type.Optional(Type.Boolean()),
    overdue: Type.Optional(Type.Boolean()),
  },
  { ref: 'UserDutyInfo', additionalProperties: false },
)

export type UserDutyInfo = Static<typeof UserDutyInfoSchema>

export const UserImageSchema = Type.Object(
  {
    content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentDisposition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentEncoding: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastModified: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UserImage', additionalProperties: false },
)

export type UserImage = Static<typeof UserImageSchema>

export const UserInfoSchema = Type.Object(
  {
    colorIndex: Type.Optional(Type.Integer()),
    contactAddresses: Type.Optional(
      Type.Union([Type.Array(ContactAddressInfoSchema), Type.Null()]),
    ),
    dutyInfo: Type.Optional(UserDutyInfoSchema),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isDeactivated: Type.Optional(Type.Boolean()),
    isInvite: Type.Optional(Type.Boolean()),
    mail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    roleId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timeZone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userImageLastModified: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
  },
  { ref: 'UserInfo', additionalProperties: false },
)

export type UserInfo = Static<typeof UserInfoSchema>

export const UserInvitationInfoSchema = Type.Object(
  {
    inviterId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userMail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UserInvitationInfo', additionalProperties: false },
)

export type UserInvitationInfo = Static<typeof UserInvitationInfoSchema>

export const UserInvitationResultSchema = Type.Object(
  {
    errorCode: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    invitedUser: Type.Optional(InvitedUserInfoSchema),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'UserInvitationResult', additionalProperties: false },
)

export type UserInvitationResult = Static<typeof UserInvitationResultSchema>

export const UserInviteSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    roleId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UserInvite', additionalProperties: false },
)

export type UserInvite = Static<typeof UserInviteSchema>

export const UserLicenseInfoSchema = Type.Object(
  {
    currentUsers: Type.Optional(Type.Integer()),
    isFree: Type.Optional(Type.Boolean()),
    isTrial: Type.Optional(Type.Boolean()),
    licensedUsers: Type.Optional(Type.Integer()),
    planCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UserLicenseInfo', additionalProperties: false },
)

export type UserLicenseInfo = Static<typeof UserLicenseInfoSchema>

export const UserMembershipSchema = Type.Object(
  {
    isValid: Type.Optional(Type.Boolean({ readOnly: true })),
    roleId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UserMembership', additionalProperties: false },
)

export type UserMembership = Static<typeof UserMembershipSchema>

export const UserProfileSchema = Type.Object(
  { name: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'UserProfile', additionalProperties: false },
)

export type UserProfile = Static<typeof UserProfileSchema>

export const UserSetupProgressSchema = Type.Object(
  {
    completedSteps: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UserSetupProgress', additionalProperties: false },
)

export type UserSetupProgress = Static<typeof UserSetupProgressSchema>

export const UsersInvitationSchema = Type.Object(
  {
    inviterId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    invites: Type.Optional(Type.Union([Type.Array(UserInviteSchema), Type.Null()])),
  },
  { ref: 'UsersInvitation', additionalProperties: false },
)

export type UsersInvitation = Static<typeof UsersInvitationSchema>

export const WebhookBaseInfoSchema = Type.Object(
  {
    externalAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'WebhookBaseInfo', additionalProperties: false },
)

export type WebhookBaseInfo = Static<typeof WebhookBaseInfoSchema>

export const WebhookInfoSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    externalAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'WebhookInfo', additionalProperties: false },
)

export type WebhookInfo = Static<typeof WebhookInfoSchema>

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
