import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AlertAnnotationInfoSchema = v.partial(
  v.strictObject({
    annotationType: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.nullable(v.string()),
    text: v.nullable(v.string()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userId: v.nullable(v.string()),
  }),
)

export type AlertAnnotationInfo = v.InferOutput<typeof AlertAnnotationInfoSchema>

export const EncodingSchema = v.union([v.literal(0), v.literal(1)])

export type Encoding = v.InferOutput<typeof EncodingSchema>

export const AlertAttachmentSchema = v.partial(
  v.strictObject({
    content: v.nullable(v.string()),
    contentType: v.nullable(v.string()),
    encoding: EncodingSchema,
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type AlertAttachment = v.InferOutput<typeof AlertAttachmentSchema>

export const AlertAttachmentInfoSchema = v.partial(
  v.strictObject({
    contentType: v.nullable(v.string()),
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type AlertAttachmentInfo = v.InferOutput<typeof AlertAttachmentInfoSchema>

export const AlertAuditReportFileInfoSchema = v.partial(v.strictObject({}))

export type AlertAuditReportFileInfo = v.InferOutput<typeof AlertAuditReportFileInfoSchema>

export const AlertCountsSchema = v.partial(
  v.strictObject({
    acked: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    closed: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    end: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastModified: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    unhandled: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AlertCounts = v.InferOutput<typeof AlertCountsSchema>

export const AlertDeliveryStatusCodesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(6),
  v.literal(8),
  v.literal(22),
  v.literal(24),
  v.literal(26),
  v.literal(30),
  v.literal(31),
])

export type AlertDeliveryStatusCodes = v.InferOutput<typeof AlertDeliveryStatusCodesSchema>

export const UserDeliveryStatusInfoCodesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(6),
  v.literal(8),
  v.literal(24),
  v.literal(26),
  v.literal(30),
  v.literal(31),
  v.literal(32),
])

export type UserDeliveryStatusInfoCodes = v.InferOutput<typeof UserDeliveryStatusInfoCodesSchema>

export const UserDeliveryStatusInfoSchema = v.partial(
  v.strictObject({ statusCode: UserDeliveryStatusInfoCodesSchema, userId: v.nullable(v.string()) }),
)

export type UserDeliveryStatusInfo = v.InferOutput<typeof UserDeliveryStatusInfoSchema>

export const AlertDeliveryStatusInfoSchema = v.partial(
  v.strictObject({
    statusCode: AlertDeliveryStatusCodesSchema,
    users: v.nullable(v.array(UserDeliveryStatusInfoSchema)),
  }),
)

export type AlertDeliveryStatusInfo = v.InferOutput<typeof AlertDeliveryStatusInfoSchema>

export const AlertFilterActionsSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type AlertFilterActions = v.InferOutput<typeof AlertFilterActionsSchema>

export const AlertFilterModesSchema = v.union([v.literal(0), v.literal(1)])

export type AlertFilterModes = v.InferOutput<typeof AlertFilterModesSchema>

export const PagedResultsPublicContinuationTokenSchema = v.partial(
  v.strictObject({
    nextPartitionKey: v.nullable(v.string()),
    nextRowKey: v.nullable(v.string()),
    nextTableName: v.nullable(v.string()),
  }),
)

export type PagedResultsPublicContinuationToken = v.InferOutput<
  typeof PagedResultsPublicContinuationTokenSchema
>

export const AlertStatusCodesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(8),
  v.literal(16),
  v.literal(32),
])

export type AlertStatusCodes = v.InferOutput<typeof AlertStatusCodesSchema>

export const AlertFilterPublicSchema = v.partial(
  v.strictObject({
    alertIds: v.nullable(v.array(v.string())),
    alertsAfterId: v.nullable(v.string()),
    categoryIds: v.nullable(v.array(v.string())),
    continuationToken: PagedResultsPublicContinuationTokenSchema,
    maxCreationDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minCreationDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    modifiedSince: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    showPersonalHiddenCategories: v.boolean(),
    statusCodes: AlertStatusCodesSchema,
    teamId: v.nullable(v.string()),
    textToSearch: v.nullable(v.string()),
  }),
)

export type AlertFilterPublic = v.InferOutput<typeof AlertFilterPublicSchema>

export const AlertHistoryInfoUserEntryTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(7),
])

export type AlertHistoryInfoUserEntryType = v.InferOutput<
  typeof AlertHistoryInfoUserEntryTypeSchema
>

export const AlertHistoryInfoEntrySchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: AlertHistoryInfoUserEntryTypeSchema,
    userId: v.nullable(v.string()),
  }),
)

export type AlertHistoryInfoEntry = v.InferOutput<typeof AlertHistoryInfoEntrySchema>

export const AlertHistoryInfoDetailedSchema = v.partial(
  v.strictObject({
    acknowledged: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    acknowledgedgements: v.nullable(v.array(v.string())),
    closed: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    closedBy: v.nullable(v.string()),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    historyEntries: v.nullable(v.array(AlertHistoryInfoEntrySchema)),
  }),
)

export type AlertHistoryInfoDetailed = v.InferOutput<typeof AlertHistoryInfoDetailedSchema>

export const EventSourceTypesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
])

export type EventSourceTypes = v.InferOutput<typeof EventSourceTypesSchema>

