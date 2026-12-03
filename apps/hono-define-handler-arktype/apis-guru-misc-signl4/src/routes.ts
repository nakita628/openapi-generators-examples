import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AlertAnnotationInfoSchema = type({
  'annotationType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string | null',
  'text?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'string | null',
  '+': 'reject',
})

export type AlertAnnotationInfo = typeof AlertAnnotationInfoSchema.infer

export const EncodingSchema = type('0 | 1')

export type Encoding = typeof EncodingSchema.infer

export const AlertAttachmentSchema = type({
  'content?': 'string | null',
  'contentType?': 'string | null',
  'encoding?': EncodingSchema,
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type AlertAttachment = typeof AlertAttachmentSchema.infer

export const AlertAttachmentInfoSchema = type({
  'contentType?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type AlertAttachmentInfo = typeof AlertAttachmentInfoSchema.infer

export const AlertAuditReportFileInfoSchema = type({ '+': 'reject' })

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
})

export type AlertCounts = typeof AlertCountsSchema.infer

export const AlertDeliveryStatusCodesSchema = type('0 | 1 | 2 | 4 | 6 | 8 | 22 | 24 | 26 | 30 | 31')

export type AlertDeliveryStatusCodes = typeof AlertDeliveryStatusCodesSchema.infer

export const UserDeliveryStatusInfoCodesSchema = type(
  '0 | 1 | 2 | 4 | 6 | 8 | 24 | 26 | 30 | 31 | 32',
)

export type UserDeliveryStatusInfoCodes = typeof UserDeliveryStatusInfoCodesSchema.infer

export const UserDeliveryStatusInfoSchema = type({
  'statusCode?': UserDeliveryStatusInfoCodesSchema,
  'userId?': 'string | null',
  '+': 'reject',
})

export type UserDeliveryStatusInfo = typeof UserDeliveryStatusInfoSchema.infer

export const AlertDeliveryStatusInfoSchema = type({
  'statusCode?': AlertDeliveryStatusCodesSchema,
  'users?': type(type(UserDeliveryStatusInfoSchema).array()).or('null'),
  '+': 'reject',
})

export type AlertDeliveryStatusInfo = typeof AlertDeliveryStatusInfoSchema.infer

export const AlertFilterActionsSchema = type('0 | 1 | 2')

export type AlertFilterActions = typeof AlertFilterActionsSchema.infer

export const AlertFilterModesSchema = type('0 | 1')

export type AlertFilterModes = typeof AlertFilterModesSchema.infer

export const PagedResultsPublicContinuationTokenSchema = type({
  'nextPartitionKey?': 'string | null',
  'nextRowKey?': 'string | null',
  'nextTableName?': 'string | null',
  '+': 'reject',
})

export type PagedResultsPublicContinuationToken =
  typeof PagedResultsPublicContinuationTokenSchema.infer

export const AlertStatusCodesSchema = type('0 | 1 | 2 | 4 | 8 | 16 | 32')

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
})

export type AlertFilterPublic = typeof AlertFilterPublicSchema.infer

export const AlertHistoryInfoUserEntryTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7')

export type AlertHistoryInfoUserEntryType = typeof AlertHistoryInfoUserEntryTypeSchema.infer

export const AlertHistoryInfoEntrySchema = type({
  'id?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'type?': AlertHistoryInfoUserEntryTypeSchema,
  'userId?': 'string | null',
  '+': 'reject',
})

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
})

export type AlertHistoryInfoDetailed = typeof AlertHistoryInfoDetailedSchema.infer

export const EventSourceTypesSchema = type('0 | 1 | 2 | 3 | 4 | 5')

export type EventSourceTypes = typeof EventSourceTypesSchema.infer

export const EventParameterTypesSchema = type.enumerated(
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  100,
)

export type EventParameterTypes = typeof EventParameterTypesSchema.infer

export const EventParameterInfoSchema = type({
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': EventParameterTypesSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type EventParameterInfo = typeof EventParameterInfoSchema.infer

export const AlertSeveritiesSchema = type('0 | 1 | 2')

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
})

export type AlertInfo = typeof AlertInfoSchema.infer

export const AlertNotificationInfoChannelTypeSchema = type('0 | 1 | 2 | 4 | 8 | 16')

export type AlertNotificationInfoChannelType = typeof AlertNotificationInfoChannelTypeSchema.infer

