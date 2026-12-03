import * as v from 'valibot'

export const AlertAnnotationInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlertAnnotationInfo' }),
)

export type AlertAnnotationInfo = v.InferOutput<typeof AlertAnnotationInfoSchema>

export const EncodingSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.metadata({ ref: 'Encoding' }),
)

export type Encoding = v.InferOutput<typeof EncodingSchema>

export const AlertAttachmentSchema = v.pipe(
  v.partial(
    v.strictObject({
      content: v.nullable(v.string()),
      contentType: v.nullable(v.string()),
      encoding: EncodingSchema,
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AlertAttachment' }),
)

export type AlertAttachment = v.InferOutput<typeof AlertAttachmentSchema>

export const AlertAttachmentInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      contentType: v.nullable(v.string()),
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AlertAttachmentInfo' }),
)

export type AlertAttachmentInfo = v.InferOutput<typeof AlertAttachmentInfoSchema>

export const AlertAuditReportFileInfoSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'AlertAuditReportFileInfo' }),
)

export type AlertAuditReportFileInfo = v.InferOutput<typeof AlertAuditReportFileInfoSchema>

export const AlertCountsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlertCounts' }),
)

export type AlertCounts = v.InferOutput<typeof AlertCountsSchema>

export const AlertDeliveryStatusCodesSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'AlertDeliveryStatusCodes' }),
)

export type AlertDeliveryStatusCodes = v.InferOutput<typeof AlertDeliveryStatusCodesSchema>

export const UserDeliveryStatusInfoCodesSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'UserDeliveryStatusInfoCodes' }),
)

export type UserDeliveryStatusInfoCodes = v.InferOutput<typeof UserDeliveryStatusInfoCodesSchema>

export const UserDeliveryStatusInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      statusCode: UserDeliveryStatusInfoCodesSchema,
      userId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'UserDeliveryStatusInfo' }),
)

export type UserDeliveryStatusInfo = v.InferOutput<typeof UserDeliveryStatusInfoSchema>

export const AlertDeliveryStatusInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      statusCode: AlertDeliveryStatusCodesSchema,
      users: v.nullable(v.array(UserDeliveryStatusInfoSchema)),
    }),
  ),
  v.metadata({ ref: 'AlertDeliveryStatusInfo' }),
)

export type AlertDeliveryStatusInfo = v.InferOutput<typeof AlertDeliveryStatusInfoSchema>

export const AlertFilterActionsSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.metadata({ ref: 'AlertFilterActions' }),
)

export type AlertFilterActions = v.InferOutput<typeof AlertFilterActionsSchema>

export const AlertFilterModesSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.metadata({ ref: 'AlertFilterModes' }),
)

export type AlertFilterModes = v.InferOutput<typeof AlertFilterModesSchema>

export const PagedResultsPublicContinuationTokenSchema = v.pipe(
  v.partial(
    v.strictObject({
      nextPartitionKey: v.nullable(v.string()),
      nextRowKey: v.nullable(v.string()),
      nextTableName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PagedResultsPublicContinuationToken' }),
)

export type PagedResultsPublicContinuationToken = v.InferOutput<
  typeof PagedResultsPublicContinuationTokenSchema
>

export const AlertStatusCodesSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(4),
    v.literal(8),
    v.literal(16),
    v.literal(32),
  ]),
  v.metadata({ ref: 'AlertStatusCodes' }),
)

export type AlertStatusCodes = v.InferOutput<typeof AlertStatusCodesSchema>

export const AlertFilterPublicSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlertFilterPublic' }),
)

export type AlertFilterPublic = v.InferOutput<typeof AlertFilterPublicSchema>

export const AlertHistoryInfoUserEntryTypeSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
  ]),
  v.metadata({ ref: 'AlertHistoryInfoUserEntryType' }),
)

export type AlertHistoryInfoUserEntryType = v.InferOutput<
  typeof AlertHistoryInfoUserEntryTypeSchema
>

export const AlertHistoryInfoEntrySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlertHistoryInfoEntry' }),
)