export const EventParameterTypesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(7),
  v.literal(8),
  v.literal(9),
  v.literal(10),
  v.literal(11),
  v.literal(12),
  v.literal(13),
  v.literal(14),
  v.literal(15),
  v.literal(16),
  v.literal(17),
  v.literal(100),
])

export type EventParameterTypes = v.InferOutput<typeof EventParameterTypesSchema>

export const EventParameterInfoSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: EventParameterTypesSchema,
    value: v.nullable(v.string()),
  }),
)

export type EventParameterInfo = v.InferOutput<typeof EventParameterInfoSchema>

export const AlertSeveritiesSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type AlertSeverities = v.InferOutput<typeof AlertSeveritiesSchema>

export const AlertInfoSchema = v.partial(
  v.strictObject({
    annotations: v.nullable(v.array(AlertAnnotationInfoSchema)),
    attachments: v.nullable(v.array(AlertAttachmentSchema)),
    category: v.nullable(v.string()),
    categoryId: v.nullable(v.string()),
    eventId: v.nullable(v.string()),
    eventSourceId: v.nullable(v.string()),
    eventSourceType: EventSourceTypesSchema,
    flags: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    history: AlertHistoryInfoDetailedSchema,
    id: v.nullable(v.string()),
    lastModified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    parameters: v.nullable(v.array(EventParameterInfoSchema)),
    severity: AlertSeveritiesSchema,
    status: AlertStatusCodesSchema,
    subscriptionId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
    text: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type AlertInfo = v.InferOutput<typeof AlertInfoSchema>

export const AlertNotificationInfoChannelTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(8),
  v.literal(16),
])

export type AlertNotificationInfoChannelType = v.InferOutput<
  typeof AlertNotificationInfoChannelTypeSchema
>

export const AlertNotificationInfoMessageStatusSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(7),
  v.literal(8),
  v.literal(9),
  v.literal(10),
])

export type AlertNotificationInfoMessageStatus = v.InferOutput<
  typeof AlertNotificationInfoMessageStatusSchema
>

export const AlertNotificationInfoUserStatusSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
])

export type AlertNotificationInfoUserStatus = v.InferOutput<
  typeof AlertNotificationInfoUserStatusSchema
>

export const AlertNotificationInfoSchema = v.partial(
  v.strictObject({
    address: v.nullable(v.string()),
    channelType: AlertNotificationInfoChannelTypeSchema,
    deviceName: v.nullable(v.string()),
    lastUpdate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    messageStatus: AlertNotificationInfoMessageStatusSchema,
    userId: v.nullable(v.string()),
    userStatus: AlertNotificationInfoUserStatusSchema,
  }),
)

export type AlertNotificationInfo = v.InferOutput<typeof AlertNotificationInfoSchema>

export const AlertReportSchema = v.partial(
  v.strictObject({
    last24Hours: AlertCountsSchema,
    subscriptionId: v.nullable(v.string()),
    teamCurrentDuty: AlertCountsSchema,
    teamId: v.nullable(v.string()),
    teamLastDuty: AlertCountsSchema,
    userId: v.nullable(v.string()),
    userLastDutyChange: AlertCountsSchema,
  }),
)

export type AlertReport = v.InferOutput<typeof AlertReportSchema>

export const AlertResponseModesSchema = v.union([v.literal(2), v.literal(4)])

export type AlertResponseModes = v.InferOutput<typeof AlertResponseModesSchema>

export const TeamCategoryOptOutModesSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type TeamCategoryOptOutModes = v.InferOutput<typeof TeamCategoryOptOutModesSchema>

export const PersistentNotificationModesSchema = v.union([v.literal(0), v.literal(1)])

export type PersistentNotificationModes = v.InferOutput<typeof PersistentNotificationModesSchema>

export const AlertSettingsSchema = v.partial(
  v.strictObject({
    filterAction: AlertFilterActionsSchema,
    filterMode: AlertFilterModesSchema,
    optOutMode: TeamCategoryOptOutModesSchema,
    persistentNotificicationMode: PersistentNotificationModesSchema,
    responseMode: AlertResponseModesSchema,
    responseTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AlertSettings = v.InferOutput<typeof AlertSettingsSchema>

export const CategoryAugmentationTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
])

export type CategoryAugmentationType = v.InferOutput<typeof CategoryAugmentationTypeSchema>

export const CategoryAugmentationSchema = v.partial(
  v.strictObject({
    enabled: v.boolean(),
    name: v.nullable(v.string()),
    type: CategoryAugmentationTypeSchema,
    value: v.nullable(v.string()),
  }),
)

export type CategoryAugmentation = v.InferOutput<typeof CategoryAugmentationSchema>

export const KeywordMatchingTypeSchema = v.union([v.literal(0), v.literal(1)])

export type KeywordMatchingType = v.InferOutput<typeof KeywordMatchingTypeSchema>

export const CategoryInfoOptionsSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(8),
])

export type CategoryInfoOptions = v.InferOutput<typeof CategoryInfoOptionsSchema>

