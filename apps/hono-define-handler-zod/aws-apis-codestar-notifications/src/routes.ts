import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NotificationRuleArnSchema = z
  .string()
  .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)

export type NotificationRuleArn = z.infer<typeof NotificationRuleArnSchema>

export const CreateNotificationRuleResultSchema = z.object({
  Arn: z
    .intersection(
      NotificationRuleArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    )
    .exactOptional(),
})

export type CreateNotificationRuleResult = z.infer<typeof CreateNotificationRuleResultSchema>

export const EventTypeIdSchema = z.string().min(1).max(200)

export type EventTypeId = z.infer<typeof EventTypeIdSchema>

export const TargetTypeSchema = z.string().regex(/^[A-Za-z]+$/)

export type TargetType = z.infer<typeof TargetTypeSchema>

export const TargetAddressSchema = z.string().min(1).max(320)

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

export type Target = z.infer<typeof TargetSchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ConfigurationExceptionSchema = z.any()

export type ConfigurationException = z.infer<typeof ConfigurationExceptionSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const DeleteNotificationRuleResultSchema = z.object({
  Arn: z
    .intersection(
      NotificationRuleArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the deleted notification rule.' }),
    )
    .exactOptional(),
})

export type DeleteNotificationRuleResult = z.infer<typeof DeleteNotificationRuleResultSchema>

export const DeleteTargetResultSchema = z.object({})

export type DeleteTargetResult = z.infer<typeof DeleteTargetResultSchema>

export const NotificationRuleNameSchema = z
  .string()
  .regex(/[A-Za-z0-9\-_ ]+$/)
  .min(1)
  .max(64)

export type NotificationRuleName = z.infer<typeof NotificationRuleNameSchema>

export const ServiceNameSchema = z.string()

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const EventTypeNameSchema = z.string()

export type EventTypeName = z.infer<typeof EventTypeNameSchema>

export const ResourceTypeSchema = z
  .string()
  .regex(/^([a-zA-Z0-9-])+$/)
  .min(1)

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

export type EventTypeSummary = z.infer<typeof EventTypeSummarySchema>

export const EventTypeBatchSchema = z.array(EventTypeSummarySchema)

export type EventTypeBatch = z.infer<typeof EventTypeBatchSchema>

export const NotificationRuleResourceSchema = z
  .string()
  .regex(/^arn:aws[^:\s]*:[^:\s]*:[^:\s]*:[0-9]{12}:[^\s]+$/)

export type NotificationRuleResource = z.infer<typeof NotificationRuleResourceSchema>

export const TargetStatusSchema = z.enum([
  'PENDING',
  'ACTIVE',
  'UNREACHABLE',
  'INACTIVE',
  'DEACTIVATED',
])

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

export type TargetSummary = z.infer<typeof TargetSummarySchema>

export const TargetsBatchSchema = z.array(TargetSummarySchema)

export type TargetsBatch = z.infer<typeof TargetsBatchSchema>

export const DetailTypeSchema = z.enum(['BASIC', 'FULL'])

export type DetailType = z.infer<typeof DetailTypeSchema>

export const NotificationRuleCreatedBySchema = z.string().min(1)

export type NotificationRuleCreatedBy = z.infer<typeof NotificationRuleCreatedBySchema>

export const NotificationRuleStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type NotificationRuleStatus = z.infer<typeof NotificationRuleStatusSchema>

export const CreatedTimestampSchema = z.iso.datetime({ offset: true })

export type CreatedTimestamp = z.infer<typeof CreatedTimestampSchema>

export const LastModifiedTimestampSchema = z.iso.datetime({ offset: true })

export type LastModifiedTimestamp = z.infer<typeof LastModifiedTimestampSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema)

export type Tags = z.infer<typeof TagsSchema>