export const AlertNotificationInfoMessageStatusSchema = type(
  '0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10',
)

export type AlertNotificationInfoMessageStatus =
  typeof AlertNotificationInfoMessageStatusSchema.infer

export const AlertNotificationInfoUserStatusSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6')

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
})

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
})

export type AlertReport = typeof AlertReportSchema.infer

export const AlertResponseModesSchema = type('2 | 4')

export type AlertResponseModes = typeof AlertResponseModesSchema.infer

export const TeamCategoryOptOutModesSchema = type('0 | 1 | 2')

export type TeamCategoryOptOutModes = typeof TeamCategoryOptOutModesSchema.infer

export const PersistentNotificationModesSchema = type('0 | 1')

export type PersistentNotificationModes = typeof PersistentNotificationModesSchema.infer

export const AlertSettingsSchema = type({
  'filterAction?': AlertFilterActionsSchema,
  'filterMode?': AlertFilterModesSchema,
  'optOutMode?': TeamCategoryOptOutModesSchema,
  'persistentNotificicationMode?': PersistentNotificationModesSchema,
  'responseMode?': AlertResponseModesSchema,
  'responseTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AlertSettings = typeof AlertSettingsSchema.infer

export const CategoryAugmentationTypeSchema = type('0 | 1 | 2 | 3')

export type CategoryAugmentationType = typeof CategoryAugmentationTypeSchema.infer

export const CategoryAugmentationSchema = type({
  'enabled?': 'boolean',
  'name?': 'string | null',
  'type?': CategoryAugmentationTypeSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type CategoryAugmentation = typeof CategoryAugmentationSchema.infer

export const KeywordMatchingTypeSchema = type('0 | 1')

export type KeywordMatchingType = typeof KeywordMatchingTypeSchema.infer

export const CategoryInfoOptionsSchema = type('0 | 1 | 2 | 4 | 8')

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
})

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
})

export type CategoryMetrics = typeof CategoryMetricsSchema.infer

export const CategorySubscriptionStatusSchema = type('0 | 1 | 2')

export type CategorySubscriptionStatus = typeof CategorySubscriptionStatusSchema.infer

export const CategorySubscriptionInfoSchema = type({
  'status?': CategorySubscriptionStatusSchema,
  'userId?': 'string | null',
  '+': 'reject',
})

export type CategorySubscriptionInfo = typeof CategorySubscriptionInfoSchema.infer

export const StatusChangeScopeSchema = type('0 | 1 | 2')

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
})

export type ChangeAlertStatusFilterInfo = typeof ChangeAlertStatusFilterInfoSchema.infer

export const ChangeAlertStatusInfoSchema = type({
  'description?': 'string | null',
  'userId?': 'string | null',
  '+': 'reject',
})

export type ChangeAlertStatusInfo = typeof ChangeAlertStatusInfoSchema.infer

export const ChangeAlertStatusMultipleInfoSchema = type({
  'alertIds?': 'string[] | null',
  'description?': 'string | null',
  'userId?': 'string | null',
  '+': 'reject',
})

export type ChangeAlertStatusMultipleInfo = typeof ChangeAlertStatusMultipleInfoSchema.infer

export const ChannelPriceInfoSchema = type({
  'smsPerMessage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'voicePerMinute?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ChannelPriceInfo = typeof ChannelPriceInfoSchema.infer

export const ChannelTypesSchema = type('0 | 1 | 2 | 4 | 8 | 16')

export type ChannelTypes = typeof ChannelTypesSchema.infer

export const DeviceTypeSchema = type('0 | 1 | 2')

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
})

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
})

export type ContactAddressInfo = typeof ContactAddressInfoSchema.infer

export const DeleteRangeInfoSchema = type({
  'from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type DeleteRangeInfo = typeof DeleteRangeInfoSchema.infer

export const DutyAuditReportFileInfoSchema = type({ '+': 'reject' })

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
})

export type DutySummaryInfo = typeof DutySummaryInfoSchema.infer

export const ErrorResponseContentBaseSchema = type({
  'details?': 'string | null',
  'message?': 'string | null',
  '+': 'reject',
})

export type ErrorResponseContentBase = typeof ErrorResponseContentBaseSchema.infer

export const ErrorResponseContentSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'details?': 'string | null',
  'errors?': type(type(ErrorResponseContentBaseSchema).array()).or('null'),
  'message?': 'string | null',
  'requestId?': 'string | null',
  '+': 'reject',
})