export type AlertHistoryInfoEntry = v.InferOutput<typeof AlertHistoryInfoEntrySchema>

export const AlertHistoryInfoDetailedSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlertHistoryInfoDetailed' }),
)

export type AlertHistoryInfoDetailed = v.InferOutput<typeof AlertHistoryInfoDetailedSchema>

export const EventSourceTypesSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.metadata({ ref: 'EventSourceTypes' }),
)

export type EventSourceTypes = v.InferOutput<typeof EventSourceTypesSchema>

export const EventParameterTypesSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'EventParameterTypes' }),
)

export type EventParameterTypes = v.InferOutput<typeof EventParameterTypesSchema>

export const EventParameterInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.nullable(v.string()),
      order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      type: EventParameterTypesSchema,
      value: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'EventParameterInfo' }),
)

export type EventParameterInfo = v.InferOutput<typeof EventParameterInfoSchema>

export const AlertSeveritiesSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.metadata({ ref: 'AlertSeverities' }),
)

export type AlertSeverities = v.InferOutput<typeof AlertSeveritiesSchema>

export const AlertInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlertInfo' }),
)

export type AlertInfo = v.InferOutput<typeof AlertInfoSchema>

export const AlertNotificationInfoChannelTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8), v.literal(16)]),
  v.metadata({ ref: 'AlertNotificationInfoChannelType' }),
)

export type AlertNotificationInfoChannelType = v.InferOutput<
  typeof AlertNotificationInfoChannelTypeSchema
>

export const AlertNotificationInfoMessageStatusSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'AlertNotificationInfoMessageStatus' }),
)

export type AlertNotificationInfoMessageStatus = v.InferOutput<
  typeof AlertNotificationInfoMessageStatusSchema
>

export const AlertNotificationInfoUserStatusSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
  ]),
  v.metadata({ ref: 'AlertNotificationInfoUserStatus' }),
)

export type AlertNotificationInfoUserStatus = v.InferOutput<
  typeof AlertNotificationInfoUserStatusSchema
>

export const AlertNotificationInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlertNotificationInfo' }),
)

export type AlertNotificationInfo = v.InferOutput<typeof AlertNotificationInfoSchema>

export const AlertReportSchema = v.pipe(
  v.partial(
    v.strictObject({
      last24Hours: AlertCountsSchema,
      subscriptionId: v.nullable(v.string()),
      teamCurrentDuty: AlertCountsSchema,
      teamId: v.nullable(v.string()),
      teamLastDuty: AlertCountsSchema,
      userId: v.nullable(v.string()),
      userLastDutyChange: AlertCountsSchema,
    }),
  ),
  v.metadata({ ref: 'AlertReport' }),
)

export type AlertReport = v.InferOutput<typeof AlertReportSchema>

export const AlertResponseModesSchema = v.pipe(
  v.union([v.literal(2), v.literal(4)]),
  v.metadata({ ref: 'AlertResponseModes' }),
)

export type AlertResponseModes = v.InferOutput<typeof AlertResponseModesSchema>

export const TeamCategoryOptOutModesSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.metadata({ ref: 'TeamCategoryOptOutModes' }),
)

export type TeamCategoryOptOutModes = v.InferOutput<typeof TeamCategoryOptOutModesSchema>

export const PersistentNotificationModesSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.metadata({ ref: 'PersistentNotificationModes' }),
)

export type PersistentNotificationModes = v.InferOutput<typeof PersistentNotificationModesSchema>

export const AlertSettingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      filterAction: AlertFilterActionsSchema,
      filterMode: AlertFilterModesSchema,
      optOutMode: TeamCategoryOptOutModesSchema,
      persistentNotificicationMode: PersistentNotificationModesSchema,
      responseMode: AlertResponseModesSchema,
      responseTime: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'AlertSettings' }),
)

export type AlertSettings = v.InferOutput<typeof AlertSettingsSchema>

export const CategoryAugmentationTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.metadata({ ref: 'CategoryAugmentationType' }),
)

