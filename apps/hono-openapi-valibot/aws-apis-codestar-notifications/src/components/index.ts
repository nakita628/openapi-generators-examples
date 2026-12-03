import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const NotificationRuleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
  ),
  v.metadata({ ref: 'NotificationRuleArn' }),
)

export type NotificationRuleArn = v.InferOutput<typeof NotificationRuleArnSchema>

export const CreateNotificationRuleResultSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        NotificationRuleArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the notification rule.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateNotificationRuleResult' }),
)

export type CreateNotificationRuleResult = v.InferOutput<typeof CreateNotificationRuleResultSchema>

export const EventTypeIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'EventTypeId' }),
)

export type EventTypeId = v.InferOutput<typeof EventTypeIdSchema>

export const TargetTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z]+$/)),
  v.metadata({ ref: 'TargetType' }),
)

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const TargetAddressSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(320)),
  v.metadata({ ref: 'TargetAddress' }),
)

export type TargetAddress = v.InferOutput<typeof TargetAddressSchema>

export const TargetSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Target' }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ConfigurationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConfigurationException' }),
)

export type ConfigurationException = v.InferOutput<typeof ConfigurationExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentModificationException' }),
)

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const DeleteNotificationRuleResultSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        NotificationRuleArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the deleted notification rule.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteNotificationRuleResult' }),
)

export type DeleteNotificationRuleResult = v.InferOutput<typeof DeleteNotificationRuleResultSchema>

export const DeleteTargetResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTargetResult' }),
)

export type DeleteTargetResult = v.InferOutput<typeof DeleteTargetResultSchema>

export const NotificationRuleNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z0-9\-_ ]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'NotificationRuleName' }),
)

export type NotificationRuleName = v.InferOutput<typeof NotificationRuleNameSchema>

export const ServiceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ServiceName' }))

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const EventTypeNameSchema = v.pipe(v.string(), v.metadata({ ref: 'EventTypeName' }))

export type EventTypeName = v.InferOutput<typeof EventTypeNameSchema>

export const ResourceTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([a-zA-Z0-9-])+$/), v.minCodePoints(1)),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const EventTypeSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EventTypeSummary' }),
)

export type EventTypeSummary = v.InferOutput<typeof EventTypeSummarySchema>

export const EventTypeBatchSchema = v.pipe(
  v.array(EventTypeSummarySchema),
  v.metadata({ ref: 'EventTypeBatch' }),
)

export type EventTypeBatch = v.InferOutput<typeof EventTypeBatchSchema>

export const NotificationRuleResourceSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:aws[^:\s]*:[^:\s]*:[^:\s]*:[0-9]{12}:[^\s]+$/)),
  v.metadata({ ref: 'NotificationRuleResource' }),
)

export type NotificationRuleResource = v.InferOutput<typeof NotificationRuleResourceSchema>

export const TargetStatusSchema = v.pipe(
  v.picklist(['PENDING', 'ACTIVE', 'UNREACHABLE', 'INACTIVE', 'DEACTIVATED']),
  v.metadata({ ref: 'TargetStatus' }),
)

export type TargetStatus = v.InferOutput<typeof TargetStatusSchema>

export const TargetSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'TargetSummary' }),
)

export type TargetSummary = v.InferOutput<typeof TargetSummarySchema>

export const TargetsBatchSchema = v.pipe(
  v.array(TargetSummarySchema),
  v.metadata({ ref: 'TargetsBatch' }),
)

export type TargetsBatch = v.InferOutput<typeof TargetsBatchSchema>

export const DetailTypeSchema = v.pipe(
  v.picklist(['BASIC', 'FULL']),
  v.metadata({ ref: 'DetailType' }),
)

export type DetailType = v.InferOutput<typeof DetailTypeSchema>

export const NotificationRuleCreatedBySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'NotificationRuleCreatedBy' }),
)

export type NotificationRuleCreatedBy = v.InferOutput<typeof NotificationRuleCreatedBySchema>

export const NotificationRuleStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'NotificationRuleStatus' }),
)

export type NotificationRuleStatus = v.InferOutput<typeof NotificationRuleStatusSchema>

export const CreatedTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreatedTimestamp' }),
)

export type CreatedTimestamp = v.InferOutput<typeof CreatedTimestampSchema>

export const LastModifiedTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastModifiedTimestamp' }),
)

export type LastModifiedTimestamp = v.InferOutput<typeof LastModifiedTimestampSchema>