export const DescribeNotificationRuleResultSchema = z.object({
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
        .meta({ description: 'A list of the event types associated with the notification rule.' }),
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
          description: 'The date and time the notification rule was created, in timestamp format.',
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

export type DescribeNotificationRuleResult = z.infer<typeof DescribeNotificationRuleResultSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const NextTokenSchema = z.string().regex(/^[\w\/+=]+$/)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListEventTypesResultSchema = z.object({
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

export type ListEventTypesResult = z.infer<typeof ListEventTypesResultSchema>

export const ListEventTypesFilterNameSchema = z.enum(['RESOURCE_TYPE', 'SERVICE_NAME'])

export type ListEventTypesFilterName = z.infer<typeof ListEventTypesFilterNameSchema>

export const ListEventTypesFilterValueSchema = z.string()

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

export type ListEventTypesFilter = z.infer<typeof ListEventTypesFilterSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const NotificationRuleIdSchema = z.string().min(1).max(40)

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

export type NotificationRuleSummary = z.infer<typeof NotificationRuleSummarySchema>

export const NotificationRuleBatchSchema = z.array(NotificationRuleSummarySchema)

export type NotificationRuleBatch = z.infer<typeof NotificationRuleBatchSchema>

export const ListNotificationRulesResultSchema = z.object({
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

export type ListNotificationRulesResult = z.infer<typeof ListNotificationRulesResultSchema>

export const ListNotificationRulesFilterNameSchema = z.enum([
  'EVENT_TYPE_ID',
  'CREATED_BY',
  'RESOURCE',
  'TARGET_ADDRESS',
])

export type ListNotificationRulesFilterName = z.infer<typeof ListNotificationRulesFilterNameSchema>

export const ListNotificationRulesFilterValueSchema = z.string().max(2048)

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

export type ListNotificationRulesFilter = z.infer<typeof ListNotificationRulesFilterSchema>

export const ListTagsForResourceResultSchema = z.object({
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The tags associated with the notification rule.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResult = z.infer<typeof ListTagsForResourceResultSchema>

export const ListTargetsResultSchema = z.object({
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

export type ListTargetsResult = z.infer<typeof ListTargetsResultSchema>

export const ListTargetsFilterNameSchema = z.enum([
  'TARGET_TYPE',
  'TARGET_ADDRESS',
  'TARGET_STATUS',
])

export type ListTargetsFilterName = z.infer<typeof ListTargetsFilterNameSchema>

export const ListTargetsFilterValueSchema = z.string().max(2048)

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

export type ListTargetsFilter = z.infer<typeof ListTargetsFilterSchema>

export const SubscribeResultSchema = z.object({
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

export type SubscribeResult = z.infer<typeof SubscribeResultSchema>

export const TagResourceResultSchema = z.object({
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The list of tags associated with the resource.' }),
    )
    .exactOptional(),
})

export type TagResourceResult = z.infer<typeof TagResourceResultSchema>

export const UnsubscribeResultSchema = z.object({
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

export type UnsubscribeResult = z.infer<typeof UnsubscribeResultSchema>

export const UntagResourceResultSchema = z.object({})

export type UntagResourceResult = z.infer<typeof UntagResourceResultSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateNotificationRuleResultSchema = z.object({})

export type UpdateNotificationRuleResult = z.infer<typeof UpdateNotificationRuleResultSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[\w:\/-]+$/)
  .min(1)
  .max(256)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const EventTypeIdsSchema = z.array(EventTypeIdSchema)

export type EventTypeIds = z.infer<typeof EventTypeIdsSchema>

export const TargetsSchema = z.array(TargetSchema).max(10)

export type Targets = z.infer<typeof TargetsSchema>

export const CreateNotificationRuleRequestSchema = z.object({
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

export type CreateNotificationRuleRequest = z.infer<typeof CreateNotificationRuleRequestSchema>

export const DeleteNotificationRuleRequestSchema = z.object({
  Arn: z.intersection(
    NotificationRuleArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the notification rule you want to delete.',
      }),
  ),
})

export type DeleteNotificationRuleRequest = z.infer<typeof DeleteNotificationRuleRequestSchema>

export const ForceUnsubscribeAllSchema = z.boolean()

export type ForceUnsubscribeAll = z.infer<typeof ForceUnsubscribeAllSchema>

export const DeleteTargetRequestSchema = z.object({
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

export type DeleteTargetRequest = z.infer<typeof DeleteTargetRequestSchema>

export const DescribeNotificationRuleRequestSchema = z.object({
  Arn: z.intersection(
    NotificationRuleArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
  ),
})

export type DescribeNotificationRuleRequest = z.infer<typeof DescribeNotificationRuleRequestSchema>

export const ListEventTypesFiltersSchema = z.array(ListEventTypesFilterSchema)

export type ListEventTypesFilters = z.infer<typeof ListEventTypesFiltersSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListEventTypesRequestSchema = z.object({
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

export type ListEventTypesRequest = z.infer<typeof ListEventTypesRequestSchema>

export const ListNotificationRulesFiltersSchema = z.array(ListNotificationRulesFilterSchema)

export type ListNotificationRulesFilters = z.infer<typeof ListNotificationRulesFiltersSchema>

export const ListNotificationRulesRequestSchema = z.object({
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

export type ListNotificationRulesRequest = z.infer<typeof ListNotificationRulesRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({
  Arn: z.intersection(
    NotificationRuleArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) for the notification rule.' }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTargetsFiltersSchema = z.array(ListTargetsFilterSchema)

export type ListTargetsFilters = z.infer<typeof ListTargetsFiltersSchema>

export const ListTargetsRequestSchema = z.object({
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

export type ListTargetsRequest = z.infer<typeof ListTargetsRequestSchema>

export const SubscribeRequestSchema = z.object({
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

export type SubscribeRequest = z.infer<typeof SubscribeRequestSchema>

export const TagKeysSchema = z.array(TagKeySchema)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z.object({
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

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UnsubscribeRequestSchema = z.object({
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

export type UnsubscribeRequest = z.infer<typeof UnsubscribeRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateNotificationRuleRequestSchema = z.object({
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

export type UpdateNotificationRuleRequest = z.infer<typeof UpdateNotificationRuleRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postCreateNotificationRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/[A-Za-z0-9\-_ ]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The name for the notification rule. Notification rule names must be unique in your Amazon Web Services account.',
      }),
    EventTypeIds: z
      .array(EventTypeIdSchema)
      .meta({
        description:
          'A list of event types associated with this notification rule. For a list of allowed events, see <a>EventTypeSummary</a>.',
      }),
    Resource: z
      .string()
      .regex(/^arn:aws[^:\s]*:[^:\s]*:[^:\s]*:[0-9]{12}:[^\s]+$/)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource to associate with the notification rule. Supported resources include pipelines in CodePipeline, repositories in CodeCommit, and build projects in CodeBuild.',
      }),
    Targets: z
      .array(TargetSchema)
      .max(10)
      .meta({
        description:
          'A list of Amazon Resource Names (ARNs) of Amazon Simple Notification Service topics and Chatbot clients to associate with the notification rule.',
      }),
    DetailType: z
      .enum(['BASIC', 'FULL'])
      .meta({
        description:
          'The level of detail to include in the notifications for this resource. <code>BASIC</code> will include only the contents of the event as it would appear in Amazon CloudWatch. <code>FULL</code> will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
      }),
    ClientRequestToken: z
      .string()
      .regex(/^[\w:\/-]+$/)
      .min(1)
      .max(256)
      .meta({
        description:
          '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request with the same parameters is received and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The Amazon Web Services SDKs prepopulate client request tokens. If you are using an Amazon Web Services SDK, an idempotency token is created for you.</p> </note>',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A list of tags to apply to this notification rule. Key names cannot start with "<code>aws</code>". ',
      })
      .exactOptional(),
    Status: z
      .enum(['ENABLED', 'DISABLED'])
      .meta({
        description:
          "The status of the notification rule. The default value is <code>ENABLED</code>. If the status is set to <code>DISABLED</code>, notifications aren't sent for the notification rule.",
      })
      .exactOptional(),
  }),
  response: CreateNotificationRuleResultSchema,
})

export const postDeleteNotificationRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Arn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
      .meta({
        description: 'The Amazon Resource Name (ARN) of the notification rule you want to delete.',
      }),
  }),
  response: DeleteNotificationRuleResultSchema,
})

export const postDeleteTargetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TargetAddress: z
      .string()
      .min(1)
      .max(320)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
      }),
    ForceUnsubscribeAll: z
      .boolean()
      .meta({
        description:
          'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
      })
      .exactOptional(),
  }),
  response: DeleteTargetResultSchema,
})

export const postDescribeNotificationRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Arn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
      .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
  }),
  response: DescribeNotificationRuleResultSchema,
})

export const postListEventTypesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Filters: z
      .array(ListEventTypesFilterSchema)
      .meta({
        description: 'The filters to use to return information by service or resource type.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[\w\/+=]+$/)
      .meta({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
      })
      .exactOptional(),
  }),
  response: ListEventTypesResultSchema,
})

export const postListNotificationRulesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Filters: z
      .array(ListNotificationRulesFilterSchema)
      .meta({
        description:
          '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[\w\/+=]+$/)
      .meta({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
      })
      .exactOptional(),
  }),
  response: ListNotificationRulesResultSchema,
})

export const postListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Arn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
      .meta({ description: 'The Amazon Resource Name (ARN) for the notification rule.' }),
  }),
  response: ListTagsForResourceResultSchema,
})

