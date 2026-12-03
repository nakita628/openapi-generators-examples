import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AlertAnnotationInfoSchema = z.strictObject({
  annotationType: z.int32().exactOptional(),
  id: z.string().nullable().exactOptional(),
  text: z.string().nullable().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type AlertAnnotationInfo = z.infer<typeof AlertAnnotationInfoSchema>

export const EncodingSchema = z.union([z.literal(0), z.literal(1)])

export type Encoding = z.infer<typeof EncodingSchema>

export const AlertAttachmentSchema = z.strictObject({
  content: z.string().nullable().exactOptional(),
  contentType: z.string().nullable().exactOptional(),
  encoding: EncodingSchema.exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type AlertAttachment = z.infer<typeof AlertAttachmentSchema>

export const AlertAttachmentInfoSchema = z.strictObject({
  contentType: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type AlertAttachmentInfo = z.infer<typeof AlertAttachmentInfoSchema>

export const AlertAuditReportFileInfoSchema = z.strictObject({})

export type AlertAuditReportFileInfo = z.infer<typeof AlertAuditReportFileInfoSchema>

export const AlertCountsSchema = z.strictObject({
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

export type AlertCounts = z.infer<typeof AlertCountsSchema>

export const AlertDeliveryStatusCodesSchema = z.union([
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

export type AlertDeliveryStatusCodes = z.infer<typeof AlertDeliveryStatusCodesSchema>

export const UserDeliveryStatusInfoCodesSchema = z.union([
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

export type UserDeliveryStatusInfoCodes = z.infer<typeof UserDeliveryStatusInfoCodesSchema>

export const UserDeliveryStatusInfoSchema = z.strictObject({
  statusCode: UserDeliveryStatusInfoCodesSchema.exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type UserDeliveryStatusInfo = z.infer<typeof UserDeliveryStatusInfoSchema>

export const AlertDeliveryStatusInfoSchema = z.strictObject({
  statusCode: AlertDeliveryStatusCodesSchema.exactOptional(),
  users: z.array(UserDeliveryStatusInfoSchema).nullable().exactOptional(),
})

export type AlertDeliveryStatusInfo = z.infer<typeof AlertDeliveryStatusInfoSchema>

export const AlertFilterActionsSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type AlertFilterActions = z.infer<typeof AlertFilterActionsSchema>

export const AlertFilterModesSchema = z.union([z.literal(0), z.literal(1)])

export type AlertFilterModes = z.infer<typeof AlertFilterModesSchema>

export const PagedResultsPublicContinuationTokenSchema = z.strictObject({
  nextPartitionKey: z.string().nullable().exactOptional(),
  nextRowKey: z.string().nullable().exactOptional(),
  nextTableName: z.string().nullable().exactOptional(),
})

export type PagedResultsPublicContinuationToken = z.infer<
  typeof PagedResultsPublicContinuationTokenSchema
>

export const AlertStatusCodesSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(4),
  z.literal(8),
  z.literal(16),
  z.literal(32),
])

export type AlertStatusCodes = z.infer<typeof AlertStatusCodesSchema>

export const AlertFilterPublicSchema = z.strictObject({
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

export type AlertFilterPublic = z.infer<typeof AlertFilterPublicSchema>

export const AlertHistoryInfoUserEntryTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
  z.literal(7),
])

export type AlertHistoryInfoUserEntryType = z.infer<typeof AlertHistoryInfoUserEntryTypeSchema>

export const AlertHistoryInfoEntrySchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  type: AlertHistoryInfoUserEntryTypeSchema.exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type AlertHistoryInfoEntry = z.infer<typeof AlertHistoryInfoEntrySchema>

export const AlertHistoryInfoDetailedSchema = z.strictObject({
  acknowledged: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  acknowledgedgements: z.array(z.string()).nullable().exactOptional(),
  closed: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  closedBy: z.string().nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  historyEntries: z.array(AlertHistoryInfoEntrySchema).nullable().exactOptional(),
})

export type AlertHistoryInfoDetailed = z.infer<typeof AlertHistoryInfoDetailedSchema>

export const EventSourceTypesSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
])

export type EventSourceTypes = z.infer<typeof EventSourceTypesSchema>

export const EventParameterTypesSchema = z.union([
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

export type EventParameterTypes = z.infer<typeof EventParameterTypesSchema>

export const EventParameterInfoSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  type: EventParameterTypesSchema.exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type EventParameterInfo = z.infer<typeof EventParameterInfoSchema>

export const AlertSeveritiesSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type AlertSeverities = z.infer<typeof AlertSeveritiesSchema>

export const AlertInfoSchema = z.strictObject({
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

export type AlertInfo = z.infer<typeof AlertInfoSchema>

export const AlertNotificationInfoChannelTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(4),
  z.literal(8),
  z.literal(16),
])

export type AlertNotificationInfoChannelType = z.infer<
  typeof AlertNotificationInfoChannelTypeSchema
>

export const AlertNotificationInfoMessageStatusSchema = z.union([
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

export type AlertNotificationInfoMessageStatus = z.infer<
  typeof AlertNotificationInfoMessageStatusSchema
>

export const AlertNotificationInfoUserStatusSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
])

export type AlertNotificationInfoUserStatus = z.infer<typeof AlertNotificationInfoUserStatusSchema>

export const AlertNotificationInfoSchema = z.strictObject({
  address: z.string().nullable().exactOptional(),
  channelType: AlertNotificationInfoChannelTypeSchema.exactOptional(),
  deviceName: z.string().nullable().exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  messageStatus: AlertNotificationInfoMessageStatusSchema.exactOptional(),
  userId: z.string().nullable().exactOptional(),
  userStatus: AlertNotificationInfoUserStatusSchema.exactOptional(),
})

export type AlertNotificationInfo = z.infer<typeof AlertNotificationInfoSchema>

export const AlertReportSchema = z.strictObject({
  last24Hours: AlertCountsSchema.exactOptional(),
  subscriptionId: z.string().nullable().exactOptional(),
  teamCurrentDuty: AlertCountsSchema.exactOptional(),
  teamId: z.string().nullable().exactOptional(),
  teamLastDuty: AlertCountsSchema.exactOptional(),
  userId: z.string().nullable().exactOptional(),
  userLastDutyChange: AlertCountsSchema.exactOptional(),
})

export type AlertReport = z.infer<typeof AlertReportSchema>

export const AlertResponseModesSchema = z.union([z.literal(2), z.literal(4)])

export type AlertResponseModes = z.infer<typeof AlertResponseModesSchema>

export const TeamCategoryOptOutModesSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type TeamCategoryOptOutModes = z.infer<typeof TeamCategoryOptOutModesSchema>

export const PersistentNotificationModesSchema = z.union([z.literal(0), z.literal(1)])

export type PersistentNotificationModes = z.infer<typeof PersistentNotificationModesSchema>

export const AlertSettingsSchema = z.strictObject({
  filterAction: AlertFilterActionsSchema.exactOptional(),
  filterMode: AlertFilterModesSchema.exactOptional(),
  optOutMode: TeamCategoryOptOutModesSchema.exactOptional(),
  persistentNotificicationMode: PersistentNotificationModesSchema.exactOptional(),
  responseMode: AlertResponseModesSchema.exactOptional(),
  responseTime: z.int32().exactOptional(),
})

export type AlertSettings = z.infer<typeof AlertSettingsSchema>

export const CategoryAugmentationTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
])

export type CategoryAugmentationType = z.infer<typeof CategoryAugmentationTypeSchema>

export const CategoryAugmentationSchema = z.strictObject({
  enabled: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  type: CategoryAugmentationTypeSchema.exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type CategoryAugmentation = z.infer<typeof CategoryAugmentationSchema>

export const KeywordMatchingTypeSchema = z.union([z.literal(0), z.literal(1)])

export type KeywordMatchingType = z.infer<typeof KeywordMatchingTypeSchema>

export const CategoryInfoOptionsSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(4),
  z.literal(8),
])

export type CategoryInfoOptions = z.infer<typeof CategoryInfoOptionsSchema>

export const CategoryInfoSchema = z.strictObject({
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

export type CategoryInfo = z.infer<typeof CategoryInfoSchema>

export const CategoryMetricsSchema = z.strictObject({
  categoryId: z.string().nullable().exactOptional(),
  last24Hours: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastAlert: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  subscriberCount: z.int32().exactOptional(),
})

export type CategoryMetrics = z.infer<typeof CategoryMetricsSchema>

export const CategorySubscriptionStatusSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type CategorySubscriptionStatus = z.infer<typeof CategorySubscriptionStatusSchema>

export const CategorySubscriptionInfoSchema = z.strictObject({
  status: CategorySubscriptionStatusSchema.exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type CategorySubscriptionInfo = z.infer<typeof CategorySubscriptionInfoSchema>

export const StatusChangeScopeSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type StatusChangeScope = z.infer<typeof StatusChangeScopeSchema>

export const ChangeAlertStatusFilterInfoSchema = z.strictObject({
  categoryIds: z.array(z.string()).nullable().exactOptional(),
  maxDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  minDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  scope: StatusChangeScopeSchema.exactOptional(),
  teamIds: z.array(z.string()).nullable().exactOptional(),
})

export type ChangeAlertStatusFilterInfo = z.infer<typeof ChangeAlertStatusFilterInfoSchema>

export const ChangeAlertStatusInfoSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type ChangeAlertStatusInfo = z.infer<typeof ChangeAlertStatusInfoSchema>

export const ChangeAlertStatusMultipleInfoSchema = z.strictObject({
  alertIds: z.array(z.string()).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type ChangeAlertStatusMultipleInfo = z.infer<typeof ChangeAlertStatusMultipleInfoSchema>

export const ChannelPriceInfoSchema = z.strictObject({
  smsPerMessage: z.int32().exactOptional(),
  voicePerMinute: z.int32().exactOptional(),
})

export type ChannelPriceInfo = z.infer<typeof ChannelPriceInfoSchema>

export const ChannelTypesSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(4),
  z.literal(8),
  z.literal(16),
])

export type ChannelTypes = z.infer<typeof ChannelTypesSchema>

export const DeviceTypeSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const DeviceSchema = z.strictObject({
  appVersion: z.string().nullable().exactOptional(),
  deviceId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  osVersion: z.string().nullable().exactOptional(),
  ringtone: z.string().nullable().exactOptional(),
  ringtoneDisabled: z.boolean().exactOptional(),
  type: DeviceTypeSchema.exactOptional(),
})

export type Device = z.infer<typeof DeviceSchema>

export const ContactAddressInfoSchema = z.strictObject({
  address: z.string().nullable().exactOptional(),
  channel: ChannelTypesSchema.exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  device: DeviceSchema.exactOptional(),
  id: z.string().nullable().exactOptional(),
  lastUpdated: z.iso.datetime({ offset: true }).exactOptional(),
  options: z.int32().exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type ContactAddressInfo = z.infer<typeof ContactAddressInfoSchema>

export const DeleteRangeInfoSchema = z.strictObject({
  from: z.iso.datetime({ offset: true }).exactOptional(),
  to: z.iso.datetime({ offset: true }).exactOptional(),
})

export type DeleteRangeInfo = z.infer<typeof DeleteRangeInfoSchema>

export const DutyAuditReportFileInfoSchema = z.strictObject({})

export type DutyAuditReportFileInfo = z.infer<typeof DutyAuditReportFileInfoSchema>

export const DutySummaryInfoSchema = z.strictObject({
  dutyEnd: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  dutyId: z.string().nullable().exactOptional(),
  dutyStart: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type DutySummaryInfo = z.infer<typeof DutySummaryInfoSchema>

export const ErrorResponseContentBaseSchema = z.strictObject({
  details: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
})

export type ErrorResponseContentBase = z.infer<typeof ErrorResponseContentBaseSchema>

export const ErrorResponseContentSchema = z.strictObject({
  code: z.int32().exactOptional(),
  details: z.string().nullable().exactOptional(),
  errors: z.array(ErrorResponseContentBaseSchema).nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  requestId: z.string().nullable().exactOptional(),
})

export type ErrorResponseContent = z.infer<typeof ErrorResponseContentSchema>

export const EventStatusCodesSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
  z.literal(1000),
])

export type EventStatusCodes = z.infer<typeof EventStatusCodesSchema>

export const EventFilterSchema = z.strictObject({
  continuationToken: PagedResultsPublicContinuationTokenSchema.exactOptional(),
  eventStatusCode: EventStatusCodesSchema.exactOptional(),
  maxCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  minCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  modifiedSince: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  teamId: z.string().nullable().exactOptional(),
  textToSearch: z.string().nullable().exactOptional(),
})

export type EventFilter = z.infer<typeof EventFilterSchema>

export const EventSeveritiesSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type EventSeverities = z.infer<typeof EventSeveritiesSchema>

export const EventSourceEndpointTypesSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
])

export type EventSourceEndpointTypes = z.infer<typeof EventSourceEndpointTypesSchema>

export const EventSourceEndpointInfoSchema = z.strictObject({
  address: z.string().nullable().exactOptional(),
  groupId: z.string().nullable().exactOptional(),
  lastEventRaised: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  subscriptionId: z.string().nullable().exactOptional(),
  teamId: z.string().nullable().exactOptional(),
  type: EventSourceEndpointTypesSchema.exactOptional(),
})

export type EventSourceEndpointInfo = z.infer<typeof EventSourceEndpointInfoSchema>

export const ScriptDescriptionDataSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  scriptType: z.string().nullable().exactOptional(),
  shortDescription: z.string().nullable().exactOptional(),
})

export type ScriptDescriptionData = z.infer<typeof ScriptDescriptionDataSchema>

export const ScriptLocalizationDetailSchema = z.strictObject({
  configMetadata: z.any().nullable().exactOptional(),
  data: ScriptDescriptionDataSchema.exactOptional(),
  language: z.string().nullable().exactOptional(),
})

export type ScriptLocalizationDetail = z.infer<typeof ScriptLocalizationDetailSchema>

export const InventoryScriptInfoSchema = z.strictObject({
  config: z.any().nullable().exactOptional(),
  data: ScriptDescriptionDataSchema.exactOptional(),
  eventPattern: z.any().nullable().exactOptional(),
  scriptId: z.string().nullable().exactOptional(),
  scriptLocalizationDetails: z.array(ScriptLocalizationDetailSchema).nullable().exactOptional(),
  scriptName: z.string().nullable().exactOptional(),
  visibility: z.string().nullable().exactOptional(),
})

export type InventoryScriptInfo = z.infer<typeof InventoryScriptInfoSchema>

export const InvitedUserInfoSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  isInvite: z.boolean().exactOptional(),
  mail: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  roleId: z.string().nullable().exactOptional(),
})

export type InvitedUserInfo = z.infer<typeof InvitedUserInfoSchema>

export const OverviewAlertSchema = z.strictObject({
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

export type OverviewAlert = z.infer<typeof OverviewAlertSchema>

export const OverviewAlertPagedResultsPublicSchema = z.strictObject({
  continuationToken: PagedResultsPublicContinuationTokenSchema.exactOptional(),
  hasMore: z.boolean().meta({ readOnly: true }).exactOptional(),
  results: z.array(OverviewAlertSchema).nullable().exactOptional(),
})

export type OverviewAlertPagedResultsPublic = z.infer<typeof OverviewAlertPagedResultsPublicSchema>

export const OverviewEventSchema = z.strictObject({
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

export type OverviewEvent = z.infer<typeof OverviewEventSchema>

export const OverviewEventPagedResultsPublicSchema = z.strictObject({
  continuationToken: PagedResultsPublicContinuationTokenSchema.exactOptional(),
  hasMore: z.boolean().meta({ readOnly: true }).exactOptional(),
  results: z.array(OverviewEventSchema).nullable().exactOptional(),
})

export type OverviewEventPagedResultsPublic = z.infer<typeof OverviewEventPagedResultsPublicSchema>

export const PrepaidBalanceInfoSchema = z.strictObject({
  balance: z.int32().exactOptional(),
  latestTopUp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  pendingTransaction: z.boolean().exactOptional(),
})

export type PrepaidBalanceInfo = z.infer<typeof PrepaidBalanceInfoSchema>

export const PrepaidSettingsInfoSchema = z.strictObject({
  topUpAmount: z.int32().exactOptional(),
  topUpEnabled: z.boolean().exactOptional(),
  topUpLimit: z.int32().exactOptional(),
})

export type PrepaidSettingsInfo = z.infer<typeof PrepaidSettingsInfoSchema>

export const PrepaidTransactionInfoSchema = z.strictObject({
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

export type PrepaidTransactionInfo = z.infer<typeof PrepaidTransactionInfoSchema>

export const RaiseAlertInfoSchema = z.strictObject({
  attachments: z.array(AlertAttachmentSchema).nullable().exactOptional(),
  category: z.string().nullable().exactOptional(),
  externalId: z.string().nullable().exactOptional(),
  flags: z.int32().exactOptional(),
  parameters: z.array(EventParameterInfoSchema).nullable().exactOptional(),
  severity: AlertSeveritiesSchema.exactOptional(),
  text: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type RaiseAlertInfo = z.infer<typeof RaiseAlertInfoSchema>

export const ScheduleInfoSchema = z.strictObject({
  end: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.string().nullable().exactOptional(),
  options: z.int32().exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type ScheduleInfo = z.infer<typeof ScheduleInfoSchema>

export const ScriptInstanceCustomUserDataSchema = z.strictObject({
  customScriptDescription: z.string().nullable().exactOptional(),
  customScriptName: z.string().nullable().exactOptional(),
  instanceId: z.string().nullable().exactOptional(),
  scriptId: z.string().nullable().exactOptional(),
})

export type ScriptInstanceCustomUserData = z.infer<typeof ScriptInstanceCustomUserDataSchema>

export const ScriptInstanceInfoRuntimeStatusSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(-1),
])

export type ScriptInstanceInfoRuntimeStatus = z.infer<typeof ScriptInstanceInfoRuntimeStatusSchema>

export const ScriptInstanceInfoRuntimeInformationModelSchema = z.strictObject({
  status: ScriptInstanceInfoRuntimeStatusSchema.exactOptional(),
  statusMessage: z.string().nullable().exactOptional(),
})

export type ScriptInstanceInfoRuntimeInformationModel = z.infer<
  typeof ScriptInstanceInfoRuntimeInformationModelSchema
>

export const ScriptInstanceDetailsSchema = z.strictObject({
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

export type ScriptInstanceDetails = z.infer<typeof ScriptInstanceDetailsSchema>

export const StringItemsWrapperSchema = z.strictObject({
  items: z.array(z.string()).nullable().exactOptional(),
})

export type StringItemsWrapper = z.infer<typeof StringItemsWrapperSchema>

export const SubscriptionFeatureSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  type: z.int32().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type SubscriptionFeature = z.infer<typeof SubscriptionFeatureSchema>

export const SubscriptionInfoSchema = z.strictObject({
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

export type SubscriptionInfo = z.infer<typeof SubscriptionInfoSchema>

export const SubscriptionProfileSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
})

export type SubscriptionProfile = z.infer<typeof SubscriptionProfileSchema>

export const TeamDutySummaryInfoSchema = z.strictObject({
  dutyAssistEnabled: z.boolean().exactOptional(),
  dutySummaries: z.array(DutySummaryInfoSchema).nullable().exactOptional(),
})

export type TeamDutySummaryInfo = z.infer<typeof TeamDutySummaryInfoSchema>

export const TeamInfoSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  memberIds: z.array(z.string()).nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  subscriptionId: z.string().nullable().exactOptional(),
  timezone: z.string().nullable().exactOptional(),
})

export type TeamInfo = z.infer<typeof TeamInfoSchema>

export const TeamProfileSchema = z.strictObject({ name: z.string().nullable().exactOptional() })

export type TeamProfile = z.infer<typeof TeamProfileSchema>

export const TeamSetupProgressSchema = z.strictObject({
  completedSteps: z.array(z.string()).nullable().exactOptional(),
  teamId: z.string().nullable().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TeamSetupProgress = z.infer<typeof TeamSetupProgressSchema>

export const UpdatePasswordInfoSchema = z.strictObject({
  currentPassword: z.string().nullable().exactOptional(),
  newPassword: z.string().nullable().exactOptional(),
})

export type UpdatePasswordInfo = z.infer<typeof UpdatePasswordInfoSchema>

export const UserDutyInfoSchema = z.strictObject({
  lastStatusChange: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  onDuty: z.boolean().exactOptional(),
  onManagerDuty: z.boolean().exactOptional(),
  overdue: z.boolean().exactOptional(),
})

export type UserDutyInfo = z.infer<typeof UserDutyInfoSchema>

export const UserImageSchema = z.strictObject({
  content: z.string().nullable().exactOptional(),
  contentDisposition: z.string().nullable().exactOptional(),
  contentEncoding: z.string().nullable().exactOptional(),
  contentType: z.string().nullable().exactOptional(),
  lastModified: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type UserImage = z.infer<typeof UserImageSchema>

export const UserInfoSchema = z.strictObject({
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

export type UserInfo = z.infer<typeof UserInfoSchema>

export const UserInvitationInfoSchema = z.strictObject({
  inviterId: z.string().nullable().exactOptional(),
  userMail: z.string().nullable().exactOptional(),
})

export type UserInvitationInfo = z.infer<typeof UserInvitationInfoSchema>

export const UserInvitationResultSchema = z.strictObject({
  errorCode: z.int32().nullable().exactOptional(),
  errorMessage: z.string().nullable().exactOptional(),
  invitedUser: InvitedUserInfoSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type UserInvitationResult = z.infer<typeof UserInvitationResultSchema>

export const UserInviteSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  roleId: z.string().nullable().exactOptional(),
})

export type UserInvite = z.infer<typeof UserInviteSchema>

export const UserLicenseInfoSchema = z.strictObject({
  currentUsers: z.int32().exactOptional(),
  isFree: z.boolean().exactOptional(),
  isTrial: z.boolean().exactOptional(),
  licensedUsers: z.int32().exactOptional(),
  planCode: z.string().nullable().exactOptional(),
})

export type UserLicenseInfo = z.infer<typeof UserLicenseInfoSchema>

export const UserMembershipSchema = z.strictObject({
  isValid: z.boolean().meta({ readOnly: true }).exactOptional(),
  roleId: z.string().nullable().exactOptional(),
  teamId: z.string().nullable().exactOptional(),
})

export type UserMembership = z.infer<typeof UserMembershipSchema>

export const UserProfileSchema = z.strictObject({ name: z.string().nullable().exactOptional() })

export type UserProfile = z.infer<typeof UserProfileSchema>

export const UserSetupProgressSchema = z.strictObject({
  completedSteps: z.array(z.string()).nullable().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type UserSetupProgress = z.infer<typeof UserSetupProgressSchema>

export const UsersInvitationSchema = z.strictObject({
  inviterId: z.string().nullable().exactOptional(),
  invites: z.array(UserInviteSchema).nullable().exactOptional(),
})

export type UsersInvitation = z.infer<typeof UsersInvitationSchema>

export const WebhookBaseInfoSchema = z.strictObject({
  externalAddress: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  teamId: z.string().nullable().exactOptional(),
})

export type WebhookBaseInfo = z.infer<typeof WebhookBaseInfoSchema>

export const WebhookInfoSchema = z.strictObject({
  enabled: z.boolean().exactOptional(),
  externalAddress: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  subscriptionId: z.string().nullable().exactOptional(),
  teamId: z.string().nullable().exactOptional(),
})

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

export const postAlertsHandler = defineHandler({
  json: RaiseAlertInfoSchema,
  response: AlertInfoSchema,
})

export const postAlertsAcknowledgeAllHandler = defineHandler({
  query: z.object({ userId: z.string().exactOptional() }),
  json: ChangeAlertStatusFilterInfoSchema,
})

export const postAlertsAcknowledgeMultipleHandler = defineHandler({
  json: ChangeAlertStatusMultipleInfoSchema,
})

export const postAlertsCloseAllHandler = defineHandler({
  query: z.object({ userId: z.string().exactOptional() }),
  json: ChangeAlertStatusFilterInfoSchema,
})

export const postAlertsCloseMultipleHandler = defineHandler({
  json: ChangeAlertStatusMultipleInfoSchema,
})

export const postAlertsPagedHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    userId: z.string().exactOptional(),
  }),
  json: AlertFilterPublicSchema,
  response: OverviewAlertPagedResultsPublicSchema,
})

export const getAlertsReportHandler = defineHandler({
  query: z.object({ userId: z.string().exactOptional() }),
  response: AlertReportSchema,
})

export const postAlertsUndoAcknowledgeMultipleHandler = defineHandler({
  json: ChangeAlertStatusMultipleInfoSchema,
})

export const postAlertsUndoCloseMultipleHandler = defineHandler({
  json: ChangeAlertStatusMultipleInfoSchema,
})

export const getAlertsAlertIdHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  response: AlertInfoSchema,
})

export const postAlertsAlertIdAcknowledgeHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  json: ChangeAlertStatusInfoSchema,
  response: AlertInfoSchema,
})

export const postAlertsAlertIdAnnotateHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  json: AlertAnnotationInfoSchema,
  response: AlertAnnotationInfoSchema,
})

export const getAlertsAlertIdAnnotationsHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  response: z.array(AlertAnnotationInfoSchema),
})

export const getAlertsAlertIdAttachmentsHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  response: z.array(AlertAttachmentInfoSchema),
})

export const getAlertsAlertIdAttachmentsAttachmentIdHandler = defineHandler({
  param: z.object({ alertId: z.string(), attachmentId: z.string() }),
  query: z.object({
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    scale: z.stringbool().default(true).exactOptional(),
  }),
  response: z.file(),
})

export const postAlertsAlertIdCloseHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  json: ChangeAlertStatusInfoSchema,
  response: AlertInfoSchema,
})

export const getAlertsAlertIdNotificationsHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  response: z.array(AlertNotificationInfoSchema),
})

export const getAlertsAlertIdOverviewHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  response: OverviewAlertSchema,
})

export const postAlertsAlertIdUndoAcknowledgeHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  json: ChangeAlertStatusInfoSchema,
  response: OverviewAlertSchema,
})

export const postAlertsAlertIdUndoCloseHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  json: ChangeAlertStatusInfoSchema,
  response: OverviewAlertSchema,
})

export const getCategoriesImagesHandler = defineHandler({ response: z.array(z.string()) })

export const getCategoriesTeamIdHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: z.array(CategoryInfoSchema),
})