export const TagsSchema = v.pipe(v.record(v.string(), TagValueSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const DescribeNotificationRuleResultSchema = v.pipe(
  v.object({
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
          v.description(
            'The date and time the notification rule was created, in timestamp format.',
          ),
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
  }),
  v.metadata({ ref: 'DescribeNotificationRuleResult' }),
)

export type DescribeNotificationRuleResult = v.InferOutput<
  typeof DescribeNotificationRuleResultSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\/+=]+$/)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListEventTypesResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListEventTypesResult' }),
)

export type ListEventTypesResult = v.InferOutput<typeof ListEventTypesResultSchema>

export const ListEventTypesFilterNameSchema = v.pipe(
  v.picklist(['RESOURCE_TYPE', 'SERVICE_NAME']),
  v.metadata({ ref: 'ListEventTypesFilterName' }),
)

export type ListEventTypesFilterName = v.InferOutput<typeof ListEventTypesFilterNameSchema>

export const ListEventTypesFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ListEventTypesFilterValue' }),
)

export type ListEventTypesFilterValue = v.InferOutput<typeof ListEventTypesFilterValueSchema>

export const ListEventTypesFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListEventTypesFilter' }),
)

export type ListEventTypesFilter = v.InferOutput<typeof ListEventTypesFilterSchema>

export const InvalidNextTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNextTokenException' }),
)

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const NotificationRuleIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
  v.metadata({ ref: 'NotificationRuleId' }),
)

export type NotificationRuleId = v.InferOutput<typeof NotificationRuleIdSchema>

export const NotificationRuleSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          NotificationRuleIdSchema,
          v.pipe(v.any(), v.description('The unique ID of the notification rule.')),
        ]),
        Arn: v.intersect([
          NotificationRuleArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the notification rule.'),
          ),
        ]),
      }),
    ),
    v.description('Information about a specified notification rule.'),
  ),
  v.metadata({ ref: 'NotificationRuleSummary' }),
)

export type NotificationRuleSummary = v.InferOutput<typeof NotificationRuleSummarySchema>

export const NotificationRuleBatchSchema = v.pipe(
  v.array(NotificationRuleSummarySchema),
  v.metadata({ ref: 'NotificationRuleBatch' }),
)

export type NotificationRuleBatch = v.InferOutput<typeof NotificationRuleBatchSchema>

export const ListNotificationRulesResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListNotificationRulesResult' }),
)

export type ListNotificationRulesResult = v.InferOutput<typeof ListNotificationRulesResultSchema>

export const ListNotificationRulesFilterNameSchema = v.pipe(
  v.picklist(['EVENT_TYPE_ID', 'CREATED_BY', 'RESOURCE', 'TARGET_ADDRESS']),
  v.metadata({ ref: 'ListNotificationRulesFilterName' }),
)

export type ListNotificationRulesFilterName = v.InferOutput<
  typeof ListNotificationRulesFilterNameSchema
>

export const ListNotificationRulesFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ListNotificationRulesFilterValue' }),
)

export type ListNotificationRulesFilterValue = v.InferOutput<
  typeof ListNotificationRulesFilterValueSchema
>

export const ListNotificationRulesFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListNotificationRulesFilter' }),
)

export type ListNotificationRulesFilter = v.InferOutput<typeof ListNotificationRulesFilterSchema>

export const ListTagsForResourceResultSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags associated with the notification rule.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResult' }),
)

export type ListTagsForResourceResult = v.InferOutput<typeof ListTagsForResourceResultSchema>

export const ListTargetsResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListTargetsResult' }),
)

export type ListTargetsResult = v.InferOutput<typeof ListTargetsResultSchema>

export const ListTargetsFilterNameSchema = v.pipe(
  v.picklist(['TARGET_TYPE', 'TARGET_ADDRESS', 'TARGET_STATUS']),
  v.metadata({ ref: 'ListTargetsFilterName' }),
)

export type ListTargetsFilterName = v.InferOutput<typeof ListTargetsFilterNameSchema>

export const ListTargetsFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ListTargetsFilterValue' }),
)

export type ListTargetsFilterValue = v.InferOutput<typeof ListTargetsFilterValueSchema>

export const ListTargetsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        ListTargetsFilterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the attribute you want to use to filter the returned targets.',
          ),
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
  ),
  v.metadata({ ref: 'ListTargetsFilter' }),
)