export type ErrorResponseContent = typeof ErrorResponseContentSchema.infer

export const EventStatusCodesSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 1000')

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
})

export type EventFilter = typeof EventFilterSchema.infer

export const EventSeveritiesSchema = type('0 | 1 | 2')

export type EventSeverities = typeof EventSeveritiesSchema.infer

export const EventSourceEndpointTypesSchema = type('0 | 1 | 2 | 3')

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
})

export type EventSourceEndpointInfo = typeof EventSourceEndpointInfoSchema.infer

export const ScriptDescriptionDataSchema = type({
  'description?': 'string | null',
  'name?': 'string | null',
  'scriptType?': 'string | null',
  'shortDescription?': 'string | null',
  '+': 'reject',
})

export type ScriptDescriptionData = typeof ScriptDescriptionDataSchema.infer

export const ScriptLocalizationDetailSchema = type({
  'configMetadata?': 'unknown | null',
  'data?': ScriptDescriptionDataSchema,
  'language?': 'string | null',
  '+': 'reject',
})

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
})

export type InventoryScriptInfo = typeof InventoryScriptInfoSchema.infer

export const InvitedUserInfoSchema = type({
  'id?': 'string | null',
  'isInvite?': 'boolean',
  'mail?': 'string | null',
  'name?': 'string | null',
  'roleId?': 'string | null',
  '+': 'reject',
})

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
})

export type OverviewAlert = typeof OverviewAlertSchema.infer

export const OverviewAlertPagedResultsPublicSchema = type({
  'continuationToken?': PagedResultsPublicContinuationTokenSchema,
  'hasMore?': 'boolean',
  'results?': type(type(OverviewAlertSchema).array()).or('null'),
  '+': 'reject',
})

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
})

export type OverviewEvent = typeof OverviewEventSchema.infer

export const OverviewEventPagedResultsPublicSchema = type({
  'continuationToken?': PagedResultsPublicContinuationTokenSchema,
  'hasMore?': 'boolean',
  'results?': type(type(OverviewEventSchema).array()).or('null'),
  '+': 'reject',
})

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
})

export type PrepaidBalanceInfo = typeof PrepaidBalanceInfoSchema.infer

export const PrepaidSettingsInfoSchema = type({
  'topUpAmount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'topUpEnabled?': 'boolean',
  'topUpLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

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
})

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
})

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
})

export type ScheduleInfo = typeof ScheduleInfoSchema.infer

export const ScriptInstanceCustomUserDataSchema = type({
  'customScriptDescription?': 'string | null',
  'customScriptName?': 'string | null',
  'instanceId?': 'string | null',
  'scriptId?': 'string | null',
  '+': 'reject',
})

export type ScriptInstanceCustomUserData = typeof ScriptInstanceCustomUserDataSchema.infer

export const ScriptInstanceInfoRuntimeStatusSchema = type('0 | 1 | 2 | 3 | -1')

export type ScriptInstanceInfoRuntimeStatus = typeof ScriptInstanceInfoRuntimeStatusSchema.infer

export const ScriptInstanceInfoRuntimeInformationModelSchema = type({
  'status?': ScriptInstanceInfoRuntimeStatusSchema,
  'statusMessage?': 'string | null',
  '+': 'reject',
})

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
})

export type ScriptInstanceDetails = typeof ScriptInstanceDetailsSchema.infer

export const StringItemsWrapperSchema = type({ 'items?': 'string[] | null', '+': 'reject' })

export type StringItemsWrapper = typeof StringItemsWrapperSchema.infer

export const SubscriptionFeatureSchema = type({
  'name?': 'string | null',
  'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'string | null',
  '+': 'reject',
})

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
})

export type SubscriptionInfo = typeof SubscriptionInfoSchema.infer

export const SubscriptionProfileSchema = type({ 'name?': 'string | null', '+': 'reject' })

export type SubscriptionProfile = typeof SubscriptionProfileSchema.infer

export const TeamDutySummaryInfoSchema = type({
  'dutyAssistEnabled?': 'boolean',
  'dutySummaries?': type(type(DutySummaryInfoSchema).array()).or('null'),
  '+': 'reject',
})

export type TeamDutySummaryInfo = typeof TeamDutySummaryInfoSchema.infer