export const postCategoriesTeamIdHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  json: CategoryInfoSchema,
  response: CategoryInfoSchema,
})

export const getCategoriesTeamIdMetricsHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: z.array(CategoryMetricsSchema),
})

export const getCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: z.object({ teamId: z.string(), categoryId: z.string() }),
  response: CategoryInfoSchema,
})

export const putCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: z.object({ teamId: z.string(), categoryId: z.string() }),
  json: CategoryInfoSchema,
  response: CategoryInfoSchema,
})

export const deleteCategoriesTeamIdCategoryIdHandler = defineHandler({
  param: z.object({ teamId: z.string(), categoryId: z.string() }),
})

export const getCategoriesTeamIdCategoryIdMetricsHandler = defineHandler({
  param: z.object({ teamId: z.string(), categoryId: z.string() }),
  response: CategoryMetricsSchema,
})

export const getCategoriesTeamIdCategoryIdSubscriptionsHandler = defineHandler({
  param: z.object({ teamId: z.string(), categoryId: z.string() }),
  response: z.array(CategorySubscriptionInfoSchema),
})

export const postCategoriesTeamIdCategoryIdSubscriptionsHandler = defineHandler({
  param: z.object({ teamId: z.string(), categoryId: z.string() }),
  json: z.array(CategorySubscriptionInfoSchema),
  response: z.array(CategorySubscriptionInfoSchema),
})

