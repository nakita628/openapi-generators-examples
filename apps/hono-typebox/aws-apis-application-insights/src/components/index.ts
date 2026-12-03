import { Type, type Static } from 'typebox'

export const ResourceGroupNameSchema = Type.String({
  pattern: '[a-zA-Z0-9\\.\\-_]*',
  minLength: 1,
  maxLength: 256,
})

export type ResourceGroupName = Static<typeof ResourceGroupNameSchema>

export const LifeCycleSchema = Type.String()

export type LifeCycle = Static<typeof LifeCycleSchema>

export const OpsItemSNSTopicArnSchema = Type.String({
  pattern: '^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$',
  minLength: 20,
  maxLength: 300,
})

export type OpsItemSNSTopicArn = Static<typeof OpsItemSNSTopicArnSchema>

export const OpsCenterEnabledSchema = Type.Boolean()

export type OpsCenterEnabled = Static<typeof OpsCenterEnabledSchema>

export const CWEMonitorEnabledSchema = Type.Boolean()

export type CWEMonitorEnabled = Static<typeof CWEMonitorEnabledSchema>

export const RemarksSchema = Type.String()

export type Remarks = Static<typeof RemarksSchema>

export const AutoConfigEnabledSchema = Type.Boolean()

export type AutoConfigEnabled = Static<typeof AutoConfigEnabledSchema>

export const DiscoveryTypeSchema = Type.Union([
  Type.Literal('RESOURCE_GROUP_BASED'),
  Type.Literal('ACCOUNT_BASED'),
])

export type DiscoveryType = Static<typeof DiscoveryTypeSchema>

export const ApplicationInfoSchema = Type.Object(
  {
    ResourceGroupName: Type.Optional(
      Type.Intersect([
        ResourceGroupNameSchema,
        Type.Any({ description: 'The name of the resource group used for the application.' }),
      ]),
    ),
    LifeCycle: Type.Optional(
      Type.Intersect([
        LifeCycleSchema,
        Type.Any({ description: 'The lifecycle of the application. ' }),
      ]),
    ),
    OpsItemSNSTopicArn: Type.Optional(
      Type.Intersect([
        OpsItemSNSTopicArnSchema,
        Type.Any({
          description:
            ' The SNS topic provided to Application Insights that is associated to the created opsItems to receive SNS notifications for opsItem updates. ',
        }),
      ]),
    ),
    OpsCenterEnabled: Type.Optional(
      Type.Intersect([
        OpsCenterEnabledSchema,
        Type.Any({
          description:
            ' Indicates whether Application Insights will create opsItems for any problem detected by Application Insights for an application. ',
        }),
      ]),
    ),
    CWEMonitorEnabled: Type.Optional(
      Type.Intersect([
        CWEMonitorEnabledSchema,
        Type.Any({
          description:
            ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
        }),
      ]),
    ),
    Remarks: Type.Optional(
      Type.Intersect([
        RemarksSchema,
        Type.Any({
          description:
            '<p>The issues on the user side that block Application Insights from successfully monitoring an application. Example remarks include:</p> <ul> <li> <p>“Configuring application, detected 1 Errors, 3 Warnings”</p> </li> <li> <p>“Configuring application, detected 1 Unconfigured Components”</p> </li> </ul>',
        }),
      ]),
    ),
    AutoConfigEnabled: Type.Optional(
      Type.Intersect([
        AutoConfigEnabledSchema,
        Type.Any({
          description: ' Indicates whether auto-configuration is turned on for this application. ',
        }),
      ]),
    ),
    DiscoveryType: Type.Optional(
      Type.Intersect([
        DiscoveryTypeSchema,
        Type.Any({
          description: ' The method used by Application Insights to onboard your resources. ',
        }),
      ]),
    ),
  },
  { description: 'Describes the status of the application.' },
)

export type ApplicationInfo = Static<typeof ApplicationInfoSchema>

export const CreateApplicationResponseSchema = Type.Object({
  ApplicationInfo: Type.Optional(
    Type.Intersect([
      ApplicationInfoSchema,
      Type.Any({ description: 'Information about the application.' }),
    ]),
  ),
})

export type CreateApplicationResponse = Static<typeof CreateApplicationResponseSchema>