export const CategoryInfoSchema = v.partial(
  v.strictObject({
    augmentations: v.nullable(v.array(CategoryAugmentationSchema)),
    color: v.nullable(v.string()),
    id: v.nullable(v.string()),
    imageName: v.nullable(v.string()),
    isDefault: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    keywordMatching: KeywordMatchingTypeSchema,
    keywords: v.nullable(v.array(v.string())),
    lastMatch: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    name: v.nullable(v.string()),
    options: CategoryInfoOptionsSchema,
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CategoryInfo = v.InferOutput<typeof CategoryInfoSchema>

export const CategoryMetricsSchema = v.partial(
  v.strictObject({
    categoryId: v.nullable(v.string()),
    last24Hours: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastAlert: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    subscriberCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type CategoryMetrics = v.InferOutput<typeof CategoryMetricsSchema>

export const CategorySubscriptionStatusSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type CategorySubscriptionStatus = v.InferOutput<typeof CategorySubscriptionStatusSchema>

export const CategorySubscriptionInfoSchema = v.partial(
  v.strictObject({ status: CategorySubscriptionStatusSchema, userId: v.nullable(v.string()) }),
)

export type CategorySubscriptionInfo = v.InferOutput<typeof CategorySubscriptionInfoSchema>

export const StatusChangeScopeSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type StatusChangeScope = v.InferOutput<typeof StatusChangeScopeSchema>

export const ChangeAlertStatusFilterInfoSchema = v.partial(
  v.strictObject({
    categoryIds: v.nullable(v.array(v.string())),
    maxDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    scope: StatusChangeScopeSchema,
    teamIds: v.nullable(v.array(v.string())),
  }),
)

export type ChangeAlertStatusFilterInfo = v.InferOutput<typeof ChangeAlertStatusFilterInfoSchema>

export const ChangeAlertStatusInfoSchema = v.partial(
  v.strictObject({ description: v.nullable(v.string()), userId: v.nullable(v.string()) }),
)

export type ChangeAlertStatusInfo = v.InferOutput<typeof ChangeAlertStatusInfoSchema>

export const ChangeAlertStatusMultipleInfoSchema = v.partial(
  v.strictObject({
    alertIds: v.nullable(v.array(v.string())),
    description: v.nullable(v.string()),
    userId: v.nullable(v.string()),
  }),
)

export type ChangeAlertStatusMultipleInfo = v.InferOutput<
  typeof ChangeAlertStatusMultipleInfoSchema
>

export const ChannelPriceInfoSchema = v.partial(
  v.strictObject({
    smsPerMessage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    voicePerMinute: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type ChannelPriceInfo = v.InferOutput<typeof ChannelPriceInfoSchema>

export const ChannelTypesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(8),
  v.literal(16),
])

export type ChannelTypes = v.InferOutput<typeof ChannelTypesSchema>

export const DeviceTypeSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceSchema = v.partial(
  v.strictObject({
    appVersion: v.nullable(v.string()),
    deviceId: v.nullable(v.string()),
    name: v.nullable(v.string()),
    osVersion: v.nullable(v.string()),
    ringtone: v.nullable(v.string()),
    ringtoneDisabled: v.boolean(),
    type: DeviceTypeSchema,
  }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const ContactAddressInfoSchema = v.partial(
  v.strictObject({
    address: v.nullable(v.string()),
    channel: ChannelTypesSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    device: DeviceSchema,
    id: v.nullable(v.string()),
    lastUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    options: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    userId: v.nullable(v.string()),
  }),
)

export type ContactAddressInfo = v.InferOutput<typeof ContactAddressInfoSchema>

export const DeleteRangeInfoSchema = v.partial(
  v.strictObject({
    from: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type DeleteRangeInfo = v.InferOutput<typeof DeleteRangeInfoSchema>

export const DutyAuditReportFileInfoSchema = v.partial(v.strictObject({}))

export type DutyAuditReportFileInfo = v.InferOutput<typeof DutyAuditReportFileInfoSchema>

export const DutySummaryInfoSchema = v.partial(
  v.strictObject({
    dutyEnd: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dutyId: v.nullable(v.string()),
    dutyStart: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type DutySummaryInfo = v.InferOutput<typeof DutySummaryInfoSchema>

export const ErrorResponseContentBaseSchema = v.partial(
  v.strictObject({ details: v.nullable(v.string()), message: v.nullable(v.string()) }),
)

export type ErrorResponseContentBase = v.InferOutput<typeof ErrorResponseContentBaseSchema>

export const ErrorResponseContentSchema = v.partial(
  v.strictObject({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    details: v.nullable(v.string()),
    errors: v.nullable(v.array(ErrorResponseContentBaseSchema)),
    message: v.nullable(v.string()),
    requestId: v.nullable(v.string()),
  }),
)

export type ErrorResponseContent = v.InferOutput<typeof ErrorResponseContentSchema>

export const EventStatusCodesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(1000),
])

export type EventStatusCodes = v.InferOutput<typeof EventStatusCodesSchema>

export const EventFilterSchema = v.partial(
  v.strictObject({
    continuationToken: PagedResultsPublicContinuationTokenSchema,
    eventStatusCode: EventStatusCodesSchema,
    maxCreationDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minCreationDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    modifiedSince: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    teamId: v.nullable(v.string()),
    textToSearch: v.nullable(v.string()),
  }),
)

export type EventFilter = v.InferOutput<typeof EventFilterSchema>

export const EventSeveritiesSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type EventSeverities = v.InferOutput<typeof EventSeveritiesSchema>

export const EventSourceEndpointTypesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
])

export type EventSourceEndpointTypes = v.InferOutput<typeof EventSourceEndpointTypesSchema>

export const EventSourceEndpointInfoSchema = v.partial(
  v.strictObject({
    address: v.nullable(v.string()),
    groupId: v.nullable(v.string()),
    lastEventRaised: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    subscriptionId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
    type: EventSourceEndpointTypesSchema,
  }),
)

export type EventSourceEndpointInfo = v.InferOutput<typeof EventSourceEndpointInfoSchema>

export const ScriptDescriptionDataSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    name: v.nullable(v.string()),
    scriptType: v.nullable(v.string()),
    shortDescription: v.nullable(v.string()),
  }),
)

export type ScriptDescriptionData = v.InferOutput<typeof ScriptDescriptionDataSchema>

export const ScriptLocalizationDetailSchema = v.partial(
  v.strictObject({
    configMetadata: v.nullable(v.any()),
    data: ScriptDescriptionDataSchema,
    language: v.nullable(v.string()),
  }),
)

export type ScriptLocalizationDetail = v.InferOutput<typeof ScriptLocalizationDetailSchema>

export const InventoryScriptInfoSchema = v.partial(
  v.strictObject({
    config: v.nullable(v.any()),
    data: ScriptDescriptionDataSchema,
    eventPattern: v.nullable(v.any()),
    scriptId: v.nullable(v.string()),
    scriptLocalizationDetails: v.nullable(v.array(ScriptLocalizationDetailSchema)),
    scriptName: v.nullable(v.string()),
    visibility: v.nullable(v.string()),
  }),
)

export type InventoryScriptInfo = v.InferOutput<typeof InventoryScriptInfoSchema>

export const InvitedUserInfoSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    isInvite: v.boolean(),
    mail: v.nullable(v.string()),
    name: v.nullable(v.string()),
    roleId: v.nullable(v.string()),
  }),
)

export type InvitedUserInfo = v.InferOutput<typeof InvitedUserInfoSchema>

export const OverviewAlertSchema = v.partial(
  v.strictObject({
    alertDeliveryStatus: AlertDeliveryStatusInfoSchema,
    annotations: v.nullable(v.array(AlertAnnotationInfoSchema)),
    categoryId: v.nullable(v.string()),
    eventId: v.nullable(v.string()),
    flags: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    historyDetailed: AlertHistoryInfoDetailedSchema,
    id: v.nullable(v.string()),
    lastModified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    requiredAcknowledgements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    status: AlertStatusCodesSchema,
    subscriptionId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
    text: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type OverviewAlert = v.InferOutput<typeof OverviewAlertSchema>

export const OverviewAlertPagedResultsPublicSchema = v.partial(
  v.strictObject({
    continuationToken: PagedResultsPublicContinuationTokenSchema,
    hasMore: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    results: v.nullable(v.array(OverviewAlertSchema)),
  }),
)

export type OverviewAlertPagedResultsPublic = v.InferOutput<
  typeof OverviewAlertPagedResultsPublicSchema
>

export const OverviewEventSchema = v.partial(
  v.strictObject({
    acknowledgedAlerts: v.nullable(v.array(v.string())),
    alertId: v.nullable(v.string()),
    categoryId: v.nullable(v.string()),
    closedAlerts: v.nullable(v.array(v.string())),
    creationTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    eventSourceType: EventSourceTypesSchema,
    eventStatus: EventStatusCodesSchema,
    id: v.nullable(v.string()),
    lastModified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    severity: EventSeveritiesSchema,
    teamId: v.nullable(v.string()),
    text: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type OverviewEvent = v.InferOutput<typeof OverviewEventSchema>

export const OverviewEventPagedResultsPublicSchema = v.partial(
  v.strictObject({
    continuationToken: PagedResultsPublicContinuationTokenSchema,
    hasMore: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    results: v.nullable(v.array(OverviewEventSchema)),
  }),
)

export type OverviewEventPagedResultsPublic = v.InferOutput<
  typeof OverviewEventPagedResultsPublicSchema
>

export const PrepaidBalanceInfoSchema = v.partial(
  v.strictObject({
    balance: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    latestTopUp: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pendingTransaction: v.boolean(),
  }),
)

export type PrepaidBalanceInfo = v.InferOutput<typeof PrepaidBalanceInfoSchema>

export const PrepaidSettingsInfoSchema = v.partial(
  v.strictObject({
    topUpAmount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    topUpEnabled: v.boolean(),
    topUpLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PrepaidSettingsInfo = v.InferOutput<typeof PrepaidSettingsInfoSchema>

export const PrepaidTransactionInfoSchema = v.partial(
  v.strictObject({
    autoTopUpId: v.nullable(v.string()),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.nullable(v.string()),
    credits: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    currency: v.nullable(v.string()),
    modified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    packageCode: v.nullable(v.string()),
    status: v.nullable(v.string()),
    statusCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    subscriptionId: v.nullable(v.string()),
    transactionId: v.nullable(v.string()),
  }),
)

export type PrepaidTransactionInfo = v.InferOutput<typeof PrepaidTransactionInfoSchema>

export const RaiseAlertInfoSchema = v.partial(
  v.strictObject({
    attachments: v.nullable(v.array(AlertAttachmentSchema)),
    category: v.nullable(v.string()),
    externalId: v.nullable(v.string()),
    flags: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    parameters: v.nullable(v.array(EventParameterInfoSchema)),
    severity: AlertSeveritiesSchema,
    text: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type RaiseAlertInfo = v.InferOutput<typeof RaiseAlertInfoSchema>

export const ScheduleInfoSchema = v.partial(
  v.strictObject({
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.nullable(v.string()),
    options: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userId: v.nullable(v.string()),
  }),
)

export type ScheduleInfo = v.InferOutput<typeof ScheduleInfoSchema>

export const ScriptInstanceCustomUserDataSchema = v.partial(
  v.strictObject({
    customScriptDescription: v.nullable(v.string()),
    customScriptName: v.nullable(v.string()),
    instanceId: v.nullable(v.string()),
    scriptId: v.nullable(v.string()),
  }),
)

export type ScriptInstanceCustomUserData = v.InferOutput<typeof ScriptInstanceCustomUserDataSchema>

export const ScriptInstanceInfoRuntimeStatusSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(-1),
])

export type ScriptInstanceInfoRuntimeStatus = v.InferOutput<
  typeof ScriptInstanceInfoRuntimeStatusSchema
>

export const ScriptInstanceInfoRuntimeInformationModelSchema = v.partial(
  v.strictObject({
    status: ScriptInstanceInfoRuntimeStatusSchema,
    statusMessage: v.nullable(v.string()),
  }),
)

export type ScriptInstanceInfoRuntimeInformationModel = v.InferOutput<
  typeof ScriptInstanceInfoRuntimeInformationModelSchema
>

export const ScriptInstanceDetailsSchema = v.partial(
  v.strictObject({
    config: v.nullable(v.any()),
    customScriptDescription: v.nullable(v.string()),
    customScriptName: v.nullable(v.string()),
    enabled: v.boolean(),
    eventPattern: v.nullable(v.any()),
    instanceId: v.nullable(v.string()),
    lastModified: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    runtimeInformation: ScriptInstanceInfoRuntimeInformationModelSchema,
    scriptId: v.nullable(v.string()),
    scriptName: v.nullable(v.string()),
    subscriptionId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
  }),
)

export type ScriptInstanceDetails = v.InferOutput<typeof ScriptInstanceDetailsSchema>

export const StringItemsWrapperSchema = v.partial(
  v.strictObject({ items: v.nullable(v.array(v.string())) }),
)

export type StringItemsWrapper = v.InferOutput<typeof StringItemsWrapperSchema>

export const SubscriptionFeatureSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    value: v.nullable(v.string()),
  }),
)

export type SubscriptionFeature = v.InferOutput<typeof SubscriptionFeatureSchema>

export const SubscriptionInfoSchema = v.partial(
  v.strictObject({
    branchId: v.nullable(v.string()),
    country: v.nullable(v.string()),
    currency: v.nullable(v.string()),
    externalAccountId: v.nullable(v.string()),
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
    nextBilling: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ownerId: v.nullable(v.string()),
    planCode: v.nullable(v.string()),
    planState: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    referralEnabled: v.boolean(),
    status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SubscriptionInfo = v.InferOutput<typeof SubscriptionInfoSchema>

export const SubscriptionProfileSchema = v.partial(v.strictObject({ name: v.nullable(v.string()) }))

export type SubscriptionProfile = v.InferOutput<typeof SubscriptionProfileSchema>

export const TeamDutySummaryInfoSchema = v.partial(
  v.strictObject({
    dutyAssistEnabled: v.boolean(),
    dutySummaries: v.nullable(v.array(DutySummaryInfoSchema)),
  }),
)

export type TeamDutySummaryInfo = v.InferOutput<typeof TeamDutySummaryInfoSchema>

export const TeamInfoSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    memberIds: v.nullable(v.array(v.string())),
    name: v.nullable(v.string()),
    subscriptionId: v.nullable(v.string()),
    timezone: v.nullable(v.string()),
  }),
)

export type TeamInfo = v.InferOutput<typeof TeamInfoSchema>

export const TeamProfileSchema = v.partial(v.strictObject({ name: v.nullable(v.string()) }))

export type TeamProfile = v.InferOutput<typeof TeamProfileSchema>

export const TeamSetupProgressSchema = v.partial(
  v.strictObject({
    completedSteps: v.nullable(v.array(v.string())),
    teamId: v.nullable(v.string()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TeamSetupProgress = v.InferOutput<typeof TeamSetupProgressSchema>

export const UpdatePasswordInfoSchema = v.partial(
  v.strictObject({ currentPassword: v.nullable(v.string()), newPassword: v.nullable(v.string()) }),
)

export type UpdatePasswordInfo = v.InferOutput<typeof UpdatePasswordInfoSchema>

export const UserDutyInfoSchema = v.partial(
  v.strictObject({
    lastStatusChange: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    onDuty: v.boolean(),
    onManagerDuty: v.boolean(),
    overdue: v.boolean(),
  }),
)

export type UserDutyInfo = v.InferOutput<typeof UserDutyInfoSchema>

export const UserImageSchema = v.partial(
  v.strictObject({
    content: v.nullable(v.string()),
    contentDisposition: v.nullable(v.string()),
    contentEncoding: v.nullable(v.string()),
    contentType: v.nullable(v.string()),
    lastModified: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    name: v.nullable(v.string()),
  }),
)

export type UserImage = v.InferOutput<typeof UserImageSchema>

export const UserInfoSchema = v.partial(
  v.strictObject({
    colorIndex: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    contactAddresses: v.nullable(v.array(ContactAddressInfoSchema)),
    dutyInfo: UserDutyInfoSchema,
    id: v.nullable(v.string()),
    isDeactivated: v.boolean(),
    isInvite: v.boolean(),
    mail: v.nullable(v.string()),
    name: v.nullable(v.string()),
    roleId: v.nullable(v.string()),
    subscriptionId: v.nullable(v.string()),
    timeZone: v.nullable(v.string()),
    userImageLastModified: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const UserInvitationInfoSchema = v.partial(
  v.strictObject({ inviterId: v.nullable(v.string()), userMail: v.nullable(v.string()) }),
)

export type UserInvitationInfo = v.InferOutput<typeof UserInvitationInfoSchema>

export const UserInvitationResultSchema = v.partial(
  v.strictObject({
    errorCode: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    errorMessage: v.nullable(v.string()),
    invitedUser: InvitedUserInfoSchema,
    success: v.boolean(),
  }),
)

export type UserInvitationResult = v.InferOutput<typeof UserInvitationResultSchema>

export const UserInviteSchema = v.partial(
  v.strictObject({ email: v.nullable(v.string()), roleId: v.nullable(v.string()) }),
)

export type UserInvite = v.InferOutput<typeof UserInviteSchema>

export const UserLicenseInfoSchema = v.partial(
  v.strictObject({
    currentUsers: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isFree: v.boolean(),
    isTrial: v.boolean(),
    licensedUsers: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    planCode: v.nullable(v.string()),
  }),
)

export type UserLicenseInfo = v.InferOutput<typeof UserLicenseInfoSchema>

export const UserMembershipSchema = v.partial(
  v.strictObject({
    isValid: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    roleId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
  }),
)

export type UserMembership = v.InferOutput<typeof UserMembershipSchema>

export const UserProfileSchema = v.partial(v.strictObject({ name: v.nullable(v.string()) }))

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const UserSetupProgressSchema = v.partial(
  v.strictObject({
    completedSteps: v.nullable(v.array(v.string())),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userId: v.nullable(v.string()),
  }),
)

export type UserSetupProgress = v.InferOutput<typeof UserSetupProgressSchema>

export const UsersInvitationSchema = v.partial(
  v.strictObject({
    inviterId: v.nullable(v.string()),
    invites: v.nullable(v.array(UserInviteSchema)),
  }),
)

export type UsersInvitation = v.InferOutput<typeof UsersInvitationSchema>

export const WebhookBaseInfoSchema = v.partial(
  v.strictObject({
    externalAddress: v.nullable(v.string()),
    name: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
  }),
)

export type WebhookBaseInfo = v.InferOutput<typeof WebhookBaseInfoSchema>

export const WebhookInfoSchema = v.partial(
  v.strictObject({
    enabled: v.boolean(),
    externalAddress: v.nullable(v.string()),
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
    subscriptionId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
  }),
)

export type WebhookInfo = v.InferOutput<typeof WebhookInfoSchema>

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
  json: RaiseAlertInfoSchema,
  response: AlertInfoSchema,
})

export const postAlertsAcknowledgeAllHandler = defineHandler({
  query: v.partial(v.object({ userId: v.string() })),
  json: ChangeAlertStatusFilterInfoSchema,
})

export const postAlertsAcknowledgeMultipleHandler = defineHandler({
  json: ChangeAlertStatusMultipleInfoSchema,
})

export const postAlertsCloseAllHandler = defineHandler({
  query: v.partial(v.object({ userId: v.string() })),
  json: ChangeAlertStatusFilterInfoSchema,
})

export const postAlertsCloseMultipleHandler = defineHandler({
  json: ChangeAlertStatusMultipleInfoSchema,
})

export const postAlertsPagedHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      userId: v.string(),
    }),
  ),
  json: AlertFilterPublicSchema,
  response: OverviewAlertPagedResultsPublicSchema,
})

export const getAlertsReportHandler = defineHandler({
  query: v.partial(v.object({ userId: v.string() })),
  response: AlertReportSchema,
})

export const postAlertsUndoAcknowledgeMultipleHandler = defineHandler({
  json: ChangeAlertStatusMultipleInfoSchema,
})

export const postAlertsUndoCloseMultipleHandler = defineHandler({
  json: ChangeAlertStatusMultipleInfoSchema,
})

export const getAlertsAlertIdHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
  response: AlertInfoSchema,
})

export const postAlertsAlertIdAcknowledgeHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
  json: ChangeAlertStatusInfoSchema,
  response: AlertInfoSchema,
})

export const postAlertsAlertIdAnnotateHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
  json: AlertAnnotationInfoSchema,
  response: AlertAnnotationInfoSchema,
})

export const getAlertsAlertIdAnnotationsHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
  response: v.array(AlertAnnotationInfoSchema),
})

export const getAlertsAlertIdAttachmentsHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
  response: v.array(AlertAttachmentInfoSchema),
})

export const getAlertsAlertIdAttachmentsAttachmentIdHandler = defineHandler({
  param: v.object({ alertId: v.string(), attachmentId: v.string() }),
  query: v.object({
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    scale: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.file(),
})

export const postAlertsAlertIdCloseHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
  json: ChangeAlertStatusInfoSchema,
  response: AlertInfoSchema,
})

export const getAlertsAlertIdNotificationsHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
  response: v.array(AlertNotificationInfoSchema),
})

export const getAlertsAlertIdOverviewHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
  response: OverviewAlertSchema,
})

export const postAlertsAlertIdUndoAcknowledgeHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
  json: ChangeAlertStatusInfoSchema,
  response: OverviewAlertSchema,
})

export const postAlertsAlertIdUndoCloseHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
  json: ChangeAlertStatusInfoSchema,
  response: OverviewAlertSchema,
})

export const getCategoriesImagesHandler = defineHandler({ response: v.array(v.string()) })

export const getCategoriesTeamIdHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: v.array(CategoryInfoSchema),
})

export const postCategoriesTeamIdHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: CategoryInfoSchema,
  response: CategoryInfoSchema,
})

export const getCategoriesTeamIdMetricsHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: v.array(CategoryMetricsSchema),
})

export const getCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: v.object({ teamId: v.string(), categoryId: v.string() }),
  response: CategoryInfoSchema,
})

export const putCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: v.object({ teamId: v.string(), categoryId: v.string() }),
  json: CategoryInfoSchema,
  response: CategoryInfoSchema,
})

export const deleteCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: v.object({ teamId: v.string(), categoryId: v.string() }),
})

export const getCategoriesTeamIdCategoryIdMetricsHandler = defineHandler({
  param: v.object({ teamId: v.string(), categoryId: v.string() }),
  response: CategoryMetricsSchema,
})

