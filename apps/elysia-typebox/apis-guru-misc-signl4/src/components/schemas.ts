import { t } from 'elysia'

export const AlertAnnotationInfoSchema = t.Object(
  {
    annotationType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    text: t.Optional(t.Union([t.String(), t.Null()])),
    timestamp: t.Optional(t.Date()),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EncodingSchema = t.UnionEnum([0, 1], { default: undefined })

export const AlertAttachmentSchema = t.Object(
  {
    content: t.Optional(t.Union([t.String(), t.Null()])),
    contentType: t.Optional(t.Union([t.String(), t.Null()])),
    encoding: t.Optional(EncodingSchema),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlertAttachmentInfoSchema = t.Object(
  {
    contentType: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlertAuditReportFileInfoSchema = t.Object({}, { additionalProperties: false })

export const AlertCountsSchema = t.Object(
  {
    acked: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    closed: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    end: t.Optional(t.Union([t.Date(), t.Null()])),
    lastModified: t.Optional(t.Union([t.Date(), t.Null()])),
    start: t.Optional(t.Union([t.Date(), t.Null()])),
    unhandled: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const AlertDeliveryStatusCodesSchema = t.UnionEnum([0, 1, 2, 4, 6, 8, 22, 24, 26, 30, 31], {
  default: undefined,
})

export const UserDeliveryStatusInfoCodesSchema = t.UnionEnum(
  [0, 1, 2, 4, 6, 8, 24, 26, 30, 31, 32],
  { default: undefined },
)

export const UserDeliveryStatusInfoSchema = t.Object(
  {
    statusCode: t.Optional(UserDeliveryStatusInfoCodesSchema),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlertDeliveryStatusInfoSchema = t.Object(
  {
    statusCode: t.Optional(AlertDeliveryStatusCodesSchema),
    users: t.Optional(t.Union([t.Array(UserDeliveryStatusInfoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlertFilterActionsSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const AlertFilterModesSchema = t.UnionEnum([0, 1], { default: undefined })

export const PagedResultsPublicContinuationTokenSchema = t.Object(
  {
    nextPartitionKey: t.Optional(t.Union([t.String(), t.Null()])),
    nextRowKey: t.Optional(t.Union([t.String(), t.Null()])),
    nextTableName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlertStatusCodesSchema = t.UnionEnum([0, 1, 2, 4, 8, 16, 32], { default: undefined })

export const AlertFilterPublicSchema = t.Object(
  {
    alertIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    alertsAfterId: t.Optional(t.Union([t.String(), t.Null()])),
    categoryIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    continuationToken: t.Optional(PagedResultsPublicContinuationTokenSchema),
    maxCreationDate: t.Optional(t.Union([t.Date(), t.Null()])),
    minCreationDate: t.Optional(t.Union([t.Date(), t.Null()])),
    modifiedSince: t.Optional(t.Union([t.Date(), t.Null()])),
    showPersonalHiddenCategories: t.Optional(t.Boolean()),
    statusCodes: t.Optional(AlertStatusCodesSchema),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
    textToSearch: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlertHistoryInfoUserEntryTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
  default: undefined,
})

export const AlertHistoryInfoEntrySchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    timestamp: t.Optional(t.Date()),
    type: t.Optional(AlertHistoryInfoUserEntryTypeSchema),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlertHistoryInfoDetailedSchema = t.Object(
  {
    acknowledged: t.Optional(t.Union([t.Date(), t.Null()])),
    acknowledgedgements: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    closed: t.Optional(t.Union([t.Date(), t.Null()])),
    closedBy: t.Optional(t.Union([t.String(), t.Null()])),
    created: t.Optional(t.Date()),
    historyEntries: t.Optional(t.Union([t.Array(AlertHistoryInfoEntrySchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const EventSourceTypesSchema = t.UnionEnum([0, 1, 2, 3, 4, 5], { default: undefined })

export const EventParameterTypesSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 100],
  { default: undefined },
)

export const EventParameterInfoSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(EventParameterTypesSchema),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlertSeveritiesSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const AlertInfoSchema = t.Object(
  {
    annotations: t.Optional(t.Union([t.Array(AlertAnnotationInfoSchema), t.Null()])),
    attachments: t.Optional(t.Union([t.Array(AlertAttachmentSchema), t.Null()])),
    category: t.Optional(t.Union([t.String(), t.Null()])),
    categoryId: t.Optional(t.Union([t.String(), t.Null()])),
    eventId: t.Optional(t.Union([t.String(), t.Null()])),
    eventSourceId: t.Optional(t.Union([t.String(), t.Null()])),
    eventSourceType: t.Optional(EventSourceTypesSchema),
    flags: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    history: t.Optional(AlertHistoryInfoDetailedSchema),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    lastModified: t.Optional(t.Date()),
    parameters: t.Optional(t.Union([t.Array(EventParameterInfoSchema), t.Null()])),
    severity: t.Optional(AlertSeveritiesSchema),
    status: t.Optional(AlertStatusCodesSchema),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
    text: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlertNotificationInfoChannelTypeSchema = t.UnionEnum([0, 1, 2, 4, 8, 16], {
  default: undefined,
})

export const AlertNotificationInfoMessageStatusSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  { default: undefined },
)

export const AlertNotificationInfoUserStatusSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6], {
  default: undefined,
})

export const AlertNotificationInfoSchema = t.Object(
  {
    address: t.Optional(t.Union([t.String(), t.Null()])),
    channelType: t.Optional(AlertNotificationInfoChannelTypeSchema),
    deviceName: t.Optional(t.Union([t.String(), t.Null()])),
    lastUpdate: t.Optional(t.Date()),
    messageStatus: t.Optional(AlertNotificationInfoMessageStatusSchema),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
    userStatus: t.Optional(AlertNotificationInfoUserStatusSchema),
  },
  { additionalProperties: false },
)

export const AlertReportSchema = t.Object(
  {
    last24Hours: t.Optional(AlertCountsSchema),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    teamCurrentDuty: t.Optional(AlertCountsSchema),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
    teamLastDuty: t.Optional(AlertCountsSchema),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
    userLastDutyChange: t.Optional(AlertCountsSchema),
  },
  { additionalProperties: false },
)

export const AlertResponseModesSchema = t.UnionEnum([2, 4], { default: undefined })

export const TeamCategoryOptOutModesSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const PersistentNotificationModesSchema = t.UnionEnum([0, 1], { default: undefined })

export const AlertSettingsSchema = t.Object(
  {
    filterAction: t.Optional(AlertFilterActionsSchema),
    filterMode: t.Optional(AlertFilterModesSchema),
    optOutMode: t.Optional(TeamCategoryOptOutModesSchema),
    persistentNotificicationMode: t.Optional(PersistentNotificationModesSchema),
    responseMode: t.Optional(AlertResponseModesSchema),
    responseTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const CategoryAugmentationTypeSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const CategoryAugmentationSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(CategoryAugmentationTypeSchema),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const KeywordMatchingTypeSchema = t.UnionEnum([0, 1], { default: undefined })

export const CategoryInfoOptionsSchema = t.UnionEnum([0, 1, 2, 4, 8], { default: undefined })

export const CategoryInfoSchema = t.Object(
  {
    augmentations: t.Optional(t.Union([t.Array(CategoryAugmentationSchema), t.Null()])),
    color: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    imageName: t.Optional(t.Union([t.String(), t.Null()])),
    isDefault: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    keywordMatching: t.Optional(KeywordMatchingTypeSchema),
    keywords: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    lastMatch: t.Optional(t.Union([t.Date(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    options: t.Optional(CategoryInfoOptionsSchema),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const CategoryMetricsSchema = t.Object(
  {
    categoryId: t.Optional(t.Union([t.String(), t.Null()])),
    last24Hours: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    lastAlert: t.Optional(t.Union([t.Date(), t.Null()])),
    subscriberCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const CategorySubscriptionStatusSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const CategorySubscriptionInfoSchema = t.Object(
  {
    status: t.Optional(CategorySubscriptionStatusSchema),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const StatusChangeScopeSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const ChangeAlertStatusFilterInfoSchema = t.Object(
  {
    categoryIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    maxDate: t.Optional(t.Union([t.Date(), t.Null()])),
    minDate: t.Optional(t.Union([t.Date(), t.Null()])),
    scope: t.Optional(StatusChangeScopeSchema),
    teamIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const ChangeAlertStatusInfoSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ChangeAlertStatusMultipleInfoSchema = t.Object(
  {
    alertIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ChannelPriceInfoSchema = t.Object(
  {
    smsPerMessage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    voicePerMinute: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ChannelTypesSchema = t.UnionEnum([0, 1, 2, 4, 8, 16], { default: undefined })

export const DeviceTypeSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const DeviceSchema = t.Object(
  {
    appVersion: t.Optional(t.Union([t.String(), t.Null()])),
    deviceId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    osVersion: t.Optional(t.Union([t.String(), t.Null()])),
    ringtone: t.Optional(t.Union([t.String(), t.Null()])),
    ringtoneDisabled: t.Optional(t.Boolean()),
    type: t.Optional(DeviceTypeSchema),
  },
  { additionalProperties: false },
)

export const ContactAddressInfoSchema = t.Object(
  {
    address: t.Optional(t.Union([t.String(), t.Null()])),
    channel: t.Optional(ChannelTypesSchema),
    created: t.Optional(t.Date()),
    device: t.Optional(DeviceSchema),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    lastUpdated: t.Optional(t.Date()),
    options: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DeleteRangeInfoSchema = t.Object(
  { from: t.Optional(t.Date()), to: t.Optional(t.Date()) },
  { additionalProperties: false },
)

export const DutyAuditReportFileInfoSchema = t.Object({}, { additionalProperties: false })

export const DutySummaryInfoSchema = t.Object(
  {
    dutyEnd: t.Optional(t.Union([t.Date(), t.Null()])),
    dutyId: t.Optional(t.Union([t.String(), t.Null()])),
    dutyStart: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ErrorResponseContentBaseSchema = t.Object(
  {
    details: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ErrorResponseContentSchema = t.Object(
  {
    code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    details: t.Optional(t.Union([t.String(), t.Null()])),
    errors: t.Optional(t.Union([t.Array(ErrorResponseContentBaseSchema), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    requestId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EventStatusCodesSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 1000], {
  default: undefined,
})

export const EventFilterSchema = t.Object(
  {
    continuationToken: t.Optional(PagedResultsPublicContinuationTokenSchema),
    eventStatusCode: t.Optional(EventStatusCodesSchema),
    maxCreationDate: t.Optional(t.Union([t.Date(), t.Null()])),
    minCreationDate: t.Optional(t.Union([t.Date(), t.Null()])),
    modifiedSince: t.Optional(t.Union([t.Date(), t.Null()])),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
    textToSearch: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EventSeveritiesSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const EventSourceEndpointTypesSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const EventSourceEndpointInfoSchema = t.Object(
  {
    address: t.Optional(t.Union([t.String(), t.Null()])),
    groupId: t.Optional(t.Union([t.String(), t.Null()])),
    lastEventRaised: t.Optional(t.Union([t.Date(), t.Null()])),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(EventSourceEndpointTypesSchema),
  },
  { additionalProperties: false },
)

export const ScriptDescriptionDataSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    scriptType: t.Optional(t.Union([t.String(), t.Null()])),
    shortDescription: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScriptLocalizationDetailSchema = t.Object(
  {
    configMetadata: t.Optional(t.Unknown()),
    data: t.Optional(ScriptDescriptionDataSchema),
    language: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const InventoryScriptInfoSchema = t.Object(
  {
    config: t.Optional(t.Unknown()),
    data: t.Optional(ScriptDescriptionDataSchema),
    eventPattern: t.Optional(t.Unknown()),
    scriptId: t.Optional(t.Union([t.String(), t.Null()])),
    scriptLocalizationDetails: t.Optional(
      t.Union([t.Array(ScriptLocalizationDetailSchema), t.Null()]),
    ),
    scriptName: t.Optional(t.Union([t.String(), t.Null()])),
    visibility: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const InvitedUserInfoSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    isInvite: t.Optional(t.Boolean()),
    mail: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    roleId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OverviewAlertSchema = t.Object(
  {
    alertDeliveryStatus: t.Optional(AlertDeliveryStatusInfoSchema),
    annotations: t.Optional(t.Union([t.Array(AlertAnnotationInfoSchema), t.Null()])),
    categoryId: t.Optional(t.Union([t.String(), t.Null()])),
    eventId: t.Optional(t.Union([t.String(), t.Null()])),
    flags: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    historyDetailed: t.Optional(AlertHistoryInfoDetailedSchema),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    lastModified: t.Optional(t.Date()),
    requiredAcknowledgements: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    status: t.Optional(AlertStatusCodesSchema),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
    text: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OverviewAlertPagedResultsPublicSchema = t.Object(
  {
    continuationToken: t.Optional(PagedResultsPublicContinuationTokenSchema),
    hasMore: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    results: t.Optional(t.Union([t.Array(OverviewAlertSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const OverviewEventSchema = t.Object(
  {
    acknowledgedAlerts: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    alertId: t.Optional(t.Union([t.String(), t.Null()])),
    categoryId: t.Optional(t.Union([t.String(), t.Null()])),
    closedAlerts: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    creationTime: t.Optional(t.Date()),
    eventSourceType: t.Optional(EventSourceTypesSchema),
    eventStatus: t.Optional(EventStatusCodesSchema),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    lastModified: t.Optional(t.Date()),
    severity: t.Optional(EventSeveritiesSchema),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
    text: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OverviewEventPagedResultsPublicSchema = t.Object(
  {
    continuationToken: t.Optional(PagedResultsPublicContinuationTokenSchema),
    hasMore: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    results: t.Optional(t.Union([t.Array(OverviewEventSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const PrepaidBalanceInfoSchema = t.Object(
  {
    balance: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    latestTopUp: t.Optional(t.Union([t.Date(), t.Null()])),
    pendingTransaction: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const PrepaidSettingsInfoSchema = t.Object(
  {
    topUpAmount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    topUpEnabled: t.Optional(t.Boolean()),
    topUpLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PrepaidTransactionInfoSchema = t.Object(
  {
    autoTopUpId: t.Optional(t.Union([t.String(), t.Null()])),
    created: t.Optional(t.Date()),
    createdBy: t.Optional(t.Union([t.String(), t.Null()])),
    credits: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    currency: t.Optional(t.Union([t.String(), t.Null()])),
    modified: t.Optional(t.Date()),
    packageCode: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
    statusCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    transactionId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RaiseAlertInfoSchema = t.Object(
  {
    attachments: t.Optional(t.Union([t.Array(AlertAttachmentSchema), t.Null()])),
    category: t.Optional(t.Union([t.String(), t.Null()])),
    externalId: t.Optional(t.Union([t.String(), t.Null()])),
    flags: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    parameters: t.Optional(t.Union([t.Array(EventParameterInfoSchema), t.Null()])),
    severity: t.Optional(AlertSeveritiesSchema),
    text: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScheduleInfoSchema = t.Object(
  {
    end: t.Optional(t.Date()),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    options: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    start: t.Optional(t.Date()),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScriptInstanceCustomUserDataSchema = t.Object(
  {
    customScriptDescription: t.Optional(t.Union([t.String(), t.Null()])),
    customScriptName: t.Optional(t.Union([t.String(), t.Null()])),
    instanceId: t.Optional(t.Union([t.String(), t.Null()])),
    scriptId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScriptInstanceInfoRuntimeStatusSchema = t.UnionEnum([0, 1, 2, 3, -1], {
  default: undefined,
})

export const ScriptInstanceInfoRuntimeInformationModelSchema = t.Object(
  {
    status: t.Optional(ScriptInstanceInfoRuntimeStatusSchema),
    statusMessage: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScriptInstanceDetailsSchema = t.Object(
  {
    config: t.Optional(t.Unknown()),
    customScriptDescription: t.Optional(t.Union([t.String(), t.Null()])),
    customScriptName: t.Optional(t.Union([t.String(), t.Null()])),
    enabled: t.Optional(t.Boolean()),
    eventPattern: t.Optional(t.Unknown()),
    instanceId: t.Optional(t.Union([t.String(), t.Null()])),
    lastModified: t.Optional(t.Union([t.Date(), t.Null()])),
    runtimeInformation: t.Optional(ScriptInstanceInfoRuntimeInformationModelSchema),
    scriptId: t.Optional(t.Union([t.String(), t.Null()])),
    scriptName: t.Optional(t.Union([t.String(), t.Null()])),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const StringItemsWrapperSchema = t.Object(
  { items: t.Optional(t.Union([t.Array(t.String()), t.Null()])) },
  { additionalProperties: false },
)

export const SubscriptionFeatureSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubscriptionInfoSchema = t.Object(
  {
    branchId: t.Optional(t.Union([t.String(), t.Null()])),
    country: t.Optional(t.Union([t.String(), t.Null()])),
    currency: t.Optional(t.Union([t.String(), t.Null()])),
    externalAccountId: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    nextBilling: t.Optional(t.Union([t.Date(), t.Null()])),
    ownerId: t.Optional(t.Union([t.String(), t.Null()])),
    planCode: t.Optional(t.Union([t.String(), t.Null()])),
    planState: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    referralEnabled: t.Optional(t.Boolean()),
    status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const SubscriptionProfileSchema = t.Object(
  { name: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const TeamDutySummaryInfoSchema = t.Object(
  {
    dutyAssistEnabled: t.Optional(t.Boolean()),
    dutySummaries: t.Optional(t.Union([t.Array(DutySummaryInfoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const TeamInfoSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    memberIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    timezone: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TeamProfileSchema = t.Object(
  { name: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const TeamSetupProgressSchema = t.Object(
  {
    completedSteps: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
    timestamp: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const UpdatePasswordInfoSchema = t.Object(
  {
    currentPassword: t.Optional(t.Union([t.String(), t.Null()])),
    newPassword: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserDutyInfoSchema = t.Object(
  {
    lastStatusChange: t.Optional(t.Union([t.Date(), t.Null()])),
    onDuty: t.Optional(t.Boolean()),
    onManagerDuty: t.Optional(t.Boolean()),
    overdue: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const UserImageSchema = t.Object(
  {
    content: t.Optional(t.Union([t.String({ format: 'byte' }), t.Null()])),
    contentDisposition: t.Optional(t.Union([t.String(), t.Null()])),
    contentEncoding: t.Optional(t.Union([t.String(), t.Null()])),
    contentType: t.Optional(t.Union([t.String(), t.Null()])),
    lastModified: t.Optional(t.Union([t.Date(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserInfoSchema = t.Object(
  {
    colorIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    contactAddresses: t.Optional(t.Union([t.Array(ContactAddressInfoSchema), t.Null()])),
    dutyInfo: t.Optional(UserDutyInfoSchema),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    isDeactivated: t.Optional(t.Boolean()),
    isInvite: t.Optional(t.Boolean()),
    mail: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    roleId: t.Optional(t.Union([t.String(), t.Null()])),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    timeZone: t.Optional(t.Union([t.String(), t.Null()])),
    userImageLastModified: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserInvitationInfoSchema = t.Object(
  {
    inviterId: t.Optional(t.Union([t.String(), t.Null()])),
    userMail: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserInvitationResultSchema = t.Object(
  {
    errorCode: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
    invitedUser: t.Optional(InvitedUserInfoSchema),
    success: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const UserInviteSchema = t.Object(
  {
    email: t.Optional(t.Union([t.String(), t.Null()])),
    roleId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserLicenseInfoSchema = t.Object(
  {
    currentUsers: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isFree: t.Optional(t.Boolean()),
    isTrial: t.Optional(t.Boolean()),
    licensedUsers: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    planCode: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserMembershipSchema = t.Object(
  {
    isValid: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    roleId: t.Optional(t.Union([t.String(), t.Null()])),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserProfileSchema = t.Object(
  { name: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const UserSetupProgressSchema = t.Object(
  {
    completedSteps: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    timestamp: t.Optional(t.Date()),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UsersInvitationSchema = t.Object(
  {
    inviterId: t.Optional(t.Union([t.String(), t.Null()])),
    invites: t.Optional(t.Union([t.Array(UserInviteSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const WebhookBaseInfoSchema = t.Object(
  {
    externalAddress: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const WebhookInfoSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean()),
    externalAddress: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    teamId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)