export const TagKeySchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          "The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don't want an application to have a specific tag value, don't specify a value for this parameter.",
      }),
    ]),
  },
  {
    description:
      "<p>An object that defines the tags associated with an application. A <i>tag</i> is a label that you optionally define and associate with an application. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by AWS; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. </p> </li> </ul>",
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const AutoCreateSchema = Type.Boolean()

export type AutoCreate = Static<typeof AutoCreateSchema>

export const GroupingTypeSchema = Type.Literal('ACCOUNT_BASED')

export type GroupingType = Static<typeof GroupingTypeSchema>

export const CreateApplicationRequestSchema = Type.Object({
  ResourceGroupName: Type.Optional(
    Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
  ),
  OpsCenterEnabled: Type.Optional(
    Type.Intersect([
      OpsCenterEnabledSchema,
      Type.Any({
        description:
          ' When set to <code>true</code>, creates opsItems for any problems detected on an application. ',
      }),
    ]),
  ),
  CWEMonitorEnabled: Type.Optional(
    Type.Intersect([
      CWEMonitorEnabledSchema,
      Type.Any({
        description:
          ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
      }),
    ]),
  ),
  OpsItemSNSTopicArn: Type.Optional(
    Type.Intersect([
      OpsItemSNSTopicArnSchema,
      Type.Any({
        description:
          ' The SNS topic provided to Application Insights that is associated to the created opsItem. Allows you to receive notifications for updates to the opsItem. ',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'List of tags to add to the application. tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      }),
    ]),
  ),
  AutoConfigEnabled: Type.Optional(
    Type.Intersect([
      AutoConfigEnabledSchema,
      Type.Any({
        description:
          ' Indicates whether Application Insights automatically configures unmonitored resources in the resource group. ',
      }),
    ]),
  ),
  AutoCreate: Type.Optional(
    Type.Intersect([
      AutoCreateSchema,
      Type.Any({
        description:
          ' Configures all of the resources in the resource group by applying the recommended configurations. ',
      }),
    ]),
  ),
  GroupingType: Type.Optional(
    Type.Intersect([
      GroupingTypeSchema,
      Type.Any({
        description:
          'Application Insights can create applications based on a resource group or on an account. To create an account-based application using all of the resources in the account, set this parameter to <code>ACCOUNT_BASED</code>. ',
      }),
    ]),
  ),
})

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const ResourceInUseExceptionSchema = Type.Any()

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const TagsAlreadyExistExceptionSchema = Type.Any()

export type TagsAlreadyExistException = Static<typeof TagsAlreadyExistExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any()

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const CreateComponentResponseSchema = Type.Object({})

export type CreateComponentResponse = Static<typeof CreateComponentResponseSchema>

export const CustomComponentNameSchema = Type.String({
  pattern: '^[\\d\\w\\-_\\.+]*$',
  minLength: 1,
  maxLength: 128,
})

export type CustomComponentName = Static<typeof CustomComponentNameSchema>

export const ResourceARNSchema = Type.String({
  pattern: '^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$',
  minLength: 1,
  maxLength: 1011,
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const ResourceListSchema = Type.Array(ResourceARNSchema)

export type ResourceList = Static<typeof ResourceListSchema>

export const CreateComponentRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  ComponentName: Type.Intersect([
    CustomComponentNameSchema,
    Type.Any({ description: 'The name of the component.' }),
  ]),
  ResourceList: Type.Intersect([
    ResourceListSchema,
    Type.Any({ description: 'The list of resource ARNs that belong to the component.' }),
  ]),
})

export type CreateComponentRequest = Static<typeof CreateComponentRequestSchema>

export const LogPatternSetNameSchema = Type.String({
  pattern: '[a-zA-Z0-9\\.\\-_]*',
  minLength: 1,
  maxLength: 30,
})

export type LogPatternSetName = Static<typeof LogPatternSetNameSchema>

export const LogPatternNameSchema = Type.String({
  pattern: '[a-zA-Z0-9\\.\\-_]*',
  minLength: 1,
  maxLength: 50,
})

export type LogPatternName = Static<typeof LogPatternNameSchema>

export const LogPatternRegexSchema = Type.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 50,
})

export type LogPatternRegex = Static<typeof LogPatternRegexSchema>

export const LogPatternRankSchema = Type.Integer()

export type LogPatternRank = Static<typeof LogPatternRankSchema>

export const LogPatternSchema = Type.Object(
  {
    PatternSetName: Type.Optional(
      Type.Intersect([
        LogPatternSetNameSchema,
        Type.Any({
          description:
            'The name of the log pattern. A log pattern name can contain as many as 30 characters, and it cannot be empty. The characters can be Unicode letters, digits, or one of the following symbols: period, dash, underscore.',
        }),
      ]),
    ),
    PatternName: Type.Optional(
      Type.Intersect([
        LogPatternNameSchema,
        Type.Any({
          description:
            'The name of the log pattern. A log pattern name can contain as many as 50 characters, and it cannot be empty. The characters can be Unicode letters, digits, or one of the following symbols: period, dash, underscore.',
        }),
      ]),
    ),
    Pattern: Type.Optional(
      Type.Intersect([
        LogPatternRegexSchema,
        Type.Any({
          description:
            'A regular expression that defines the log pattern. A log pattern can contain as many as 50 characters, and it cannot be empty. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
        }),
      ]),
    ),
    Rank: Type.Optional(
      Type.Intersect([
        LogPatternRankSchema,
        Type.Any({
          description:
            'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
        }),
      ]),
    ),
  },
  {
    description:
      'An object that defines the log patterns that belongs to a <code>LogPatternSet</code>.',
  },
)

export type LogPattern = Static<typeof LogPatternSchema>

export const CreateLogPatternResponseSchema = Type.Object({
  LogPattern: Type.Optional(
    Type.Intersect([
      LogPatternSchema,
      Type.Any({ description: 'The successfully created log pattern.' }),
    ]),
  ),
  ResourceGroupName: Type.Optional(
    Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
  ),
})

export type CreateLogPatternResponse = Static<typeof CreateLogPatternResponseSchema>

export const CreateLogPatternRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  PatternSetName: Type.Intersect([
    LogPatternSetNameSchema,
    Type.Any({ description: 'The name of the log pattern set.' }),
  ]),
  PatternName: Type.Intersect([
    LogPatternNameSchema,
    Type.Any({ description: 'The name of the log pattern.' }),
  ]),
  Pattern: Type.Intersect([
    LogPatternRegexSchema,
    Type.Any({
      description:
        'The log pattern. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
    }),
  ]),
  Rank: Type.Intersect([
    LogPatternRankSchema,
    Type.Any({
      description:
        'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
    }),
  ]),
})

export type CreateLogPatternRequest = Static<typeof CreateLogPatternRequestSchema>

export const DeleteApplicationResponseSchema = Type.Object({})

export type DeleteApplicationResponse = Static<typeof DeleteApplicationResponseSchema>

export const DeleteApplicationRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
})

export type DeleteApplicationRequest = Static<typeof DeleteApplicationRequestSchema>

export const BadRequestExceptionSchema = Type.Any()

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const DeleteComponentResponseSchema = Type.Object({})

export type DeleteComponentResponse = Static<typeof DeleteComponentResponseSchema>

export const DeleteComponentRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  ComponentName: Type.Intersect([
    CustomComponentNameSchema,
    Type.Any({ description: 'The name of the component.' }),
  ]),
})

export type DeleteComponentRequest = Static<typeof DeleteComponentRequestSchema>

export const DeleteLogPatternResponseSchema = Type.Object({})

export type DeleteLogPatternResponse = Static<typeof DeleteLogPatternResponseSchema>

export const DeleteLogPatternRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  PatternSetName: Type.Intersect([
    LogPatternSetNameSchema,
    Type.Any({ description: 'The name of the log pattern set.' }),
  ]),
  PatternName: Type.Intersect([
    LogPatternNameSchema,
    Type.Any({ description: 'The name of the log pattern.' }),
  ]),
})

export type DeleteLogPatternRequest = Static<typeof DeleteLogPatternRequestSchema>

export const DescribeApplicationResponseSchema = Type.Object({
  ApplicationInfo: Type.Optional(
    Type.Intersect([
      ApplicationInfoSchema,
      Type.Any({ description: 'Information about the application.' }),
    ]),
  ),
})

export type DescribeApplicationResponse = Static<typeof DescribeApplicationResponseSchema>

export const DescribeApplicationRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
})

export type DescribeApplicationRequest = Static<typeof DescribeApplicationRequestSchema>

export const ComponentNameSchema = Type.String({
  pattern:
    '(?:^[\\d\\w\\-_\\.+]*$)|(?:^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$)',
  minLength: 1,
  maxLength: 1011,
})

export type ComponentName = Static<typeof ComponentNameSchema>

