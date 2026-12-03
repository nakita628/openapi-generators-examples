import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NotificationRuleArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
)

export type NotificationRuleArn = v.InferOutput<typeof NotificationRuleArnSchema>

export const CreateNotificationRuleResultSchema = v.partial(
  v.object({
    Arn: v.intersect([
      NotificationRuleArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the notification rule.')),
    ]),
  }),
)

export type CreateNotificationRuleResult = v.InferOutput<typeof CreateNotificationRuleResultSchema>

export const EventTypeIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))

export type EventTypeId = v.InferOutput<typeof EventTypeIdSchema>

export const TargetTypeSchema = v.pipe(v.string(), v.regex(/^[A-Za-z]+$/))

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const TargetAddressSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(320))

export type TargetAddress = v.InferOutput<typeof TargetAddressSchema>

export const TargetSchema = v.pipe(
  v.partial(
    v.object({
      TargetType: v.intersect([
        TargetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      TargetAddress: v.intersect([
        TargetAddressSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
  ),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ConfigurationExceptionSchema = v.any()

export type ConfigurationException = v.InferOutput<typeof ConfigurationExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const DeleteNotificationRuleResultSchema = v.partial(
  v.object({
    Arn: v.intersect([
      NotificationRuleArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the deleted notification rule.'),
      ),
    ]),
  }),
)

export type DeleteNotificationRuleResult = v.InferOutput<typeof DeleteNotificationRuleResultSchema>

export const DeleteTargetResultSchema = v.partial(v.object({}))

export type DeleteTargetResult = v.InferOutput<typeof DeleteTargetResultSchema>

export const NotificationRuleNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9\-_ ]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type NotificationRuleName = v.InferOutput<typeof NotificationRuleNameSchema>

export const ServiceNameSchema = v.string()

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const EventTypeNameSchema = v.string()

export type EventTypeName = v.InferOutput<typeof EventTypeNameSchema>

export const ResourceTypeSchema = v.pipe(
  v.string(),
  v.regex(/^([a-zA-Z0-9-])+$/),
  v.minCodePoints(1),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const EventTypeSummarySchema = v.pipe(
  v.partial(
    v.object({
      EventTypeId: v.intersect([
        EventTypeIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The system-generated ID of the event. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
          ),
        ),
      ]),
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The name of the service for which the event applies.')),
      ]),
      EventTypeName: v.intersect([
        EventTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the event.')),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type of the event.')),
      ]),
    }),
  ),
  v.description('Returns information about an event that has triggered a notification rule.'),
)

export type EventTypeSummary = v.InferOutput<typeof EventTypeSummarySchema>

export const EventTypeBatchSchema = v.array(EventTypeSummarySchema)

export type EventTypeBatch = v.InferOutput<typeof EventTypeBatchSchema>

export const NotificationRuleResourceSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[^:\s]*:[^:\s]*:[^:\s]*:[0-9]{12}:[^\s]+$/),
)

export type NotificationRuleResource = v.InferOutput<typeof NotificationRuleResourceSchema>

export const TargetStatusSchema = v.picklist([
  'PENDING',
  'ACTIVE',
  'UNREACHABLE',
  'INACTIVE',
  'DEACTIVATED',
])

export type TargetStatus = v.InferOutput<typeof TargetStatusSchema>

