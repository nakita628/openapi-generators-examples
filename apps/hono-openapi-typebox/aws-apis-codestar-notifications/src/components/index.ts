import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const NotificationRuleArnSchema = Type.String({
  ref: 'NotificationRuleArn',
  pattern: '^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$',
})

export type NotificationRuleArn = Static<typeof NotificationRuleArnSchema>

export const CreateNotificationRuleResultSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        NotificationRuleArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
      ]),
    ),
  },
  { ref: 'CreateNotificationRuleResult' },
)

export type CreateNotificationRuleResult = Static<typeof CreateNotificationRuleResultSchema>

export const EventTypeIdSchema = Type.String({ ref: 'EventTypeId', minLength: 1, maxLength: 200 })

export type EventTypeId = Static<typeof EventTypeIdSchema>

export const TargetTypeSchema = Type.String({ ref: 'TargetType', pattern: '^[A-Za-z]+$' })

export type TargetType = Static<typeof TargetTypeSchema>

export const TargetAddressSchema = Type.String({
  ref: 'TargetAddress',
  minLength: 1,
  maxLength: 320,
})

export type TargetAddress = Static<typeof TargetAddressSchema>

export const TargetSchema = Type.Object(
  {
    TargetType: Type.Optional(
      Type.Intersect([
        TargetTypeSchema,
        Type.Any({
          description:
            '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    TargetAddress: Type.Optional(
      Type.Intersect([
        TargetAddressSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
        }),
      ]),
    ),
  },
  {
    ref: 'Target',
    description:
      'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
  },
)

export type Target = Static<typeof TargetSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ConfigurationExceptionSchema = Type.Any({ ref: 'ConfigurationException' })

export type ConfigurationException = Static<typeof ConfigurationExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const DeleteNotificationRuleResultSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        NotificationRuleArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the deleted notification rule.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteNotificationRuleResult' },
)

export type DeleteNotificationRuleResult = Static<typeof DeleteNotificationRuleResultSchema>

export const DeleteTargetResultSchema = Type.Object({}, { ref: 'DeleteTargetResult' })

export type DeleteTargetResult = Static<typeof DeleteTargetResultSchema>

export const NotificationRuleNameSchema = Type.String({
  ref: 'NotificationRuleName',
  pattern: '[A-Za-z0-9\\-_ ]+$',
  minLength: 1,
  maxLength: 64,
})

export type NotificationRuleName = Static<typeof NotificationRuleNameSchema>

export const ServiceNameSchema = Type.String({ ref: 'ServiceName' })

export type ServiceName = Static<typeof ServiceNameSchema>

export const EventTypeNameSchema = Type.String({ ref: 'EventTypeName' })

export type EventTypeName = Static<typeof EventTypeNameSchema>

export const ResourceTypeSchema = Type.String({
  ref: 'ResourceType',
  pattern: '^([a-zA-Z0-9-])+$',
  minLength: 1,
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const EventTypeSummarySchema = Type.Object(
  {
    EventTypeId: Type.Optional(
      Type.Intersect([
        EventTypeIdSchema,
        Type.Any({
          description:
            'The system-generated ID of the event. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
        }),
      ]),
    ),
    ServiceName: Type.Optional(
      Type.Intersect([
        ServiceNameSchema,
        Type.Any({ description: 'The name of the service for which the event applies.' }),
      ]),
    ),
    EventTypeName: Type.Optional(
      Type.Intersect([EventTypeNameSchema, Type.Any({ description: 'The name of the event.' })]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The resource type of the event.' }),
      ]),
    ),
  },
  {
    ref: 'EventTypeSummary',
    description: 'Returns information about an event that has triggered a notification rule.',
  },
)

export type EventTypeSummary = Static<typeof EventTypeSummarySchema>

export const EventTypeBatchSchema = Type.Array(EventTypeSummarySchema, { ref: 'EventTypeBatch' })

export type EventTypeBatch = Static<typeof EventTypeBatchSchema>

export const NotificationRuleResourceSchema = Type.String({
  ref: 'NotificationRuleResource',
  pattern: '^arn:aws[^:\\s]*:[^:\\s]*:[^:\\s]*:[0-9]{12}:[^\\s]+$',
})

export type NotificationRuleResource = Static<typeof NotificationRuleResourceSchema>

export const TargetStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UNREACHABLE'),
    Type.Literal('INACTIVE'),
    Type.Literal('DEACTIVATED'),
  ],
  { ref: 'TargetStatus' },
)

export type TargetStatus = Static<typeof TargetStatusSchema>

