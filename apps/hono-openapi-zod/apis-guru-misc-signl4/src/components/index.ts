import * as z from 'zod'

export const AlertAnnotationInfoSchema = z
  .strictObject({
    annotationType: z.int32().exactOptional(),
    id: z.string().nullable().exactOptional(),
    text: z.string().nullable().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    userId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AlertAnnotationInfo' })

export type AlertAnnotationInfo = z.infer<typeof AlertAnnotationInfoSchema>

export const EncodingSchema = z.union([z.literal(0), z.literal(1)]).meta({ ref: 'Encoding' })

export type Encoding = z.infer<typeof EncodingSchema>

export const AlertAttachmentSchema = z
  .strictObject({
    content: z.string().nullable().exactOptional(),
    contentType: z.string().nullable().exactOptional(),
    encoding: EncodingSchema.exactOptional(),
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AlertAttachment' })

export type AlertAttachment = z.infer<typeof AlertAttachmentSchema>

export const AlertAttachmentInfoSchema = z
  .strictObject({
    contentType: z.string().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AlertAttachmentInfo' })

export type AlertAttachmentInfo = z.infer<typeof AlertAttachmentInfoSchema>

export const AlertAuditReportFileInfoSchema = z
  .strictObject({})
  .meta({ ref: 'AlertAuditReportFileInfo' })

export type AlertAuditReportFileInfo = z.infer<typeof AlertAuditReportFileInfoSchema>

export const AlertCountsSchema = z
  .strictObject({
    acked: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    closed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    end: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lastModified: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    start: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    unhandled: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'AlertCounts' })

export type AlertCounts = z.infer<typeof AlertCountsSchema>

export const AlertDeliveryStatusCodesSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(4),
    z.literal(6),
    z.literal(8),
    z.literal(22),
    z.literal(24),
    z.literal(26),
    z.literal(30),
    z.literal(31),
  ])
  .meta({ ref: 'AlertDeliveryStatusCodes' })

export type AlertDeliveryStatusCodes = z.infer<typeof AlertDeliveryStatusCodesSchema>

export const UserDeliveryStatusInfoCodesSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(4),
    z.literal(6),
    z.literal(8),
    z.literal(24),
    z.literal(26),
    z.literal(30),
    z.literal(31),
    z.literal(32),
  ])
  .meta({ ref: 'UserDeliveryStatusInfoCodes' })

export type UserDeliveryStatusInfoCodes = z.infer<typeof UserDeliveryStatusInfoCodesSchema>

export const UserDeliveryStatusInfoSchema = z
  .strictObject({
    statusCode: UserDeliveryStatusInfoCodesSchema.exactOptional(),
    userId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UserDeliveryStatusInfo' })

export type UserDeliveryStatusInfo = z.infer<typeof UserDeliveryStatusInfoSchema>

export const AlertDeliveryStatusInfoSchema = z
  .strictObject({
    statusCode: AlertDeliveryStatusCodesSchema.exactOptional(),
    users: z.array(UserDeliveryStatusInfoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'AlertDeliveryStatusInfo' })

export type AlertDeliveryStatusInfo = z.infer<typeof AlertDeliveryStatusInfoSchema>

export const AlertFilterActionsSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ ref: 'AlertFilterActions' })

export type AlertFilterActions = z.infer<typeof AlertFilterActionsSchema>

export const AlertFilterModesSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ ref: 'AlertFilterModes' })

export type AlertFilterModes = z.infer<typeof AlertFilterModesSchema>

export const PagedResultsPublicContinuationTokenSchema = z
  .strictObject({
    nextPartitionKey: z.string().nullable().exactOptional(),
    nextRowKey: z.string().nullable().exactOptional(),
    nextTableName: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PagedResultsPublicContinuationToken' })

export type PagedResultsPublicContinuationToken = z.infer<
  typeof PagedResultsPublicContinuationTokenSchema
>

export const AlertStatusCodesSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(4),
    z.literal(8),
    z.literal(16),
    z.literal(32),
  ])
  .meta({ ref: 'AlertStatusCodes' })

export type AlertStatusCodes = z.infer<typeof AlertStatusCodesSchema>

export const AlertFilterPublicSchema = z
  .strictObject({
    alertIds: z.array(z.string()).nullable().exactOptional(),
    alertsAfterId: z.string().nullable().exactOptional(),
    categoryIds: z.array(z.string()).nullable().exactOptional(),
    continuationToken: PagedResultsPublicContinuationTokenSchema.exactOptional(),
    maxCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    minCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    modifiedSince: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    showPersonalHiddenCategories: z.boolean().exactOptional(),
    statusCodes: AlertStatusCodesSchema.exactOptional(),
    teamId: z.string().nullable().exactOptional(),
    textToSearch: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AlertFilterPublic' })

export type AlertFilterPublic = z.infer<typeof AlertFilterPublicSchema>

export const AlertHistoryInfoUserEntryTypeSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
  ])
  .meta({ ref: 'AlertHistoryInfoUserEntryType' })

export type AlertHistoryInfoUserEntryType = z.infer<typeof AlertHistoryInfoUserEntryTypeSchema>

export const AlertHistoryInfoEntrySchema = z
  .strictObject({
    id: z.string().nullable().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    type: AlertHistoryInfoUserEntryTypeSchema.exactOptional(),
    userId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AlertHistoryInfoEntry' })

export type AlertHistoryInfoEntry = z.infer<typeof AlertHistoryInfoEntrySchema>

export const AlertHistoryInfoDetailedSchema = z
  .strictObject({
    acknowledged: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    acknowledgedgements: z.array(z.string()).nullable().exactOptional(),
    closed: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    closedBy: z.string().nullable().exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    historyEntries: z.array(AlertHistoryInfoEntrySchema).nullable().exactOptional(),
  })
  .meta({ ref: 'AlertHistoryInfoDetailed' })

export type AlertHistoryInfoDetailed = z.infer<typeof AlertHistoryInfoDetailedSchema>

export const EventSourceTypesSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({ ref: 'EventSourceTypes' })

export type EventSourceTypes = z.infer<typeof EventSourceTypesSchema>

export const EventParameterTypesSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
    z.literal(12),
    z.literal(13),
    z.literal(14),
    z.literal(15),
    z.literal(16),
    z.literal(17),
    z.literal(100),
  ])
  .meta({ ref: 'EventParameterTypes' })

export type EventParameterTypes = z.infer<typeof EventParameterTypesSchema>

export const EventParameterInfoSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    order: z.int32().exactOptional(),
    type: EventParameterTypesSchema.exactOptional(),
    value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'EventParameterInfo' })

