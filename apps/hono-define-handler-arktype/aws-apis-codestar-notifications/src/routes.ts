import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NotificationRuleArnSchema = type('string').and(
  /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
)

export type NotificationRuleArn = typeof NotificationRuleArnSchema.infer

export const CreateNotificationRuleResultSchema = type({
  'Arn?': type(NotificationRuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the notification rule.'),
  ),
})

export type CreateNotificationRuleResult = typeof CreateNotificationRuleResultSchema.infer

export const EventTypeIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type EventTypeId = typeof EventTypeIdSchema.infer

export const TargetTypeSchema = type('string').and(/^[A-Za-z]+$/)

export type TargetType = typeof TargetTypeSchema.infer

export const TargetAddressSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))

export type TargetAddress = typeof TargetAddressSchema.infer

export const TargetSchema = type({
  'TargetType?': type(TargetTypeSchema).and(
    type('unknown').describe(
      '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
    ),
  ),
  'TargetAddress?': type(TargetAddressSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
    ),
  ),
}).describe(
  'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
)

export type Target = typeof TargetSchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ConfigurationExceptionSchema = type('unknown')

export type ConfigurationException = typeof ConfigurationExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const DeleteNotificationRuleResultSchema = type({
  'Arn?': type(NotificationRuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deleted notification rule.'),
  ),
})

export type DeleteNotificationRuleResult = typeof DeleteNotificationRuleResultSchema.infer

export const DeleteTargetResultSchema = type({})

export type DeleteTargetResult = typeof DeleteTargetResultSchema.infer

export const NotificationRuleNameSchema = type('string')
  .and(/[A-Za-z0-9\-_ ]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type NotificationRuleName = typeof NotificationRuleNameSchema.infer

export const ServiceNameSchema = type('string')

export type ServiceName = typeof ServiceNameSchema.infer

export const EventTypeNameSchema = type('string')

export type EventTypeName = typeof EventTypeNameSchema.infer

export const ResourceTypeSchema = type('string')
  .and(/^([a-zA-Z0-9-])+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type ResourceType = typeof ResourceTypeSchema.infer

export const EventTypeSummarySchema = type({
  'EventTypeId?': type(EventTypeIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the event. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
    ),
  ),
  'ServiceName?': type(ServiceNameSchema).and(
    type('unknown').describe('The name of the service for which the event applies.'),
  ),
  'EventTypeName?': type(EventTypeNameSchema).and(
    type('unknown').describe('The name of the event.'),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The resource type of the event.'),
  ),
}).describe('Returns information about an event that has triggered a notification rule.')

export type EventTypeSummary = typeof EventTypeSummarySchema.infer

export const EventTypeBatchSchema = type(EventTypeSummarySchema).array()

export type EventTypeBatch = typeof EventTypeBatchSchema.infer

export const NotificationRuleResourceSchema = type('string').and(
  /^arn:aws[^:\s]*:[^:\s]*:[^:\s]*:[0-9]{12}:[^\s]+$/,
)

export type NotificationRuleResource = typeof NotificationRuleResourceSchema.infer

export const TargetStatusSchema = type(
  "'PENDING' | 'ACTIVE' | 'UNREACHABLE' | 'INACTIVE' | 'DEACTIVATED'",
)

export type TargetStatus = typeof TargetStatusSchema.infer

export const TargetSummarySchema = type({
  'TargetAddress?': type(TargetAddressSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
    ),
  ),
  'TargetType?': type(TargetTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the target (for example, <code>SNS</code>).</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
    ),
  ),
  'TargetStatus?': type(TargetStatusSchema).and(
    type('unknown').describe('The status of the target.'),
  ),
}).describe('Information about the targets specified for a notification rule.')

export type TargetSummary = typeof TargetSummarySchema.infer

export const TargetsBatchSchema = type(TargetSummarySchema).array()

export type TargetsBatch = typeof TargetsBatchSchema.infer

export const DetailTypeSchema = type("'BASIC' | 'FULL'")