export const TargetSummarySchema = Type.Object(
  {
    TargetAddress: Type.Optional(
      Type.Intersect([
        TargetAddressSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
        }),
      ]),
    ),
    TargetType: Type.Optional(
      Type.Intersect([
        TargetTypeSchema,
        Type.Any({
          description:
            '<p>The type of the target (for example, <code>SNS</code>).</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    TargetStatus: Type.Optional(
      Type.Intersect([TargetStatusSchema, Type.Any({ description: 'The status of the target.' })]),
    ),
  },
  {
    ref: 'TargetSummary',
    description: 'Information about the targets specified for a notification rule.',
  },
)

export type TargetSummary = Static<typeof TargetSummarySchema>

export const TargetsBatchSchema = Type.Array(TargetSummarySchema, { ref: 'TargetsBatch' })

export type TargetsBatch = Static<typeof TargetsBatchSchema>

export const DetailTypeSchema = Type.Union([Type.Literal('BASIC'), Type.Literal('FULL')], {
  ref: 'DetailType',
})

export type DetailType = Static<typeof DetailTypeSchema>

export const NotificationRuleCreatedBySchema = Type.String({
  ref: 'NotificationRuleCreatedBy',
  minLength: 1,
})

export type NotificationRuleCreatedBy = Static<typeof NotificationRuleCreatedBySchema>

export const NotificationRuleStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'NotificationRuleStatus' },
)

export type NotificationRuleStatus = Static<typeof NotificationRuleStatusSchema>

export const CreatedTimestampSchema = Type.String({ ref: 'CreatedTimestamp', format: 'date-time' })

export type CreatedTimestamp = Static<typeof CreatedTimestampSchema>

export const LastModifiedTimestampSchema = Type.String({
  ref: 'LastModifiedTimestamp',
  format: 'date-time',
})

export type LastModifiedTimestamp = Static<typeof LastModifiedTimestampSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const DescribeNotificationRuleResultSchema = Type.Object(
  {
    Arn: Type.Intersect([
      NotificationRuleArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NotificationRuleNameSchema,
        Type.Any({ description: 'The name of the notification rule.' }),
      ]),
    ),
    EventTypes: Type.Optional(
      Type.Intersect([
        EventTypeBatchSchema,
        Type.Any({
          description: 'A list of the event types associated with the notification rule.',
        }),
      ]),
    ),
    Resource: Type.Optional(
      Type.Intersect([
        NotificationRuleResourceSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource associated with the notification rule.',
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsBatchSchema,
        Type.Any({
          description:
            'A list of the Chatbot topics and Chatbot clients associated with the notification rule.',
        }),
      ]),
    ),
    DetailType: Type.Optional(
      Type.Intersect([
        DetailTypeSchema,
        Type.Any({
          description:
            'The level of detail included in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
        }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        NotificationRuleCreatedBySchema,
        Type.Any({
          description: 'The name or email alias of the person who created the notification rule.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        NotificationRuleStatusSchema,
        Type.Any({
          description:
            'The status of the notification rule. Valid statuses are on (sending notifications) or off (not sending notifications).',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({
          description: 'The date and time the notification rule was created, in timestamp format.',
        }),
      ]),
    ),
    LastModifiedTimestamp: Type.Optional(
      Type.Intersect([
        LastModifiedTimestampSchema,
        Type.Any({
          description:
            'The date and time the notification rule was most recently updated, in timestamp format.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags associated with the notification rule.' }),
      ]),
    ),
  },
  { ref: 'DescribeNotificationRuleResult' },
)

export type DescribeNotificationRuleResult = Static<typeof DescribeNotificationRuleResultSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', pattern: '^[\\w/+=]+$' })

export type NextToken = Static<typeof NextTokenSchema>

export const ListEventTypesResultSchema = Type.Object(
  {
    EventTypes: Type.Optional(
      Type.Intersect([
        EventTypeBatchSchema,
        Type.Any({
          description:
            'Information about each event, including service name, resource type, event ID, and event name.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An enumeration token that can be used in a request to return the next batch of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventTypesResult' },
)

export type ListEventTypesResult = Static<typeof ListEventTypesResultSchema>

export const ListEventTypesFilterNameSchema = Type.Union(
  [Type.Literal('RESOURCE_TYPE'), Type.Literal('SERVICE_NAME')],
  { ref: 'ListEventTypesFilterName' },
)

export type ListEventTypesFilterName = Static<typeof ListEventTypesFilterNameSchema>

export const ListEventTypesFilterValueSchema = Type.String({ ref: 'ListEventTypesFilterValue' })

export type ListEventTypesFilterValue = Static<typeof ListEventTypesFilterValueSchema>

export const ListEventTypesFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      ListEventTypesFilterNameSchema,
      Type.Any({
        description: 'The system-generated name of the filter type you want to filter by.',
      }),
    ]),
    Value: Type.Intersect([
      ListEventTypesFilterValueSchema,
      Type.Any({
        description:
          'The name of the resource type (for example, pipeline) or service name (for example, CodePipeline) that you want to filter by.',
      }),
    ]),
  },
  {
    ref: 'ListEventTypesFilter',
    description:
      'Information about a filter to apply to the list of returned event types. You can filter by resource type or service name.',
  },
)

export type ListEventTypesFilter = Static<typeof ListEventTypesFilterSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const NotificationRuleIdSchema = Type.String({
  ref: 'NotificationRuleId',
  minLength: 1,
  maxLength: 40,
})

export type NotificationRuleId = Static<typeof NotificationRuleIdSchema>

export const NotificationRuleSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        NotificationRuleIdSchema,
        Type.Any({ description: 'The unique ID of the notification rule.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        NotificationRuleArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
      ]),
    ),
  },
  {
    ref: 'NotificationRuleSummary',
    description: 'Information about a specified notification rule.',
  },
)

export type NotificationRuleSummary = Static<typeof NotificationRuleSummarySchema>

export const NotificationRuleBatchSchema = Type.Array(NotificationRuleSummarySchema, {
  ref: 'NotificationRuleBatch',
})

export type NotificationRuleBatch = Static<typeof NotificationRuleBatchSchema>

export const ListNotificationRulesResultSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An enumeration token that can be used in a request to return the next batch of the results.',
        }),
      ]),
    ),
    NotificationRules: Type.Optional(
      Type.Intersect([
        NotificationRuleBatchSchema,
        Type.Any({
          description:
            'The list of notification rules for the Amazon Web Services account, by Amazon Resource Name (ARN) and ID. ',
        }),
      ]),
    ),
  },
  { ref: 'ListNotificationRulesResult' },
)