export const getCategoriesTeamIdCategoryIdSubscriptionsHandler = defineHandler({
  param: v.object({ teamId: v.string(), categoryId: v.string() }),
  response: v.array(CategorySubscriptionInfoSchema),
})

export const postCategoriesTeamIdCategoryIdSubscriptionsHandler = defineHandler({
  param: v.object({ teamId: v.string(), categoryId: v.string() }),
  json: v.array(CategorySubscriptionInfoSchema),
  response: v.array(CategorySubscriptionInfoSchema),
})

export const postEventsPagedHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  json: EventFilterSchema,
  response: OverviewEventPagedResultsPublicSchema,
})

export const getEventsEventIdOverviewHandler = defineHandler({
  param: v.object({ eventId: v.string() }),
  response: OverviewEventSchema,
})

export const getEventsEventIdParametersHandler = defineHandler({
  param: v.object({ eventId: v.string() }),
  response: v.array(EventParameterInfoSchema),
})

export const getPrepaidBalanceHandler = defineHandler({ response: PrepaidBalanceInfoSchema })

export const getPrepaidSettingsHandler = defineHandler({ response: PrepaidSettingsInfoSchema })

export const putPrepaidSettingsHandler = defineHandler({
  json: PrepaidSettingsInfoSchema,
  response: PrepaidSettingsInfoSchema,
})

