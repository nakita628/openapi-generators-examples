import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const NotificationRuleArnSchema = z
  .string()
  .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
  .meta({ ref: 'NotificationRuleArn' })

export type NotificationRuleArn = z.infer<typeof NotificationRuleArnSchema>

export const CreateNotificationRuleResultSchema = z
  .object({
    Arn: z
      .intersection(
        NotificationRuleArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateNotificationRuleResult' })

export type CreateNotificationRuleResult = z.infer<typeof CreateNotificationRuleResultSchema>

export const EventTypeIdSchema = z.string().min(1).max(200).meta({ ref: 'EventTypeId' })

export type EventTypeId = z.infer<typeof EventTypeIdSchema>

export const TargetTypeSchema = z
  .string()
  .regex(/^[A-Za-z]+$/)
  .meta({ ref: 'TargetType' })

export type TargetType = z.infer<typeof TargetTypeSchema>

export const TargetAddressSchema = z.string().min(1).max(320).meta({ ref: 'TargetAddress' })

export type TargetAddress = z.infer<typeof TargetAddressSchema>

export const TargetSchema = z
  .object({
    TargetType: z
      .intersection(
        TargetTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    TargetAddress: z
      .intersection(
        TargetAddressSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
  })
  .meta({ ref: 'Target' })

export type Target = z.infer<typeof TargetSchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const ResourceAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceAlreadyExistsException' })

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ConfigurationExceptionSchema = z.any().meta({ ref: 'ConfigurationException' })

export type ConfigurationException = z.infer<typeof ConfigurationExceptionSchema>

export const ConcurrentModificationExceptionSchema = z
  .any()
  .meta({ ref: 'ConcurrentModificationException' })

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const DeleteNotificationRuleResultSchema = z
  .object({
    Arn: z
      .intersection(
        NotificationRuleArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the deleted notification rule.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteNotificationRuleResult' })

export type DeleteNotificationRuleResult = z.infer<typeof DeleteNotificationRuleResultSchema>

export const DeleteTargetResultSchema = z.object({}).meta({ ref: 'DeleteTargetResult' })

export type DeleteTargetResult = z.infer<typeof DeleteTargetResultSchema>

export const NotificationRuleNameSchema = z
  .string()
  .regex(/[A-Za-z0-9\-_ ]+$/)
  .min(1)
  .max(64)
  .meta({ ref: 'NotificationRuleName' })

export type NotificationRuleName = z.infer<typeof NotificationRuleNameSchema>

export const ServiceNameSchema = z.string().meta({ ref: 'ServiceName' })

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const EventTypeNameSchema = z.string().meta({ ref: 'EventTypeName' })

export type EventTypeName = z.infer<typeof EventTypeNameSchema>

export const ResourceTypeSchema = z
  .string()
  .regex(/^([a-zA-Z0-9-])+$/)
  .min(1)
  .meta({ ref: 'ResourceType' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const EventTypeSummarySchema = z
  .object({
    EventTypeId: z
      .intersection(
        EventTypeIdSchema,
        z
          .any()
          .meta({
            description:
              'The system-generated ID of the event. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
          }),
      )
      .exactOptional(),
    ServiceName: z
      .intersection(
        ServiceNameSchema,
        z.any().meta({ description: 'The name of the service for which the event applies.' }),
      )
      .exactOptional(),
    EventTypeName: z
      .intersection(EventTypeNameSchema, z.any().meta({ description: 'The name of the event.' }))
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The resource type of the event.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Returns information about an event that has triggered a notification rule.',
  })
  .meta({ ref: 'EventTypeSummary' })

export type EventTypeSummary = z.infer<typeof EventTypeSummarySchema>

export const EventTypeBatchSchema = z.array(EventTypeSummarySchema).meta({ ref: 'EventTypeBatch' })

export type EventTypeBatch = z.infer<typeof EventTypeBatchSchema>

export const NotificationRuleResourceSchema = z
  .string()
  .regex(/^arn:aws[^:\s]*:[^:\s]*:[^:\s]*:[0-9]{12}:[^\s]+$/)
  .meta({ ref: 'NotificationRuleResource' })

export type NotificationRuleResource = z.infer<typeof NotificationRuleResourceSchema>

export const TargetStatusSchema = z
  .enum(['PENDING', 'ACTIVE', 'UNREACHABLE', 'INACTIVE', 'DEACTIVATED'])
  .meta({ ref: 'TargetStatus' })

export type TargetStatus = z.infer<typeof TargetStatusSchema>

export const TargetSummarySchema = z
  .object({
    TargetAddress: z
      .intersection(
        TargetAddressSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
          }),
      )
      .exactOptional(),
    TargetType: z
      .intersection(
        TargetTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the target (for example, <code>SNS</code>).</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    TargetStatus: z
      .intersection(TargetStatusSchema, z.any().meta({ description: 'The status of the target.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the targets specified for a notification rule.' })
  .meta({ ref: 'TargetSummary' })

export type TargetSummary = z.infer<typeof TargetSummarySchema>

export const TargetsBatchSchema = z.array(TargetSummarySchema).meta({ ref: 'TargetsBatch' })

export type TargetsBatch = z.infer<typeof TargetsBatchSchema>

export const DetailTypeSchema = z.enum(['BASIC', 'FULL']).meta({ ref: 'DetailType' })

export type DetailType = z.infer<typeof DetailTypeSchema>

export const NotificationRuleCreatedBySchema = z
  .string()
  .min(1)
  .meta({ ref: 'NotificationRuleCreatedBy' })

export type NotificationRuleCreatedBy = z.infer<typeof NotificationRuleCreatedBySchema>

export const NotificationRuleStatusSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({ ref: 'NotificationRuleStatus' })

export type NotificationRuleStatus = z.infer<typeof NotificationRuleStatusSchema>

export const CreatedTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'CreatedTimestamp' })

export type CreatedTimestamp = z.infer<typeof CreatedTimestampSchema>

export const LastModifiedTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'LastModifiedTimestamp' })

export type LastModifiedTimestamp = z.infer<typeof LastModifiedTimestampSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const DescribeNotificationRuleResultSchema = z
  .object({
    Arn: z.intersection(
      NotificationRuleArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    ),
    Name: z
      .intersection(
        NotificationRuleNameSchema,
        z.any().meta({ description: 'The name of the notification rule.' }),
      )
      .exactOptional(),
    EventTypes: z
      .intersection(
        EventTypeBatchSchema,
        z
          .any()
          .meta({
            description: 'A list of the event types associated with the notification rule.',
          }),
      )
      .exactOptional(),
    Resource: z
      .intersection(
        NotificationRuleResourceSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource associated with the notification rule.',
          }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsBatchSchema,
        z
          .any()
          .meta({
            description:
              'A list of the Chatbot topics and Chatbot clients associated with the notification rule.',
          }),
      )
      .exactOptional(),
    DetailType: z
      .intersection(
        DetailTypeSchema,
        z
          .any()
          .meta({
            description:
              'The level of detail included in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
          }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        NotificationRuleCreatedBySchema,
        z
          .any()
          .meta({
            description: 'The name or email alias of the person who created the notification rule.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        NotificationRuleStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the notification rule. Valid statuses are on (sending notifications) or off (not sending notifications).',
          }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        CreatedTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time the notification rule was created, in timestamp format.',
          }),
      )
      .exactOptional(),
    LastModifiedTimestamp: z
      .intersection(
        LastModifiedTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time the notification rule was most recently updated, in timestamp format.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The tags associated with the notification rule.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeNotificationRuleResult' })

export type DescribeNotificationRuleResult = z.infer<typeof DescribeNotificationRuleResultSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const NextTokenSchema = z
  .string()
  .regex(/^[\w\/+=]+$/)
  .meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListEventTypesResultSchema = z
  .object({
    EventTypes: z
      .intersection(
        EventTypeBatchSchema,
        z
          .any()
          .meta({
            description:
              'Information about each event, including service name, resource type, event ID, and event name.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that can be used in a request to return the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListEventTypesResult' })

export type ListEventTypesResult = z.infer<typeof ListEventTypesResultSchema>

export const ListEventTypesFilterNameSchema = z
  .enum(['RESOURCE_TYPE', 'SERVICE_NAME'])
  .meta({ ref: 'ListEventTypesFilterName' })

export type ListEventTypesFilterName = z.infer<typeof ListEventTypesFilterNameSchema>

export const ListEventTypesFilterValueSchema = z.string().meta({ ref: 'ListEventTypesFilterValue' })

export type ListEventTypesFilterValue = z.infer<typeof ListEventTypesFilterValueSchema>

export const ListEventTypesFilterSchema = z
  .object({
    Name: z.intersection(
      ListEventTypesFilterNameSchema,
      z
        .any()
        .meta({
          description: 'The system-generated name of the filter type you want to filter by.',
        }),
    ),
    Value: z.intersection(
      ListEventTypesFilterValueSchema,
      z
        .any()
        .meta({
          description:
            'The name of the resource type (for example, pipeline) or service name (for example, CodePipeline) that you want to filter by.',
        }),
    ),
  })
  .meta({
    description:
      'Information about a filter to apply to the list of returned event types. You can filter by resource type or service name.',
  })
  .meta({ ref: 'ListEventTypesFilter' })

export type ListEventTypesFilter = z.infer<typeof ListEventTypesFilterSchema>

export const InvalidNextTokenExceptionSchema = z.any().meta({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const NotificationRuleIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({ ref: 'NotificationRuleId' })

export type NotificationRuleId = z.infer<typeof NotificationRuleIdSchema>

export const NotificationRuleSummarySchema = z
  .object({
    Id: z
      .intersection(
        NotificationRuleIdSchema,
        z.any().meta({ description: 'The unique ID of the notification rule.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        NotificationRuleArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a specified notification rule.' })
  .meta({ ref: 'NotificationRuleSummary' })

export type NotificationRuleSummary = z.infer<typeof NotificationRuleSummarySchema>

export const NotificationRuleBatchSchema = z
  .array(NotificationRuleSummarySchema)
  .meta({ ref: 'NotificationRuleBatch' })

export type NotificationRuleBatch = z.infer<typeof NotificationRuleBatchSchema>

export const ListNotificationRulesResultSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that can be used in a request to return the next batch of the results.',
          }),
      )
      .exactOptional(),
    NotificationRules: z
      .intersection(
        NotificationRuleBatchSchema,
        z
          .any()
          .meta({
            description:
              'The list of notification rules for the Amazon Web Services account, by Amazon Resource Name (ARN) and ID. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListNotificationRulesResult' })

export type ListNotificationRulesResult = z.infer<typeof ListNotificationRulesResultSchema>

export const ListNotificationRulesFilterNameSchema = z
  .enum(['EVENT_TYPE_ID', 'CREATED_BY', 'RESOURCE', 'TARGET_ADDRESS'])
  .meta({ ref: 'ListNotificationRulesFilterName' })

export type ListNotificationRulesFilterName = z.infer<typeof ListNotificationRulesFilterNameSchema>

export const ListNotificationRulesFilterValueSchema = z
  .string()
  .max(2048)
  .meta({ ref: 'ListNotificationRulesFilterValue' })

export type ListNotificationRulesFilterValue = z.infer<
  typeof ListNotificationRulesFilterValueSchema
>

export const ListNotificationRulesFilterSchema = z
  .object({
    Name: z.intersection(
      ListNotificationRulesFilterNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the attribute you want to use to filter the returned notification rules.',
        }),
    ),
    Value: z.intersection(
      ListNotificationRulesFilterValueSchema,
      z
        .any()
        .meta({
          description:
            'The value of the attribute you want to use to filter the returned notification rules. For example, if you specify filtering by <i>RESOURCE</i> in Name, you might specify the ARN of a pipeline in CodePipeline for the value.',
        }),
    ),
  })
  .meta({
    description:
      'Information about a filter to apply to the list of returned notification rules. You can filter by event type, owner, resource, or target.',
  })
  .meta({ ref: 'ListNotificationRulesFilter' })

export type ListNotificationRulesFilter = z.infer<typeof ListNotificationRulesFilterSchema>

export const ListTagsForResourceResultSchema = z
  .object({
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The tags associated with the notification rule.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResult' })

export type ListTagsForResourceResult = z.infer<typeof ListTagsForResourceResultSchema>

export const ListTargetsResultSchema = z
  .object({
    Targets: z
      .intersection(
        TargetsBatchSchema,
        z.any().meta({ description: 'The list of notification rule targets. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that can be used in a request to return the next batch of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTargetsResult' })

export type ListTargetsResult = z.infer<typeof ListTargetsResultSchema>

export const ListTargetsFilterNameSchema = z
  .enum(['TARGET_TYPE', 'TARGET_ADDRESS', 'TARGET_STATUS'])
  .meta({ ref: 'ListTargetsFilterName' })

export type ListTargetsFilterName = z.infer<typeof ListTargetsFilterNameSchema>

export const ListTargetsFilterValueSchema = z
  .string()
  .max(2048)
  .meta({ ref: 'ListTargetsFilterValue' })

export type ListTargetsFilterValue = z.infer<typeof ListTargetsFilterValueSchema>

export const ListTargetsFilterSchema = z
  .object({
    Name: z.intersection(
      ListTargetsFilterNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the attribute you want to use to filter the returned targets.',
        }),
    ),
    Value: z.intersection(
      ListTargetsFilterValueSchema,
      z
        .any()
        .meta({
          description:
            'The value of the attribute you want to use to filter the returned targets. For example, if you specify <code>SNS</code> for the Target type, you could specify an Amazon Resource Name (ARN) for a topic as the value.',
        }),
    ),
  })
  .meta({
    description:
      'Information about a filter to apply to the list of returned targets. You can filter by target type, address, or status. For example, to filter results to notification rules that have active Chatbot topics as targets, you could specify a ListTargetsFilter Name as <code>TargetType</code> and a Value of <code>SNS</code>, and a Name of <code>TARGET_STATUS</code> and a Value of <code>ACTIVE</code>.',
  })
  .meta({ ref: 'ListTargetsFilter' })

export type ListTargetsFilter = z.infer<typeof ListTargetsFilterSchema>

export const SubscribeResultSchema = z
  .object({
    Arn: z
      .intersection(
        NotificationRuleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the notification rule for which you have created assocations.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SubscribeResult' })

export type SubscribeResult = z.infer<typeof SubscribeResultSchema>

export const TagResourceResultSchema = z
  .object({
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The list of tags associated with the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TagResourceResult' })

export type TagResourceResult = z.infer<typeof TagResourceResultSchema>

export const UnsubscribeResultSchema = z
  .object({
    Arn: z.intersection(
      NotificationRuleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the the notification rule from which you have removed a subscription.',
        }),
    ),
  })
  .meta({ ref: 'UnsubscribeResult' })

export type UnsubscribeResult = z.infer<typeof UnsubscribeResultSchema>

export const UntagResourceResultSchema = z.object({}).meta({ ref: 'UntagResourceResult' })

export type UntagResourceResult = z.infer<typeof UntagResourceResultSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateNotificationRuleResultSchema = z
  .object({})
  .meta({ ref: 'UpdateNotificationRuleResult' })

export type UpdateNotificationRuleResult = z.infer<typeof UpdateNotificationRuleResultSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[\w:\/-]+$/)
  .min(1)
  .max(256)
  .meta({ ref: 'ClientRequestToken' })

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const EventTypeIdsSchema = z.array(EventTypeIdSchema).meta({ ref: 'EventTypeIds' })

export type EventTypeIds = z.infer<typeof EventTypeIdsSchema>

export const TargetsSchema = z.array(TargetSchema).max(10).meta({ ref: 'Targets' })

export type Targets = z.infer<typeof TargetsSchema>

export const CreateNotificationRuleRequestSchema = z
  .object({
    Name: z.intersection(
      NotificationRuleNameSchema,
      z
        .any()
        .meta({
          description:
            'The name for the notification rule. Notification rule names must be unique in your Amazon Web Services account.',
        }),
    ),
    EventTypeIds: z.intersection(
      EventTypeIdsSchema,
      z
        .any()
        .meta({
          description:
            'A list of event types associated with this notification rule. For a list of allowed events, see <a>EventTypeSummary</a>.',
        }),
    ),
    Resource: z.intersection(
      NotificationRuleResourceSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource to associate with the notification rule. Supported resources include pipelines in CodePipeline, repositories in CodeCommit, and build projects in CodeBuild.',
        }),
    ),
    Targets: z.intersection(
      TargetsSchema,
      z
        .any()
        .meta({
          description:
            'A list of Amazon Resource Names (ARNs) of Amazon Simple Notification Service topics and Chatbot clients to associate with the notification rule.',
        }),
    ),
    DetailType: z.intersection(
      DetailTypeSchema,
      z
        .any()
        .meta({
          description:
            'The level of detail to include in the notifications for this resource. <code>BASIC</code> will include only the contents of the event as it would appear in Amazon CloudWatch. <code>FULL</code> will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
        }),
    ),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request with the same parameters is received and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The Amazon Web Services SDKs prepopulate client request tokens. If you are using an Amazon Web Services SDK, an idempotency token is created for you.</p> </note>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags to apply to this notification rule. Key names cannot start with "<code>aws</code>". ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        NotificationRuleStatusSchema,
        z
          .any()
          .meta({
            description:
              "The status of the notification rule. The default value is <code>ENABLED</code>. If the status is set to <code>DISABLED</code>, notifications aren't sent for the notification rule.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateNotificationRuleRequest' })

export type CreateNotificationRuleRequest = z.infer<typeof CreateNotificationRuleRequestSchema>

export const DeleteNotificationRuleRequestSchema = z
  .object({
    Arn: z.intersection(
      NotificationRuleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the notification rule you want to delete.',
        }),
    ),
  })
  .meta({ ref: 'DeleteNotificationRuleRequest' })

export type DeleteNotificationRuleRequest = z.infer<typeof DeleteNotificationRuleRequestSchema>

export const ForceUnsubscribeAllSchema = z.boolean().meta({ ref: 'ForceUnsubscribeAll' })

export type ForceUnsubscribeAll = z.infer<typeof ForceUnsubscribeAllSchema>

export const DeleteTargetRequestSchema = z
  .object({
    TargetAddress: z.intersection(
      TargetAddressSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
        }),
    ),
    ForceUnsubscribeAll: z
      .intersection(
        ForceUnsubscribeAllSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteTargetRequest' })

export type DeleteTargetRequest = z.infer<typeof DeleteTargetRequestSchema>

export const DescribeNotificationRuleRequestSchema = z
  .object({
    Arn: z.intersection(
      NotificationRuleArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    ),
  })
  .meta({ ref: 'DescribeNotificationRuleRequest' })

export type DescribeNotificationRuleRequest = z.infer<typeof DescribeNotificationRuleRequestSchema>

export const ListEventTypesFiltersSchema = z
  .array(ListEventTypesFilterSchema)
  .meta({ ref: 'ListEventTypesFilters' })

export type ListEventTypesFilters = z.infer<typeof ListEventTypesFiltersSchema>

export const MaxResultsSchema = z.int().min(1).max(100).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListEventTypesRequestSchema = z
  .object({
    Filters: z
      .intersection(
        ListEventTypesFiltersSchema,
        z
          .any()
          .meta({
            description: 'The filters to use to return information by service or resource type.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListEventTypesRequest' })

export type ListEventTypesRequest = z.infer<typeof ListEventTypesRequestSchema>

export const ListNotificationRulesFiltersSchema = z
  .array(ListNotificationRulesFilterSchema)
  .meta({ ref: 'ListNotificationRulesFilters' })

export type ListNotificationRulesFilters = z.infer<typeof ListNotificationRulesFiltersSchema>

export const ListNotificationRulesRequestSchema = z
  .object({
    Filters: z
      .intersection(
        ListNotificationRulesFiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListNotificationRulesRequest' })

export type ListNotificationRulesRequest = z.infer<typeof ListNotificationRulesRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    Arn: z.intersection(
      NotificationRuleArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the notification rule.' }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTargetsFiltersSchema = z
  .array(ListTargetsFilterSchema)
  .meta({ ref: 'ListTargetsFilters' })

export type ListTargetsFilters = z.infer<typeof ListTargetsFiltersSchema>

export const ListTargetsRequestSchema = z
  .object({
    Filters: z
      .intersection(
        ListTargetsFiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTargetsRequest' })

export type ListTargetsRequest = z.infer<typeof ListTargetsRequestSchema>

export const SubscribeRequestSchema = z
  .object({
    Arn: z.intersection(
      NotificationRuleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
        }),
    ),
    Target: TargetSchema,
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SubscribeRequest' })

export type SubscribeRequest = z.infer<typeof SubscribeRequestSchema>

export const TagKeysSchema = z.array(TagKeySchema).meta({ ref: 'TagKeys' })

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z
  .object({
    Arn: z.intersection(
      NotificationRuleArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule to tag.' }),
    ),
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UnsubscribeRequestSchema = z
  .object({
    Arn: z.intersection(
      NotificationRuleArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    ),
    TargetAddress: z.intersection(
      TargetAddressSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the Chatbot topic to unsubscribe from the notification rule.',
        }),
    ),
  })
  .meta({ ref: 'UnsubscribeRequest' })

export type UnsubscribeRequest = z.infer<typeof UnsubscribeRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateNotificationRuleRequestSchema = z
  .object({
    Arn: z.intersection(
      NotificationRuleArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    ),
    Name: z
      .intersection(
        NotificationRuleNameSchema,
        z.any().meta({ description: 'The name of the notification rule.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        NotificationRuleStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
          }),
      )
      .exactOptional(),
    EventTypeIds: z
      .intersection(
        EventTypeIdsSchema,
        z
          .any()
          .meta({
            description:
              'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
          }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        TargetsSchema,
        z
          .any()
          .meta({
            description:
              'The address and type of the targets to receive notifications from this notification rule.',
          }),
      )
      .exactOptional(),
    DetailType: z
      .intersection(
        DetailTypeSchema,
        z
          .any()
          .meta({
            description:
              'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateNotificationRuleRequest' })

export type UpdateNotificationRuleRequest = z.infer<typeof UpdateNotificationRuleRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