export const postEventsPagedHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  json: EventFilterSchema,
  response: OverviewEventPagedResultsPublicSchema,
})

export const getEventsEventIdOverviewHandler = defineHandler({
  param: z.object({ eventId: z.string() }),
  response: OverviewEventSchema,
})

export const getEventsEventIdParametersHandler = defineHandler({
  param: z.object({ eventId: z.string() }),
  response: z.array(EventParameterInfoSchema),
})

export const getPrepaidBalanceHandler = defineHandler({ response: PrepaidBalanceInfoSchema })

export const getPrepaidSettingsHandler = defineHandler({ response: PrepaidSettingsInfoSchema })

export const putPrepaidSettingsHandler = defineHandler({
  json: PrepaidSettingsInfoSchema,
  response: PrepaidSettingsInfoSchema,
})

export const getPrepaidTransactionsHandler = defineHandler({
  response: z.array(PrepaidTransactionInfoSchema),
})

export const getScriptsInstancesHandler = defineHandler({
  query: z.object({ teamId: z.string().exactOptional() }),
  response: z.array(ScriptInstanceDetailsSchema),
})

export const postScriptsInstancesHandler = defineHandler({
  json: ScriptInstanceDetailsSchema,
  response: ScriptInstanceDetailsSchema,
})

export const getScriptsInstancesInstanceIdHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
  response: ScriptInstanceDetailsSchema,
})

export const putScriptsInstancesInstanceIdHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
  json: ScriptInstanceDetailsSchema,
  response: ScriptInstanceDetailsSchema,
})

export const deleteScriptsInstancesInstanceIdHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
})

export const putScriptsInstancesInstanceIdDataHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
  json: ScriptInstanceCustomUserDataSchema,
  response: ScriptInstanceDetailsSchema,
})

export const postScriptsInstancesInstanceIdDisableHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
  response: ScriptInstanceDetailsSchema,
})

export const postScriptsInstancesInstanceIdEnableHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
  response: ScriptInstanceDetailsSchema,
})

export const getScriptsInventoryHandler = defineHandler({
  response: z.array(InventoryScriptInfoSchema),
})

export const getScriptsInventoryParsedHandler = defineHandler({
  query: z.object({ language: z.string().exactOptional() }),
  response: z.array(InventoryScriptInfoSchema),
})

export const getScriptsInventoryParsedScriptIdHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
  query: z.object({ language: z.string().exactOptional() }),
  response: ScriptInstanceDetailsSchema,
})

export const getSubscriptionsHandler = defineHandler({ response: z.array(SubscriptionInfoSchema) })

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  response: SubscriptionInfoSchema,
})

export const getSubscriptionsSubscriptionIdChannelPricesHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  response: ChannelPriceInfoSchema,
})