export const TeamInfoSchema = type({
  'id?': 'string | null',
  'memberIds?': 'string[] | null',
  'name?': 'string | null',
  'subscriptionId?': 'string | null',
  'timezone?': 'string | null',
  '+': 'reject',
})

export type TeamInfo = typeof TeamInfoSchema.infer

export const TeamProfileSchema = type({ 'name?': 'string | null', '+': 'reject' })

export type TeamProfile = typeof TeamProfileSchema.infer

export const TeamSetupProgressSchema = type({
  'completedSteps?': 'string[] | null',
  'teamId?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type TeamSetupProgress = typeof TeamSetupProgressSchema.infer

export const UpdatePasswordInfoSchema = type({
  'currentPassword?': 'string | null',
  'newPassword?': 'string | null',
  '+': 'reject',
})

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
})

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
})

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
})

export type UserInfo = typeof UserInfoSchema.infer

export const UserInvitationInfoSchema = type({
  'inviterId?': 'string | null',
  'userMail?': 'string | null',
  '+': 'reject',
})

export type UserInvitationInfo = typeof UserInvitationInfoSchema.infer

export const UserInvitationResultSchema = type({
  'errorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'errorMessage?': 'string | null',
  'invitedUser?': InvitedUserInfoSchema,
  'success?': 'boolean',
  '+': 'reject',
})

export type UserInvitationResult = typeof UserInvitationResultSchema.infer

export const UserInviteSchema = type({
  'email?': 'string | null',
  'roleId?': 'string | null',
  '+': 'reject',
})

export type UserInvite = typeof UserInviteSchema.infer

export const UserLicenseInfoSchema = type({
  'currentUsers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isFree?': 'boolean',
  'isTrial?': 'boolean',
  'licensedUsers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'planCode?': 'string | null',
  '+': 'reject',
})

export type UserLicenseInfo = typeof UserLicenseInfoSchema.infer

export const UserMembershipSchema = type({
  'isValid?': 'boolean',
  'roleId?': 'string | null',
  'teamId?': 'string | null',
  '+': 'reject',
})

export type UserMembership = typeof UserMembershipSchema.infer

export const UserProfileSchema = type({ 'name?': 'string | null', '+': 'reject' })

export type UserProfile = typeof UserProfileSchema.infer

export const UserSetupProgressSchema = type({
  'completedSteps?': 'string[] | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'string | null',
  '+': 'reject',
})

export type UserSetupProgress = typeof UserSetupProgressSchema.infer

export const UsersInvitationSchema = type({
  'inviterId?': 'string | null',
  'invites?': type(type(UserInviteSchema).array()).or('null'),
  '+': 'reject',
})

export type UsersInvitation = typeof UsersInvitationSchema.infer

export const WebhookBaseInfoSchema = type({
  'externalAddress?': 'string | null',
  'name?': 'string | null',
  'teamId?': 'string | null',
  '+': 'reject',
})

export type WebhookBaseInfo = typeof WebhookBaseInfoSchema.infer

export const WebhookInfoSchema = type({
  'enabled?': 'boolean',
  'externalAddress?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  'subscriptionId?': 'string | null',
  'teamId?': 'string | null',
  '+': 'reject',
})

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

export const postAlertsHandler = defineHandler({
  json: { '~standard': RaiseAlertInfoSchema['~standard'] },
  response: { '~standard': AlertInfoSchema['~standard'] },
})

export const postAlertsAcknowledgeAllHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  json: { '~standard': ChangeAlertStatusFilterInfoSchema['~standard'] },
})

export const postAlertsAcknowledgeMultipleHandler = defineHandler({
  json: { '~standard': ChangeAlertStatusMultipleInfoSchema['~standard'] },
})

export const postAlertsCloseAllHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  json: { '~standard': ChangeAlertStatusFilterInfoSchema['~standard'] },
})

export const postAlertsCloseMultipleHandler = defineHandler({
  json: { '~standard': ChangeAlertStatusMultipleInfoSchema['~standard'] },
})

export const postAlertsPagedHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userId?': 'string',
    })['~standard'],
  },
  json: { '~standard': AlertFilterPublicSchema['~standard'] },
  response: { '~standard': OverviewAlertPagedResultsPublicSchema['~standard'] },
})

export const getAlertsReportHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  response: { '~standard': AlertReportSchema['~standard'] },
})

export const postAlertsUndoAcknowledgeMultipleHandler = defineHandler({
  json: { '~standard': ChangeAlertStatusMultipleInfoSchema['~standard'] },
})