export const getPrepaidTransactionsHandler = defineHandler({
  response: v.array(PrepaidTransactionInfoSchema),
})

export const getScriptsInstancesHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.array(ScriptInstanceDetailsSchema),
})

export const postScriptsInstancesHandler = defineHandler({
  json: ScriptInstanceDetailsSchema,
  response: ScriptInstanceDetailsSchema,
})

export const getScriptsInstancesInstanceIdHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
  response: ScriptInstanceDetailsSchema,
})

export const putScriptsInstancesInstanceIdHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
  json: ScriptInstanceDetailsSchema,
  response: ScriptInstanceDetailsSchema,
})

export const deleteScriptsInstancesInstanceIdHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
})

export const putScriptsInstancesInstanceIdDataHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
  json: ScriptInstanceCustomUserDataSchema,
  response: ScriptInstanceDetailsSchema,
})

export const postScriptsInstancesInstanceIdDisableHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
  response: ScriptInstanceDetailsSchema,
})

export const postScriptsInstancesInstanceIdEnableHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
  response: ScriptInstanceDetailsSchema,
})

export const getScriptsInventoryHandler = defineHandler({
  response: v.array(InventoryScriptInfoSchema),
})

export const getScriptsInventoryParsedHandler = defineHandler({
  query: v.partial(v.object({ language: v.string() })),
  response: v.array(InventoryScriptInfoSchema),
})

export const getScriptsInventoryParsedScriptIdHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
  query: v.partial(v.object({ language: v.string() })),
  response: ScriptInstanceDetailsSchema,
})

export const getSubscriptionsHandler = defineHandler({ response: v.array(SubscriptionInfoSchema) })

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  response: SubscriptionInfoSchema,
})

export const getSubscriptionsSubscriptionIdChannelPricesHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  response: ChannelPriceInfoSchema,
})

export const getSubscriptionsSubscriptionIdFeaturesHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  response: v.array(SubscriptionFeatureSchema),
})

export const getSubscriptionsSubscriptionIdPrepaidBalanceHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  response: PrepaidBalanceInfoSchema,
})

export const getSubscriptionsSubscriptionIdPrepaidSettingsHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  response: PrepaidSettingsInfoSchema,
})

export const putSubscriptionsSubscriptionIdPrepaidSettingsHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  json: PrepaidSettingsInfoSchema,
  response: PrepaidSettingsInfoSchema,
})

export const getSubscriptionsSubscriptionIdPrepaidTransactionsHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  response: v.array(PrepaidTransactionInfoSchema),
})

export const putSubscriptionsSubscriptionIdProfileHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  json: SubscriptionProfileSchema,
  response: SubscriptionInfoSchema,
})

export const getSubscriptionsSubscriptionIdTeamsHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  response: v.array(TeamInfoSchema),
})