export type DetailType = typeof DetailTypeSchema.infer

export const NotificationRuleCreatedBySchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type NotificationRuleCreatedBy = typeof NotificationRuleCreatedBySchema.infer

export const NotificationRuleStatusSchema = type("'ENABLED' | 'DISABLED'")

export type NotificationRuleStatus = typeof NotificationRuleStatusSchema.infer

export const CreatedTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedTimestamp = typeof CreatedTimestampSchema.infer

export const LastModifiedTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastModifiedTimestamp = typeof LastModifiedTimestampSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema })

export type Tags = typeof TagsSchema.infer

export const DescribeNotificationRuleResultSchema = type({
  Arn: type(NotificationRuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the notification rule.'),
  ),
  'Name?': type(NotificationRuleNameSchema).and(
    type('unknown').describe('The name of the notification rule.'),
  ),
  'EventTypes?': type(EventTypeBatchSchema).and(
    type('unknown').describe('A list of the event types associated with the notification rule.'),
  ),
  'Resource?': type(NotificationRuleResourceSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource associated with the notification rule.',
    ),
  ),
  'Targets?': type(TargetsBatchSchema).and(
    type('unknown').describe(
      'A list of the Chatbot topics and Chatbot clients associated with the notification rule.',
    ),
  ),
  'DetailType?': type(DetailTypeSchema).and(
    type('unknown').describe(
      'The level of detail included in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
    ),
  ),
  'CreatedBy?': type(NotificationRuleCreatedBySchema).and(
    type('unknown').describe(
      'The name or email alias of the person who created the notification rule.',
    ),
  ),
  'Status?': type(NotificationRuleStatusSchema).and(
    type('unknown').describe(
      'The status of the notification rule. Valid statuses are on (sending notifications) or off (not sending notifications).',
    ),
  ),
  'CreatedTimestamp?': type(CreatedTimestampSchema).and(
    type('unknown').describe(
      'The date and time the notification rule was created, in timestamp format.',
    ),
  ),
  'LastModifiedTimestamp?': type(LastModifiedTimestampSchema).and(
    type('unknown').describe(
      'The date and time the notification rule was most recently updated, in timestamp format.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The tags associated with the notification rule.'),
  ),
})

export type DescribeNotificationRuleResult = typeof DescribeNotificationRuleResultSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const NextTokenSchema = type('string').and(/^[\w\/+=]+$/)

export type NextToken = typeof NextTokenSchema.infer

export const ListEventTypesResultSchema = type({
  'EventTypes?': type(EventTypeBatchSchema).and(
    type('unknown').describe(
      'Information about each event, including service name, resource type, event ID, and event name.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that can be used in a request to return the next batch of the results.',
    ),
  ),
})

export type ListEventTypesResult = typeof ListEventTypesResultSchema.infer

export const ListEventTypesFilterNameSchema = type("'RESOURCE_TYPE' | 'SERVICE_NAME'")

export type ListEventTypesFilterName = typeof ListEventTypesFilterNameSchema.infer

export const ListEventTypesFilterValueSchema = type('string')

export type ListEventTypesFilterValue = typeof ListEventTypesFilterValueSchema.infer

export const ListEventTypesFilterSchema = type({
  Name: type(ListEventTypesFilterNameSchema).and(
    type('unknown').describe('The system-generated name of the filter type you want to filter by.'),
  ),
  Value: type(ListEventTypesFilterValueSchema).and(
    type('unknown').describe(
      'The name of the resource type (for example, pipeline) or service name (for example, CodePipeline) that you want to filter by.',
    ),
  ),
}).describe(
  'Information about a filter to apply to the list of returned event types. You can filter by resource type or service name.',
)

export type ListEventTypesFilter = typeof ListEventTypesFilterSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const NotificationRuleIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type NotificationRuleId = typeof NotificationRuleIdSchema.infer

export const NotificationRuleSummarySchema = type({
  'Id?': type(NotificationRuleIdSchema).and(
    type('unknown').describe('The unique ID of the notification rule.'),
  ),
  'Arn?': type(NotificationRuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the notification rule.'),
  ),
}).describe('Information about a specified notification rule.')