export const ResourceTypeSchema = Type.String({
  pattern: '[0-9a-zA-Z:_]*',
  minLength: 1,
  maxLength: 50,
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const OsTypeSchema = Type.Union([Type.Literal('WINDOWS'), Type.Literal('LINUX')])

export type OsType = Static<typeof OsTypeSchema>

export const TierSchema = Type.Union([
  Type.Literal('CUSTOM'),
  Type.Literal('DEFAULT'),
  Type.Literal('DOT_NET_CORE'),
  Type.Literal('DOT_NET_WORKER'),
  Type.Literal('DOT_NET_WEB_TIER'),
  Type.Literal('DOT_NET_WEB'),
  Type.Literal('SQL_SERVER'),
  Type.Literal('SQL_SERVER_ALWAYSON_AVAILABILITY_GROUP'),
  Type.Literal('MYSQL'),
  Type.Literal('POSTGRESQL'),
  Type.Literal('JAVA_JMX'),
  Type.Literal('ORACLE'),
  Type.Literal('SAP_HANA_MULTI_NODE'),
  Type.Literal('SAP_HANA_SINGLE_NODE'),
  Type.Literal('SAP_HANA_HIGH_AVAILABILITY'),
  Type.Literal('SQL_SERVER_FAILOVER_CLUSTER_INSTANCE'),
  Type.Literal('SHAREPOINT'),
  Type.Literal('ACTIVE_DIRECTORY'),
])

export type Tier = Static<typeof TierSchema>

export const MonitorSchema = Type.Boolean()

export type Monitor = Static<typeof MonitorSchema>

export const MetaDataValueSchema = Type.String()

export type MetaDataValue = Static<typeof MetaDataValueSchema>

export const WorkloadMetaDataSchema = Type.Record(Type.String(), MetaDataValueSchema)

export type WorkloadMetaData = Static<typeof WorkloadMetaDataSchema>

export const DetectedWorkloadSchema = Type.Record(Type.String(), WorkloadMetaDataSchema)

export type DetectedWorkload = Static<typeof DetectedWorkloadSchema>

export const ApplicationComponentSchema = Type.Object(
  {
    ComponentName: Type.Optional(
      Type.Intersect([
        ComponentNameSchema,
        Type.Any({ description: 'The name of the component.' }),
      ]),
    ),
    ComponentRemarks: Type.Optional(
      Type.Intersect([
        RemarksSchema,
        Type.Any({
          description:
            ' If logging is supported for the resource type, indicates whether the component has configured logs to be monitored. ',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The resource type. Supported resource types include EC2 instances, Auto Scaling group, Classic ELB, Application ELB, and SQS Queue.',
        }),
      ]),
    ),
    OsType: Type.Optional(
      Type.Intersect([
        OsTypeSchema,
        Type.Any({ description: ' The operating system of the component. ' }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([
        TierSchema,
        Type.Any({ description: 'The stack tier of the application component.' }),
      ]),
    ),
    Monitor: Type.Optional(
      Type.Intersect([
        MonitorSchema,
        Type.Any({ description: 'Indicates whether the application component is monitored. ' }),
      ]),
    ),
    DetectedWorkload: Type.Optional(
      Type.Intersect([
        DetectedWorkloadSchema,
        Type.Any({ description: ' Workloads detected in the application component. ' }),
      ]),
    ),
  },
  {
    description:
      'Describes a standalone resource or similarly grouped resources that the application is made up of.',
  },
)

export type ApplicationComponent = Static<typeof ApplicationComponentSchema>

export const DescribeComponentResponseSchema = Type.Object({
  ApplicationComponent: Type.Optional(ApplicationComponentSchema),
  ResourceList: Type.Optional(
    Type.Intersect([
      ResourceListSchema,
      Type.Any({ description: 'The list of resource ARNs that belong to the component.' }),
    ]),
  ),
})

export type DescribeComponentResponse = Static<typeof DescribeComponentResponseSchema>

export const DescribeComponentRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  ComponentName: Type.Intersect([
    ComponentNameSchema,
    Type.Any({ description: 'The name of the component.' }),
  ]),
})

export type DescribeComponentRequest = Static<typeof DescribeComponentRequestSchema>

export const ComponentConfigurationSchema = Type.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 10000,
})

export type ComponentConfiguration = Static<typeof ComponentConfigurationSchema>

export const DescribeComponentConfigurationResponseSchema = Type.Object({
  Monitor: Type.Optional(
    Type.Intersect([
      MonitorSchema,
      Type.Any({ description: 'Indicates whether the application component is monitored.' }),
    ]),
  ),
  Tier: Type.Optional(
    Type.Intersect([
      TierSchema,
      Type.Any({
        description:
          'The tier of the application component. Supported tiers include <code>DOT_NET_CORE</code>, <code>DOT_NET_WORKER</code>, <code>DOT_NET_WEB</code>, <code>SQL_SERVER</code>, and <code>DEFAULT</code> ',
      }),
    ]),
  ),
  ComponentConfiguration: Type.Optional(
    Type.Intersect([
      ComponentConfigurationSchema,
      Type.Any({
        description:
          'The configuration settings of the component. The value is the escaped JSON of the configuration.',
      }),
    ]),
  ),
})

export type DescribeComponentConfigurationResponse = Static<
  typeof DescribeComponentConfigurationResponseSchema
>

export const DescribeComponentConfigurationRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  ComponentName: Type.Intersect([
    ComponentNameSchema,
    Type.Any({ description: 'The name of the component.' }),
  ]),
})

export type DescribeComponentConfigurationRequest = Static<
  typeof DescribeComponentConfigurationRequestSchema
>

export const DescribeComponentConfigurationRecommendationResponseSchema = Type.Object({
  ComponentConfiguration: Type.Optional(
    Type.Intersect([
      ComponentConfigurationSchema,
      Type.Any({
        description:
          'The recommended configuration settings of the component. The value is the escaped JSON of the configuration.',
      }),
    ]),
  ),
})

export type DescribeComponentConfigurationRecommendationResponse = Static<
  typeof DescribeComponentConfigurationRecommendationResponseSchema
>

export const DescribeComponentConfigurationRecommendationRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  ComponentName: Type.Intersect([
    ComponentNameSchema,
    Type.Any({ description: 'The name of the component.' }),
  ]),
  Tier: Type.Intersect([
    TierSchema,
    Type.Any({ description: 'The tier of the application component.' }),
  ]),
})

export type DescribeComponentConfigurationRecommendationRequest = Static<
  typeof DescribeComponentConfigurationRecommendationRequestSchema
>

export const DescribeLogPatternResponseSchema = Type.Object({
  ResourceGroupName: Type.Optional(
    Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
  ),
  LogPattern: Type.Optional(
    Type.Intersect([
      LogPatternSchema,
      Type.Any({ description: 'The successfully created log pattern.' }),
    ]),
  ),
})

export type DescribeLogPatternResponse = Static<typeof DescribeLogPatternResponseSchema>

export const DescribeLogPatternRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  PatternSetName: Type.Intersect([
    LogPatternSetNameSchema,
    Type.Any({ description: 'The name of the log pattern set.' }),
  ]),
  PatternName: Type.Intersect([
    LogPatternNameSchema,
    Type.Any({ description: 'The name of the log pattern.' }),
  ]),
})

export type DescribeLogPatternRequest = Static<typeof DescribeLogPatternRequestSchema>

export const ObservationIdSchema = Type.String({
  pattern: 'o-[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}',
  minLength: 38,
  maxLength: 38,
})

export type ObservationId = Static<typeof ObservationIdSchema>

export const StartTimeSchema = Type.String({ format: 'date-time' })

export type StartTime = Static<typeof StartTimeSchema>

export const EndTimeSchema = Type.String({ format: 'date-time' })

export type EndTime = Static<typeof EndTimeSchema>

export const SourceTypeSchema = Type.String()

export type SourceType = Static<typeof SourceTypeSchema>

export const SourceARNSchema = Type.String()

export type SourceARN = Static<typeof SourceARNSchema>

export const LogGroupSchema = Type.String()

export type LogGroup = Static<typeof LogGroupSchema>

export const LineTimeSchema = Type.String({ format: 'date-time' })

export type LineTime = Static<typeof LineTimeSchema>

export const LogTextSchema = Type.String()

export type LogText = Static<typeof LogTextSchema>

export const LogFilterSchema = Type.Union([
  Type.Literal('ERROR'),
  Type.Literal('WARN'),
  Type.Literal('INFO'),
])

export type LogFilter = Static<typeof LogFilterSchema>

export const MetricNamespaceSchema = Type.String()

export type MetricNamespace = Static<typeof MetricNamespaceSchema>

export const MetricNameSchema = Type.String()

export type MetricName = Static<typeof MetricNameSchema>

export const UnitSchema = Type.String()

export type Unit = Static<typeof UnitSchema>

export const ValueSchema = Type.Number()