export type ListNotificationRulesResult = Static<typeof ListNotificationRulesResultSchema>

export const ListNotificationRulesFilterNameSchema = Type.Union(
  [
    Type.Literal('EVENT_TYPE_ID'),
    Type.Literal('CREATED_BY'),
    Type.Literal('RESOURCE'),
    Type.Literal('TARGET_ADDRESS'),
  ],
  { ref: 'ListNotificationRulesFilterName' },
)

export type ListNotificationRulesFilterName = Static<typeof ListNotificationRulesFilterNameSchema>

export const ListNotificationRulesFilterValueSchema = Type.String({
  ref: 'ListNotificationRulesFilterValue',
  maxLength: 2048,
})

export type ListNotificationRulesFilterValue = Static<typeof ListNotificationRulesFilterValueSchema>

export const ListNotificationRulesFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      ListNotificationRulesFilterNameSchema,
      Type.Any({
        description:
          'The name of the attribute you want to use to filter the returned notification rules.',
      }),
    ]),
    Value: Type.Intersect([
      ListNotificationRulesFilterValueSchema,
      Type.Any({
        description:
          'The value of the attribute you want to use to filter the returned notification rules. For example, if you specify filtering by <i>RESOURCE</i> in Name, you might specify the ARN of a pipeline in CodePipeline for the value.',
      }),
    ]),
  },
  {
    ref: 'ListNotificationRulesFilter',
    description:
      'Information about a filter to apply to the list of returned notification rules. You can filter by event type, owner, resource, or target.',
  },
)

export type ListNotificationRulesFilter = Static<typeof ListNotificationRulesFilterSchema>

export const ListTagsForResourceResultSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags associated with the notification rule.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResult' },
)

export type ListTagsForResourceResult = Static<typeof ListTagsForResourceResultSchema>