export type NotificationRuleSummary = typeof NotificationRuleSummarySchema.infer

export const NotificationRuleBatchSchema = type(NotificationRuleSummarySchema).array()

export type NotificationRuleBatch = typeof NotificationRuleBatchSchema.infer

export const ListNotificationRulesResultSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that can be used in a request to return the next batch of the results.',
    ),
  ),
  'NotificationRules?': type(NotificationRuleBatchSchema).and(
    type('unknown').describe(
      'The list of notification rules for the Amazon Web Services account, by Amazon Resource Name (ARN) and ID. ',
    ),
  ),
})

export type ListNotificationRulesResult = typeof ListNotificationRulesResultSchema.infer

export const ListNotificationRulesFilterNameSchema = type(
  "'EVENT_TYPE_ID' | 'CREATED_BY' | 'RESOURCE' | 'TARGET_ADDRESS'",
)

export type ListNotificationRulesFilterName = typeof ListNotificationRulesFilterNameSchema.infer

export const ListNotificationRulesFilterValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type ListNotificationRulesFilterValue = typeof ListNotificationRulesFilterValueSchema.infer

export const ListNotificationRulesFilterSchema = type({
  Name: type(ListNotificationRulesFilterNameSchema).and(
    type('unknown').describe(
      'The name of the attribute you want to use to filter the returned notification rules.',
    ),
  ),
  Value: type(ListNotificationRulesFilterValueSchema).and(
    type('unknown').describe(
      'The value of the attribute you want to use to filter the returned notification rules. For example, if you specify filtering by <i>RESOURCE</i> in Name, you might specify the ARN of a pipeline in CodePipeline for the value.',
    ),
  ),
}).describe(
  'Information about a filter to apply to the list of returned notification rules. You can filter by event type, owner, resource, or target.',
)

export type ListNotificationRulesFilter = typeof ListNotificationRulesFilterSchema.infer

export const ListTagsForResourceResultSchema = type({
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The tags associated with the notification rule.'),
  ),
})

export type ListTagsForResourceResult = typeof ListTagsForResourceResultSchema.infer

export const ListTargetsResultSchema = type({
  'Targets?': type(TargetsBatchSchema).and(
    type('unknown').describe('The list of notification rule targets. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that can be used in a request to return the next batch of results.',
    ),
  ),
})

export type ListTargetsResult = typeof ListTargetsResultSchema.infer

export const ListTargetsFilterNameSchema = type(
  "'TARGET_TYPE' | 'TARGET_ADDRESS' | 'TARGET_STATUS'",
)

export type ListTargetsFilterName = typeof ListTargetsFilterNameSchema.infer

export const ListTargetsFilterValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type ListTargetsFilterValue = typeof ListTargetsFilterValueSchema.infer

export const ListTargetsFilterSchema = type({
  Name: type(ListTargetsFilterNameSchema).and(
    type('unknown').describe(
      'The name of the attribute you want to use to filter the returned targets.',
    ),
  ),
  Value: type(ListTargetsFilterValueSchema).and(
    type('unknown').describe(
      'The value of the attribute you want to use to filter the returned targets. For example, if you specify <code>SNS</code> for the Target type, you could specify an Amazon Resource Name (ARN) for a topic as the value.',
    ),
  ),
}).describe(
  'Information about a filter to apply to the list of returned targets. You can filter by target type, address, or status. For example, to filter results to notification rules that have active Chatbot topics as targets, you could specify a ListTargetsFilter Name as <code>TargetType</code> and a Value of <code>SNS</code>, and a Name of <code>TARGET_STATUS</code> and a Value of <code>ACTIVE</code>.',
)

export type ListTargetsFilter = typeof ListTargetsFilterSchema.infer

export const SubscribeResultSchema = type({
  'Arn?': type(NotificationRuleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the notification rule for which you have created assocations.',
    ),
  ),
})