export const getSubscriptionsSubscriptionIdFeaturesHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  response: z.array(SubscriptionFeatureSchema),
})

export const getSubscriptionsSubscriptionIdPrepaidBalanceHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  response: PrepaidBalanceInfoSchema,
})

export const getSubscriptionsSubscriptionIdPrepaidSettingsHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  response: PrepaidSettingsInfoSchema,
})

export const putSubscriptionsSubscriptionIdPrepaidSettingsHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  json: PrepaidSettingsInfoSchema,
  response: PrepaidSettingsInfoSchema,
})

export const getSubscriptionsSubscriptionIdPrepaidTransactionsHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  response: z.array(PrepaidTransactionInfoSchema),
})

export const putSubscriptionsSubscriptionIdProfileHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  json: SubscriptionProfileSchema,
  response: SubscriptionInfoSchema,
})

export const getSubscriptionsSubscriptionIdTeamsHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  response: z.array(TeamInfoSchema),
})

export const getSubscriptionsSubscriptionIdUserLicensesHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  response: UserLicenseInfoSchema,
})

export const getTeamsHandler = defineHandler({ response: z.array(TeamInfoSchema) })

export const getTeamsTeamIdHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: TeamInfoSchema,
})

export const getTeamsTeamIdAlertReportsHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: z.array(AlertAuditReportFileInfoSchema),
})