export type Value = Static<typeof ValueSchema>

export const CloudWatchEventIdSchema = Type.String()

export type CloudWatchEventId = Static<typeof CloudWatchEventIdSchema>

export const CloudWatchEventSourceSchema = Type.Union([
  Type.Literal('EC2'),
  Type.Literal('CODE_DEPLOY'),
  Type.Literal('HEALTH'),
  Type.Literal('RDS'),
])

export type CloudWatchEventSource = Static<typeof CloudWatchEventSourceSchema>

export const CloudWatchEventDetailTypeSchema = Type.String()

export type CloudWatchEventDetailType = Static<typeof CloudWatchEventDetailTypeSchema>

export const HealthEventArnSchema = Type.String()

export type HealthEventArn = Static<typeof HealthEventArnSchema>

export const HealthServiceSchema = Type.String()

export type HealthService = Static<typeof HealthServiceSchema>

export const HealthEventTypeCodeSchema = Type.String()

export type HealthEventTypeCode = Static<typeof HealthEventTypeCodeSchema>

export const HealthEventTypeCategorySchema = Type.String()

export type HealthEventTypeCategory = Static<typeof HealthEventTypeCategorySchema>

export const HealthEventDescriptionSchema = Type.String()

export type HealthEventDescription = Static<typeof HealthEventDescriptionSchema>

export const CodeDeployDeploymentIdSchema = Type.String()

export type CodeDeployDeploymentId = Static<typeof CodeDeployDeploymentIdSchema>

export const CodeDeployDeploymentGroupSchema = Type.String()

export type CodeDeployDeploymentGroup = Static<typeof CodeDeployDeploymentGroupSchema>

export const CodeDeployStateSchema = Type.String()

export type CodeDeployState = Static<typeof CodeDeployStateSchema>

export const CodeDeployApplicationSchema = Type.String()

export type CodeDeployApplication = Static<typeof CodeDeployApplicationSchema>

export const CodeDeployInstanceGroupIdSchema = Type.String()

export type CodeDeployInstanceGroupId = Static<typeof CodeDeployInstanceGroupIdSchema>

export const Ec2StateSchema = Type.String()

export type Ec2State = Static<typeof Ec2StateSchema>

export const RdsEventCategoriesSchema = Type.String()

export type RdsEventCategories = Static<typeof RdsEventCategoriesSchema>

export const RdsEventMessageSchema = Type.String()

export type RdsEventMessage = Static<typeof RdsEventMessageSchema>

export const S3EventNameSchema = Type.String()

export type S3EventName = Static<typeof S3EventNameSchema>

export const StatesExecutionArnSchema = Type.String()

export type StatesExecutionArn = Static<typeof StatesExecutionArnSchema>

export const StatesArnSchema = Type.String()

export type StatesArn = Static<typeof StatesArnSchema>

export const StatesStatusSchema = Type.String()

export type StatesStatus = Static<typeof StatesStatusSchema>

export const StatesInputSchema = Type.String()

export type StatesInput = Static<typeof StatesInputSchema>

export const EbsEventSchema = Type.String()

export type EbsEvent = Static<typeof EbsEventSchema>

export const EbsResultSchema = Type.String()

export type EbsResult = Static<typeof EbsResultSchema>

export const EbsCauseSchema = Type.String()

export type EbsCause = Static<typeof EbsCauseSchema>

export const EbsRequestIdSchema = Type.String()

export type EbsRequestId = Static<typeof EbsRequestIdSchema>

export const XRayFaultPercentSchema = Type.Integer()

export type XRayFaultPercent = Static<typeof XRayFaultPercentSchema>

export const XRayThrottlePercentSchema = Type.Integer()

export type XRayThrottlePercent = Static<typeof XRayThrottlePercentSchema>

export const XRayErrorPercentSchema = Type.Integer()

export type XRayErrorPercent = Static<typeof XRayErrorPercentSchema>

export const XRayRequestCountSchema = Type.Integer()

export type XRayRequestCount = Static<typeof XRayRequestCountSchema>

export const XRayRequestAverageLatencySchema = Type.Integer()

export type XRayRequestAverageLatency = Static<typeof XRayRequestAverageLatencySchema>

export const XRayNodeNameSchema = Type.String()

export type XRayNodeName = Static<typeof XRayNodeNameSchema>

export const XRayNodeTypeSchema = Type.String()

export type XRayNodeType = Static<typeof XRayNodeTypeSchema>