export const TargetSummarySchema = v.pipe(
  v.partial(
    v.object({
      TargetAddress: v.intersect([
        TargetAddressSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.'),
        ),
      ]),
      TargetType: v.intersect([
        TargetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the target (for example, <code>SNS</code>).</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      TargetStatus: v.intersect([
        TargetStatusSchema,
        v.pipe(v.any(), v.description('The status of the target.')),
      ]),
    }),
  ),
  v.description('Information about the targets specified for a notification rule.'),
)

export type TargetSummary = v.InferOutput<typeof TargetSummarySchema>

export const TargetsBatchSchema = v.array(TargetSummarySchema)

export type TargetsBatch = v.InferOutput<typeof TargetsBatchSchema>

export const DetailTypeSchema = v.picklist(['BASIC', 'FULL'])

export type DetailType = v.InferOutput<typeof DetailTypeSchema>

export const NotificationRuleCreatedBySchema = v.pipe(v.string(), v.minCodePoints(1))

export type NotificationRuleCreatedBy = v.InferOutput<typeof NotificationRuleCreatedBySchema>

export const NotificationRuleStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type NotificationRuleStatus = v.InferOutput<typeof NotificationRuleStatusSchema>

export const CreatedTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedTimestamp = v.InferOutput<typeof CreatedTimestampSchema>

export const LastModifiedTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastModifiedTimestamp = v.InferOutput<typeof LastModifiedTimestampSchema>

export const TagsSchema = v.record(v.string(), TagValueSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const DescribeNotificationRuleResultSchema = v.object({
  Arn: v.intersect([
    NotificationRuleArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the notification rule.')),
  ]),
  Name: v.optional(
    v.intersect([
      NotificationRuleNameSchema,
      v.pipe(v.any(), v.description('The name of the notification rule.')),
    ]),
  ),
  EventTypes: v.optional(
    v.intersect([
      EventTypeBatchSchema,
      v.pipe(
        v.any(),
        v.description('A list of the event types associated with the notification rule.'),
      ),
    ]),
  ),
  Resource: v.optional(
    v.intersect([
      NotificationRuleResourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource associated with the notification rule.',
        ),
      ),
    ]),
  ),
  Targets: v.optional(
    v.intersect([
      TargetsBatchSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the Chatbot topics and Chatbot clients associated with the notification rule.',
        ),
      ),
    ]),
  ),
  DetailType: v.optional(
    v.intersect([
      DetailTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of detail included in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
        ),
      ),
    ]),
  ),
  CreatedBy: v.optional(
    v.intersect([
      NotificationRuleCreatedBySchema,
      v.pipe(
        v.any(),
        v.description('The name or email alias of the person who created the notification rule.'),
      ),
    ]),
  ),
  Status: v.optional(
    v.intersect([
      NotificationRuleStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the notification rule. Valid statuses are on (sending notifications) or off (not sending notifications).',
        ),
      ),
    ]),
  ),
  CreatedTimestamp: v.optional(
    v.intersect([
      CreatedTimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time the notification rule was created, in timestamp format.'),
      ),
    ]),
  ),
  LastModifiedTimestamp: v.optional(
    v.intersect([
      LastModifiedTimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time the notification rule was most recently updated, in timestamp format.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The tags associated with the notification rule.')),
    ]),
  ),
})

export type DescribeNotificationRuleResult = v.InferOutput<
  typeof DescribeNotificationRuleResultSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const NextTokenSchema = v.pipe(v.string(), v.regex(/^[\w\/+=]+$/))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListEventTypesResultSchema = v.partial(
  v.object({
    EventTypes: v.intersect([
      EventTypeBatchSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about each event, including service name, resource type, event ID, and event name.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that can be used in a request to return the next batch of the results.',
        ),
      ),
    ]),
  }),
)

export type ListEventTypesResult = v.InferOutput<typeof ListEventTypesResultSchema>

export const ListEventTypesFilterNameSchema = v.picklist(['RESOURCE_TYPE', 'SERVICE_NAME'])

export type ListEventTypesFilterName = v.InferOutput<typeof ListEventTypesFilterNameSchema>

export const ListEventTypesFilterValueSchema = v.string()

export type ListEventTypesFilterValue = v.InferOutput<typeof ListEventTypesFilterValueSchema>

export const ListEventTypesFilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ListEventTypesFilterNameSchema,
      v.pipe(
        v.any(),
        v.description('The system-generated name of the filter type you want to filter by.'),
      ),
    ]),
    Value: v.intersect([
      ListEventTypesFilterValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the resource type (for example, pipeline) or service name (for example, CodePipeline) that you want to filter by.',
        ),
      ),
    ]),
  }),
  v.description(
    'Information about a filter to apply to the list of returned event types. You can filter by resource type or service name.',
  ),
)

export type ListEventTypesFilter = v.InferOutput<typeof ListEventTypesFilterSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const NotificationRuleIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))

export type NotificationRuleId = v.InferOutput<typeof NotificationRuleIdSchema>

export const NotificationRuleSummarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        NotificationRuleIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the notification rule.')),
      ]),
      Arn: v.intersect([
        NotificationRuleArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the notification rule.')),
      ]),
    }),
  ),
  v.description('Information about a specified notification rule.'),
)