export const postListTargetsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Filters: z
      .array(ListTargetsFilterSchema)
      .meta({
        description:
          '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[\w\/+=]+$/)
      .meta({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
      })
      .exactOptional(),
  }),
  response: ListTargetsResultSchema,
})

export const postSubscribeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Arn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
      }),
    Target: z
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
                description:
                  'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
      }),
    ClientRequestToken: z
      .string()
      .regex(/^[\w:\/-]+$/)
      .min(1)
      .max(256)
      .meta({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      })
      .exactOptional(),
  }),
  response: SubscribeResultSchema,
})

export const postTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Arn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
      .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule to tag.' }),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
      }),
  }),
  response: TagResourceResultSchema,
})

export const postUnsubscribeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Arn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
      .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    TargetAddress: z
      .string()
      .min(1)
      .max(320)
      .meta({
        description: 'The ARN of the Chatbot topic to unsubscribe from the notification rule.',
      }),
  }),
  response: UnsubscribeResultSchema,
})

export const postUntagResourceResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResultSchema,
})

export const postUpdateNotificationRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Arn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
      .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    Name: z
      .string()
      .regex(/[A-Za-z0-9\-_ ]+$/)
      .min(1)
      .max(64)
      .meta({ description: 'The name of the notification rule.' })
      .exactOptional(),
    Status: z
      .enum(['ENABLED', 'DISABLED'])
      .meta({
        description:
          'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
      })
      .exactOptional(),
    EventTypeIds: z
      .array(EventTypeIdSchema)
      .meta({
        description:
          'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
      })
      .exactOptional(),
    Targets: z
      .array(TargetSchema)
      .max(10)
      .meta({
        description:
          'The address and type of the targets to receive notifications from this notification rule.',
      })
      .exactOptional(),
    DetailType: z
      .enum(['BASIC', 'FULL'])
      .meta({
        description:
          'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
      })
      .exactOptional(),
  }),
  response: UpdateNotificationRuleResultSchema,
})