export const ObservationSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ObservationIdSchema,
        Type.Any({ description: 'The ID of the observation type.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        StartTimeSchema,
        Type.Any({
          description: 'The time when the observation was first detected, in epoch seconds.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        EndTimeSchema,
        Type.Any({ description: 'The time when the observation ended, in epoch seconds.' }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({ description: 'The source type of the observation.' }),
      ]),
    ),
    SourceARN: Type.Optional(
      Type.Intersect([
        SourceARNSchema,
        Type.Any({ description: 'The source resource ARN of the observation.' }),
      ]),
    ),
    LogGroup: Type.Optional(
      Type.Intersect([LogGroupSchema, Type.Any({ description: 'The log group name.' })]),
    ),
    LineTime: Type.Optional(
      Type.Intersect([
        LineTimeSchema,
        Type.Any({
          description:
            'The timestamp in the CloudWatch Logs that specifies when the matched line occurred.',
        }),
      ]),
    ),
    LogText: Type.Optional(
      Type.Intersect([
        LogTextSchema,
        Type.Any({ description: 'The log text of the observation.' }),
      ]),
    ),
    LogFilter: Type.Optional(
      Type.Intersect([
        LogFilterSchema,
        Type.Any({ description: 'The log filter of the observation.' }),
      ]),
    ),
    MetricNamespace: Type.Optional(
      Type.Intersect([
        MetricNamespaceSchema,
        Type.Any({ description: 'The namespace of the observation metric.' }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({ description: 'The name of the observation metric.' }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        UnitSchema,
        Type.Any({ description: 'The unit of the source observation metric.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        ValueSchema,
        Type.Any({ description: 'The value of the source observation metric.' }),
      ]),
    ),
    CloudWatchEventId: Type.Optional(
      Type.Intersect([
        CloudWatchEventIdSchema,
        Type.Any({
          description:
            ' The ID of the CloudWatch Event-based observation related to the detected problem. ',
        }),
      ]),
    ),
    CloudWatchEventSource: Type.Optional(
      Type.Intersect([
        CloudWatchEventSourceSchema,
        Type.Any({ description: ' The source of the CloudWatch Event. ' }),
      ]),
    ),
    CloudWatchEventDetailType: Type.Optional(
      Type.Intersect([
        CloudWatchEventDetailTypeSchema,
        Type.Any({
          description:
            ' The detail type of the CloudWatch Event-based observation, for example, <code>EC2 Instance State-change Notification</code>. ',
        }),
      ]),
    ),
    HealthEventArn: Type.Optional(
      Type.Intersect([
        HealthEventArnSchema,
        Type.Any({
          description: ' The Amazon Resource Name (ARN) of the AWS Health Event-based observation.',
        }),
      ]),
    ),
    HealthService: Type.Optional(
      Type.Intersect([
        HealthServiceSchema,
        Type.Any({
          description: ' The service to which the AWS Health Event belongs, such as EC2. ',
        }),
      ]),
    ),
    HealthEventTypeCode: Type.Optional(
      Type.Intersect([
        HealthEventTypeCodeSchema,
        Type.Any({
          description:
            ' The type of the AWS Health event, for example, <code>AWS_EC2_POWER_CONNECTIVITY_ISSUE</code>. ',
        }),
      ]),
    ),
    HealthEventTypeCategory: Type.Optional(
      Type.Intersect([
        HealthEventTypeCategorySchema,
        Type.Any({
          description: ' The category of the AWS Health event, such as <code>issue</code>. ',
        }),
      ]),
    ),
    HealthEventDescription: Type.Optional(
      Type.Intersect([
        HealthEventDescriptionSchema,
        Type.Any({
          description:
            ' The description of the AWS Health event provided by the service, such as Amazon EC2. ',
        }),
      ]),
    ),
    CodeDeployDeploymentId: Type.Optional(
      Type.Intersect([
        CodeDeployDeploymentIdSchema,
        Type.Any({
          description:
            ' The deployment ID of the CodeDeploy-based observation related to the detected problem. ',
        }),
      ]),
    ),
    CodeDeployDeploymentGroup: Type.Optional(
      Type.Intersect([
        CodeDeployDeploymentGroupSchema,
        Type.Any({
          description: ' The deployment group to which the CodeDeploy deployment belongs. ',
        }),
      ]),
    ),
    CodeDeployState: Type.Optional(
      Type.Intersect([
        CodeDeployStateSchema,
        Type.Any({
          description:
            ' The status of the CodeDeploy deployment, for example <code>SUCCESS</code> or <code> FAILURE</code>. ',
        }),
      ]),
    ),
    CodeDeployApplication: Type.Optional(
      Type.Intersect([
        CodeDeployApplicationSchema,
        Type.Any({ description: ' The CodeDeploy application to which the deployment belongs. ' }),
      ]),
    ),
    CodeDeployInstanceGroupId: Type.Optional(
      Type.Intersect([
        CodeDeployInstanceGroupIdSchema,
        Type.Any({ description: ' The instance group to which the CodeDeploy instance belongs. ' }),
      ]),
    ),
    Ec2State: Type.Optional(
      Type.Intersect([
        Ec2StateSchema,
        Type.Any({
          description:
            ' The state of the instance, such as <code>STOPPING</code> or <code>TERMINATING</code>. ',
        }),
      ]),
    ),
    RdsEventCategories: Type.Optional(
      Type.Intersect([
        RdsEventCategoriesSchema,
        Type.Any({ description: ' The category of an RDS event. ' }),
      ]),
    ),
    RdsEventMessage: Type.Optional(
      Type.Intersect([
        RdsEventMessageSchema,
        Type.Any({ description: ' The message of an RDS event. ' }),
      ]),
    ),
    S3EventName: Type.Optional(
      Type.Intersect([
        S3EventNameSchema,
        Type.Any({ description: ' The name of the S3 CloudWatch Event-based observation. ' }),
      ]),
    ),
    StatesExecutionArn: Type.Optional(
      Type.Intersect([
        StatesExecutionArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the step function execution-based observation. ',
        }),
      ]),
    ),
    StatesArn: Type.Optional(
      Type.Intersect([
        StatesArnSchema,
        Type.Any({
          description: ' The Amazon Resource Name (ARN) of the step function-based observation. ',
        }),
      ]),
    ),
    StatesStatus: Type.Optional(
      Type.Intersect([
        StatesStatusSchema,
        Type.Any({ description: ' The status of the step function-related observation. ' }),
      ]),
    ),
    StatesInput: Type.Optional(
      Type.Intersect([
        StatesInputSchema,
        Type.Any({ description: ' The input to the step function-based observation. ' }),
      ]),
    ),
    EbsEvent: Type.Optional(
      Type.Intersect([
        EbsEventSchema,
        Type.Any({
          description:
            ' The type of EBS CloudWatch event, such as <code>createVolume</code>, <code>deleteVolume</code> or <code>attachVolume</code>. ',
        }),
      ]),
    ),
    EbsResult: Type.Optional(
      Type.Intersect([
        EbsResultSchema,
        Type.Any({
          description:
            ' The result of an EBS CloudWatch event, such as <code>failed</code> or <code>succeeded</code>. ',
        }),
      ]),
    ),
    EbsCause: Type.Optional(
      Type.Intersect([
        EbsCauseSchema,
        Type.Any({ description: ' The cause of an EBS CloudWatch event. ' }),
      ]),
    ),
    EbsRequestId: Type.Optional(
      Type.Intersect([
        EbsRequestIdSchema,
        Type.Any({ description: ' The request ID of an EBS CloudWatch event. ' }),
      ]),
    ),
    XRayFaultPercent: Type.Optional(
      Type.Intersect([
        XRayFaultPercentSchema,
        Type.Any({ description: ' The X-Ray request fault percentage for this node. ' }),
      ]),
    ),
    XRayThrottlePercent: Type.Optional(
      Type.Intersect([
        XRayThrottlePercentSchema,
        Type.Any({ description: ' The X-Ray request throttle percentage for this node. ' }),
      ]),
    ),
    XRayErrorPercent: Type.Optional(
      Type.Intersect([
        XRayErrorPercentSchema,
        Type.Any({ description: ' The X-Ray request error percentage for this node. ' }),
      ]),
    ),
    XRayRequestCount: Type.Optional(
      Type.Intersect([
        XRayRequestCountSchema,
        Type.Any({ description: ' The X-Ray request count for this node. ' }),
      ]),
    ),
    XRayRequestAverageLatency: Type.Optional(
      Type.Intersect([
        XRayRequestAverageLatencySchema,
        Type.Any({ description: ' The X-Ray node request average latency for this node. ' }),
      ]),
    ),
    XRayNodeName: Type.Optional(
      Type.Intersect([
        XRayNodeNameSchema,
        Type.Any({ description: ' The name of the X-Ray node. ' }),
      ]),
    ),
    XRayNodeType: Type.Optional(
      Type.Intersect([
        XRayNodeTypeSchema,
        Type.Any({ description: ' The type of the X-Ray node. ' }),
      ]),
    ),
  },
  { description: 'Describes an anomaly or error with the application.' },
)

export type Observation = Static<typeof ObservationSchema>

export const DescribeObservationResponseSchema = Type.Object({
  Observation: Type.Optional(
    Type.Intersect([
      ObservationSchema,
      Type.Any({ description: 'Information about the observation.' }),
    ]),
  ),
})

export type DescribeObservationResponse = Static<typeof DescribeObservationResponseSchema>

export const DescribeObservationRequestSchema = Type.Object({
  ObservationId: Type.Intersect([
    ObservationIdSchema,
    Type.Any({ description: 'The ID of the observation.' }),
  ]),
})

export type DescribeObservationRequest = Static<typeof DescribeObservationRequestSchema>

export const ProblemIdSchema = Type.String({
  pattern: 'p-[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}',
  minLength: 38,
  maxLength: 38,
})

export type ProblemId = Static<typeof ProblemIdSchema>

export const TitleSchema = Type.String()

export type Title = Static<typeof TitleSchema>

export const InsightsSchema = Type.String()

export type Insights = Static<typeof InsightsSchema>

export const StatusSchema = Type.Union([
  Type.Literal('IGNORE'),
  Type.Literal('RESOLVED'),
  Type.Literal('PENDING'),
  Type.Literal('RECURRING'),
])

export type Status = Static<typeof StatusSchema>

export const AffectedResourceSchema = Type.String()

export type AffectedResource = Static<typeof AffectedResourceSchema>

export const SeverityLevelSchema = Type.Union([
  Type.Literal('Informative'),
  Type.Literal('Low'),
  Type.Literal('Medium'),
  Type.Literal('High'),
])

export type SeverityLevel = Static<typeof SeverityLevelSchema>

export const FeedbackValueSchema = Type.Union([
  Type.Literal('NOT_SPECIFIED'),
  Type.Literal('USEFUL'),
  Type.Literal('NOT_USEFUL'),
])

export type FeedbackValue = Static<typeof FeedbackValueSchema>

export const FeedbackSchema = Type.Record(Type.String(), FeedbackValueSchema, { maxProperties: 10 })

export type Feedback = Static<typeof FeedbackSchema>

export const RecurringCountSchema = Type.Integer()

export type RecurringCount = Static<typeof RecurringCountSchema>

export const LastRecurrenceTimeSchema = Type.String({ format: 'date-time' })

export type LastRecurrenceTime = Static<typeof LastRecurrenceTimeSchema>

export const ProblemSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ProblemIdSchema, Type.Any({ description: 'The ID of the problem.' })]),
    ),
    Title: Type.Optional(
      Type.Intersect([TitleSchema, Type.Any({ description: 'The name of the problem.' })]),
    ),
    Insights: Type.Optional(
      Type.Intersect([
        InsightsSchema,
        Type.Any({ description: 'A detailed analysis of the problem using machine learning.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'The status of the problem.' })]),
    ),
    AffectedResource: Type.Optional(
      Type.Intersect([
        AffectedResourceSchema,
        Type.Any({ description: 'The resource affected by the problem.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        StartTimeSchema,
        Type.Any({ description: 'The time when the problem started, in epoch seconds.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        EndTimeSchema,
        Type.Any({ description: 'The time when the problem ended, in epoch seconds.' }),
      ]),
    ),
    SeverityLevel: Type.Optional(
      Type.Intersect([
        SeverityLevelSchema,
        Type.Any({ description: 'A measure of the level of impact of the problem.' }),
      ]),
    ),
    ResourceGroupName: Type.Optional(
      Type.Intersect([
        ResourceGroupNameSchema,
        Type.Any({ description: 'The name of the resource group affected by the problem.' }),
      ]),
    ),
    Feedback: Type.Optional(
      Type.Intersect([
        FeedbackSchema,
        Type.Any({ description: 'Feedback provided by the user about the problem.' }),
      ]),
    ),
    RecurringCount: Type.Optional(
      Type.Intersect([
        RecurringCountSchema,
        Type.Any({
          description:
            ' The number of times that the same problem reoccurred after the first time it was resolved. ',
        }),
      ]),
    ),
    LastRecurrenceTime: Type.Optional(
      Type.Intersect([
        LastRecurrenceTimeSchema,
        Type.Any({
          description: ' The last time that the problem reoccurred after its last resolution. ',
        }),
      ]),
    ),
  },
  { description: 'Describes a problem that is detected by correlating observations.' },
)

export type Problem = Static<typeof ProblemSchema>

export const DescribeProblemResponseSchema = Type.Object({
  Problem: Type.Optional(
    Type.Intersect([ProblemSchema, Type.Any({ description: 'Information about the problem. ' })]),
  ),
})

export type DescribeProblemResponse = Static<typeof DescribeProblemResponseSchema>

export const DescribeProblemRequestSchema = Type.Object({
  ProblemId: Type.Intersect([ProblemIdSchema, Type.Any({ description: 'The ID of the problem.' })]),
})

export type DescribeProblemRequest = Static<typeof DescribeProblemRequestSchema>

export const ObservationListSchema = Type.Array(ObservationSchema)

export type ObservationList = Static<typeof ObservationListSchema>

export const RelatedObservationsSchema = Type.Object(
  {
    ObservationList: Type.Optional(
      Type.Intersect([
        ObservationListSchema,
        Type.Any({ description: 'The list of observations related to the problem.' }),
      ]),
    ),
  },
  { description: 'Describes observations related to the problem.' },
)

export type RelatedObservations = Static<typeof RelatedObservationsSchema>

export const DescribeProblemObservationsResponseSchema = Type.Object({
  RelatedObservations: Type.Optional(
    Type.Intersect([
      RelatedObservationsSchema,
      Type.Any({ description: 'Observations related to the problem.' }),
    ]),
  ),
})

export type DescribeProblemObservationsResponse = Static<
  typeof DescribeProblemObservationsResponseSchema
>

export const DescribeProblemObservationsRequestSchema = Type.Object({
  ProblemId: Type.Intersect([ProblemIdSchema, Type.Any({ description: 'The ID of the problem.' })]),
})

export type DescribeProblemObservationsRequest = Static<
  typeof DescribeProblemObservationsRequestSchema
>

export const ApplicationInfoListSchema = Type.Array(ApplicationInfoSchema)

export type ApplicationInfoList = Static<typeof ApplicationInfoListSchema>

export const PaginationTokenSchema = Type.String({ pattern: '.+', minLength: 1, maxLength: 1024 })

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListApplicationsResponseSchema = Type.Object({
  ApplicationInfoList: Type.Optional(
    Type.Intersect([
      ApplicationInfoListSchema,
      Type.Any({ description: 'The list of applications.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
      }),
    ]),
  ),
})

export type ListApplicationsResponse = Static<typeof ListApplicationsResponseSchema>

export const MaxEntitiesSchema = Type.Integer({ minimum: 1, maximum: 40 })

export type MaxEntities = Static<typeof MaxEntitiesSchema>

export const ListApplicationsRequestSchema = Type.Object({
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxEntitiesSchema,
      Type.Any({
        description:
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The token to request the next page of results.' }),
    ]),
  ),
})

export type ListApplicationsRequest = Static<typeof ListApplicationsRequestSchema>

export const ApplicationComponentListSchema = Type.Array(ApplicationComponentSchema)

export type ApplicationComponentList = Static<typeof ApplicationComponentListSchema>

export const ListComponentsResponseSchema = Type.Object({
  ApplicationComponentList: Type.Optional(
    Type.Intersect([
      ApplicationComponentListSchema,
      Type.Any({ description: 'The list of application components.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The token to request the next page of results.' }),
    ]),
  ),
})

export type ListComponentsResponse = Static<typeof ListComponentsResponseSchema>

export const ListComponentsRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxEntitiesSchema,
      Type.Any({
        description:
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The token to request the next page of results.' }),
    ]),
  ),
})

export type ListComponentsRequest = Static<typeof ListComponentsRequestSchema>

export const ConfigurationEventMonitoredResourceARNSchema = Type.String()

export type ConfigurationEventMonitoredResourceARN = Static<
  typeof ConfigurationEventMonitoredResourceARNSchema
>

export const ConfigurationEventStatusSchema = Type.Union([
  Type.Literal('INFO'),
  Type.Literal('WARN'),
  Type.Literal('ERROR'),
])

export type ConfigurationEventStatus = Static<typeof ConfigurationEventStatusSchema>

export const ConfigurationEventResourceTypeSchema = Type.Union([
  Type.Literal('CLOUDWATCH_ALARM'),
  Type.Literal('CLOUDWATCH_LOG'),
  Type.Literal('CLOUDFORMATION'),
  Type.Literal('SSM_ASSOCIATION'),
])

export type ConfigurationEventResourceType = Static<typeof ConfigurationEventResourceTypeSchema>

export const ConfigurationEventTimeSchema = Type.String({ format: 'date-time' })

export type ConfigurationEventTime = Static<typeof ConfigurationEventTimeSchema>

export const ConfigurationEventDetailSchema = Type.String()

export type ConfigurationEventDetail = Static<typeof ConfigurationEventDetailSchema>

export const ConfigurationEventResourceNameSchema = Type.String()

export type ConfigurationEventResourceName = Static<typeof ConfigurationEventResourceNameSchema>

export const ConfigurationEventSchema = Type.Object(
  {
    MonitoredResourceARN: Type.Optional(
      Type.Intersect([
        ConfigurationEventMonitoredResourceARNSchema,
        Type.Any({ description: ' The resource monitored by Application Insights. ' }),
      ]),
    ),
    EventStatus: Type.Optional(
      Type.Intersect([
        ConfigurationEventStatusSchema,
        Type.Any({
          description:
            ' The status of the configuration update event. Possible values include INFO, WARN, and ERROR. ',
        }),
      ]),
    ),
    EventResourceType: Type.Optional(
      Type.Intersect([
        ConfigurationEventResourceTypeSchema,
        Type.Any({
          description:
            ' The resource type that Application Insights attempted to configure, for example, CLOUDWATCH_ALARM. ',
        }),
      ]),
    ),
    EventTime: Type.Optional(
      Type.Intersect([
        ConfigurationEventTimeSchema,
        Type.Any({ description: ' The timestamp of the event. ' }),
      ]),
    ),
    EventDetail: Type.Optional(
      Type.Intersect([
        ConfigurationEventDetailSchema,
        Type.Any({ description: ' The details of the event in plain text. ' }),
      ]),
    ),
    EventResourceName: Type.Optional(
      Type.Intersect([
        ConfigurationEventResourceNameSchema,
        Type.Any({
          description: ' The name of the resource Application Insights attempted to configure. ',
        }),
      ]),
    ),
  },
  { description: ' The event information. ' },
)

export type ConfigurationEvent = Static<typeof ConfigurationEventSchema>

export const ConfigurationEventListSchema = Type.Array(ConfigurationEventSchema)

export type ConfigurationEventList = Static<typeof ConfigurationEventListSchema>

export const ListConfigurationHistoryResponseSchema = Type.Object({
  EventList: Type.Optional(
    Type.Intersect([
      ConfigurationEventListSchema,
      Type.Any({
        description: ' The list of configuration events and their corresponding details. ',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The <code>NextToken</code> value to include in a future <code>ListConfigurationHistory</code> request. When the results of a <code>ListConfigurationHistory</code> request exceed <code>MaxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
      }),
    ]),
  ),
})

export type ListConfigurationHistoryResponse = Static<typeof ListConfigurationHistoryResponseSchema>

export const ListConfigurationHistoryRequestSchema = Type.Object({
  ResourceGroupName: Type.Optional(
    Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'Resource group to which the application belongs. ' }),
    ]),
  ),
  StartTime: Type.Optional(
    Type.Intersect([StartTimeSchema, Type.Any({ description: 'The start time of the event. ' })]),
  ),
  EndTime: Type.Optional(
    Type.Intersect([EndTimeSchema, Type.Any({ description: 'The end time of the event.' })]),
  ),
  EventStatus: Type.Optional(
    Type.Intersect([
      ConfigurationEventStatusSchema,
      Type.Any({
        description:
          'The status of the configuration update event. Possible values include INFO, WARN, and ERROR.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxEntitiesSchema,
      Type.Any({
        description:
          ' The maximum number of results returned by <code>ListConfigurationHistory</code> in paginated output. When this parameter is used, <code>ListConfigurationHistory</code> returns only <code>MaxResults</code> in a single page along with a <code>NextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListConfigurationHistory</code> request with the returned <code>NextToken</code> value. If this parameter is not used, then <code>ListConfigurationHistory</code> returns all results. ',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The <code>NextToken</code> value returned from a previous paginated <code>ListConfigurationHistory</code> request where <code>MaxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>NextToken</code> value. This value is <code>null</code> when there are no more results to return.',
      }),
    ]),
  ),
})