export type SubscribeResult = typeof SubscribeResultSchema.infer

export const TagResourceResultSchema = type({
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The list of tags associated with the resource.'),
  ),
})

export type TagResourceResult = typeof TagResourceResultSchema.infer

export const UnsubscribeResultSchema = type({
  Arn: type(NotificationRuleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the the notification rule from which you have removed a subscription.',
    ),
  ),
})

export type UnsubscribeResult = typeof UnsubscribeResultSchema.infer

export const UntagResourceResultSchema = type({})

export type UntagResourceResult = typeof UntagResourceResultSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateNotificationRuleResultSchema = type({})

export type UpdateNotificationRuleResult = typeof UpdateNotificationRuleResultSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[\w:\/-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const EventTypeIdsSchema = type(EventTypeIdSchema).array()

export type EventTypeIds = typeof EventTypeIdsSchema.infer

export const TargetsSchema = type(type(TargetSchema).array()).and(type('unknown[] <= 10'))

export type Targets = typeof TargetsSchema.infer

export const CreateNotificationRuleRequestSchema = type({
  Name: type(NotificationRuleNameSchema).and(
    type('unknown').describe(
      'The name for the notification rule. Notification rule names must be unique in your Amazon Web Services account.',
    ),
  ),
  EventTypeIds: type(EventTypeIdsSchema).and(
    type('unknown').describe(
      'A list of event types associated with this notification rule. For a list of allowed events, see <a>EventTypeSummary</a>.',
    ),
  ),
  Resource: type(NotificationRuleResourceSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to associate with the notification rule. Supported resources include pipelines in CodePipeline, repositories in CodeCommit, and build projects in CodeBuild.',
    ),
  ),
  Targets: type(TargetsSchema).and(
    type('unknown').describe(
      'A list of Amazon Resource Names (ARNs) of Amazon Simple Notification Service topics and Chatbot clients to associate with the notification rule.',
    ),
  ),
  DetailType: type(DetailTypeSchema).and(
    type('unknown').describe(
      'The level of detail to include in the notifications for this resource. <code>BASIC</code> will include only the contents of the event as it would appear in Amazon CloudWatch. <code>FULL</code> will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request with the same parameters is received and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The Amazon Web Services SDKs prepopulate client request tokens. If you are using an Amazon Web Services SDK, an idempotency token is created for you.</p> </note>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of tags to apply to this notification rule. Key names cannot start with "<code>aws</code>". ',
    ),
  ),
  'Status?': type(NotificationRuleStatusSchema).and(
    type('unknown').describe(
      "The status of the notification rule. The default value is <code>ENABLED</code>. If the status is set to <code>DISABLED</code>, notifications aren't sent for the notification rule.",
    ),
  ),
})

export type CreateNotificationRuleRequest = typeof CreateNotificationRuleRequestSchema.infer

export const DeleteNotificationRuleRequestSchema = type({
  Arn: type(NotificationRuleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the notification rule you want to delete.',
    ),
  ),
})

export type DeleteNotificationRuleRequest = typeof DeleteNotificationRuleRequestSchema.infer

export const ForceUnsubscribeAllSchema = type('boolean')

export type ForceUnsubscribeAll = typeof ForceUnsubscribeAllSchema.infer

export const DeleteTargetRequestSchema = type({
  TargetAddress: type(TargetAddressSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
    ),
  ),
  'ForceUnsubscribeAll?': type(ForceUnsubscribeAllSchema).and(
    type('unknown').describe(
      'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
    ),
  ),
})

export type DeleteTargetRequest = typeof DeleteTargetRequestSchema.infer

export const DescribeNotificationRuleRequestSchema = type({
  Arn: type(NotificationRuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the notification rule.'),
  ),
})

export type DescribeNotificationRuleRequest = typeof DescribeNotificationRuleRequestSchema.infer

export const ListEventTypesFiltersSchema = type(ListEventTypesFilterSchema).array()