export const ListTargetsResultSchema = Type.Object(
  {
    Targets: Type.Optional(
      Type.Intersect([
        TargetsBatchSchema,
        Type.Any({ description: 'The list of notification rule targets. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An enumeration token that can be used in a request to return the next batch of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTargetsResult' },
)

export type ListTargetsResult = Static<typeof ListTargetsResultSchema>

export const ListTargetsFilterNameSchema = Type.Union(
  [Type.Literal('TARGET_TYPE'), Type.Literal('TARGET_ADDRESS'), Type.Literal('TARGET_STATUS')],
  { ref: 'ListTargetsFilterName' },
)

export type ListTargetsFilterName = Static<typeof ListTargetsFilterNameSchema>

export const ListTargetsFilterValueSchema = Type.String({
  ref: 'ListTargetsFilterValue',
  maxLength: 2048,
})

export type ListTargetsFilterValue = Static<typeof ListTargetsFilterValueSchema>

export const ListTargetsFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      ListTargetsFilterNameSchema,
      Type.Any({
        description: 'The name of the attribute you want to use to filter the returned targets.',
      }),
    ]),
    Value: Type.Intersect([
      ListTargetsFilterValueSchema,
      Type.Any({
        description:
          'The value of the attribute you want to use to filter the returned targets. For example, if you specify <code>SNS</code> for the Target type, you could specify an Amazon Resource Name (ARN) for a topic as the value.',
      }),
    ]),
  },
  {
    ref: 'ListTargetsFilter',
    description:
      'Information about a filter to apply to the list of returned targets. You can filter by target type, address, or status. For example, to filter results to notification rules that have active Chatbot topics as targets, you could specify a ListTargetsFilter Name as <code>TargetType</code> and a Value of <code>SNS</code>, and a Name of <code>TARGET_STATUS</code> and a Value of <code>ACTIVE</code>.',
  },
)

export type ListTargetsFilter = Static<typeof ListTargetsFilterSchema>

export const SubscribeResultSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        NotificationRuleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the notification rule for which you have created assocations.',
        }),
      ]),
    ),
  },
  { ref: 'SubscribeResult' },
)

export type SubscribeResult = Static<typeof SubscribeResultSchema>

export const TagResourceResultSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The list of tags associated with the resource.' }),
      ]),
    ),
  },
  { ref: 'TagResourceResult' },
)

export type TagResourceResult = Static<typeof TagResourceResultSchema>

export const UnsubscribeResultSchema = Type.Object(
  {
    Arn: Type.Intersect([
      NotificationRuleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the the notification rule from which you have removed a subscription.',
      }),
    ]),
  },
  { ref: 'UnsubscribeResult' },
)

export type UnsubscribeResult = Static<typeof UnsubscribeResultSchema>

export const UntagResourceResultSchema = Type.Object({}, { ref: 'UntagResourceResult' })

export type UntagResourceResult = Static<typeof UntagResourceResultSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateNotificationRuleResultSchema = Type.Object(
  {},
  { ref: 'UpdateNotificationRuleResult' },
)

export type UpdateNotificationRuleResult = Static<typeof UpdateNotificationRuleResultSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '^[\\w:/-]+$',
  minLength: 1,
  maxLength: 256,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const EventTypeIdsSchema = Type.Array(EventTypeIdSchema, { ref: 'EventTypeIds' })

export type EventTypeIds = Static<typeof EventTypeIdsSchema>

export const TargetsSchema = Type.Array(TargetSchema, { ref: 'Targets', maxItems: 10 })

export type Targets = Static<typeof TargetsSchema>

export const CreateNotificationRuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NotificationRuleNameSchema,
      Type.Any({
        description:
          'The name for the notification rule. Notification rule names must be unique in your Amazon Web Services account.',
      }),
    ]),
    EventTypeIds: Type.Intersect([
      EventTypeIdsSchema,
      Type.Any({
        description:
          'A list of event types associated with this notification rule. For a list of allowed events, see <a>EventTypeSummary</a>.',
      }),
    ]),
    Resource: Type.Intersect([
      NotificationRuleResourceSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource to associate with the notification rule. Supported resources include pipelines in CodePipeline, repositories in CodeCommit, and build projects in CodeBuild.',
      }),
    ]),
    Targets: Type.Intersect([
      TargetsSchema,
      Type.Any({
        description:
          'A list of Amazon Resource Names (ARNs) of Amazon Simple Notification Service topics and Chatbot clients to associate with the notification rule.',
      }),
    ]),
    DetailType: Type.Intersect([
      DetailTypeSchema,
      Type.Any({
        description:
          'The level of detail to include in the notifications for this resource. <code>BASIC</code> will include only the contents of the event as it would appear in Amazon CloudWatch. <code>FULL</code> will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request with the same parameters is received and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The Amazon Web Services SDKs prepopulate client request tokens. If you are using an Amazon Web Services SDK, an idempotency token is created for you.</p> </note>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of tags to apply to this notification rule. Key names cannot start with "<code>aws</code>". ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        NotificationRuleStatusSchema,
        Type.Any({
          description:
            "The status of the notification rule. The default value is <code>ENABLED</code>. If the status is set to <code>DISABLED</code>, notifications aren't sent for the notification rule.",
        }),
      ]),
    ),
  },
  { ref: 'CreateNotificationRuleRequest' },
)