export type ListConfigurationHistoryRequest = Static<typeof ListConfigurationHistoryRequestSchema>

export const LogPatternSetListSchema = Type.Array(LogPatternSetNameSchema)

export type LogPatternSetList = Static<typeof LogPatternSetListSchema>

export const ListLogPatternSetsResponseSchema = Type.Object({
  ResourceGroupName: Type.Optional(
    Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
  ),
  LogPatternSets: Type.Optional(
    Type.Intersect([
      LogPatternSetListSchema,
      Type.Any({ description: 'The list of log pattern sets.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
      }),
    ]),
  ),
})

export type ListLogPatternSetsResponse = Static<typeof ListLogPatternSetsResponseSchema>

export const ListLogPatternSetsRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxEntitiesSchema,
      Type.Any({
        description:
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The token to request the next page of results.' }),
    ]),
  ),
})

export type ListLogPatternSetsRequest = Static<typeof ListLogPatternSetsRequestSchema>

export const LogPatternListSchema = Type.Array(LogPatternSchema)

export type LogPatternList = Static<typeof LogPatternListSchema>

export const ListLogPatternsResponseSchema = Type.Object({
  ResourceGroupName: Type.Optional(
    Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
  ),
  LogPatterns: Type.Optional(
    Type.Intersect([LogPatternListSchema, Type.Any({ description: 'The list of log patterns.' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
      }),
    ]),
  ),
})