export const getTeamsTeamIdAlertReportsFileNameHandler = defineHandler({
  param: z.object({ teamId: z.string(), fileName: z.string() }),
  response: z.file(),
})

export const getTeamsTeamIdAlertSettingsHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: AlertSettingsSchema,
})

export const postTeamsTeamIdAlertSettingsHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  json: AlertSettingsSchema,
  response: AlertSettingsSchema,
})

export const getTeamsTeamIdDutyReportsHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: z.array(DutyAuditReportFileInfoSchema),
})

export const getTeamsTeamIdDutyReportsFileNameHandler = defineHandler({
  param: z.object({ teamId: z.string(), fileName: z.string() }),
  response: z.file(),
})

export const getTeamsTeamIdDutysummaryHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  query: z.object({ lastTwoDuties: z.stringbool().exactOptional() }),
  response: TeamDutySummaryInfoSchema,
})

export const getTeamsTeamIdEventSourcesHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: z.array(EventSourceEndpointInfoSchema),
})

export const getTeamsTeamIdMembershipsHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: z.array(InvitedUserInfoSchema),
})

export const postTeamsTeamIdMembershipsHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  json: UsersInvitationSchema,
  response: z.array(UserInvitationResultSchema),
})

export const postTeamsTeamIdMembershipsResendInviteMailHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  json: UserInvitationInfoSchema,
  response: z.string(),
})