export type CategoryAugmentationType = v.InferOutput<typeof CategoryAugmentationTypeSchema>

export const CategoryAugmentationSchema = v.pipe(
  v.partial(
    v.strictObject({
      enabled: v.boolean(),
      name: v.nullable(v.string()),
      type: CategoryAugmentationTypeSchema,
      value: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CategoryAugmentation' }),
)

export type CategoryAugmentation = v.InferOutput<typeof CategoryAugmentationSchema>

export const KeywordMatchingTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.metadata({ ref: 'KeywordMatchingType' }),
)

export type KeywordMatchingType = v.InferOutput<typeof KeywordMatchingTypeSchema>

export const CategoryInfoOptionsSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
  v.metadata({ ref: 'CategoryInfoOptions' }),
)

export type CategoryInfoOptions = v.InferOutput<typeof CategoryInfoOptionsSchema>

export const CategoryInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CategoryInfo' }),
)

export type CategoryInfo = v.InferOutput<typeof CategoryInfoSchema>

export const CategoryMetricsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CategoryMetrics' }),
)

export type CategoryMetrics = v.InferOutput<typeof CategoryMetricsSchema>

export const CategorySubscriptionStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.metadata({ ref: 'CategorySubscriptionStatus' }),
)

export type CategorySubscriptionStatus = v.InferOutput<typeof CategorySubscriptionStatusSchema>

export const CategorySubscriptionInfoSchema = v.pipe(
  v.partial(
    v.strictObject({ status: CategorySubscriptionStatusSchema, userId: v.nullable(v.string()) }),
  ),
  v.metadata({ ref: 'CategorySubscriptionInfo' }),
)

export type CategorySubscriptionInfo = v.InferOutput<typeof CategorySubscriptionInfoSchema>

export const StatusChangeScopeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.metadata({ ref: 'StatusChangeScope' }),
)

export type StatusChangeScope = v.InferOutput<typeof StatusChangeScopeSchema>

export const ChangeAlertStatusFilterInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ChangeAlertStatusFilterInfo' }),
)

export type ChangeAlertStatusFilterInfo = v.InferOutput<typeof ChangeAlertStatusFilterInfoSchema>

export const ChangeAlertStatusInfoSchema = v.pipe(
  v.partial(
    v.strictObject({ description: v.nullable(v.string()), userId: v.nullable(v.string()) }),
  ),
  v.metadata({ ref: 'ChangeAlertStatusInfo' }),
)

export type ChangeAlertStatusInfo = v.InferOutput<typeof ChangeAlertStatusInfoSchema>

export const ChangeAlertStatusMultipleInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      alertIds: v.nullable(v.array(v.string())),
      description: v.nullable(v.string()),
      userId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ChangeAlertStatusMultipleInfo' }),
)

export type ChangeAlertStatusMultipleInfo = v.InferOutput<
  typeof ChangeAlertStatusMultipleInfoSchema
>

export const ChannelPriceInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      smsPerMessage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      voicePerMinute: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'ChannelPriceInfo' }),
)

export type ChannelPriceInfo = v.InferOutput<typeof ChannelPriceInfoSchema>

export const ChannelTypesSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8), v.literal(16)]),
  v.metadata({ ref: 'ChannelTypes' }),
)

export type ChannelTypes = v.InferOutput<typeof ChannelTypesSchema>

export const DeviceTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.metadata({ ref: 'DeviceType' }),
)

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceSchema = v.pipe(
  v.partial(
    v.strictObject({
      appVersion: v.nullable(v.string()),
      deviceId: v.nullable(v.string()),
      name: v.nullable(v.string()),
      osVersion: v.nullable(v.string()),
      ringtone: v.nullable(v.string()),
      ringtoneDisabled: v.boolean(),
      type: DeviceTypeSchema,
    }),
  ),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const ContactAddressInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ContactAddressInfo' }),
)

export type ContactAddressInfo = v.InferOutput<typeof ContactAddressInfoSchema>

export const DeleteRangeInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeleteRangeInfo' }),
)

