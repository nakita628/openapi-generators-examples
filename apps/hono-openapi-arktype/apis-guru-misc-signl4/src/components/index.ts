import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AlertAnnotationInfoSchema = type({
  'annotationType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string | null',
  'text?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AlertAnnotationInfo' })

export type AlertAnnotationInfo = typeof AlertAnnotationInfoSchema.infer

export const EncodingSchema = type('0 | 1').configure({ ref: 'Encoding' })

export type Encoding = typeof EncodingSchema.infer

export const AlertAttachmentSchema = type({
  'content?': 'string | null',
  'contentType?': 'string | null',
  'encoding?': EncodingSchema,
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AlertAttachment' })

export type AlertAttachment = typeof AlertAttachmentSchema.infer

export const AlertAttachmentInfoSchema = type({
  'contentType?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AlertAttachmentInfo' })

export type AlertAttachmentInfo = typeof AlertAttachmentInfoSchema.infer

export const AlertAuditReportFileInfoSchema = type({ '+': 'reject' }).configure({
  ref: 'AlertAuditReportFileInfo',
})

export type AlertAuditReportFileInfo = typeof AlertAuditReportFileInfoSchema.infer

export const AlertCountsSchema = type({
  'acked?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'closed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastModified?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'start?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'unhandled?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).configure({ ref: 'AlertCounts' })

export type AlertCounts = typeof AlertCountsSchema.infer

export const AlertDeliveryStatusCodesSchema = type(
  '0 | 1 | 2 | 4 | 6 | 8 | 22 | 24 | 26 | 30 | 31',
).configure({ ref: 'AlertDeliveryStatusCodes' })

export type AlertDeliveryStatusCodes = typeof AlertDeliveryStatusCodesSchema.infer

export const UserDeliveryStatusInfoCodesSchema = type(
  '0 | 1 | 2 | 4 | 6 | 8 | 24 | 26 | 30 | 31 | 32',
).configure({ ref: 'UserDeliveryStatusInfoCodes' })

export type UserDeliveryStatusInfoCodes = typeof UserDeliveryStatusInfoCodesSchema.infer

export const UserDeliveryStatusInfoSchema = type({
  'statusCode?': UserDeliveryStatusInfoCodesSchema,
  'userId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UserDeliveryStatusInfo' })

export type UserDeliveryStatusInfo = typeof UserDeliveryStatusInfoSchema.infer

export const AlertDeliveryStatusInfoSchema = type({
  'statusCode?': AlertDeliveryStatusCodesSchema,
  'users?': type(type(UserDeliveryStatusInfoSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'AlertDeliveryStatusInfo' })

export type AlertDeliveryStatusInfo = typeof AlertDeliveryStatusInfoSchema.infer

export const AlertFilterActionsSchema = type('0 | 1 | 2').configure({ ref: 'AlertFilterActions' })

export type AlertFilterActions = typeof AlertFilterActionsSchema.infer

export const AlertFilterModesSchema = type('0 | 1').configure({ ref: 'AlertFilterModes' })

export type AlertFilterModes = typeof AlertFilterModesSchema.infer

export const PagedResultsPublicContinuationTokenSchema = type({
  'nextPartitionKey?': 'string | null',
  'nextRowKey?': 'string | null',
  'nextTableName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PagedResultsPublicContinuationToken' })

export type PagedResultsPublicContinuationToken =
  typeof PagedResultsPublicContinuationTokenSchema.infer

export const AlertStatusCodesSchema = type('0 | 1 | 2 | 4 | 8 | 16 | 32').configure({
  ref: 'AlertStatusCodes',
})

export type AlertStatusCodes = typeof AlertStatusCodesSchema.infer

export const AlertFilterPublicSchema = type({
  'alertIds?': 'string[] | null',
  'alertsAfterId?': 'string | null',
  'categoryIds?': 'string[] | null',
  'continuationToken?': PagedResultsPublicContinuationTokenSchema,
  'maxCreationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'minCreationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'modifiedSince?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'showPersonalHiddenCategories?': 'boolean',
  'statusCodes?': AlertStatusCodesSchema,
  'teamId?': 'string | null',
  'textToSearch?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AlertFilterPublic' })

export type AlertFilterPublic = typeof AlertFilterPublicSchema.infer

export const AlertHistoryInfoUserEntryTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').configure({
  ref: 'AlertHistoryInfoUserEntryType',
})

export type AlertHistoryInfoUserEntryType = typeof AlertHistoryInfoUserEntryTypeSchema.infer

export const AlertHistoryInfoEntrySchema = type({
  'id?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'type?': AlertHistoryInfoUserEntryTypeSchema,
  'userId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AlertHistoryInfoEntry' })

export type AlertHistoryInfoEntry = typeof AlertHistoryInfoEntrySchema.infer

export const AlertHistoryInfoDetailedSchema = type({
  'acknowledged?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'acknowledgedgements?': 'string[] | null',
  'closed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'closedBy?': 'string | null',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'historyEntries?': type(type(AlertHistoryInfoEntrySchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'AlertHistoryInfoDetailed' })

export type AlertHistoryInfoDetailed = typeof AlertHistoryInfoDetailedSchema.infer

export const EventSourceTypesSchema = type('0 | 1 | 2 | 3 | 4 | 5').configure({
  ref: 'EventSourceTypes',
})

export type EventSourceTypes = typeof EventSourceTypesSchema.infer

export const EventParameterTypesSchema = type
  .enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 100)
  .configure({ ref: 'EventParameterTypes' })

export type EventParameterTypes = typeof EventParameterTypesSchema.infer

export const EventParameterInfoSchema = type({
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': EventParameterTypesSchema,
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'EventParameterInfo' })

export type EventParameterInfo = typeof EventParameterInfoSchema.infer

export const AlertSeveritiesSchema = type('0 | 1 | 2').configure({ ref: 'AlertSeverities' })

export type AlertSeverities = typeof AlertSeveritiesSchema.infer

export const AlertInfoSchema = type({
  'annotations?': type(type(AlertAnnotationInfoSchema).array()).or('null'),
  'attachments?': type(type(AlertAttachmentSchema).array()).or('null'),
  'category?': 'string | null',
  'categoryId?': 'string | null',
  'eventId?': 'string | null',
  'eventSourceId?': 'string | null',
  'eventSourceType?': EventSourceTypesSchema,
  'flags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'history?': AlertHistoryInfoDetailedSchema,
  'id?': 'string | null',
  'lastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'parameters?': type(type(EventParameterInfoSchema).array()).or('null'),
  'severity?': AlertSeveritiesSchema,
  'status?': AlertStatusCodesSchema,
  'subscriptionId?': 'string | null',
  'teamId?': 'string | null',
  'text?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AlertInfo' })

export type AlertInfo = typeof AlertInfoSchema.infer

export const AlertNotificationInfoChannelTypeSchema = type('0 | 1 | 2 | 4 | 8 | 16').configure({
  ref: 'AlertNotificationInfoChannelType',
})

export type AlertNotificationInfoChannelType = typeof AlertNotificationInfoChannelTypeSchema.infer

export const AlertNotificationInfoMessageStatusSchema = type(
  '0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10',
).configure({ ref: 'AlertNotificationInfoMessageStatus' })

export type AlertNotificationInfoMessageStatus =
  typeof AlertNotificationInfoMessageStatusSchema.infer

export const AlertNotificationInfoUserStatusSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6').configure({
  ref: 'AlertNotificationInfoUserStatus',
})

export type AlertNotificationInfoUserStatus = typeof AlertNotificationInfoUserStatusSchema.infer

export const AlertNotificationInfoSchema = type({
  'address?': 'string | null',
  'channelType?': AlertNotificationInfoChannelTypeSchema,
  'deviceName?': 'string | null',
  'lastUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'messageStatus?': AlertNotificationInfoMessageStatusSchema,
  'userId?': 'string | null',
  'userStatus?': AlertNotificationInfoUserStatusSchema,
  '+': 'reject',
}).configure({ ref: 'AlertNotificationInfo' })

export type AlertNotificationInfo = typeof AlertNotificationInfoSchema.infer

export const AlertReportSchema = type({
  'last24Hours?': AlertCountsSchema,
  'subscriptionId?': 'string | null',
  'teamCurrentDuty?': AlertCountsSchema,
  'teamId?': 'string | null',
  'teamLastDuty?': AlertCountsSchema,
  'userId?': 'string | null',
  'userLastDutyChange?': AlertCountsSchema,
  '+': 'reject',
}).configure({ ref: 'AlertReport' })

export type AlertReport = typeof AlertReportSchema.infer

export const AlertResponseModesSchema = type('2 | 4').configure({ ref: 'AlertResponseModes' })

export type AlertResponseModes = typeof AlertResponseModesSchema.infer

export const TeamCategoryOptOutModesSchema = type('0 | 1 | 2').configure({
  ref: 'TeamCategoryOptOutModes',
})

export type TeamCategoryOptOutModes = typeof TeamCategoryOptOutModesSchema.infer

export const PersistentNotificationModesSchema = type('0 | 1').configure({
  ref: 'PersistentNotificationModes',
})

export type PersistentNotificationModes = typeof PersistentNotificationModesSchema.infer

export const AlertSettingsSchema = type({
  'filterAction?': AlertFilterActionsSchema,
  'filterMode?': AlertFilterModesSchema,
  'optOutMode?': TeamCategoryOptOutModesSchema,
  'persistentNotificicationMode?': PersistentNotificationModesSchema,
  'responseMode?': AlertResponseModesSchema,
  'responseTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'AlertSettings' })

export type AlertSettings = typeof AlertSettingsSchema.infer

export const CategoryAugmentationTypeSchema = type('0 | 1 | 2 | 3').configure({
  ref: 'CategoryAugmentationType',
})

export type CategoryAugmentationType = typeof CategoryAugmentationTypeSchema.infer

export const CategoryAugmentationSchema = type({
  'enabled?': 'boolean',
  'name?': 'string | null',
  'type?': CategoryAugmentationTypeSchema,
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'CategoryAugmentation' })

export type CategoryAugmentation = typeof CategoryAugmentationSchema.infer

export const KeywordMatchingTypeSchema = type('0 | 1').configure({ ref: 'KeywordMatchingType' })

export type KeywordMatchingType = typeof KeywordMatchingTypeSchema.infer

export const CategoryInfoOptionsSchema = type('0 | 1 | 2 | 4 | 8').configure({
  ref: 'CategoryInfoOptions',
})

export type CategoryInfoOptions = typeof CategoryInfoOptionsSchema.infer

export const CategoryInfoSchema = type({
  'augmentations?': type(type(CategoryAugmentationSchema).array()).or('null'),
  'color?': 'string | null',
  'id?': 'string | null',
  'imageName?': 'string | null',
  'isDefault?': 'boolean',
  'keywordMatching?': KeywordMatchingTypeSchema,
  'keywords?': 'string[] | null',
  'lastMatch?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': 'string | null',
  'options?': CategoryInfoOptionsSchema,
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'CategoryInfo' })

export type CategoryInfo = typeof CategoryInfoSchema.infer

export const CategoryMetricsSchema = type({
  'categoryId?': 'string | null',
  'last24Hours?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastAlert?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'subscriberCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'CategoryMetrics' })

export type CategoryMetrics = typeof CategoryMetricsSchema.infer

export const CategorySubscriptionStatusSchema = type('0 | 1 | 2').configure({
  ref: 'CategorySubscriptionStatus',
})

export type CategorySubscriptionStatus = typeof CategorySubscriptionStatusSchema.infer

export const CategorySubscriptionInfoSchema = type({
  'status?': CategorySubscriptionStatusSchema,
  'userId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'CategorySubscriptionInfo' })

export type CategorySubscriptionInfo = typeof CategorySubscriptionInfoSchema.infer

export const StatusChangeScopeSchema = type('0 | 1 | 2').configure({ ref: 'StatusChangeScope' })

export type StatusChangeScope = typeof StatusChangeScopeSchema.infer

export const ChangeAlertStatusFilterInfoSchema = type({
  'categoryIds?': 'string[] | null',
  'maxDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'minDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'scope?': StatusChangeScopeSchema,
  'teamIds?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'ChangeAlertStatusFilterInfo' })

export type ChangeAlertStatusFilterInfo = typeof ChangeAlertStatusFilterInfoSchema.infer

export const ChangeAlertStatusInfoSchema = type({
  'description?': 'string | null',
  'userId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ChangeAlertStatusInfo' })

export type ChangeAlertStatusInfo = typeof ChangeAlertStatusInfoSchema.infer

export const ChangeAlertStatusMultipleInfoSchema = type({
  'alertIds?': 'string[] | null',
  'description?': 'string | null',
  'userId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ChangeAlertStatusMultipleInfo' })

export type ChangeAlertStatusMultipleInfo = typeof ChangeAlertStatusMultipleInfoSchema.infer

export const ChannelPriceInfoSchema = type({
  'smsPerMessage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'voicePerMinute?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ChannelPriceInfo' })

export type ChannelPriceInfo = typeof ChannelPriceInfoSchema.infer

export const ChannelTypesSchema = type('0 | 1 | 2 | 4 | 8 | 16').configure({ ref: 'ChannelTypes' })

export type ChannelTypes = typeof ChannelTypesSchema.infer

export const DeviceTypeSchema = type('0 | 1 | 2').configure({ ref: 'DeviceType' })

export type DeviceType = typeof DeviceTypeSchema.infer

export const DeviceSchema = type({
  'appVersion?': 'string | null',
  'deviceId?': 'string | null',
  'name?': 'string | null',
  'osVersion?': 'string | null',
  'ringtone?': 'string | null',
  'ringtoneDisabled?': 'boolean',
  'type?': DeviceTypeSchema,
  '+': 'reject',
}).configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const ContactAddressInfoSchema = type({
  'address?': 'string | null',
  'channel?': ChannelTypesSchema,
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'device?': DeviceSchema,
  'id?': 'string | null',
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'options?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'userId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ContactAddressInfo' })

export type ContactAddressInfo = typeof ContactAddressInfoSchema.infer

export const DeleteRangeInfoSchema = type({
  'from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'DeleteRangeInfo' })

export type DeleteRangeInfo = typeof DeleteRangeInfoSchema.infer

export const DutyAuditReportFileInfoSchema = type({ '+': 'reject' }).configure({
  ref: 'DutyAuditReportFileInfo',
})

export type DutyAuditReportFileInfo = typeof DutyAuditReportFileInfoSchema.infer

export const DutySummaryInfoSchema = type({
  'dutyEnd?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'dutyId?': 'string | null',
  'dutyStart?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'DutySummaryInfo' })

export type DutySummaryInfo = typeof DutySummaryInfoSchema.infer

export const ErrorResponseContentBaseSchema = type({
  'details?': 'string | null',
  'message?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ErrorResponseContentBase' })

export type ErrorResponseContentBase = typeof ErrorResponseContentBaseSchema.infer

export const ErrorResponseContentSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'details?': 'string | null',
  'errors?': type(type(ErrorResponseContentBaseSchema).array()).or('null'),
  'message?': 'string | null',
  'requestId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ErrorResponseContent' })

export type ErrorResponseContent = typeof ErrorResponseContentSchema.infer

export const EventStatusCodesSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 1000').configure({
  ref: 'EventStatusCodes',
})

export type EventStatusCodes = typeof EventStatusCodesSchema.infer

export const EventFilterSchema = type({
  'continuationToken?': PagedResultsPublicContinuationTokenSchema,
  'eventStatusCode?': EventStatusCodesSchema,
  'maxCreationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'minCreationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'modifiedSince?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'teamId?': 'string | null',
  'textToSearch?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'EventFilter' })

export type EventFilter = typeof EventFilterSchema.infer

export const EventSeveritiesSchema = type('0 | 1 | 2').configure({ ref: 'EventSeverities' })

export type EventSeverities = typeof EventSeveritiesSchema.infer

export const EventSourceEndpointTypesSchema = type('0 | 1 | 2 | 3').configure({
  ref: 'EventSourceEndpointTypes',
})

export type EventSourceEndpointTypes = typeof EventSourceEndpointTypesSchema.infer

export const EventSourceEndpointInfoSchema = type({
  'address?': 'string | null',
  'groupId?': 'string | null',
  'lastEventRaised?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'subscriptionId?': 'string | null',
  'teamId?': 'string | null',
  'type?': EventSourceEndpointTypesSchema,
  '+': 'reject',
}).configure({ ref: 'EventSourceEndpointInfo' })

export type EventSourceEndpointInfo = typeof EventSourceEndpointInfoSchema.infer

export const ScriptDescriptionDataSchema = type({
  'description?': 'string | null',
  'name?': 'string | null',
  'scriptType?': 'string | null',
  'shortDescription?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ScriptDescriptionData' })

export type ScriptDescriptionData = typeof ScriptDescriptionDataSchema.infer

export const ScriptLocalizationDetailSchema = type({
  'configMetadata?': 'unknown | null',
  'data?': ScriptDescriptionDataSchema,
  'language?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ScriptLocalizationDetail' })

export type ScriptLocalizationDetail = typeof ScriptLocalizationDetailSchema.infer

export const InventoryScriptInfoSchema = type({
  'config?': 'unknown | null',
  'data?': ScriptDescriptionDataSchema,
  'eventPattern?': 'unknown | null',
  'scriptId?': 'string | null',
  'scriptLocalizationDetails?': type(type(ScriptLocalizationDetailSchema).array()).or('null'),
  'scriptName?': 'string | null',
  'visibility?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'InventoryScriptInfo' })

export type InventoryScriptInfo = typeof InventoryScriptInfoSchema.infer

export const InvitedUserInfoSchema = type({
  'id?': 'string | null',
  'isInvite?': 'boolean',
  'mail?': 'string | null',
  'name?': 'string | null',
  'roleId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'InvitedUserInfo' })

export type InvitedUserInfo = typeof InvitedUserInfoSchema.infer

export const OverviewAlertSchema = type({
  'alertDeliveryStatus?': AlertDeliveryStatusInfoSchema,
  'annotations?': type(type(AlertAnnotationInfoSchema).array()).or('null'),
  'categoryId?': 'string | null',
  'eventId?': 'string | null',
  'flags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'historyDetailed?': AlertHistoryInfoDetailedSchema,
  'id?': 'string | null',
  'lastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'requiredAcknowledgements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': AlertStatusCodesSchema,
  'subscriptionId?': 'string | null',
  'teamId?': 'string | null',
  'text?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'OverviewAlert' })

export type OverviewAlert = typeof OverviewAlertSchema.infer

export const OverviewAlertPagedResultsPublicSchema = type({
  'continuationToken?': PagedResultsPublicContinuationTokenSchema,
  'hasMore?': 'boolean',
  'results?': type(type(OverviewAlertSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'OverviewAlertPagedResultsPublic' })

export type OverviewAlertPagedResultsPublic = typeof OverviewAlertPagedResultsPublicSchema.infer

export const OverviewEventSchema = type({
  'acknowledgedAlerts?': 'string[] | null',
  'alertId?': 'string | null',
  'categoryId?': 'string | null',
  'closedAlerts?': 'string[] | null',
  'creationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'eventSourceType?': EventSourceTypesSchema,
  'eventStatus?': EventStatusCodesSchema,
  'id?': 'string | null',
  'lastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'severity?': EventSeveritiesSchema,
  'teamId?': 'string | null',
  'text?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'OverviewEvent' })

export type OverviewEvent = typeof OverviewEventSchema.infer

export const OverviewEventPagedResultsPublicSchema = type({
  'continuationToken?': PagedResultsPublicContinuationTokenSchema,
  'hasMore?': 'boolean',
  'results?': type(type(OverviewEventSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'OverviewEventPagedResultsPublic' })

export type OverviewEventPagedResultsPublic = typeof OverviewEventPagedResultsPublicSchema.infer

export const PrepaidBalanceInfoSchema = type({
  'balance?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'latestTopUp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pendingTransaction?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'PrepaidBalanceInfo' })

export type PrepaidBalanceInfo = typeof PrepaidBalanceInfoSchema.infer

export const PrepaidSettingsInfoSchema = type({
  'topUpAmount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'topUpEnabled?': 'boolean',
  'topUpLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'PrepaidSettingsInfo' })

export type PrepaidSettingsInfo = typeof PrepaidSettingsInfoSchema.infer

export const PrepaidTransactionInfoSchema = type({
  'autoTopUpId?': 'string | null',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdBy?': 'string | null',
  'credits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'currency?': 'string | null',
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'packageCode?': 'string | null',
  'status?': 'string | null',
  'statusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'subscriptionId?': 'string | null',
  'transactionId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PrepaidTransactionInfo' })

export type PrepaidTransactionInfo = typeof PrepaidTransactionInfoSchema.infer

export const RaiseAlertInfoSchema = type({
  'attachments?': type(type(AlertAttachmentSchema).array()).or('null'),
  'category?': 'string | null',
  'externalId?': 'string | null',
  'flags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'parameters?': type(type(EventParameterInfoSchema).array()).or('null'),
  'severity?': AlertSeveritiesSchema,
  'text?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'RaiseAlertInfo' })

export type RaiseAlertInfo = typeof RaiseAlertInfoSchema.infer

export const ScheduleInfoSchema = type({
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string | null',
  'options?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ScheduleInfo' })

export type ScheduleInfo = typeof ScheduleInfoSchema.infer

export const ScriptInstanceCustomUserDataSchema = type({
  'customScriptDescription?': 'string | null',
  'customScriptName?': 'string | null',
  'instanceId?': 'string | null',
  'scriptId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ScriptInstanceCustomUserData' })

export type ScriptInstanceCustomUserData = typeof ScriptInstanceCustomUserDataSchema.infer

export const ScriptInstanceInfoRuntimeStatusSchema = type('0 | 1 | 2 | 3 | -1').configure({
  ref: 'ScriptInstanceInfoRuntimeStatus',
})

export type ScriptInstanceInfoRuntimeStatus = typeof ScriptInstanceInfoRuntimeStatusSchema.infer

export const ScriptInstanceInfoRuntimeInformationModelSchema = type({
  'status?': ScriptInstanceInfoRuntimeStatusSchema,
  'statusMessage?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ScriptInstanceInfoRuntimeInformationModel' })

export type ScriptInstanceInfoRuntimeInformationModel =
  typeof ScriptInstanceInfoRuntimeInformationModelSchema.infer

export const ScriptInstanceDetailsSchema = type({
  'config?': 'unknown | null',
  'customScriptDescription?': 'string | null',
  'customScriptName?': 'string | null',
  'enabled?': 'boolean',
  'eventPattern?': 'unknown | null',
  'instanceId?': 'string | null',
  'lastModified?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'runtimeInformation?': ScriptInstanceInfoRuntimeInformationModelSchema,
  'scriptId?': 'string | null',
  'scriptName?': 'string | null',
  'subscriptionId?': 'string | null',
  'teamId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ScriptInstanceDetails' })

export type ScriptInstanceDetails = typeof ScriptInstanceDetailsSchema.infer

export const StringItemsWrapperSchema = type({
  'items?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'StringItemsWrapper' })

export type StringItemsWrapper = typeof StringItemsWrapperSchema.infer

export const SubscriptionFeatureSchema = type({
  'name?': 'string | null',
  'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SubscriptionFeature' })

export type SubscriptionFeature = typeof SubscriptionFeatureSchema.infer

export const SubscriptionInfoSchema = type({
  'branchId?': 'string | null',
  'country?': 'string | null',
  'currency?': 'string | null',
  'externalAccountId?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  'nextBilling?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ownerId?': 'string | null',
  'planCode?': 'string | null',
  'planState?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'referralEnabled?': 'boolean',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SubscriptionInfo' })

export type SubscriptionInfo = typeof SubscriptionInfoSchema.infer

export const SubscriptionProfileSchema = type({
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SubscriptionProfile' })

export type SubscriptionProfile = typeof SubscriptionProfileSchema.infer

export const TeamDutySummaryInfoSchema = type({
  'dutyAssistEnabled?': 'boolean',
  'dutySummaries?': type(type(DutySummaryInfoSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'TeamDutySummaryInfo' })

export type TeamDutySummaryInfo = typeof TeamDutySummaryInfoSchema.infer

export const TeamInfoSchema = type({
  'id?': 'string | null',
  'memberIds?': 'string[] | null',
  'name?': 'string | null',
  'subscriptionId?': 'string | null',
  'timezone?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TeamInfo' })

export type TeamInfo = typeof TeamInfoSchema.infer

export const TeamProfileSchema = type({ 'name?': 'string | null', '+': 'reject' }).configure({
  ref: 'TeamProfile',
})

export type TeamProfile = typeof TeamProfileSchema.infer

export const TeamSetupProgressSchema = type({
  'completedSteps?': 'string[] | null',
  'teamId?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'TeamSetupProgress' })

export type TeamSetupProgress = typeof TeamSetupProgressSchema.infer

export const UpdatePasswordInfoSchema = type({
  'currentPassword?': 'string | null',
  'newPassword?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UpdatePasswordInfo' })

export type UpdatePasswordInfo = typeof UpdatePasswordInfoSchema.infer

export const UserDutyInfoSchema = type({
  'lastStatusChange?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'onDuty?': 'boolean',
  'onManagerDuty?': 'boolean',
  'overdue?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'UserDutyInfo' })

export type UserDutyInfo = typeof UserDutyInfoSchema.infer

export const UserImageSchema = type({
  'content?': 'string | null',
  'contentDisposition?': 'string | null',
  'contentEncoding?': 'string | null',
  'contentType?': 'string | null',
  'lastModified?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UserImage' })

export type UserImage = typeof UserImageSchema.infer

export const UserInfoSchema = type({
  'colorIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'contactAddresses?': type(type(ContactAddressInfoSchema).array()).or('null'),
  'dutyInfo?': UserDutyInfoSchema,
  'id?': 'string | null',
  'isDeactivated?': 'boolean',
  'isInvite?': 'boolean',
  'mail?': 'string | null',
  'name?': 'string | null',
  'roleId?': 'string | null',
  'subscriptionId?': 'string | null',
  'timeZone?': 'string | null',
  'userImageLastModified?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'UserInfo' })

export type UserInfo = typeof UserInfoSchema.infer

export const UserInvitationInfoSchema = type({
  'inviterId?': 'string | null',
  'userMail?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UserInvitationInfo' })

export type UserInvitationInfo = typeof UserInvitationInfoSchema.infer

export const UserInvitationResultSchema = type({
  'errorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'errorMessage?': 'string | null',
  'invitedUser?': InvitedUserInfoSchema,
  'success?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'UserInvitationResult' })

export type UserInvitationResult = typeof UserInvitationResultSchema.infer

export const UserInviteSchema = type({
  'email?': 'string | null',
  'roleId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UserInvite' })

export type UserInvite = typeof UserInviteSchema.infer

export const UserLicenseInfoSchema = type({
  'currentUsers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isFree?': 'boolean',
  'isTrial?': 'boolean',
  'licensedUsers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'planCode?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UserLicenseInfo' })

export type UserLicenseInfo = typeof UserLicenseInfoSchema.infer

export const UserMembershipSchema = type({
  'isValid?': 'boolean',
  'roleId?': 'string | null',
  'teamId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UserMembership' })

export type UserMembership = typeof UserMembershipSchema.infer

export const UserProfileSchema = type({ 'name?': 'string | null', '+': 'reject' }).configure({
  ref: 'UserProfile',
})

export type UserProfile = typeof UserProfileSchema.infer

export const UserSetupProgressSchema = type({
  'completedSteps?': 'string[] | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UserSetupProgress' })

export type UserSetupProgress = typeof UserSetupProgressSchema.infer

export const UsersInvitationSchema = type({
  'inviterId?': 'string | null',
  'invites?': type(type(UserInviteSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'UsersInvitation' })

export type UsersInvitation = typeof UsersInvitationSchema.infer

export const WebhookBaseInfoSchema = type({
  'externalAddress?': 'string | null',
  'name?': 'string | null',
  'teamId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'WebhookBaseInfo' })

export type WebhookBaseInfo = typeof WebhookBaseInfoSchema.infer

export const WebhookInfoSchema = type({
  'enabled?': 'boolean',
  'externalAddress?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  'subscriptionId?': 'string | null',
  'teamId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'WebhookInfo' })

export type WebhookInfo = typeof WebhookInfoSchema.infer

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