export type ListTargetsFilter = v.InferOutput<typeof ListTargetsFilterSchema>

export const SubscribeResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SubscribeResult' }),
)

export type SubscribeResult = v.InferOutput<typeof SubscribeResultSchema>

export const TagResourceResultSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The list of tags associated with the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'TagResourceResult' }),
)

export type TagResourceResult = v.InferOutput<typeof TagResourceResultSchema>

export const UnsubscribeResultSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      NotificationRuleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the the notification rule from which you have removed a subscription.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UnsubscribeResult' }),
)

export type UnsubscribeResult = v.InferOutput<typeof UnsubscribeResultSchema>

export const UntagResourceResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResult' }),
)

export type UntagResourceResult = v.InferOutput<typeof UntagResourceResultSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateNotificationRuleResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateNotificationRuleResult' }),
)

export type UpdateNotificationRuleResult = v.InferOutput<typeof UpdateNotificationRuleResultSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w:\/-]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const EventTypeIdsSchema = v.pipe(
  v.array(EventTypeIdSchema),
  v.metadata({ ref: 'EventTypeIds' }),
)

export type EventTypeIds = v.InferOutput<typeof EventTypeIdsSchema>

export const TargetsSchema = v.pipe(
  v.pipe(v.array(TargetSchema), v.maxLength(10)),
  v.metadata({ ref: 'Targets' }),
)

export type Targets = v.InferOutput<typeof TargetsSchema>

export const CreateNotificationRuleRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateNotificationRuleRequest' }),
)

export type CreateNotificationRuleRequest = v.InferOutput<
  typeof CreateNotificationRuleRequestSchema
>

export const DeleteNotificationRuleRequestSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      NotificationRuleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the notification rule you want to delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteNotificationRuleRequest' }),
)

export type DeleteNotificationRuleRequest = v.InferOutput<
  typeof DeleteNotificationRuleRequestSchema
>

export const ForceUnsubscribeAllSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'ForceUnsubscribeAll' }),
)

export type ForceUnsubscribeAll = v.InferOutput<typeof ForceUnsubscribeAllSchema>

export const DeleteTargetRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeleteTargetRequest' }),
)

export type DeleteTargetRequest = v.InferOutput<typeof DeleteTargetRequestSchema>

export const DescribeNotificationRuleRequestSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      NotificationRuleArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the notification rule.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeNotificationRuleRequest' }),
)

export type DescribeNotificationRuleRequest = v.InferOutput<
  typeof DescribeNotificationRuleRequestSchema
>

export const ListEventTypesFiltersSchema = v.pipe(
  v.array(ListEventTypesFilterSchema),
  v.metadata({ ref: 'ListEventTypesFilters' }),
)

export type ListEventTypesFilters = v.InferOutput<typeof ListEventTypesFiltersSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListEventTypesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListEventTypesRequest' }),
)

export type ListEventTypesRequest = v.InferOutput<typeof ListEventTypesRequestSchema>

export const ListNotificationRulesFiltersSchema = v.pipe(
  v.array(ListNotificationRulesFilterSchema),
  v.metadata({ ref: 'ListNotificationRulesFilters' }),
)

export type ListNotificationRulesFilters = v.InferOutput<typeof ListNotificationRulesFiltersSchema>

export const ListNotificationRulesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListNotificationRulesRequest' }),
)

export type ListNotificationRulesRequest = v.InferOutput<typeof ListNotificationRulesRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      NotificationRuleArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the notification rule.')),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTargetsFiltersSchema = v.pipe(
  v.array(ListTargetsFilterSchema),
  v.metadata({ ref: 'ListTargetsFilters' }),
)

export type ListTargetsFilters = v.InferOutput<typeof ListTargetsFiltersSchema>

export const ListTargetsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListTargetsRequest' }),
)

export type ListTargetsRequest = v.InferOutput<typeof ListTargetsRequestSchema>

export const SubscribeRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SubscribeRequest' }),
)

export type SubscribeRequest = v.InferOutput<typeof SubscribeRequestSchema>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeys' }))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UnsubscribeRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UnsubscribeRequest' }),
)

export type UnsubscribeRequest = v.InferOutput<typeof UnsubscribeRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateNotificationRuleRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateNotificationRuleRequest' }),
)

export type UpdateNotificationRuleRequest = v.InferOutput<
  typeof UpdateNotificationRuleRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