export type ListEventTypesFilters = typeof ListEventTypesFiltersSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListEventTypesRequestSchema = type({
  'Filters?': type(ListEventTypesFiltersSchema).and(
    type('unknown').describe(
      'The filters to use to return information by service or resource type.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
    ),
  ),
})

export type ListEventTypesRequest = typeof ListEventTypesRequestSchema.infer

export const ListNotificationRulesFiltersSchema = type(ListNotificationRulesFilterSchema).array()

export type ListNotificationRulesFilters = typeof ListNotificationRulesFiltersSchema.infer

export const ListNotificationRulesRequestSchema = type({
  'Filters?': type(ListNotificationRulesFiltersSchema).and(
    type('unknown').describe(
      '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
    ),
  ),
})

export type ListNotificationRulesRequest = typeof ListNotificationRulesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({
  Arn: type(NotificationRuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the notification rule.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListTargetsFiltersSchema = type(ListTargetsFilterSchema).array()

export type ListTargetsFilters = typeof ListTargetsFiltersSchema.infer

export const ListTargetsRequestSchema = type({
  'Filters?': type(ListTargetsFiltersSchema).and(
    type('unknown').describe(
      '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
    ),
  ),
})

export type ListTargetsRequest = typeof ListTargetsRequestSchema.infer

export const SubscribeRequestSchema = type({
  Arn: type(NotificationRuleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
    ),
  ),
  Target: TargetSchema,
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
})

export type SubscribeRequest = typeof SubscribeRequestSchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({
  Arn: type(NotificationRuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the notification rule to tag.'),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UnsubscribeRequestSchema = type({
  Arn: type(NotificationRuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the notification rule.'),
  ),
  TargetAddress: type(TargetAddressSchema).and(
    type('unknown').describe(
      'The ARN of the Chatbot topic to unsubscribe from the notification rule.',
    ),
  ),
})

export type UnsubscribeRequest = typeof UnsubscribeRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateNotificationRuleRequestSchema = type({
  Arn: type(NotificationRuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the notification rule.'),
  ),
  'Name?': type(NotificationRuleNameSchema).and(
    type('unknown').describe('The name of the notification rule.'),
  ),
  'Status?': type(NotificationRuleStatusSchema).and(
    type('unknown').describe(
      'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
    ),
  ),
  'EventTypeIds?': type(EventTypeIdsSchema).and(
    type('unknown').describe(
      'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
    ),
  ),
  'Targets?': type(TargetsSchema).and(
    type('unknown').describe(
      'The address and type of the targets to receive notifications from this notification rule.',
    ),
  ),
  'DetailType?': type(DetailTypeSchema).and(
    type('unknown').describe(
      'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
    ),
  ),
})

export type UpdateNotificationRuleRequest = typeof UpdateNotificationRuleRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postCreateNotificationRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Name: type('string')
        .and(/[A-Za-z0-9\-_ ]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The name for the notification rule. Notification rule names must be unique in your Amazon Web Services account.',
        ),
      EventTypeIds: type(EventTypeIdSchema)
        .array()
        .describe(
          'A list of event types associated with this notification rule. For a list of allowed events, see <a>EventTypeSummary</a>.',
        ),
      Resource: type('string')
        .and(/^arn:aws[^:\s]*:[^:\s]*:[^:\s]*:[0-9]{12}:[^\s]+$/)
        .describe(
          'The Amazon Resource Name (ARN) of the resource to associate with the notification rule. Supported resources include pipelines in CodePipeline, repositories in CodeCommit, and build projects in CodeBuild.',
        ),
      Targets: type(type(TargetSchema).array())
        .and(type('unknown[] <= 10'))
        .describe(
          'A list of Amazon Resource Names (ARNs) of Amazon Simple Notification Service topics and Chatbot clients to associate with the notification rule.',
        ),
      DetailType: type("'BASIC' | 'FULL'").describe(
        'The level of detail to include in the notifications for this resource. <code>BASIC</code> will include only the contents of the event as it would appear in Amazon CloudWatch. <code>FULL</code> will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
      ),
      'ClientRequestToken?': type('string')
        .and(/^[\w:\/-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request with the same parameters is received and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The Amazon Web Services SDKs prepopulate client request tokens. If you are using an Amazon Web Services SDK, an idempotency token is created for you.</p> </note>',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of tags to apply to this notification rule. Key names cannot start with "<code>aws</code>". ',
      ),
      'Status?': type("'ENABLED' | 'DISABLED'").describe(
        "The status of the notification rule. The default value is <code>ENABLED</code>. If the status is set to <code>DISABLED</code>, notifications aren't sent for the notification rule.",
      ),
    })['~standard'],
  },
  response: { '~standard': CreateNotificationRuleResultSchema['~standard'] },
})