export type EventParameterInfo = z.infer<typeof EventParameterInfoSchema>

export const AlertSeveritiesSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ ref: 'AlertSeverities' })

export type AlertSeverities = z.infer<typeof AlertSeveritiesSchema>

export const AlertInfoSchema = z
  .strictObject({
    annotations: z.array(AlertAnnotationInfoSchema).nullable().exactOptional(),
    attachments: z.array(AlertAttachmentSchema).nullable().exactOptional(),
    category: z.string().nullable().exactOptional(),
    categoryId: z.string().nullable().exactOptional(),
    eventId: z.string().nullable().exactOptional(),
    eventSourceId: z.string().nullable().exactOptional(),
    eventSourceType: EventSourceTypesSchema.exactOptional(),
    flags: z.int32().exactOptional(),
    history: AlertHistoryInfoDetailedSchema.exactOptional(),
    id: z.string().nullable().exactOptional(),
    lastModified: z.iso.datetime({ offset: true }).exactOptional(),
    parameters: z.array(EventParameterInfoSchema).nullable().exactOptional(),
    severity: AlertSeveritiesSchema.exactOptional(),
    status: AlertStatusCodesSchema.exactOptional(),
    subscriptionId: z.string().nullable().exactOptional(),
    teamId: z.string().nullable().exactOptional(),
    text: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AlertInfo' })

export type AlertInfo = z.infer<typeof AlertInfoSchema>

export const AlertNotificationInfoChannelTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8), z.literal(16)])
  .meta({ ref: 'AlertNotificationInfoChannelType' })

export type AlertNotificationInfoChannelType = z.infer<
  typeof AlertNotificationInfoChannelTypeSchema
>

export const AlertNotificationInfoMessageStatusSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
  ])
  .meta({ ref: 'AlertNotificationInfoMessageStatus' })

export type AlertNotificationInfoMessageStatus = z.infer<
  typeof AlertNotificationInfoMessageStatusSchema
>

export const AlertNotificationInfoUserStatusSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
  ])
  .meta({ ref: 'AlertNotificationInfoUserStatus' })