export type NotificationRuleSummary = v.InferOutput<typeof NotificationRuleSummarySchema>

export const NotificationRuleBatchSchema = v.array(NotificationRuleSummarySchema)

export type NotificationRuleBatch = v.InferOutput<typeof NotificationRuleBatchSchema>

export const ListNotificationRulesResultSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that can be used in a request to return the next batch of the results.',
        ),
      ),
    ]),
    NotificationRules: v.intersect([
      NotificationRuleBatchSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of notification rules for the Amazon Web Services account, by Amazon Resource Name (ARN) and ID. ',
        ),
      ),
    ]),
  }),
)

export type ListNotificationRulesResult = v.InferOutput<typeof ListNotificationRulesResultSchema>

export const ListNotificationRulesFilterNameSchema = v.picklist([
  'EVENT_TYPE_ID',
  'CREATED_BY',
  'RESOURCE',
  'TARGET_ADDRESS',
])

export type ListNotificationRulesFilterName = v.InferOutput<
  typeof ListNotificationRulesFilterNameSchema
>

export const ListNotificationRulesFilterValueSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type ListNotificationRulesFilterValue = v.InferOutput<
  typeof ListNotificationRulesFilterValueSchema
>

export const ListNotificationRulesFilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ListNotificationRulesFilterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the attribute you want to use to filter the returned notification rules.',
        ),
      ),
    ]),
    Value: v.intersect([
      ListNotificationRulesFilterValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the attribute you want to use to filter the returned notification rules. For example, if you specify filtering by <i>RESOURCE</i> in Name, you might specify the ARN of a pipeline in CodePipeline for the value.',
        ),
      ),
    ]),
  }),
  v.description(
    'Information about a filter to apply to the list of returned notification rules. You can filter by event type, owner, resource, or target.',
  ),
)

export type ListNotificationRulesFilter = v.InferOutput<typeof ListNotificationRulesFilterSchema>

export const ListTagsForResourceResultSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The tags associated with the notification rule.')),
    ]),
  }),
)

export type ListTagsForResourceResult = v.InferOutput<typeof ListTagsForResourceResultSchema>

export const ListTargetsResultSchema = v.partial(
  v.object({
    Targets: v.intersect([
      TargetsBatchSchema,
      v.pipe(v.any(), v.description('The list of notification rule targets. ')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that can be used in a request to return the next batch of results.',
        ),
      ),
    ]),
  }),
)

export type ListTargetsResult = v.InferOutput<typeof ListTargetsResultSchema>

export const ListTargetsFilterNameSchema = v.picklist([
  'TARGET_TYPE',
  'TARGET_ADDRESS',
  'TARGET_STATUS',
])

export type ListTargetsFilterName = v.InferOutput<typeof ListTargetsFilterNameSchema>

export const ListTargetsFilterValueSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type ListTargetsFilterValue = v.InferOutput<typeof ListTargetsFilterValueSchema>

export const ListTargetsFilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ListTargetsFilterNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the attribute you want to use to filter the returned targets.'),
      ),
    ]),
    Value: v.intersect([
      ListTargetsFilterValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the attribute you want to use to filter the returned targets. For example, if you specify <code>SNS</code> for the Target type, you could specify an Amazon Resource Name (ARN) for a topic as the value.',
        ),
      ),
    ]),
  }),
  v.description(
    'Information about a filter to apply to the list of returned targets. You can filter by target type, address, or status. For example, to filter results to notification rules that have active Chatbot topics as targets, you could specify a ListTargetsFilter Name as <code>TargetType</code> and a Value of <code>SNS</code>, and a Name of <code>TARGET_STATUS</code> and a Value of <code>ACTIVE</code>.',
  ),
)

export type ListTargetsFilter = v.InferOutput<typeof ListTargetsFilterSchema>

export const SubscribeResultSchema = v.partial(
  v.object({
    Arn: v.intersect([
      NotificationRuleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the notification rule for which you have created assocations.',
        ),
      ),
    ]),
  }),
)

export type SubscribeResult = v.InferOutput<typeof SubscribeResultSchema>

export const TagResourceResultSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The list of tags associated with the resource.')),
    ]),
  }),
)

export type TagResourceResult = v.InferOutput<typeof TagResourceResultSchema>