export type ListLogPatternsResponse = Static<typeof ListLogPatternsResponseSchema>

export const ListLogPatternsRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  PatternSetName: Type.Optional(
    Type.Intersect([
      LogPatternSetNameSchema,
      Type.Any({ description: 'The name of the log pattern set.' }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxEntitiesSchema,
      Type.Any({
        description:
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The token to request the next page of results.' }),
    ]),
  ),
})

export type ListLogPatternsRequest = Static<typeof ListLogPatternsRequestSchema>

export const ProblemListSchema = Type.Array(ProblemSchema)

export type ProblemList = Static<typeof ProblemListSchema>

export const ListProblemsResponseSchema = Type.Object({
  ProblemList: Type.Optional(
    Type.Intersect([ProblemListSchema, Type.Any({ description: 'The list of problems. ' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
      }),
    ]),
  ),
  ResourceGroupName: Type.Optional(
    Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: ' The name of the resource group. ' }),
    ]),
  ),
})

export type ListProblemsResponse = Static<typeof ListProblemsResponseSchema>

export const ListProblemsRequestSchema = Type.Object({
  ResourceGroupName: Type.Optional(
    Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
  ),
  StartTime: Type.Optional(
    Type.Intersect([
      StartTimeSchema,
      Type.Any({
        description:
          "The time when the problem was detected, in epoch seconds. If you don't specify a time frame for the request, problems within the past seven days are returned.",
      }),
    ]),
  ),
  EndTime: Type.Optional(
    Type.Intersect([
      EndTimeSchema,
      Type.Any({
        description:
          'The time when the problem ended, in epoch seconds. If not specified, problems within the past seven days are returned.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxEntitiesSchema,
      Type.Any({
        description:
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The token to request the next page of results.' }),
    ]),
  ),
  ComponentName: Type.Optional(
    Type.Intersect([
      ComponentNameSchema,
      Type.Any({ description: ' The name of the component. ' }),
    ]),
  ),
})

export type ListProblemsRequest = Static<typeof ListProblemsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'An array that lists all the tags that are associated with the application. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>).',
      }),
    ]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  pattern: '^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object({
  ResourceARN: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the application that you want to retrieve tag information for.',
    }),
  ]),
})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object({
  ResourceARN: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the application that you want to add one or more tags to.',
    }),
  ]),
  Tags: Type.Intersect([
    TagListSchema,
    Type.Any({
      description:
        'A list of tags that to add to the application. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
    }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = Type.Any()

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object({
  ResourceARN: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the application that you want to remove one or more tags from.',
    }),
  ]),
  TagKeys: Type.Intersect([
    TagKeyListSchema,
    Type.Any({
      description:
        '<p>The tags (tag keys) that you want to remove from the resource. When you specify a tag key, the action removes both that key and its associated tag value.</p> <p>To remove more than one tag from the application, append the <code>TagKeys</code> parameter and argument for each additional tag to remove, separated by an ampersand. </p>',
    }),
  ]),
})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApplicationResponseSchema = Type.Object({
  ApplicationInfo: Type.Optional(
    Type.Intersect([
      ApplicationInfoSchema,
      Type.Any({ description: 'Information about the application. ' }),
    ]),
  ),
})