export type DeleteRangeInfo = v.InferOutput<typeof DeleteRangeInfoSchema>

export const DutyAuditReportFileInfoSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'DutyAuditReportFileInfo' }),
)

export type DutyAuditReportFileInfo = v.InferOutput<typeof DutyAuditReportFileInfoSchema>

export const DutySummaryInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DutySummaryInfo' }),
)

export type DutySummaryInfo = v.InferOutput<typeof DutySummaryInfoSchema>

export const ErrorResponseContentBaseSchema = v.pipe(
  v.partial(v.strictObject({ details: v.nullable(v.string()), message: v.nullable(v.string()) })),
  v.metadata({ ref: 'ErrorResponseContentBase' }),
)

export type ErrorResponseContentBase = v.InferOutput<typeof ErrorResponseContentBaseSchema>

export const ErrorResponseContentSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      details: v.nullable(v.string()),
      errors: v.nullable(v.array(ErrorResponseContentBaseSchema)),
      message: v.nullable(v.string()),
      requestId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ErrorResponseContent' }),
)

export type ErrorResponseContent = v.InferOutput<typeof ErrorResponseContentSchema>

export const EventStatusCodesSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(1000),
  ]),
  v.metadata({ ref: 'EventStatusCodes' }),
)

export type EventStatusCodes = v.InferOutput<typeof EventStatusCodesSchema>

export const EventFilterSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EventFilter' }),
)

export type EventFilter = v.InferOutput<typeof EventFilterSchema>

export const EventSeveritiesSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.metadata({ ref: 'EventSeverities' }),
)

export type EventSeverities = v.InferOutput<typeof EventSeveritiesSchema>

export const EventSourceEndpointTypesSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.metadata({ ref: 'EventSourceEndpointTypes' }),
)

export type EventSourceEndpointTypes = v.InferOutput<typeof EventSourceEndpointTypesSchema>

export const EventSourceEndpointInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EventSourceEndpointInfo' }),
)

export type EventSourceEndpointInfo = v.InferOutput<typeof EventSourceEndpointInfoSchema>

export const ScriptDescriptionDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.string()),
      name: v.nullable(v.string()),
      scriptType: v.nullable(v.string()),
      shortDescription: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ScriptDescriptionData' }),
)

export type ScriptDescriptionData = v.InferOutput<typeof ScriptDescriptionDataSchema>

export const ScriptLocalizationDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      configMetadata: v.nullable(v.any()),
      data: ScriptDescriptionDataSchema,
      language: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ScriptLocalizationDetail' }),
)

export type ScriptLocalizationDetail = v.InferOutput<typeof ScriptLocalizationDetailSchema>

export const InventoryScriptInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      config: v.nullable(v.any()),
      data: ScriptDescriptionDataSchema,
      eventPattern: v.nullable(v.any()),
      scriptId: v.nullable(v.string()),
      scriptLocalizationDetails: v.nullable(v.array(ScriptLocalizationDetailSchema)),
      scriptName: v.nullable(v.string()),
      visibility: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'InventoryScriptInfo' }),
)

export type InventoryScriptInfo = v.InferOutput<typeof InventoryScriptInfoSchema>

export const InvitedUserInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.nullable(v.string()),
      isInvite: v.boolean(),
      mail: v.nullable(v.string()),
      name: v.nullable(v.string()),
      roleId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'InvitedUserInfo' }),
)

export type InvitedUserInfo = v.InferOutput<typeof InvitedUserInfoSchema>

export const OverviewAlertSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OverviewAlert' }),
)

export type OverviewAlert = v.InferOutput<typeof OverviewAlertSchema>

export const OverviewAlertPagedResultsPublicSchema = v.pipe(
  v.partial(
    v.strictObject({
      continuationToken: PagedResultsPublicContinuationTokenSchema,
      hasMore: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      results: v.nullable(v.array(OverviewAlertSchema)),
    }),
  ),
  v.metadata({ ref: 'OverviewAlertPagedResultsPublic' }),
)