export type CreateNotificationRuleRequest = Static<typeof CreateNotificationRuleRequestSchema>

export const DeleteNotificationRuleRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      NotificationRuleArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the notification rule you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteNotificationRuleRequest' },
)

export type DeleteNotificationRuleRequest = Static<typeof DeleteNotificationRuleRequestSchema>

export const ForceUnsubscribeAllSchema = Type.Boolean({ ref: 'ForceUnsubscribeAll' })

export type ForceUnsubscribeAll = Static<typeof ForceUnsubscribeAllSchema>

export const DeleteTargetRequestSchema = Type.Object(
  {
    TargetAddress: Type.Intersect([
      TargetAddressSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
      }),
    ]),
    ForceUnsubscribeAll: Type.Optional(
      Type.Intersect([
        ForceUnsubscribeAllSchema,
        Type.Any({
          description:
            'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteTargetRequest' },
)

export type DeleteTargetRequest = Static<typeof DeleteTargetRequestSchema>

export const DescribeNotificationRuleRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      NotificationRuleArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    ]),
  },
  { ref: 'DescribeNotificationRuleRequest' },
)

export type DescribeNotificationRuleRequest = Static<typeof DescribeNotificationRuleRequestSchema>

export const ListEventTypesFiltersSchema = Type.Array(ListEventTypesFilterSchema, {
  ref: 'ListEventTypesFilters',
})

export type ListEventTypesFilters = Static<typeof ListEventTypesFiltersSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListEventTypesRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ListEventTypesFiltersSchema,
        Type.Any({
          description: 'The filters to use to return information by service or resource type.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventTypesRequest' },
)

export type ListEventTypesRequest = Static<typeof ListEventTypesRequestSchema>

export const ListNotificationRulesFiltersSchema = Type.Array(ListNotificationRulesFilterSchema, {
  ref: 'ListNotificationRulesFilters',
})

export type ListNotificationRulesFilters = Static<typeof ListNotificationRulesFiltersSchema>

export const ListNotificationRulesRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ListNotificationRulesFiltersSchema,
        Type.Any({
          description:
            '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListNotificationRulesRequest' },
)

export type ListNotificationRulesRequest = Static<typeof ListNotificationRulesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      NotificationRuleArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the notification rule.' }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTargetsFiltersSchema = Type.Array(ListTargetsFilterSchema, {
  ref: 'ListTargetsFilters',
})

export type ListTargetsFilters = Static<typeof ListTargetsFiltersSchema>

export const ListTargetsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ListTargetsFiltersSchema,
        Type.Any({
          description:
            '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListTargetsRequest' },
)

export type ListTargetsRequest = Static<typeof ListTargetsRequestSchema>

export const SubscribeRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      NotificationRuleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
      }),
    ]),
    Target: TargetSchema,
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
        }),
      ]),
    ),
  },
  { ref: 'SubscribeRequest' },
)

export type SubscribeRequest = Static<typeof SubscribeRequestSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      NotificationRuleArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the notification rule to tag.' }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UnsubscribeRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      NotificationRuleArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    ]),
    TargetAddress: Type.Intersect([
      TargetAddressSchema,
      Type.Any({
        description: 'The ARN of the Chatbot topic to unsubscribe from the notification rule.',
      }),
    ]),
  },
  { ref: 'UnsubscribeRequest' },
)

export type UnsubscribeRequest = Static<typeof UnsubscribeRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateNotificationRuleRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      NotificationRuleArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NotificationRuleNameSchema,
        Type.Any({ description: 'The name of the notification rule.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        NotificationRuleStatusSchema,
        Type.Any({
          description:
            'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
        }),
      ]),
    ),
    EventTypeIds: Type.Optional(
      Type.Intersect([
        EventTypeIdsSchema,
        Type.Any({
          description:
            'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        TargetsSchema,
        Type.Any({
          description:
            'The address and type of the targets to receive notifications from this notification rule.',
        }),
      ]),
    ),
    DetailType: Type.Optional(
      Type.Intersect([
        DetailTypeSchema,
        Type.Any({
          description:
            'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateNotificationRuleRequest' },
)

export type UpdateNotificationRuleRequest = Static<typeof UpdateNotificationRuleRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