export const postAlertsUndoCloseMultipleHandler = defineHandler({
  json: { '~standard': ChangeAlertStatusMultipleInfoSchema['~standard'] },
})

export const getAlertsAlertIdHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
  response: { '~standard': AlertInfoSchema['~standard'] },
})

export const postAlertsAlertIdAcknowledgeHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
  json: { '~standard': ChangeAlertStatusInfoSchema['~standard'] },
  response: { '~standard': AlertInfoSchema['~standard'] },
})

export const postAlertsAlertIdAnnotateHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
  json: { '~standard': AlertAnnotationInfoSchema['~standard'] },
  response: { '~standard': AlertAnnotationInfoSchema['~standard'] },
})

export const getAlertsAlertIdAnnotationsHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
  response: { '~standard': type(AlertAnnotationInfoSchema).array()['~standard'] },
})

export const getAlertsAlertIdAttachmentsHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
  response: { '~standard': type(AlertAttachmentInfoSchema).array()['~standard'] },
})

export const getAlertsAlertIdAttachmentsAttachmentIdHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string', attachmentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'scale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const postAlertsAlertIdCloseHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
  json: { '~standard': ChangeAlertStatusInfoSchema['~standard'] },
  response: { '~standard': AlertInfoSchema['~standard'] },
})

export const getAlertsAlertIdNotificationsHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
  response: { '~standard': type(AlertNotificationInfoSchema).array()['~standard'] },
})

export const getAlertsAlertIdOverviewHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
  response: { '~standard': OverviewAlertSchema['~standard'] },
})

export const postAlertsAlertIdUndoAcknowledgeHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
  json: { '~standard': ChangeAlertStatusInfoSchema['~standard'] },
  response: { '~standard': OverviewAlertSchema['~standard'] },
})

export const postAlertsAlertIdUndoCloseHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
  json: { '~standard': ChangeAlertStatusInfoSchema['~standard'] },
  response: { '~standard': OverviewAlertSchema['~standard'] },
})

export const getCategoriesImagesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getCategoriesTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': type(CategoryInfoSchema).array()['~standard'] },
})

export const postCategoriesTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: { '~standard': CategoryInfoSchema['~standard'] },
  response: { '~standard': CategoryInfoSchema['~standard'] },
})

export const getCategoriesTeamIdMetricsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': type(CategoryMetricsSchema).array()['~standard'] },
})

export const getCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', categoryId: 'string' })['~standard'] },
  response: { '~standard': CategoryInfoSchema['~standard'] },
})

export const putCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', categoryId: 'string' })['~standard'] },
  json: { '~standard': CategoryInfoSchema['~standard'] },
  response: { '~standard': CategoryInfoSchema['~standard'] },
})

export const deleteCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', categoryId: 'string' })['~standard'] },
})

export const getCategoriesTeamIdCategoryIdMetricsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', categoryId: 'string' })['~standard'] },
  response: { '~standard': CategoryMetricsSchema['~standard'] },
})

export const getCategoriesTeamIdCategoryIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', categoryId: 'string' })['~standard'] },
  response: { '~standard': type(CategorySubscriptionInfoSchema).array()['~standard'] },
})

export const postCategoriesTeamIdCategoryIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', categoryId: 'string' })['~standard'] },
  json: { '~standard': type(CategorySubscriptionInfoSchema).array()['~standard'] },
  response: { '~standard': type(CategorySubscriptionInfoSchema).array()['~standard'] },
})

export const postEventsPagedHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': EventFilterSchema['~standard'] },
  response: { '~standard': OverviewEventPagedResultsPublicSchema['~standard'] },
})

export const getEventsEventIdOverviewHandler = defineHandler({
  param: { '~standard': type({ eventId: 'string' })['~standard'] },
  response: { '~standard': OverviewEventSchema['~standard'] },
})

export const getEventsEventIdParametersHandler = defineHandler({
  param: { '~standard': type({ eventId: 'string' })['~standard'] },
  response: { '~standard': type(EventParameterInfoSchema).array()['~standard'] },
})

export const getPrepaidBalanceHandler = defineHandler({
  response: { '~standard': PrepaidBalanceInfoSchema['~standard'] },
})

export const getPrepaidSettingsHandler = defineHandler({
  response: { '~standard': PrepaidSettingsInfoSchema['~standard'] },
})