export type OverviewAlertPagedResultsPublic = v.InferOutput<
  typeof OverviewAlertPagedResultsPublicSchema
>

export const OverviewEventSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OverviewEvent' }),
)

export type OverviewEvent = v.InferOutput<typeof OverviewEventSchema>

export const OverviewEventPagedResultsPublicSchema = v.pipe(
  v.partial(
    v.strictObject({
      continuationToken: PagedResultsPublicContinuationTokenSchema,
      hasMore: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      results: v.nullable(v.array(OverviewEventSchema)),
    }),
  ),
  v.metadata({ ref: 'OverviewEventPagedResultsPublic' }),
)

export type OverviewEventPagedResultsPublic = v.InferOutput<
  typeof OverviewEventPagedResultsPublicSchema
>

export const PrepaidBalanceInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PrepaidBalanceInfo' }),
)

export type PrepaidBalanceInfo = v.InferOutput<typeof PrepaidBalanceInfoSchema>

export const PrepaidSettingsInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      topUpAmount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      topUpEnabled: v.boolean(),
      topUpLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'PrepaidSettingsInfo' }),
)

export type PrepaidSettingsInfo = v.InferOutput<typeof PrepaidSettingsInfoSchema>

export const PrepaidTransactionInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PrepaidTransactionInfo' }),
)

export type PrepaidTransactionInfo = v.InferOutput<typeof PrepaidTransactionInfoSchema>

export const RaiseAlertInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RaiseAlertInfo' }),
)

export type RaiseAlertInfo = v.InferOutput<typeof RaiseAlertInfoSchema>

export const ScheduleInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ScheduleInfo' }),
)

export type ScheduleInfo = v.InferOutput<typeof ScheduleInfoSchema>

export const ScriptInstanceCustomUserDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      customScriptDescription: v.nullable(v.string()),
      customScriptName: v.nullable(v.string()),
      instanceId: v.nullable(v.string()),
      scriptId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ScriptInstanceCustomUserData' }),
)

export type ScriptInstanceCustomUserData = v.InferOutput<typeof ScriptInstanceCustomUserDataSchema>

export const ScriptInstanceInfoRuntimeStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(-1)]),
  v.metadata({ ref: 'ScriptInstanceInfoRuntimeStatus' }),
)

export type ScriptInstanceInfoRuntimeStatus = v.InferOutput<
  typeof ScriptInstanceInfoRuntimeStatusSchema
>

export const ScriptInstanceInfoRuntimeInformationModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      status: ScriptInstanceInfoRuntimeStatusSchema,
      statusMessage: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ScriptInstanceInfoRuntimeInformationModel' }),
)

export type ScriptInstanceInfoRuntimeInformationModel = v.InferOutput<
  typeof ScriptInstanceInfoRuntimeInformationModelSchema
>

export const ScriptInstanceDetailsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ScriptInstanceDetails' }),
)

export type ScriptInstanceDetails = v.InferOutput<typeof ScriptInstanceDetailsSchema>

export const StringItemsWrapperSchema = v.pipe(
  v.partial(v.strictObject({ items: v.nullable(v.array(v.string())) })),
  v.metadata({ ref: 'StringItemsWrapper' }),
)

export type StringItemsWrapper = v.InferOutput<typeof StringItemsWrapperSchema>

export const SubscriptionFeatureSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.nullable(v.string()),
      type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      value: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SubscriptionFeature' }),
)

export type SubscriptionFeature = v.InferOutput<typeof SubscriptionFeatureSchema>

export const SubscriptionInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SubscriptionInfo' }),
)

export type SubscriptionInfo = v.InferOutput<typeof SubscriptionInfoSchema>

export const SubscriptionProfileSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()) })),
  v.metadata({ ref: 'SubscriptionProfile' }),
)

export type SubscriptionProfile = v.InferOutput<typeof SubscriptionProfileSchema>