export const UnsubscribeResultSchema = v.object({
  Arn: v.intersect([
    NotificationRuleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the the notification rule from which you have removed a subscription.',
      ),
    ),
  ]),
})

export type UnsubscribeResult = v.InferOutput<typeof UnsubscribeResultSchema>

export const UntagResourceResultSchema = v.partial(v.object({}))

export type UntagResourceResult = v.InferOutput<typeof UntagResourceResultSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateNotificationRuleResultSchema = v.partial(v.object({}))

export type UpdateNotificationRuleResult = v.InferOutput<typeof UpdateNotificationRuleResultSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[\w:\/-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const EventTypeIdsSchema = v.array(EventTypeIdSchema)

export type EventTypeIds = v.InferOutput<typeof EventTypeIdsSchema>

export const TargetsSchema = v.pipe(v.array(TargetSchema), v.maxLength(10))

export type Targets = v.InferOutput<typeof TargetsSchema>

export const CreateNotificationRuleRequestSchema = v.object({
  Name: v.intersect([
    NotificationRuleNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name for the notification rule. Notification rule names must be unique in your Amazon Web Services account.',
      ),
    ),
  ]),
  EventTypeIds: v.intersect([
    EventTypeIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of event types associated with this notification rule. For a list of allowed events, see <a>EventTypeSummary</a>.',
      ),
    ),
  ]),
  Resource: v.intersect([
    NotificationRuleResourceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource to associate with the notification rule. Supported resources include pipelines in CodePipeline, repositories in CodeCommit, and build projects in CodeBuild.',
      ),
    ),
  ]),
  Targets: v.intersect([
    TargetsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of Amazon Resource Names (ARNs) of Amazon Simple Notification Service topics and Chatbot clients to associate with the notification rule.',
      ),
    ),
  ]),
  DetailType: v.intersect([
    DetailTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The level of detail to include in the notifications for this resource. <code>BASIC</code> will include only the contents of the event as it would appear in Amazon CloudWatch. <code>FULL</code> will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request with the same parameters is received and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The Amazon Web Services SDKs prepopulate client request tokens. If you are using an Amazon Web Services SDK, an idempotency token is created for you.</p> </note>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags to apply to this notification rule. Key names cannot start with "<code>aws</code>". ',
        ),
      ),
    ]),
  ),
  Status: v.optional(
    v.intersect([
      NotificationRuleStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The status of the notification rule. The default value is <code>ENABLED</code>. If the status is set to <code>DISABLED</code>, notifications aren't sent for the notification rule.",
        ),
      ),
    ]),
  ),
})

export type CreateNotificationRuleRequest = v.InferOutput<
  typeof CreateNotificationRuleRequestSchema
>

export const DeleteNotificationRuleRequestSchema = v.object({
  Arn: v.intersect([
    NotificationRuleArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the notification rule you want to delete.'),
    ),
  ]),
})

export type DeleteNotificationRuleRequest = v.InferOutput<
  typeof DeleteNotificationRuleRequestSchema
>

export const ForceUnsubscribeAllSchema = v.boolean()

export type ForceUnsubscribeAll = v.InferOutput<typeof ForceUnsubscribeAllSchema>

export const DeleteTargetRequestSchema = v.object({
  TargetAddress: v.intersect([
    TargetAddressSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
      ),
    ),
  ]),
  ForceUnsubscribeAll: v.optional(
    v.intersect([
      ForceUnsubscribeAllSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
        ),
      ),
    ]),
  ),
})

export type DeleteTargetRequest = v.InferOutput<typeof DeleteTargetRequestSchema>

export const DescribeNotificationRuleRequestSchema = v.object({
  Arn: v.intersect([
    NotificationRuleArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the notification rule.')),
  ]),
})

export type DescribeNotificationRuleRequest = v.InferOutput<
  typeof DescribeNotificationRuleRequestSchema
>

export const ListEventTypesFiltersSchema = v.array(ListEventTypesFilterSchema)

export type ListEventTypesFilters = v.InferOutput<typeof ListEventTypesFiltersSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListEventTypesRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      ListEventTypesFiltersSchema,
      v.pipe(
        v.any(),
        v.description('The filters to use to return information by service or resource type.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
        ),
      ),
    ]),
  }),
)

export type ListEventTypesRequest = v.InferOutput<typeof ListEventTypesRequestSchema>