export const putTeamsTeamIdMembershipsUserIdHandler = defineHandler({
  param: z.object({ teamId: z.string(), userId: z.string() }),
  query: z.object({ requesterUserId: z.string().exactOptional() }),
  json: UserMembershipSchema,
  response: z.union([UserInfoSchema, ErrorResponseContentSchema]),
})

export const deleteTeamsTeamIdMembershipsUserIdHandler = defineHandler({
  param: z.object({ teamId: z.string(), userId: z.string() }),
  query: z.object({ requesterUserId: z.string().exactOptional() }),
  response: z.string(),
})

export const putTeamsTeamIdProfileHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  json: TeamProfileSchema,
  response: TeamInfoSchema,
})

export const getTeamsTeamIdSchedulesHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  query: z.object({
    UserId: z.string().exactOptional(),
    MinDate: z.iso.datetime({ offset: true }).exactOptional(),
    Limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(ScheduleInfoSchema),
})

export const postTeamsTeamIdSchedulesHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  json: ScheduleInfoSchema,
  response: ScheduleInfoSchema,
})

export const postTeamsTeamIdSchedulesDeleteRangeHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  json: DeleteRangeInfoSchema,
  response: z.array(ScheduleInfoSchema),
})

export const postTeamsTeamIdSchedulesMultipleHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  query: z.object({ overrideExisting: z.stringbool().exactOptional() }),
  json: z.array(ScheduleInfoSchema),
  response: z.array(ScheduleInfoSchema),
})