export type AlertNotificationInfoUserStatus = z.infer<typeof AlertNotificationInfoUserStatusSchema>

export const AlertNotificationInfoSchema = z
  .strictObject({
    address: z.string().nullable().exactOptional(),
    channelType: AlertNotificationInfoChannelTypeSchema.exactOptional(),
    deviceName: z.string().nullable().exactOptional(),
    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
    messageStatus: AlertNotificationInfoMessageStatusSchema.exactOptional(),
    userId: z.string().nullable().exactOptional(),
    userStatus: AlertNotificationInfoUserStatusSchema.exactOptional(),
  })
  .meta({ ref: 'AlertNotificationInfo' })

export type AlertNotificationInfo = z.infer<typeof AlertNotificationInfoSchema>

export const AlertReportSchema = z
  .strictObject({
    last24Hours: AlertCountsSchema.exactOptional(),
    subscriptionId: z.string().nullable().exactOptional(),
    teamCurrentDuty: AlertCountsSchema.exactOptional(),
    teamId: z.string().nullable().exactOptional(),
    teamLastDuty: AlertCountsSchema.exactOptional(),
    userId: z.string().nullable().exactOptional(),
    userLastDutyChange: AlertCountsSchema.exactOptional(),
  })
  .meta({ ref: 'AlertReport' })

export type AlertReport = z.infer<typeof AlertReportSchema>

export const AlertResponseModesSchema = z
  .union([z.literal(2), z.literal(4)])
  .meta({ ref: 'AlertResponseModes' })

export type AlertResponseModes = z.infer<typeof AlertResponseModesSchema>

export const TeamCategoryOptOutModesSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ ref: 'TeamCategoryOptOutModes' })

export type TeamCategoryOptOutModes = z.infer<typeof TeamCategoryOptOutModesSchema>

export const PersistentNotificationModesSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ ref: 'PersistentNotificationModes' })

export type PersistentNotificationModes = z.infer<typeof PersistentNotificationModesSchema>

export const AlertSettingsSchema = z
  .strictObject({
    filterAction: AlertFilterActionsSchema.exactOptional(),
    filterMode: AlertFilterModesSchema.exactOptional(),
    optOutMode: TeamCategoryOptOutModesSchema.exactOptional(),
    persistentNotificicationMode: PersistentNotificationModesSchema.exactOptional(),
    responseMode: AlertResponseModesSchema.exactOptional(),
    responseTime: z.int32().exactOptional(),
  })
  .meta({ ref: 'AlertSettings' })

export type AlertSettings = z.infer<typeof AlertSettingsSchema>

export const CategoryAugmentationTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({ ref: 'CategoryAugmentationType' })

export type CategoryAugmentationType = z.infer<typeof CategoryAugmentationTypeSchema>

export const CategoryAugmentationSchema = z
  .strictObject({
    enabled: z.boolean().exactOptional(),
    name: z.string().nullable().exactOptional(),
    type: CategoryAugmentationTypeSchema.exactOptional(),
    value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'CategoryAugmentation' })

export type CategoryAugmentation = z.infer<typeof CategoryAugmentationSchema>

export const KeywordMatchingTypeSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ ref: 'KeywordMatchingType' })

export type KeywordMatchingType = z.infer<typeof KeywordMatchingTypeSchema>

export const CategoryInfoOptionsSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)])
  .meta({ ref: 'CategoryInfoOptions' })

export type CategoryInfoOptions = z.infer<typeof CategoryInfoOptionsSchema>

export const CategoryInfoSchema = z
  .strictObject({
    augmentations: z.array(CategoryAugmentationSchema).nullable().exactOptional(),
    color: z.string().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    imageName: z.string().nullable().exactOptional(),
    isDefault: z.boolean().meta({ readOnly: true }).exactOptional(),
    keywordMatching: KeywordMatchingTypeSchema.exactOptional(),
    keywords: z.array(z.string()).nullable().exactOptional(),
    lastMatch: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    options: CategoryInfoOptionsSchema.exactOptional(),
    order: z.int32().exactOptional(),
  })
  .meta({ ref: 'CategoryInfo' })

export type CategoryInfo = z.infer<typeof CategoryInfoSchema>

export const CategoryMetricsSchema = z
  .strictObject({
    categoryId: z.string().nullable().exactOptional(),
    last24Hours: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    lastAlert: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    subscriberCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'CategoryMetrics' })