export type UpdateApplicationResponse = Static<typeof UpdateApplicationResponseSchema>

export const RemoveSNSTopicSchema = Type.Boolean()

export type RemoveSNSTopic = Static<typeof RemoveSNSTopicSchema>

export const UpdateApplicationRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  OpsCenterEnabled: Type.Optional(
    Type.Intersect([
      OpsCenterEnabledSchema,
      Type.Any({
        description:
          ' When set to <code>true</code>, creates opsItems for any problems detected on an application. ',
      }),
    ]),
  ),
  CWEMonitorEnabled: Type.Optional(
    Type.Intersect([
      CWEMonitorEnabledSchema,
      Type.Any({
        description:
          ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
      }),
    ]),
  ),
  OpsItemSNSTopicArn: Type.Optional(
    Type.Intersect([
      OpsItemSNSTopicArnSchema,
      Type.Any({
        description:
          ' The SNS topic provided to Application Insights that is associated to the created opsItem. Allows you to receive notifications for updates to the opsItem.',
      }),
    ]),
  ),
  RemoveSNSTopic: Type.Optional(
    Type.Intersect([
      RemoveSNSTopicSchema,
      Type.Any({
        description: ' Disassociates the SNS topic from the opsItem created for detected problems.',
      }),
    ]),
  ),
  AutoConfigEnabled: Type.Optional(
    Type.Intersect([
      AutoConfigEnabledSchema,
      Type.Any({ description: ' Turns auto-configuration on or off. ' }),
    ]),
  ),
})

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

export const UpdateComponentResponseSchema = Type.Object({})

export type UpdateComponentResponse = Static<typeof UpdateComponentResponseSchema>

export const UpdateComponentRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  ComponentName: Type.Intersect([
    CustomComponentNameSchema,
    Type.Any({ description: 'The name of the component.' }),
  ]),
  NewComponentName: Type.Optional(
    Type.Intersect([
      CustomComponentNameSchema,
      Type.Any({ description: 'The new name of the component.' }),
    ]),
  ),
  ResourceList: Type.Optional(
    Type.Intersect([
      ResourceListSchema,
      Type.Any({ description: 'The list of resource ARNs that belong to the component.' }),
    ]),
  ),
})

export type UpdateComponentRequest = Static<typeof UpdateComponentRequestSchema>

export const UpdateComponentConfigurationResponseSchema = Type.Object({})

export type UpdateComponentConfigurationResponse = Static<
  typeof UpdateComponentConfigurationResponseSchema
>

export const UpdateComponentConfigurationRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  ComponentName: Type.Intersect([
    ComponentNameSchema,
    Type.Any({ description: 'The name of the component.' }),
  ]),
  Monitor: Type.Optional(
    Type.Intersect([
      MonitorSchema,
      Type.Any({ description: 'Indicates whether the application component is monitored.' }),
    ]),
  ),
  Tier: Type.Optional(
    Type.Intersect([
      TierSchema,
      Type.Any({ description: 'The tier of the application component.' }),
    ]),
  ),
  ComponentConfiguration: Type.Optional(
    Type.Intersect([
      ComponentConfigurationSchema,
      Type.Any({
        description:
          'The configuration settings of the component. The value is the escaped JSON of the configuration. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/sdk-for-javascript/v2/developer-guide/working-with-json.html">Working with JSON</a>. You can send a request to <code>DescribeComponentConfigurationRecommendation</code> to see the recommended configuration for a component. For the complete format of the component configuration file, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/component-config.html">Component Configuration</a>.',
      }),
    ]),
  ),
  AutoConfigEnabled: Type.Optional(
    Type.Intersect([
      AutoConfigEnabledSchema,
      Type.Any({
        description:
          ' Automatically configures the component by applying the recommended configurations. ',
      }),
    ]),
  ),
})

export type UpdateComponentConfigurationRequest = Static<
  typeof UpdateComponentConfigurationRequestSchema
>

export const UpdateLogPatternResponseSchema = Type.Object({
  ResourceGroupName: Type.Optional(
    Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
  ),
  LogPattern: Type.Optional(
    Type.Intersect([
      LogPatternSchema,
      Type.Any({ description: 'The successfully created log pattern.' }),
    ]),
  ),
})

export type UpdateLogPatternResponse = Static<typeof UpdateLogPatternResponseSchema>

export const UpdateLogPatternRequestSchema = Type.Object({
  ResourceGroupName: Type.Intersect([
    ResourceGroupNameSchema,
    Type.Any({ description: 'The name of the resource group.' }),
  ]),
  PatternSetName: Type.Intersect([
    LogPatternSetNameSchema,
    Type.Any({ description: 'The name of the log pattern set.' }),
  ]),
  PatternName: Type.Intersect([
    LogPatternNameSchema,
    Type.Any({ description: 'The name of the log pattern.' }),
  ]),
  Pattern: Type.Optional(
    Type.Intersect([
      LogPatternRegexSchema,
      Type.Any({
        description:
          'The log pattern. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
      }),
    ]),
  ),
  Rank: Type.Optional(
    Type.Intersect([
      LogPatternRankSchema,
      Type.Any({
        description:
          'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
      }),
    ]),
  ),
})

export type UpdateLogPatternRequest = Static<typeof UpdateLogPatternRequestSchema>

export const FeedbackKeySchema = Type.Literal('INSIGHTS_FEEDBACK')

export type FeedbackKey = Static<typeof FeedbackKeySchema>

export const MetaDataKeySchema = Type.String()

export type MetaDataKey = Static<typeof MetaDataKeySchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