export const getSubscriptionsSubscriptionIdUserLicensesHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  response: UserLicenseInfoSchema,
})

export const getTeamsHandler = defineHandler({ response: v.array(TeamInfoSchema) })

export const getTeamsTeamIdHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: TeamInfoSchema,
})

export const getTeamsTeamIdAlertReportsHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: v.array(AlertAuditReportFileInfoSchema),
})

export const getTeamsTeamIdAlertReportsFileNameHandler = defineHandler({
  param: v.object({ teamId: v.string(), fileName: v.string() }),
  response: v.file(),
})

export const getTeamsTeamIdAlertSettingsHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: AlertSettingsSchema,
})

export const postTeamsTeamIdAlertSettingsHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: AlertSettingsSchema,
  response: AlertSettingsSchema,
})

export const getTeamsTeamIdDutyReportsHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: v.array(DutyAuditReportFileInfoSchema),
})

export const getTeamsTeamIdDutyReportsFileNameHandler = defineHandler({
  param: v.object({ teamId: v.string(), fileName: v.string() }),
  response: v.file(),
})

export const getTeamsTeamIdDutysummaryHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  query: v.partial(
    v.object({
      lastTwoDuties: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: TeamDutySummaryInfoSchema,
})

export const getTeamsTeamIdEventSourcesHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: v.array(EventSourceEndpointInfoSchema),
})

export const getTeamsTeamIdMembershipsHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: v.array(InvitedUserInfoSchema),
})

export const postTeamsTeamIdMembershipsHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: UsersInvitationSchema,
  response: v.array(UserInvitationResultSchema),
})

export const postTeamsTeamIdMembershipsResendInviteMailHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: UserInvitationInfoSchema,
  response: v.string(),
})

export const putTeamsTeamIdMembershipsUserIdHandler = defineHandler({
  param: v.object({ teamId: v.string(), userId: v.string() }),
  query: v.partial(v.object({ requesterUserId: v.string() })),
  json: UserMembershipSchema,
  response: v.union([UserInfoSchema, ErrorResponseContentSchema]),
})

export const deleteTeamsTeamIdMembershipsUserIdHandler = defineHandler({
  param: v.object({ teamId: v.string(), userId: v.string() }),
  query: v.partial(v.object({ requesterUserId: v.string() })),
  response: v.string(),
})

export const putTeamsTeamIdProfileHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: TeamProfileSchema,
  response: TeamInfoSchema,
})

export const getTeamsTeamIdSchedulesHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  query: v.partial(
    v.object({
      UserId: v.string(),
      MinDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(ScheduleInfoSchema),
})

export const postTeamsTeamIdSchedulesHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: ScheduleInfoSchema,
  response: ScheduleInfoSchema,
})

export const postTeamsTeamIdSchedulesDeleteRangeHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: DeleteRangeInfoSchema,
  response: v.array(ScheduleInfoSchema),
})

export const postTeamsTeamIdSchedulesMultipleHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  query: v.partial(
    v.object({
      overrideExisting: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.array(ScheduleInfoSchema),
  response: v.array(ScheduleInfoSchema),
})

export const deleteTeamsTeamIdSchedulesDutyIdHandler = defineHandler({
  param: v.object({ teamId: v.string(), dutyId: v.string() }),
})

export const getTeamsTeamIdSchedulesScheduleIdHandler = defineHandler({
  param: v.object({ teamId: v.string(), scheduleId: v.string() }),
  response: ScheduleInfoSchema,
})

export const getTeamsTeamIdSetupProgressHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: TeamSetupProgressSchema,
})

export const getUsersHandler = defineHandler({ response: v.array(UserInfoSchema) })

export const getUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: UserInfoSchema,
})

export const putUsersUserIdChangePasswordHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: UpdatePasswordInfoSchema,
})

export const postUsersUserIdCheckPermissionsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: StringItemsWrapperSchema,
  response: UserImageSchema,
})

export const getUsersUserIdDutyStatusHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: UserDutyInfoSchema,
})

export const getUsersUserIdImageHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: UserImageSchema,
})

export const postUsersUserIdImageHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const putUsersUserIdProfileHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: UserProfileSchema,
  response: UserInfoSchema,
})

export const postUsersUserIdPunchInHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: UserDutyInfoSchema,
})

export const postUsersUserIdPunchInAsManagerHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: UserDutyInfoSchema,
})

export const postUsersUserIdPunchOutHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: UserDutyInfoSchema,
})

export const getUsersUserIdSetupProgressHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: UserSetupProgressSchema,
})

export const getWebhooksHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.array(WebhookInfoSchema),
})

export const postWebhooksHandler = defineHandler({
  json: WebhookBaseInfoSchema,
  response: v.string(),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  response: v.string(),
})

export const putWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  json: WebhookBaseInfoSchema,
  response: WebhookInfoSchema,
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
})

export const postWebhooksWebhookIdDisableHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  response: WebhookInfoSchema,
})

export const postWebhooksWebhookIdEnableHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  response: WebhookInfoSchema,
})