export const putPrepaidSettingsHandler = defineHandler({
  json: { '~standard': PrepaidSettingsInfoSchema['~standard'] },
  response: { '~standard': PrepaidSettingsInfoSchema['~standard'] },
})

export const getPrepaidTransactionsHandler = defineHandler({
  response: { '~standard': type(PrepaidTransactionInfoSchema).array()['~standard'] },
})

export const getScriptsInstancesHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': type(ScriptInstanceDetailsSchema).array()['~standard'] },
})

export const postScriptsInstancesHandler = defineHandler({
  json: { '~standard': ScriptInstanceDetailsSchema['~standard'] },
  response: { '~standard': ScriptInstanceDetailsSchema['~standard'] },
})

export const getScriptsInstancesInstanceIdHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
  response: { '~standard': ScriptInstanceDetailsSchema['~standard'] },
})

export const putScriptsInstancesInstanceIdHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
  json: { '~standard': ScriptInstanceDetailsSchema['~standard'] },
  response: { '~standard': ScriptInstanceDetailsSchema['~standard'] },
})

export const deleteScriptsInstancesInstanceIdHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
})

export const putScriptsInstancesInstanceIdDataHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
  json: { '~standard': ScriptInstanceCustomUserDataSchema['~standard'] },
  response: { '~standard': ScriptInstanceDetailsSchema['~standard'] },
})

export const postScriptsInstancesInstanceIdDisableHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
  response: { '~standard': ScriptInstanceDetailsSchema['~standard'] },
})

export const postScriptsInstancesInstanceIdEnableHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
  response: { '~standard': ScriptInstanceDetailsSchema['~standard'] },
})

export const getScriptsInventoryHandler = defineHandler({
  response: { '~standard': type(InventoryScriptInfoSchema).array()['~standard'] },
})

export const getScriptsInventoryParsedHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: { '~standard': type(InventoryScriptInfoSchema).array()['~standard'] },
})

export const getScriptsInventoryParsedScriptIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: { '~standard': ScriptInstanceDetailsSchema['~standard'] },
})

export const getSubscriptionsHandler = defineHandler({
  response: { '~standard': type(SubscriptionInfoSchema).array()['~standard'] },
})

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  response: { '~standard': SubscriptionInfoSchema['~standard'] },
})

export const getSubscriptionsSubscriptionIdChannelPricesHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  response: { '~standard': ChannelPriceInfoSchema['~standard'] },
})

export const getSubscriptionsSubscriptionIdFeaturesHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  response: { '~standard': type(SubscriptionFeatureSchema).array()['~standard'] },
})

export const getSubscriptionsSubscriptionIdPrepaidBalanceHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  response: { '~standard': PrepaidBalanceInfoSchema['~standard'] },
})

export const getSubscriptionsSubscriptionIdPrepaidSettingsHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  response: { '~standard': PrepaidSettingsInfoSchema['~standard'] },
})

export const putSubscriptionsSubscriptionIdPrepaidSettingsHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  json: { '~standard': PrepaidSettingsInfoSchema['~standard'] },
  response: { '~standard': PrepaidSettingsInfoSchema['~standard'] },
})

export const getSubscriptionsSubscriptionIdPrepaidTransactionsHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  response: { '~standard': type(PrepaidTransactionInfoSchema).array()['~standard'] },
})

export const putSubscriptionsSubscriptionIdProfileHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  json: { '~standard': SubscriptionProfileSchema['~standard'] },
  response: { '~standard': SubscriptionInfoSchema['~standard'] },
})

export const getSubscriptionsSubscriptionIdTeamsHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  response: { '~standard': type(TeamInfoSchema).array()['~standard'] },
})

export const getSubscriptionsSubscriptionIdUserLicensesHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  response: { '~standard': UserLicenseInfoSchema['~standard'] },
})

export const getTeamsHandler = defineHandler({
  response: { '~standard': type(TeamInfoSchema).array()['~standard'] },
})

export const getTeamsTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': TeamInfoSchema['~standard'] },
})

export const getTeamsTeamIdAlertReportsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': type(AlertAuditReportFileInfoSchema).array()['~standard'] },
})

export const getTeamsTeamIdAlertReportsFileNameHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', fileName: 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getTeamsTeamIdAlertSettingsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': AlertSettingsSchema['~standard'] },
})

export const postTeamsTeamIdAlertSettingsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: { '~standard': AlertSettingsSchema['~standard'] },
  response: { '~standard': AlertSettingsSchema['~standard'] },
})

export const getTeamsTeamIdDutyReportsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': type(DutyAuditReportFileInfoSchema).array()['~standard'] },
})

export const getTeamsTeamIdDutyReportsFileNameHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', fileName: 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getTeamsTeamIdDutysummaryHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'lastTwoDuties?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': TeamDutySummaryInfoSchema['~standard'] },
})

export const getTeamsTeamIdEventSourcesHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': type(EventSourceEndpointInfoSchema).array()['~standard'] },
})

export const getTeamsTeamIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': type(InvitedUserInfoSchema).array()['~standard'] },
})

export const postTeamsTeamIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: { '~standard': UsersInvitationSchema['~standard'] },
  response: { '~standard': type(UserInvitationResultSchema).array()['~standard'] },
})

export const postTeamsTeamIdMembershipsResendInviteMailHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: { '~standard': UserInvitationInfoSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putTeamsTeamIdMembershipsUserIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'requesterUserId?': 'string' })['~standard'] },
  json: { '~standard': UserMembershipSchema['~standard'] },
  response: { '~standard': type(UserInfoSchema).or(ErrorResponseContentSchema)['~standard'] },
})

export const deleteTeamsTeamIdMembershipsUserIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'requesterUserId?': 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putTeamsTeamIdProfileHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: { '~standard': TeamProfileSchema['~standard'] },
  response: { '~standard': TeamInfoSchema['~standard'] },
})

export const getTeamsTeamIdSchedulesHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'UserId?': 'string',
      'MinDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ScheduleInfoSchema).array()['~standard'] },
})

export const postTeamsTeamIdSchedulesHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: { '~standard': ScheduleInfoSchema['~standard'] },
  response: { '~standard': ScheduleInfoSchema['~standard'] },
})

export const postTeamsTeamIdSchedulesDeleteRangeHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: { '~standard': DeleteRangeInfoSchema['~standard'] },
  response: { '~standard': type(ScheduleInfoSchema).array()['~standard'] },
})

export const postTeamsTeamIdSchedulesMultipleHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'overrideExisting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type(ScheduleInfoSchema).array()['~standard'] },
  response: { '~standard': type(ScheduleInfoSchema).array()['~standard'] },
})

export const deleteTeamsTeamIdSchedulesDutyIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', dutyId: 'string' })['~standard'] },
})

export const getTeamsTeamIdSchedulesScheduleIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', scheduleId: 'string' })['~standard'] },
  response: { '~standard': ScheduleInfoSchema['~standard'] },
})

export const getTeamsTeamIdSetupProgressHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': TeamSetupProgressSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  response: { '~standard': type(UserInfoSchema).array()['~standard'] },
})

export const getUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserInfoSchema['~standard'] },
})

export const putUsersUserIdChangePasswordHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: { '~standard': UpdatePasswordInfoSchema['~standard'] },
})

export const postUsersUserIdCheckPermissionsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: { '~standard': StringItemsWrapperSchema['~standard'] },
  response: { '~standard': UserImageSchema['~standard'] },
})

export const getUsersUserIdDutyStatusHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserDutyInfoSchema['~standard'] },
})

export const getUsersUserIdImageHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UserImageSchema['~standard'] },
})

export const postUsersUserIdImageHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const putUsersUserIdProfileHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: { '~standard': UserProfileSchema['~standard'] },
  response: { '~standard': UserInfoSchema['~standard'] },
})

export const postUsersUserIdPunchInHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserDutyInfoSchema['~standard'] },
})

export const postUsersUserIdPunchInAsManagerHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserDutyInfoSchema['~standard'] },
})

export const postUsersUserIdPunchOutHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserDutyInfoSchema['~standard'] },
})

export const getUsersUserIdSetupProgressHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserSetupProgressSchema['~standard'] },
})

export const getWebhooksHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': type(WebhookInfoSchema).array()['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  json: { '~standard': WebhookBaseInfoSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  json: { '~standard': WebhookBaseInfoSchema['~standard'] },
  response: { '~standard': WebhookInfoSchema['~standard'] },
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
})

export const postWebhooksWebhookIdDisableHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  response: { '~standard': WebhookInfoSchema['~standard'] },
})

export const postWebhooksWebhookIdEnableHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  response: { '~standard': WebhookInfoSchema['~standard'] },
})