export const deleteTeamsTeamIdSchedulesDutyIdHandler = defineHandler({
  param: z.object({ teamId: z.string(), dutyId: z.string() }),
})

export const getTeamsTeamIdSchedulesScheduleIdHandler = defineHandler({
  param: z.object({ teamId: z.string(), scheduleId: z.string() }),
  response: ScheduleInfoSchema,
})

export const getTeamsTeamIdSetupProgressHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: TeamSetupProgressSchema,
})

export const getUsersHandler = defineHandler({ response: z.array(UserInfoSchema) })

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: UserInfoSchema,
})

export const putUsersUserIdChangePasswordHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: UpdatePasswordInfoSchema,
})

export const postUsersUserIdCheckPermissionsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({ teamId: z.string().exactOptional() }),
  json: StringItemsWrapperSchema,
  response: UserImageSchema,
})

export const getUsersUserIdDutyStatusHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: UserDutyInfoSchema,
})

export const getUsersUserIdImageHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: UserImageSchema,
})

export const postUsersUserIdImageHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const putUsersUserIdProfileHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: UserProfileSchema,
  response: UserInfoSchema,
})

export const postUsersUserIdPunchInHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: UserDutyInfoSchema,
})

export const postUsersUserIdPunchInAsManagerHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: UserDutyInfoSchema,
})

export const postUsersUserIdPunchOutHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: UserDutyInfoSchema,
})

export const getUsersUserIdSetupProgressHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: UserSetupProgressSchema,
})

export const getWebhooksHandler = defineHandler({
  query: z.object({ teamId: z.string().exactOptional() }),
  response: z.array(WebhookInfoSchema),
})

export const postWebhooksHandler = defineHandler({
  json: WebhookBaseInfoSchema,
  response: z.string(),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  response: z.string(),
})

export const putWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  json: WebhookBaseInfoSchema,
  response: WebhookInfoSchema,
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
})

export const postWebhooksWebhookIdDisableHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  response: WebhookInfoSchema,
})

export const postWebhooksWebhookIdEnableHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  response: WebhookInfoSchema,
})