export type CategoryMetrics = z.infer<typeof CategoryMetricsSchema>

export const CategorySubscriptionStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ ref: 'CategorySubscriptionStatus' })

export type CategorySubscriptionStatus = z.infer<typeof CategorySubscriptionStatusSchema>

export const CategorySubscriptionInfoSchema = z
  .strictObject({
    status: CategorySubscriptionStatusSchema.exactOptional(),
    userId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'CategorySubscriptionInfo' })

export type CategorySubscriptionInfo = z.infer<typeof CategorySubscriptionInfoSchema>

export const StatusChangeScopeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ ref: 'StatusChangeScope' })

export type StatusChangeScope = z.infer<typeof StatusChangeScopeSchema>

export const ChangeAlertStatusFilterInfoSchema = z
  .strictObject({
    categoryIds: z.array(z.string()).nullable().exactOptional(),
    maxDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    minDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    scope: StatusChangeScopeSchema.exactOptional(),
    teamIds: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'ChangeAlertStatusFilterInfo' })

export type ChangeAlertStatusFilterInfo = z.infer<typeof ChangeAlertStatusFilterInfoSchema>

export const ChangeAlertStatusInfoSchema = z
  .strictObject({
    description: z.string().nullable().exactOptional(),
    userId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ChangeAlertStatusInfo' })

export type ChangeAlertStatusInfo = z.infer<typeof ChangeAlertStatusInfoSchema>

export const ChangeAlertStatusMultipleInfoSchema = z
  .strictObject({
    alertIds: z.array(z.string()).nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    userId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ChangeAlertStatusMultipleInfo' })

export type ChangeAlertStatusMultipleInfo = z.infer<typeof ChangeAlertStatusMultipleInfoSchema>

export const ChannelPriceInfoSchema = z
  .strictObject({
    smsPerMessage: z.int32().exactOptional(),
    voicePerMinute: z.int32().exactOptional(),
  })
  .meta({ ref: 'ChannelPriceInfo' })

export type ChannelPriceInfo = z.infer<typeof ChannelPriceInfoSchema>

export const ChannelTypesSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8), z.literal(16)])
  .meta({ ref: 'ChannelTypes' })

export type ChannelTypes = z.infer<typeof ChannelTypesSchema>

export const DeviceTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ ref: 'DeviceType' })

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const DeviceSchema = z
  .strictObject({
    appVersion: z.string().nullable().exactOptional(),
    deviceId: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    osVersion: z.string().nullable().exactOptional(),
    ringtone: z.string().nullable().exactOptional(),
    ringtoneDisabled: z.boolean().exactOptional(),
    type: DeviceTypeSchema.exactOptional(),
  })
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const ContactAddressInfoSchema = z
  .strictObject({
    address: z.string().nullable().exactOptional(),
    channel: ChannelTypesSchema.exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    device: DeviceSchema.exactOptional(),
    id: z.string().nullable().exactOptional(),
    lastUpdated: z.iso.datetime({ offset: true }).exactOptional(),
    options: z.int32().exactOptional(),
    userId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ContactAddressInfo' })

export type ContactAddressInfo = z.infer<typeof ContactAddressInfoSchema>

export const DeleteRangeInfoSchema = z
  .strictObject({
    from: z.iso.datetime({ offset: true }).exactOptional(),
    to: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'DeleteRangeInfo' })

export type DeleteRangeInfo = z.infer<typeof DeleteRangeInfoSchema>

export const DutyAuditReportFileInfoSchema = z
  .strictObject({})
  .meta({ ref: 'DutyAuditReportFileInfo' })

export type DutyAuditReportFileInfo = z.infer<typeof DutyAuditReportFileInfoSchema>

export const DutySummaryInfoSchema = z
  .strictObject({
    dutyEnd: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    dutyId: z.string().nullable().exactOptional(),
    dutyStart: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'DutySummaryInfo' })

export type DutySummaryInfo = z.infer<typeof DutySummaryInfoSchema>

export const ErrorResponseContentBaseSchema = z
  .strictObject({
    details: z.string().nullable().exactOptional(),
    message: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ErrorResponseContentBase' })

export type ErrorResponseContentBase = z.infer<typeof ErrorResponseContentBaseSchema>

export const ErrorResponseContentSchema = z
  .strictObject({
    code: z.int32().exactOptional(),
    details: z.string().nullable().exactOptional(),
    errors: z.array(ErrorResponseContentBaseSchema).nullable().exactOptional(),
    message: z.string().nullable().exactOptional(),
    requestId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ErrorResponseContent' })

export type ErrorResponseContent = z.infer<typeof ErrorResponseContentSchema>

export const EventStatusCodesSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(1000),
  ])
  .meta({ ref: 'EventStatusCodes' })

export type EventStatusCodes = z.infer<typeof EventStatusCodesSchema>

export const EventFilterSchema = z
  .strictObject({
    continuationToken: PagedResultsPublicContinuationTokenSchema.exactOptional(),
    eventStatusCode: EventStatusCodesSchema.exactOptional(),
    maxCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    minCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    modifiedSince: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    teamId: z.string().nullable().exactOptional(),
    textToSearch: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'EventFilter' })

export type EventFilter = z.infer<typeof EventFilterSchema>

export const EventSeveritiesSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ ref: 'EventSeverities' })

export type EventSeverities = z.infer<typeof EventSeveritiesSchema>

export const EventSourceEndpointTypesSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({ ref: 'EventSourceEndpointTypes' })

export type EventSourceEndpointTypes = z.infer<typeof EventSourceEndpointTypesSchema>

export const EventSourceEndpointInfoSchema = z
  .strictObject({
    address: z.string().nullable().exactOptional(),
    groupId: z.string().nullable().exactOptional(),
    lastEventRaised: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    subscriptionId: z.string().nullable().exactOptional(),
    teamId: z.string().nullable().exactOptional(),
    type: EventSourceEndpointTypesSchema.exactOptional(),
  })
  .meta({ ref: 'EventSourceEndpointInfo' })

export type EventSourceEndpointInfo = z.infer<typeof EventSourceEndpointInfoSchema>

export const ScriptDescriptionDataSchema = z
  .strictObject({
    description: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    scriptType: z.string().nullable().exactOptional(),
    shortDescription: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ScriptDescriptionData' })

export type ScriptDescriptionData = z.infer<typeof ScriptDescriptionDataSchema>

export const ScriptLocalizationDetailSchema = z
  .strictObject({
    configMetadata: z.any().nullable().exactOptional(),
    data: ScriptDescriptionDataSchema.exactOptional(),
    language: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ScriptLocalizationDetail' })

export type ScriptLocalizationDetail = z.infer<typeof ScriptLocalizationDetailSchema>

export const InventoryScriptInfoSchema = z
  .strictObject({
    config: z.any().nullable().exactOptional(),
    data: ScriptDescriptionDataSchema.exactOptional(),
    eventPattern: z.any().nullable().exactOptional(),
    scriptId: z.string().nullable().exactOptional(),
    scriptLocalizationDetails: z.array(ScriptLocalizationDetailSchema).nullable().exactOptional(),
    scriptName: z.string().nullable().exactOptional(),
    visibility: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'InventoryScriptInfo' })

export type InventoryScriptInfo = z.infer<typeof InventoryScriptInfoSchema>

export const InvitedUserInfoSchema = z
  .strictObject({
    id: z.string().nullable().exactOptional(),
    isInvite: z.boolean().exactOptional(),
    mail: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    roleId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'InvitedUserInfo' })

export type InvitedUserInfo = z.infer<typeof InvitedUserInfoSchema>

export const OverviewAlertSchema = z
  .strictObject({
    alertDeliveryStatus: AlertDeliveryStatusInfoSchema.exactOptional(),
    annotations: z.array(AlertAnnotationInfoSchema).nullable().exactOptional(),
    categoryId: z.string().nullable().exactOptional(),
    eventId: z.string().nullable().exactOptional(),
    flags: z.int32().exactOptional(),
    historyDetailed: AlertHistoryInfoDetailedSchema.exactOptional(),
    id: z.string().nullable().exactOptional(),
    lastModified: z.iso.datetime({ offset: true }).exactOptional(),
    requiredAcknowledgements: z.int32().exactOptional(),
    status: AlertStatusCodesSchema.exactOptional(),
    subscriptionId: z.string().nullable().exactOptional(),
    teamId: z.string().nullable().exactOptional(),
    text: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'OverviewAlert' })

export type OverviewAlert = z.infer<typeof OverviewAlertSchema>

export const OverviewAlertPagedResultsPublicSchema = z
  .strictObject({
    continuationToken: PagedResultsPublicContinuationTokenSchema.exactOptional(),
    hasMore: z.boolean().meta({ readOnly: true }).exactOptional(),
    results: z.array(OverviewAlertSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'OverviewAlertPagedResultsPublic' })

export type OverviewAlertPagedResultsPublic = z.infer<typeof OverviewAlertPagedResultsPublicSchema>

export const OverviewEventSchema = z
  .strictObject({
    acknowledgedAlerts: z.array(z.string()).nullable().exactOptional(),
    alertId: z.string().nullable().exactOptional(),
    categoryId: z.string().nullable().exactOptional(),
    closedAlerts: z.array(z.string()).nullable().exactOptional(),
    creationTime: z.iso.datetime({ offset: true }).exactOptional(),
    eventSourceType: EventSourceTypesSchema.exactOptional(),
    eventStatus: EventStatusCodesSchema.exactOptional(),
    id: z.string().nullable().exactOptional(),
    lastModified: z.iso.datetime({ offset: true }).exactOptional(),
    severity: EventSeveritiesSchema.exactOptional(),
    teamId: z.string().nullable().exactOptional(),
    text: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'OverviewEvent' })

export type OverviewEvent = z.infer<typeof OverviewEventSchema>

export const OverviewEventPagedResultsPublicSchema = z
  .strictObject({
    continuationToken: PagedResultsPublicContinuationTokenSchema.exactOptional(),
    hasMore: z.boolean().meta({ readOnly: true }).exactOptional(),
    results: z.array(OverviewEventSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'OverviewEventPagedResultsPublic' })

export type OverviewEventPagedResultsPublic = z.infer<typeof OverviewEventPagedResultsPublicSchema>

export const PrepaidBalanceInfoSchema = z
  .strictObject({
    balance: z.int32().exactOptional(),
    latestTopUp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    pendingTransaction: z.boolean().exactOptional(),
  })
  .meta({ ref: 'PrepaidBalanceInfo' })

export type PrepaidBalanceInfo = z.infer<typeof PrepaidBalanceInfoSchema>

export const PrepaidSettingsInfoSchema = z
  .strictObject({
    topUpAmount: z.int32().exactOptional(),
    topUpEnabled: z.boolean().exactOptional(),
    topUpLimit: z.int32().exactOptional(),
  })
  .meta({ ref: 'PrepaidSettingsInfo' })

export type PrepaidSettingsInfo = z.infer<typeof PrepaidSettingsInfoSchema>

export const PrepaidTransactionInfoSchema = z
  .strictObject({
    autoTopUpId: z.string().nullable().exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    createdBy: z.string().nullable().exactOptional(),
    credits: z.int32().exactOptional(),
    currency: z.string().nullable().exactOptional(),
    modified: z.iso.datetime({ offset: true }).exactOptional(),
    packageCode: z.string().nullable().exactOptional(),
    status: z.string().nullable().exactOptional(),
    statusCode: z.int32().exactOptional(),
    subscriptionId: z.string().nullable().exactOptional(),
    transactionId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PrepaidTransactionInfo' })

export type PrepaidTransactionInfo = z.infer<typeof PrepaidTransactionInfoSchema>

export const RaiseAlertInfoSchema = z
  .strictObject({
    attachments: z.array(AlertAttachmentSchema).nullable().exactOptional(),
    category: z.string().nullable().exactOptional(),
    externalId: z.string().nullable().exactOptional(),
    flags: z.int32().exactOptional(),
    parameters: z.array(EventParameterInfoSchema).nullable().exactOptional(),
    severity: AlertSeveritiesSchema.exactOptional(),
    text: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'RaiseAlertInfo' })

export type RaiseAlertInfo = z.infer<typeof RaiseAlertInfoSchema>

export const ScheduleInfoSchema = z
  .strictObject({
    end: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.string().nullable().exactOptional(),
    options: z.int32().exactOptional(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    userId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ScheduleInfo' })

export type ScheduleInfo = z.infer<typeof ScheduleInfoSchema>

export const ScriptInstanceCustomUserDataSchema = z
  .strictObject({
    customScriptDescription: z.string().nullable().exactOptional(),
    customScriptName: z.string().nullable().exactOptional(),
    instanceId: z.string().nullable().exactOptional(),
    scriptId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ScriptInstanceCustomUserData' })

export type ScriptInstanceCustomUserData = z.infer<typeof ScriptInstanceCustomUserDataSchema>

export const ScriptInstanceInfoRuntimeStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(-1)])
  .meta({ ref: 'ScriptInstanceInfoRuntimeStatus' })

export type ScriptInstanceInfoRuntimeStatus = z.infer<typeof ScriptInstanceInfoRuntimeStatusSchema>

export const ScriptInstanceInfoRuntimeInformationModelSchema = z
  .strictObject({
    status: ScriptInstanceInfoRuntimeStatusSchema.exactOptional(),
    statusMessage: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ScriptInstanceInfoRuntimeInformationModel' })

export type ScriptInstanceInfoRuntimeInformationModel = z.infer<
  typeof ScriptInstanceInfoRuntimeInformationModelSchema
>

export const ScriptInstanceDetailsSchema = z
  .strictObject({
    config: z.any().nullable().exactOptional(),
    customScriptDescription: z.string().nullable().exactOptional(),
    customScriptName: z.string().nullable().exactOptional(),
    enabled: z.boolean().exactOptional(),
    eventPattern: z.any().nullable().exactOptional(),
    instanceId: z.string().nullable().exactOptional(),
    lastModified: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    runtimeInformation: ScriptInstanceInfoRuntimeInformationModelSchema.exactOptional(),
    scriptId: z.string().nullable().exactOptional(),
    scriptName: z.string().nullable().exactOptional(),
    subscriptionId: z.string().nullable().exactOptional(),
    teamId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ScriptInstanceDetails' })

export type ScriptInstanceDetails = z.infer<typeof ScriptInstanceDetailsSchema>

export const StringItemsWrapperSchema = z
  .strictObject({ items: z.array(z.string()).nullable().exactOptional() })
  .meta({ ref: 'StringItemsWrapper' })

export type StringItemsWrapper = z.infer<typeof StringItemsWrapperSchema>

export const SubscriptionFeatureSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    type: z.int32().exactOptional(),
    value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SubscriptionFeature' })

export type SubscriptionFeature = z.infer<typeof SubscriptionFeatureSchema>

export const SubscriptionInfoSchema = z
  .strictObject({
    branchId: z.string().nullable().exactOptional(),
    country: z.string().nullable().exactOptional(),
    currency: z.string().nullable().exactOptional(),
    externalAccountId: z.string().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    nextBilling: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    ownerId: z.string().nullable().exactOptional(),
    planCode: z.string().nullable().exactOptional(),
    planState: z.int32().exactOptional(),
    referralEnabled: z.boolean().exactOptional(),
    status: z.int32().exactOptional(),
  })
  .meta({ ref: 'SubscriptionInfo' })

export type SubscriptionInfo = z.infer<typeof SubscriptionInfoSchema>

export const SubscriptionProfileSchema = z
  .strictObject({ name: z.string().nullable().exactOptional() })
  .meta({ ref: 'SubscriptionProfile' })

export type SubscriptionProfile = z.infer<typeof SubscriptionProfileSchema>

export const TeamDutySummaryInfoSchema = z
  .strictObject({
    dutyAssistEnabled: z.boolean().exactOptional(),
    dutySummaries: z.array(DutySummaryInfoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'TeamDutySummaryInfo' })

export type TeamDutySummaryInfo = z.infer<typeof TeamDutySummaryInfoSchema>

export const TeamInfoSchema = z
  .strictObject({
    id: z.string().nullable().exactOptional(),
    memberIds: z.array(z.string()).nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    subscriptionId: z.string().nullable().exactOptional(),
    timezone: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TeamInfo' })

export type TeamInfo = z.infer<typeof TeamInfoSchema>

export const TeamProfileSchema = z
  .strictObject({ name: z.string().nullable().exactOptional() })
  .meta({ ref: 'TeamProfile' })

export type TeamProfile = z.infer<typeof TeamProfileSchema>

export const TeamSetupProgressSchema = z
  .strictObject({
    completedSteps: z.array(z.string()).nullable().exactOptional(),
    teamId: z.string().nullable().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'TeamSetupProgress' })

export type TeamSetupProgress = z.infer<typeof TeamSetupProgressSchema>

export const UpdatePasswordInfoSchema = z
  .strictObject({
    currentPassword: z.string().nullable().exactOptional(),
    newPassword: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdatePasswordInfo' })

export type UpdatePasswordInfo = z.infer<typeof UpdatePasswordInfoSchema>

export const UserDutyInfoSchema = z
  .strictObject({
    lastStatusChange: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    onDuty: z.boolean().exactOptional(),
    onManagerDuty: z.boolean().exactOptional(),
    overdue: z.boolean().exactOptional(),
  })
  .meta({ ref: 'UserDutyInfo' })

export type UserDutyInfo = z.infer<typeof UserDutyInfoSchema>

export const UserImageSchema = z
  .strictObject({
    content: z.string().nullable().exactOptional(),
    contentDisposition: z.string().nullable().exactOptional(),
    contentEncoding: z.string().nullable().exactOptional(),
    contentType: z.string().nullable().exactOptional(),
    lastModified: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UserImage' })

export type UserImage = z.infer<typeof UserImageSchema>

export const UserInfoSchema = z
  .strictObject({
    colorIndex: z.int32().exactOptional(),
    contactAddresses: z.array(ContactAddressInfoSchema).nullable().exactOptional(),
    dutyInfo: UserDutyInfoSchema.exactOptional(),
    id: z.string().nullable().exactOptional(),
    isDeactivated: z.boolean().exactOptional(),
    isInvite: z.boolean().exactOptional(),
    mail: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    roleId: z.string().nullable().exactOptional(),
    subscriptionId: z.string().nullable().exactOptional(),
    timeZone: z.string().nullable().exactOptional(),
    userImageLastModified: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'UserInfo' })

export type UserInfo = z.infer<typeof UserInfoSchema>

export const UserInvitationInfoSchema = z
  .strictObject({
    inviterId: z.string().nullable().exactOptional(),
    userMail: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UserInvitationInfo' })

export type UserInvitationInfo = z.infer<typeof UserInvitationInfoSchema>

export const UserInvitationResultSchema = z
  .strictObject({
    errorCode: z.int32().nullable().exactOptional(),
    errorMessage: z.string().nullable().exactOptional(),
    invitedUser: InvitedUserInfoSchema.exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'UserInvitationResult' })

export type UserInvitationResult = z.infer<typeof UserInvitationResultSchema>

export const UserInviteSchema = z
  .strictObject({
    email: z.string().nullable().exactOptional(),
    roleId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UserInvite' })

export type UserInvite = z.infer<typeof UserInviteSchema>

export const UserLicenseInfoSchema = z
  .strictObject({
    currentUsers: z.int32().exactOptional(),
    isFree: z.boolean().exactOptional(),
    isTrial: z.boolean().exactOptional(),
    licensedUsers: z.int32().exactOptional(),
    planCode: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UserLicenseInfo' })

export type UserLicenseInfo = z.infer<typeof UserLicenseInfoSchema>

export const UserMembershipSchema = z
  .strictObject({
    isValid: z.boolean().meta({ readOnly: true }).exactOptional(),
    roleId: z.string().nullable().exactOptional(),
    teamId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UserMembership' })

export type UserMembership = z.infer<typeof UserMembershipSchema>

export const UserProfileSchema = z
  .strictObject({ name: z.string().nullable().exactOptional() })
  .meta({ ref: 'UserProfile' })

export type UserProfile = z.infer<typeof UserProfileSchema>

export const UserSetupProgressSchema = z
  .strictObject({
    completedSteps: z.array(z.string()).nullable().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    userId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UserSetupProgress' })

export type UserSetupProgress = z.infer<typeof UserSetupProgressSchema>

export const UsersInvitationSchema = z
  .strictObject({
    inviterId: z.string().nullable().exactOptional(),
    invites: z.array(UserInviteSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'UsersInvitation' })

export type UsersInvitation = z.infer<typeof UsersInvitationSchema>

export const WebhookBaseInfoSchema = z
  .strictObject({
    externalAddress: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    teamId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'WebhookBaseInfo' })

export type WebhookBaseInfo = z.infer<typeof WebhookBaseInfoSchema>

export const WebhookInfoSchema = z
  .strictObject({
    enabled: z.boolean().exactOptional(),
    externalAddress: z.string().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    subscriptionId: z.string().nullable().exactOptional(),
    teamId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'WebhookInfo' })

export type WebhookInfo = z.infer<typeof WebhookInfoSchema>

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