export const ListNotificationRulesFiltersSchema = v.array(ListNotificationRulesFilterSchema)

export type ListNotificationRulesFilters = v.InferOutput<typeof ListNotificationRulesFiltersSchema>

export const ListNotificationRulesRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      ListNotificationRulesFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
        ),
      ),
    ]),
  }),
)

export type ListNotificationRulesRequest = v.InferOutput<typeof ListNotificationRulesRequestSchema>

export const ListTagsForResourceRequestSchema = v.object({
  Arn: v.intersect([
    NotificationRuleArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the notification rule.')),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTargetsFiltersSchema = v.array(ListTargetsFilterSchema)

export type ListTargetsFilters = v.InferOutput<typeof ListTargetsFiltersSchema>

export const ListTargetsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      ListTargetsFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
        ),
      ),
    ]),
  }),
)

export type ListTargetsRequest = v.InferOutput<typeof ListTargetsRequestSchema>

export const SubscribeRequestSchema = v.object({
  Arn: v.intersect([
    NotificationRuleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
      ),
    ),
  ]),
  Target: TargetSchema,
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
  ),
})

export type SubscribeRequest = v.InferOutput<typeof SubscribeRequestSchema>

export const TagKeysSchema = v.array(TagKeySchema)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.object({
  Arn: v.intersect([
    NotificationRuleArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the notification rule to tag.'),
    ),
  ]),
  Tags: v.intersect([
    TagsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UnsubscribeRequestSchema = v.object({
  Arn: v.intersect([
    NotificationRuleArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the notification rule.')),
  ]),
  TargetAddress: v.intersect([
    TargetAddressSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the Chatbot topic to unsubscribe from the notification rule.'),
    ),
  ]),
})

export type UnsubscribeRequest = v.InferOutput<typeof UnsubscribeRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateNotificationRuleRequestSchema = v.object({
  Arn: v.intersect([
    NotificationRuleArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the notification rule.')),
  ]),
  Name: v.optional(
    v.intersect([
      NotificationRuleNameSchema,
      v.pipe(v.any(), v.description('The name of the notification rule.')),
    ]),
  ),
  Status: v.optional(
    v.intersect([
      NotificationRuleStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
        ),
      ),
    ]),
  ),
  EventTypeIds: v.optional(
    v.intersect([
      EventTypeIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
        ),
      ),
    ]),
  ),
  Targets: v.optional(
    v.intersect([
      TargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The address and type of the targets to receive notifications from this notification rule.',
        ),
      ),
    ]),
  ),
  DetailType: v.optional(
    v.intersect([
      DetailTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
        ),
      ),
    ]),
  ),
})

export type UpdateNotificationRuleRequest = v.InferOutput<
  typeof UpdateNotificationRuleRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postCreateNotificationRuleHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.regex(/[A-Za-z0-9\-_ ]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'The name for the notification rule. Notification rule names must be unique in your Amazon Web Services account.',
      ),
    ),
    EventTypeIds: v.pipe(
      v.array(EventTypeIdSchema),
      v.description(
        'A list of event types associated with this notification rule. For a list of allowed events, see <a>EventTypeSummary</a>.',
      ),
    ),
    Resource: v.pipe(
      v.pipe(v.string(), v.regex(/^arn:aws[^:\s]*:[^:\s]*:[^:\s]*:[0-9]{12}:[^\s]+$/)),
      v.description(
        'The Amazon Resource Name (ARN) of the resource to associate with the notification rule. Supported resources include pipelines in CodePipeline, repositories in CodeCommit, and build projects in CodeBuild.',
      ),
    ),
    Targets: v.pipe(
      v.pipe(v.array(TargetSchema), v.maxLength(10)),
      v.description(
        'A list of Amazon Resource Names (ARNs) of Amazon Simple Notification Service topics and Chatbot clients to associate with the notification rule.',
      ),
    ),
    DetailType: v.pipe(
      v.picklist(['BASIC', 'FULL']),
      v.description(
        'The level of detail to include in the notifications for this resource. <code>BASIC</code> will include only the contents of the event as it would appear in Amazon CloudWatch. <code>FULL</code> will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
      ),
    ),
    ClientRequestToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[\w:\/-]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request with the same parameters is received and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The Amazon Web Services SDKs prepopulate client request tokens. If you are using an Amazon Web Services SDK, an idempotency token is created for you.</p> </note>',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of tags to apply to this notification rule. Key names cannot start with "<code>aws</code>". ',
        ),
      ),
    ),
    Status: v.optional(
      v.pipe(
        v.picklist(['ENABLED', 'DISABLED']),
        v.description(
          "The status of the notification rule. The default value is <code>ENABLED</code>. If the status is set to <code>DISABLED</code>, notifications aren't sent for the notification rule.",
        ),
      ),
    ),
  }),
  response: CreateNotificationRuleResultSchema,
})

export const postDeleteNotificationRuleHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Arn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
      ),
      v.description('The Amazon Resource Name (ARN) of the notification rule you want to delete.'),
    ),
  }),
  response: DeleteNotificationRuleResultSchema,
})

export const postDeleteTargetHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    TargetAddress: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(320)),
      v.description(
        'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
      ),
    ),
    ForceUnsubscribeAll: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
        ),
      ),
    ),
  }),
  response: DeleteTargetResultSchema,
})

export const postDescribeNotificationRuleHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Arn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
      ),
      v.description('The Amazon Resource Name (ARN) of the notification rule.'),
    ),
  }),
  response: DescribeNotificationRuleResultSchema,
})

export const postListEventTypesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Filters: v.pipe(
        v.array(ListEventTypesFilterSchema),
        v.description('The filters to use to return information by service or resource type.'),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w\/+=]+$/)),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
        ),
      ),
    }),
  ),
  response: ListEventTypesResultSchema,
})

export const postListNotificationRulesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Filters: v.pipe(
        v.array(ListNotificationRulesFilterSchema),
        v.description(
          '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w\/+=]+$/)),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
        ),
      ),
    }),
  ),
  response: ListNotificationRulesResultSchema,
})

export const postListTagsForResourceHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Arn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
      ),
      v.description('The Amazon Resource Name (ARN) for the notification rule.'),
    ),
  }),
  response: ListTagsForResourceResultSchema,
})

export const postListTargetsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Filters: v.pipe(
        v.array(ListTargetsFilterSchema),
        v.description(
          '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w\/+=]+$/)),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
        ),
      ),
    }),
  ),
  response: ListTargetsResultSchema,
})

export const postSubscribeHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Arn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
      ),
    ),
    Target: v.pipe(
      v.partial(
        v.object({
          TargetType: v.intersect([
            TargetTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
              ),
            ),
          ]),
          TargetAddress: v.intersect([
            TargetAddressSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
      ),
    ),
    ClientRequestToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[\w:\/-]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ),
  }),
  response: SubscribeResultSchema,
})

export const postTagResourceHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Arn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
      ),
      v.description('The Amazon Resource Name (ARN) of the notification rule to tag.'),
    ),
    Tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
      ),
    ),
  }),
  response: TagResourceResultSchema,
})

export const postUnsubscribeHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Arn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
      ),
      v.description('The Amazon Resource Name (ARN) of the notification rule.'),
    ),
    TargetAddress: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(320)),
      v.description('The ARN of the Chatbot topic to unsubscribe from the notification rule.'),
    ),
  }),
  response: UnsubscribeResultSchema,
})

export const postUntagResourceResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResultSchema,
})

export const postUpdateNotificationRuleHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Arn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
      ),
      v.description('The Amazon Resource Name (ARN) of the notification rule.'),
    ),
    Name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9\-_ ]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The name of the notification rule.'),
      ),
    ),
    Status: v.optional(
      v.pipe(
        v.picklist(['ENABLED', 'DISABLED']),
        v.description(
          'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
        ),
      ),
    ),
    EventTypeIds: v.optional(
      v.pipe(
        v.array(EventTypeIdSchema),
        v.description(
          'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
        ),
      ),
    ),
    Targets: v.optional(
      v.pipe(
        v.pipe(v.array(TargetSchema), v.maxLength(10)),
        v.description(
          'The address and type of the targets to receive notifications from this notification rule.',
        ),
      ),
    ),
    DetailType: v.optional(
      v.pipe(
        v.picklist(['BASIC', 'FULL']),
        v.description(
          'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
        ),
      ),
    ),
  }),
  response: UpdateNotificationRuleResultSchema,
})
