import { t } from 'elysia'

export const NotificationRuleArnSchema = t.String({
  pattern: '^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$',
})

export const CreateNotificationRuleResultSchema = t.Object({
  Arn: t.Optional(t.Intersect([NotificationRuleArnSchema, t.Unknown()])),
})

export const EventTypeIdSchema = t.String({ minLength: 1, maxLength: 200 })

export const TargetTypeSchema = t.String({ pattern: '^[A-Za-z]+$' })

export const TargetAddressSchema = t.String({ minLength: 1, maxLength: 320 })

export const TargetSchema = t.Object(
  {
    TargetType: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
    TargetAddress: t.Optional(t.Intersect([TargetAddressSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
  },
)

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ConfigurationExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const DeleteNotificationRuleResultSchema = t.Object({
  Arn: t.Optional(t.Intersect([NotificationRuleArnSchema, t.Unknown()])),
})

export const DeleteTargetResultSchema = t.Object({})

export const NotificationRuleNameSchema = t.String({
  pattern: '[A-Za-z0-9\\-_ ]+$',
  minLength: 1,
  maxLength: 64,
})

export const ServiceNameSchema = t.String()

export const EventTypeNameSchema = t.String()

export const ResourceTypeSchema = t.String({ pattern: '^([a-zA-Z0-9-])+$', minLength: 1 })

export const EventTypeSummarySchema = t.Object(
  {
    EventTypeId: t.Optional(t.Intersect([EventTypeIdSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    EventTypeName: t.Optional(t.Intersect([EventTypeNameSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  },
  { description: 'Returns information about an event that has triggered a notification rule.' },
)

export const EventTypeBatchSchema = t.Array(EventTypeSummarySchema)

export const NotificationRuleResourceSchema = t.String({
  pattern: '^arn:aws[^:\\s]*:[^:\\s]*:[^:\\s]*:[0-9]{12}:[^\\s]+$',
})

export const TargetStatusSchema = t.UnionEnum(
  ['PENDING', 'ACTIVE', 'UNREACHABLE', 'INACTIVE', 'DEACTIVATED'],
  { default: undefined },
)

export const TargetSummarySchema = t.Object(
  {
    TargetAddress: t.Optional(t.Intersect([TargetAddressSchema, t.Unknown()])),
    TargetType: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
    TargetStatus: t.Optional(t.Intersect([TargetStatusSchema, t.Unknown()])),
  },
  { description: 'Information about the targets specified for a notification rule.' },
)

export const TargetsBatchSchema = t.Array(TargetSummarySchema)

export const DetailTypeSchema = t.UnionEnum(['BASIC', 'FULL'], { default: undefined })

export const NotificationRuleCreatedBySchema = t.String({ minLength: 1 })

export const NotificationRuleStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const CreatedTimestampSchema = t.Date()

export const LastModifiedTimestampSchema = t.Date()

export const TagsSchema = t.Record(t.String(), TagValueSchema)

export const DescribeNotificationRuleResultSchema = t.Object({
  Arn: t.Intersect([NotificationRuleArnSchema, t.Unknown()]),
  Name: t.Optional(t.Intersect([NotificationRuleNameSchema, t.Unknown()])),
  EventTypes: t.Optional(t.Intersect([EventTypeBatchSchema, t.Unknown()])),
  Resource: t.Optional(t.Intersect([NotificationRuleResourceSchema, t.Unknown()])),
  Targets: t.Optional(t.Intersect([TargetsBatchSchema, t.Unknown()])),
  DetailType: t.Optional(t.Intersect([DetailTypeSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([NotificationRuleCreatedBySchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([NotificationRuleStatusSchema, t.Unknown()])),
  CreatedTimestamp: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
  LastModifiedTimestamp: t.Optional(t.Intersect([LastModifiedTimestampSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const NextTokenSchema = t.String({ pattern: '^[\\w/+=]+$' })

export const ListEventTypesResultSchema = t.Object({
  EventTypes: t.Optional(t.Intersect([EventTypeBatchSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListEventTypesFilterNameSchema = t.UnionEnum(['RESOURCE_TYPE', 'SERVICE_NAME'], {
  default: undefined,
})

export const ListEventTypesFilterValueSchema = t.String()

export const ListEventTypesFilterSchema = t.Object(
  {
    Name: t.Intersect([ListEventTypesFilterNameSchema, t.Unknown()]),
    Value: t.Intersect([ListEventTypesFilterValueSchema, t.Unknown()]),
  },
  {
    description:
      'Information about a filter to apply to the list of returned event types. You can filter by resource type or service name.',
  },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const NotificationRuleIdSchema = t.String({ minLength: 1, maxLength: 40 })

export const NotificationRuleSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([NotificationRuleIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([NotificationRuleArnSchema, t.Unknown()])),
  },
  { description: 'Information about a specified notification rule.' },
)

export const NotificationRuleBatchSchema = t.Array(NotificationRuleSummarySchema)

export const ListNotificationRulesResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  NotificationRules: t.Optional(t.Intersect([NotificationRuleBatchSchema, t.Unknown()])),
})

export const ListNotificationRulesFilterNameSchema = t.UnionEnum(
  ['EVENT_TYPE_ID', 'CREATED_BY', 'RESOURCE', 'TARGET_ADDRESS'],
  { default: undefined },
)

export const ListNotificationRulesFilterValueSchema = t.String({ maxLength: 2048 })

export const ListNotificationRulesFilterSchema = t.Object(
  {
    Name: t.Intersect([ListNotificationRulesFilterNameSchema, t.Unknown()]),
    Value: t.Intersect([ListNotificationRulesFilterValueSchema, t.Unknown()]),
  },
  {
    description:
      'Information about a filter to apply to the list of returned notification rules. You can filter by event type, owner, resource, or target.',
  },
)

export const ListTagsForResourceResultSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ListTargetsResultSchema = t.Object({
  Targets: t.Optional(t.Intersect([TargetsBatchSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTargetsFilterNameSchema = t.UnionEnum(
  ['TARGET_TYPE', 'TARGET_ADDRESS', 'TARGET_STATUS'],
  { default: undefined },
)

export const ListTargetsFilterValueSchema = t.String({ maxLength: 2048 })

export const ListTargetsFilterSchema = t.Object(
  {
    Name: t.Intersect([ListTargetsFilterNameSchema, t.Unknown()]),
    Value: t.Intersect([ListTargetsFilterValueSchema, t.Unknown()]),
  },
  {
    description:
      'Information about a filter to apply to the list of returned targets. You can filter by target type, address, or status. For example, to filter results to notification rules that have active Chatbot topics as targets, you could specify a ListTargetsFilter Name as <code>TargetType</code> and a Value of <code>SNS</code>, and a Name of <code>TARGET_STATUS</code> and a Value of <code>ACTIVE</code>.',
  },
)

export const SubscribeResultSchema = t.Object({
  Arn: t.Optional(t.Intersect([NotificationRuleArnSchema, t.Unknown()])),
})

export const TagResourceResultSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UnsubscribeResultSchema = t.Object({
  Arn: t.Intersect([NotificationRuleArnSchema, t.Unknown()]),
})

export const UntagResourceResultSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateNotificationRuleResultSchema = t.Object({})

export const ClientRequestTokenSchema = t.String({
  pattern: '^[\\w:/-]+$',
  minLength: 1,
  maxLength: 256,
})

export const EventTypeIdsSchema = t.Array(EventTypeIdSchema)

export const TargetsSchema = t.Array(TargetSchema, { maxItems: 10 })

export const CreateNotificationRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([NotificationRuleNameSchema, t.Unknown()]),
    EventTypeIds: t.Intersect([EventTypeIdsSchema, t.Unknown()]),
    Resource: t.Intersect([NotificationRuleResourceSchema, t.Unknown()]),
    Targets: t.Intersect([TargetsSchema, t.Unknown()]),
    DetailType: t.Intersect([DetailTypeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NotificationRuleStatusSchema, t.Unknown()])),
  },
  { title: 'CreateNotificationRuleRequest' },
)

export const DeleteNotificationRuleRequestSchema = t.Object(
  { Arn: t.Intersect([NotificationRuleArnSchema, t.Unknown()]) },
  { title: 'DeleteNotificationRuleRequest' },
)

export const ForceUnsubscribeAllSchema = t.Boolean()

export const DeleteTargetRequestSchema = t.Object(
  {
    TargetAddress: t.Intersect([TargetAddressSchema, t.Unknown()]),
    ForceUnsubscribeAll: t.Optional(t.Intersect([ForceUnsubscribeAllSchema, t.Unknown()])),
  },
  { title: 'DeleteTargetRequest' },
)

export const DescribeNotificationRuleRequestSchema = t.Object(
  { Arn: t.Intersect([NotificationRuleArnSchema, t.Unknown()]) },
  { title: 'DescribeNotificationRuleRequest' },
)

export const ListEventTypesFiltersSchema = t.Array(ListEventTypesFilterSchema)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListEventTypesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ListEventTypesFiltersSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListEventTypesRequest' },
)

export const ListNotificationRulesFiltersSchema = t.Array(ListNotificationRulesFilterSchema)

export const ListNotificationRulesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ListNotificationRulesFiltersSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListNotificationRulesRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  { Arn: t.Intersect([NotificationRuleArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ListTargetsFiltersSchema = t.Array(ListTargetsFilterSchema)

export const ListTargetsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ListTargetsFiltersSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTargetsRequest' },
)

export const SubscribeRequestSchema = t.Object(
  {
    Arn: t.Intersect([NotificationRuleArnSchema, t.Unknown()]),
    Target: TargetSchema,
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'SubscribeRequest' },
)

export const TagKeysSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  {
    Arn: t.Intersect([NotificationRuleArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UnsubscribeRequestSchema = t.Object(
  {
    Arn: t.Intersect([NotificationRuleArnSchema, t.Unknown()]),
    TargetAddress: t.Intersect([TargetAddressSchema, t.Unknown()]),
  },
  { title: 'UnsubscribeRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateNotificationRuleRequestSchema = t.Object(
  {
    Arn: t.Intersect([NotificationRuleArnSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NotificationRuleNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NotificationRuleStatusSchema, t.Unknown()])),
    EventTypeIds: t.Optional(t.Intersect([EventTypeIdsSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    DetailType: t.Optional(t.Intersect([DetailTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateNotificationRuleRequest' },
)