export const postDeleteNotificationRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) of the notification rule you want to delete.'),
    })['~standard'],
  },
  response: { '~standard': DeleteNotificationRuleResultSchema['~standard'] },
})

export const postDeleteTargetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      TargetAddress: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
        ),
      'ForceUnsubscribeAll?': type('boolean').describe(
        'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
      ),
    })['~standard'],
  },
  response: { '~standard': DeleteTargetResultSchema['~standard'] },
})

export const postDescribeNotificationRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) of the notification rule.'),
    })['~standard'],
  },
  response: { '~standard': DescribeNotificationRuleResultSchema['~standard'] },
})

export const postListEventTypesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Filters?': type(ListEventTypesFilterSchema)
        .array()
        .describe('The filters to use to return information by service or resource type.'),
      'NextToken?': type('string')
        .and(/^[\w\/+=]+$/)
        .describe(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListEventTypesResultSchema['~standard'] },
})

export const postListNotificationRulesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Filters?': type(ListNotificationRulesFilterSchema)
        .array()
        .describe(
          '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        ),
      'NextToken?': type('string')
        .and(/^[\w\/+=]+$/)
        .describe(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListNotificationRulesResultSchema['~standard'] },
})

export const postListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) for the notification rule.'),
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResultSchema['~standard'] },
})

export const postListTargetsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Filters?': type(ListTargetsFilterSchema)
        .array()
        .describe(
          '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        ),
      'NextToken?': type('string')
        .and(/^[\w\/+=]+$/)
        .describe(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListTargetsResultSchema['~standard'] },
})

export const postSubscribeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe(
          'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
        ),
      Target: type({
        'TargetType?': type(TargetTypeSchema).and(
          type('unknown').describe(
            '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
          ),
        ),
        'TargetAddress?': type(TargetAddressSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
          ),
        ),
      }).describe(
        'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
      ),
      'ClientRequestToken?': type('string')
        .and(/^[\w:\/-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
    })['~standard'],
  },
  response: { '~standard': SubscribeResultSchema['~standard'] },
})

export const postTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) of the notification rule to tag.'),
      Tags: type({ '[string]': TagValueSchema }).describe(
        'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResultSchema['~standard'] },
})

export const postUnsubscribeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) of the notification rule.'),
      TargetAddress: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
        .describe('The ARN of the Chatbot topic to unsubscribe from the notification rule.'),
    })['~standard'],
  },
  response: { '~standard': UnsubscribeResultSchema['~standard'] },
})

export const postUntagResourceResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string').and(
        /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResultSchema['~standard'] },
})

export const postUpdateNotificationRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) of the notification rule.'),
      'Name?': type('string')
        .and(/[A-Za-z0-9\-_ ]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of the notification rule.'),
      'Status?': type("'ENABLED' | 'DISABLED'").describe(
        'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
      ),
      'EventTypeIds?': type(EventTypeIdSchema)
        .array()
        .describe(
          'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
        ),
      'Targets?': type(type(TargetSchema).array())
        .and(type('unknown[] <= 10'))
        .describe(
          'The address and type of the targets to receive notifications from this notification rule.',
        ),
      'DetailType?': type("'BASIC' | 'FULL'").describe(
        'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateNotificationRuleResultSchema['~standard'] },
})