export const TeamDutySummaryInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      dutyAssistEnabled: v.boolean(),
      dutySummaries: v.nullable(v.array(DutySummaryInfoSchema)),
    }),
  ),
  v.metadata({ ref: 'TeamDutySummaryInfo' }),
)

export type TeamDutySummaryInfo = v.InferOutput<typeof TeamDutySummaryInfoSchema>

export const TeamInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.nullable(v.string()),
      memberIds: v.nullable(v.array(v.string())),
      name: v.nullable(v.string()),
      subscriptionId: v.nullable(v.string()),
      timezone: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TeamInfo' }),
)

export type TeamInfo = v.InferOutput<typeof TeamInfoSchema>

export const TeamProfileSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()) })),
  v.metadata({ ref: 'TeamProfile' }),
)

export type TeamProfile = v.InferOutput<typeof TeamProfileSchema>

export const TeamSetupProgressSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TeamSetupProgress' }),
)

export type TeamSetupProgress = v.InferOutput<typeof TeamSetupProgressSchema>

export const UpdatePasswordInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      currentPassword: v.nullable(v.string()),
      newPassword: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'UpdatePasswordInfo' }),
)

export type UpdatePasswordInfo = v.InferOutput<typeof UpdatePasswordInfoSchema>

export const UserDutyInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserDutyInfo' }),
)

export type UserDutyInfo = v.InferOutput<typeof UserDutyInfoSchema>

export const UserImageSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserImage' }),
)

export type UserImage = v.InferOutput<typeof UserImageSchema>

export const UserInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserInfo' }),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const UserInvitationInfoSchema = v.pipe(
  v.partial(
    v.strictObject({ inviterId: v.nullable(v.string()), userMail: v.nullable(v.string()) }),
  ),
  v.metadata({ ref: 'UserInvitationInfo' }),
)

export type UserInvitationInfo = v.InferOutput<typeof UserInvitationInfoSchema>

export const UserInvitationResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      errorCode: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      errorMessage: v.nullable(v.string()),
      invitedUser: InvitedUserInfoSchema,
      success: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'UserInvitationResult' }),
)

export type UserInvitationResult = v.InferOutput<typeof UserInvitationResultSchema>

export const UserInviteSchema = v.pipe(
  v.partial(v.strictObject({ email: v.nullable(v.string()), roleId: v.nullable(v.string()) })),
  v.metadata({ ref: 'UserInvite' }),
)

export type UserInvite = v.InferOutput<typeof UserInviteSchema>

export const UserLicenseInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      currentUsers: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      isFree: v.boolean(),
      isTrial: v.boolean(),
      licensedUsers: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      planCode: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'UserLicenseInfo' }),
)

export type UserLicenseInfo = v.InferOutput<typeof UserLicenseInfoSchema>

export const UserMembershipSchema = v.pipe(
  v.partial(
    v.strictObject({
      isValid: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      roleId: v.nullable(v.string()),
      teamId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'UserMembership' }),
)

export type UserMembership = v.InferOutput<typeof UserMembershipSchema>

export const UserProfileSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()) })),
  v.metadata({ ref: 'UserProfile' }),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const UserSetupProgressSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserSetupProgress' }),
)

export type UserSetupProgress = v.InferOutput<typeof UserSetupProgressSchema>

export const UsersInvitationSchema = v.pipe(
  v.partial(
    v.strictObject({
      inviterId: v.nullable(v.string()),
      invites: v.nullable(v.array(UserInviteSchema)),
    }),
  ),
  v.metadata({ ref: 'UsersInvitation' }),
)

export type UsersInvitation = v.InferOutput<typeof UsersInvitationSchema>

export const WebhookBaseInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      externalAddress: v.nullable(v.string()),
      name: v.nullable(v.string()),
      teamId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'WebhookBaseInfo' }),
)

export type WebhookBaseInfo = v.InferOutput<typeof WebhookBaseInfoSchema>

export const WebhookInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      enabled: v.boolean(),
      externalAddress: v.nullable(v.string()),
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
      subscriptionId: v.nullable(v.string()),
      teamId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'WebhookInfo' }),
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
