import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\.\-_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ResourceGroupName = v.InferOutput<typeof ResourceGroupNameSchema>

export const LifeCycleSchema = v.string()

export type LifeCycle = v.InferOutput<typeof LifeCycleSchema>

export const OpsItemSNSTopicArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$/),
  v.minCodePoints(20),
  v.maxCodePoints(300),
)

export type OpsItemSNSTopicArn = v.InferOutput<typeof OpsItemSNSTopicArnSchema>

export const OpsCenterEnabledSchema = v.boolean()

export type OpsCenterEnabled = v.InferOutput<typeof OpsCenterEnabledSchema>

export const CWEMonitorEnabledSchema = v.boolean()

export type CWEMonitorEnabled = v.InferOutput<typeof CWEMonitorEnabledSchema>

export const RemarksSchema = v.string()

export type Remarks = v.InferOutput<typeof RemarksSchema>

export const AutoConfigEnabledSchema = v.boolean()

export type AutoConfigEnabled = v.InferOutput<typeof AutoConfigEnabledSchema>

export const DiscoveryTypeSchema = v.picklist(['RESOURCE_GROUP_BASED', 'ACCOUNT_BASED'])

export type DiscoveryType = v.InferOutput<typeof DiscoveryTypeSchema>

export const ApplicationInfoSchema = v.pipe(
  v.partial(
    v.object({
      ResourceGroupName: v.intersect([
        ResourceGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the resource group used for the application.')),
      ]),
      LifeCycle: v.intersect([
        LifeCycleSchema,
        v.pipe(v.any(), v.description('The lifecycle of the application. ')),
      ]),
      OpsItemSNSTopicArn: v.intersect([
        OpsItemSNSTopicArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The SNS topic provided to Application Insights that is associated to the created opsItems to receive SNS notifications for opsItem updates. ',
          ),
        ),
      ]),
      OpsCenterEnabled: v.intersect([
        OpsCenterEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates whether Application Insights will create opsItems for any problem detected by Application Insights for an application. ',
          ),
        ),
      ]),
      CWEMonitorEnabled: v.intersect([
        CWEMonitorEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
          ),
        ),
      ]),
      Remarks: v.intersect([
        RemarksSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The issues on the user side that block Application Insights from successfully monitoring an application. Example remarks include:</p> <ul> <li> <p>“Configuring application, detected 1 Errors, 3 Warnings”</p> </li> <li> <p>“Configuring application, detected 1 Unconfigured Components”</p> </li> </ul>',
          ),
        ),
      ]),
      AutoConfigEnabled: v.intersect([
        AutoConfigEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates whether auto-configuration is turned on for this application. ',
          ),
        ),
      ]),
      DiscoveryType: v.intersect([
        DiscoveryTypeSchema,
        v.pipe(
          v.any(),
          v.description(' The method used by Application Insights to onboard your resources. '),
        ),
      ]),
    }),
  ),
  v.description('Describes the status of the application.'),
)

export type ApplicationInfo = v.InferOutput<typeof ApplicationInfoSchema>

export const CreateApplicationResponseSchema = v.partial(
  v.object({
    ApplicationInfo: v.intersect([
      ApplicationInfoSchema,
      v.pipe(v.any(), v.description('Information about the application.')),
    ]),
  }),
)

export type CreateApplicationResponse = v.InferOutput<typeof CreateApplicationResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don't want an application to have a specific tag value, don't specify a value for this parameter.",
        ),
      ),
    ]),
  }),
  v.description(
    "<p>An object that defines the tags associated with an application. A <i>tag</i> is a label that you optionally define and associate with an application. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by AWS; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. </p> </li> </ul>",
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const AutoCreateSchema = v.boolean()

export type AutoCreate = v.InferOutput<typeof AutoCreateSchema>

export const GroupingTypeSchema = v.literal('ACCOUNT_BASED')

export type GroupingType = v.InferOutput<typeof GroupingTypeSchema>

export const CreateApplicationRequestSchema = v.partial(
  v.object({
    ResourceGroupName: v.intersect([
      ResourceGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the resource group.')),
    ]),
    OpsCenterEnabled: v.intersect([
      OpsCenterEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          ' When set to <code>true</code>, creates opsItems for any problems detected on an application. ',
        ),
      ),
    ]),
    CWEMonitorEnabled: v.intersect([
      CWEMonitorEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
        ),
      ),
    ]),
    OpsItemSNSTopicArn: v.intersect([
      OpsItemSNSTopicArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The SNS topic provided to Application Insights that is associated to the created opsItem. Allows you to receive notifications for updates to the opsItem. ',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of tags to add to the application. tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
        ),
      ),
    ]),
    AutoConfigEnabled: v.intersect([
      AutoConfigEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates whether Application Insights automatically configures unmonitored resources in the resource group. ',
        ),
      ),
    ]),
    AutoCreate: v.intersect([
      AutoCreateSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Configures all of the resources in the resource group by applying the recommended configurations. ',
        ),
      ),
    ]),
    GroupingType: v.intersect([
      GroupingTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Application Insights can create applications based on a resource group or on an account. To create an account-based application using all of the resources in the account, set this parameter to <code>ACCOUNT_BASED</code>. ',
        ),
      ),
    ]),
  }),
)

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const TagsAlreadyExistExceptionSchema = v.any()

export type TagsAlreadyExistException = v.InferOutput<typeof TagsAlreadyExistExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const CreateComponentResponseSchema = v.partial(v.object({}))

export type CreateComponentResponse = v.InferOutput<typeof CreateComponentResponseSchema>

export const CustomComponentNameSchema = v.pipe(
  v.string(),
  v.regex(/^[\d\w\-_\.+]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CustomComponentName = v.InferOutput<typeof CustomComponentNameSchema>

export const ResourceARNSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const ResourceListSchema = v.array(ResourceARNSchema)

export type ResourceList = v.InferOutput<typeof ResourceListSchema>

export const CreateComponentRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  ComponentName: v.intersect([
    CustomComponentNameSchema,
    v.pipe(v.any(), v.description('The name of the component.')),
  ]),
  ResourceList: v.intersect([
    ResourceListSchema,
    v.pipe(v.any(), v.description('The list of resource ARNs that belong to the component.')),
  ]),
})

export type CreateComponentRequest = v.InferOutput<typeof CreateComponentRequestSchema>

export const LogPatternSetNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\.\-_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(30),
)

export type LogPatternSetName = v.InferOutput<typeof LogPatternSetNameSchema>

export const LogPatternNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\.\-_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type LogPatternName = v.InferOutput<typeof LogPatternNameSchema>

export const LogPatternRegexSchema = v.pipe(
  v.string(),
  v.regex(/[\S\s]+/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type LogPatternRegex = v.InferOutput<typeof LogPatternRegexSchema>

export const LogPatternRankSchema = v.pipe(v.number(), v.integer())

export type LogPatternRank = v.InferOutput<typeof LogPatternRankSchema>

export const LogPatternSchema = v.pipe(
  v.partial(
    v.object({
      PatternSetName: v.intersect([
        LogPatternSetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the log pattern. A log pattern name can contain as many as 30 characters, and it cannot be empty. The characters can be Unicode letters, digits, or one of the following symbols: period, dash, underscore.',
          ),
        ),
      ]),
      PatternName: v.intersect([
        LogPatternNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the log pattern. A log pattern name can contain as many as 50 characters, and it cannot be empty. The characters can be Unicode letters, digits, or one of the following symbols: period, dash, underscore.',
          ),
        ),
      ]),
      Pattern: v.intersect([
        LogPatternRegexSchema,
        v.pipe(
          v.any(),
          v.description(
            'A regular expression that defines the log pattern. A log pattern can contain as many as 50 characters, and it cannot be empty. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
          ),
        ),
      ]),
      Rank: v.intersect([
        LogPatternRankSchema,
        v.pipe(
          v.any(),
          v.description(
            'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that defines the log patterns that belongs to a <code>LogPatternSet</code>.',
  ),
)

export type LogPattern = v.InferOutput<typeof LogPatternSchema>

export const CreateLogPatternResponseSchema = v.partial(
  v.object({
    LogPattern: v.intersect([
      LogPatternSchema,
      v.pipe(v.any(), v.description('The successfully created log pattern.')),
    ]),
    ResourceGroupName: v.intersect([
      ResourceGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the resource group.')),
    ]),
  }),
)

export type CreateLogPatternResponse = v.InferOutput<typeof CreateLogPatternResponseSchema>

export const CreateLogPatternRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  PatternSetName: v.intersect([
    LogPatternSetNameSchema,
    v.pipe(v.any(), v.description('The name of the log pattern set.')),
  ]),
  PatternName: v.intersect([
    LogPatternNameSchema,
    v.pipe(v.any(), v.description('The name of the log pattern.')),
  ]),
  Pattern: v.intersect([
    LogPatternRegexSchema,
    v.pipe(
      v.any(),
      v.description(
        'The log pattern. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
      ),
    ),
  ]),
  Rank: v.intersect([
    LogPatternRankSchema,
    v.pipe(
      v.any(),
      v.description(
        'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
      ),
    ),
  ]),
})

export type CreateLogPatternRequest = v.InferOutput<typeof CreateLogPatternRequestSchema>

export const DeleteApplicationResponseSchema = v.partial(v.object({}))

export type DeleteApplicationResponse = v.InferOutput<typeof DeleteApplicationResponseSchema>

export const DeleteApplicationRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
})

export type DeleteApplicationRequest = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const DeleteComponentResponseSchema = v.partial(v.object({}))

export type DeleteComponentResponse = v.InferOutput<typeof DeleteComponentResponseSchema>

export const DeleteComponentRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  ComponentName: v.intersect([
    CustomComponentNameSchema,
    v.pipe(v.any(), v.description('The name of the component.')),
  ]),
})

export type DeleteComponentRequest = v.InferOutput<typeof DeleteComponentRequestSchema>

export const DeleteLogPatternResponseSchema = v.partial(v.object({}))

export type DeleteLogPatternResponse = v.InferOutput<typeof DeleteLogPatternResponseSchema>

export const DeleteLogPatternRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  PatternSetName: v.intersect([
    LogPatternSetNameSchema,
    v.pipe(v.any(), v.description('The name of the log pattern set.')),
  ]),
  PatternName: v.intersect([
    LogPatternNameSchema,
    v.pipe(v.any(), v.description('The name of the log pattern.')),
  ]),
})

export type DeleteLogPatternRequest = v.InferOutput<typeof DeleteLogPatternRequestSchema>

export const DescribeApplicationResponseSchema = v.partial(
  v.object({
    ApplicationInfo: v.intersect([
      ApplicationInfoSchema,
      v.pipe(v.any(), v.description('Information about the application.')),
    ]),
  }),
)

export type DescribeApplicationResponse = v.InferOutput<typeof DescribeApplicationResponseSchema>

export const DescribeApplicationRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
})

export type DescribeApplicationRequest = v.InferOutput<typeof DescribeApplicationRequestSchema>

export const ComponentNameSchema = v.pipe(
  v.string(),
  v.regex(/(?:^[\d\w\-_\.+]*$)|(?:^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$)/),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type ComponentName = v.InferOutput<typeof ComponentNameSchema>

export const ResourceTypeSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-zA-Z:_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const OsTypeSchema = v.picklist(['WINDOWS', 'LINUX'])

export type OsType = v.InferOutput<typeof OsTypeSchema>

export const TierSchema = v.picklist([
  'CUSTOM',
  'DEFAULT',
  'DOT_NET_CORE',
  'DOT_NET_WORKER',
  'DOT_NET_WEB_TIER',
  'DOT_NET_WEB',
  'SQL_SERVER',
  'SQL_SERVER_ALWAYSON_AVAILABILITY_GROUP',
  'MYSQL',
  'POSTGRESQL',
  'JAVA_JMX',
  'ORACLE',
  'SAP_HANA_MULTI_NODE',
  'SAP_HANA_SINGLE_NODE',
  'SAP_HANA_HIGH_AVAILABILITY',
  'SQL_SERVER_FAILOVER_CLUSTER_INSTANCE',
  'SHAREPOINT',
  'ACTIVE_DIRECTORY',
])

export type Tier = v.InferOutput<typeof TierSchema>

export const MonitorSchema = v.boolean()

export type Monitor = v.InferOutput<typeof MonitorSchema>

export const MetaDataValueSchema = v.string()

export type MetaDataValue = v.InferOutput<typeof MetaDataValueSchema>

export const WorkloadMetaDataSchema = v.record(v.string(), MetaDataValueSchema)

export type WorkloadMetaData = v.InferOutput<typeof WorkloadMetaDataSchema>

export const DetectedWorkloadSchema = v.record(v.string(), WorkloadMetaDataSchema)

export type DetectedWorkload = v.InferOutput<typeof DetectedWorkloadSchema>

export const ApplicationComponentSchema = v.pipe(
  v.partial(
    v.object({
      ComponentName: v.intersect([
        ComponentNameSchema,
        v.pipe(v.any(), v.description('The name of the component.')),
      ]),
      ComponentRemarks: v.intersect([
        RemarksSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If logging is supported for the resource type, indicates whether the component has configured logs to be monitored. ',
          ),
        ),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource type. Supported resource types include EC2 instances, Auto Scaling group, Classic ELB, Application ELB, and SQS Queue.',
          ),
        ),
      ]),
      OsType: v.intersect([
        OsTypeSchema,
        v.pipe(v.any(), v.description(' The operating system of the component. ')),
      ]),
      Tier: v.intersect([
        TierSchema,
        v.pipe(v.any(), v.description('The stack tier of the application component.')),
      ]),
      Monitor: v.intersect([
        MonitorSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the application component is monitored. '),
        ),
      ]),
      DetectedWorkload: v.intersect([
        DetectedWorkloadSchema,
        v.pipe(v.any(), v.description(' Workloads detected in the application component. ')),
      ]),
    }),
  ),
  v.description(
    'Describes a standalone resource or similarly grouped resources that the application is made up of.',
  ),
)

export type ApplicationComponent = v.InferOutput<typeof ApplicationComponentSchema>

export const DescribeComponentResponseSchema = v.partial(
  v.object({
    ApplicationComponent: ApplicationComponentSchema,
    ResourceList: v.intersect([
      ResourceListSchema,
      v.pipe(v.any(), v.description('The list of resource ARNs that belong to the component.')),
    ]),
  }),
)

export type DescribeComponentResponse = v.InferOutput<typeof DescribeComponentResponseSchema>

export const DescribeComponentRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  ComponentName: v.intersect([
    ComponentNameSchema,
    v.pipe(v.any(), v.description('The name of the component.')),
  ]),
})

export type DescribeComponentRequest = v.InferOutput<typeof DescribeComponentRequestSchema>

export const ComponentConfigurationSchema = v.pipe(
  v.string(),
  v.regex(/[\S\s]+/),
  v.minCodePoints(1),
  v.maxCodePoints(10000),
)

export type ComponentConfiguration = v.InferOutput<typeof ComponentConfigurationSchema>

export const DescribeComponentConfigurationResponseSchema = v.partial(
  v.object({
    Monitor: v.intersect([
      MonitorSchema,
      v.pipe(v.any(), v.description('Indicates whether the application component is monitored.')),
    ]),
    Tier: v.intersect([
      TierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tier of the application component. Supported tiers include <code>DOT_NET_CORE</code>, <code>DOT_NET_WORKER</code>, <code>DOT_NET_WEB</code>, <code>SQL_SERVER</code>, and <code>DEFAULT</code> ',
        ),
      ),
    ]),
    ComponentConfiguration: v.intersect([
      ComponentConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration settings of the component. The value is the escaped JSON of the configuration.',
        ),
      ),
    ]),
  }),
)

export type DescribeComponentConfigurationResponse = v.InferOutput<
  typeof DescribeComponentConfigurationResponseSchema
>

export const DescribeComponentConfigurationRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  ComponentName: v.intersect([
    ComponentNameSchema,
    v.pipe(v.any(), v.description('The name of the component.')),
  ]),
})

export type DescribeComponentConfigurationRequest = v.InferOutput<
  typeof DescribeComponentConfigurationRequestSchema
>

export const DescribeComponentConfigurationRecommendationResponseSchema = v.partial(
  v.object({
    ComponentConfiguration: v.intersect([
      ComponentConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The recommended configuration settings of the component. The value is the escaped JSON of the configuration.',
        ),
      ),
    ]),
  }),
)

export type DescribeComponentConfigurationRecommendationResponse = v.InferOutput<
  typeof DescribeComponentConfigurationRecommendationResponseSchema
>

export const DescribeComponentConfigurationRecommendationRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  ComponentName: v.intersect([
    ComponentNameSchema,
    v.pipe(v.any(), v.description('The name of the component.')),
  ]),
  Tier: v.intersect([
    TierSchema,
    v.pipe(v.any(), v.description('The tier of the application component.')),
  ]),
})

export type DescribeComponentConfigurationRecommendationRequest = v.InferOutput<
  typeof DescribeComponentConfigurationRecommendationRequestSchema
>

export const DescribeLogPatternResponseSchema = v.partial(
  v.object({
    ResourceGroupName: v.intersect([
      ResourceGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the resource group.')),
    ]),
    LogPattern: v.intersect([
      LogPatternSchema,
      v.pipe(v.any(), v.description('The successfully created log pattern.')),
    ]),
  }),
)

export type DescribeLogPatternResponse = v.InferOutput<typeof DescribeLogPatternResponseSchema>

export const DescribeLogPatternRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  PatternSetName: v.intersect([
    LogPatternSetNameSchema,
    v.pipe(v.any(), v.description('The name of the log pattern set.')),
  ]),
  PatternName: v.intersect([
    LogPatternNameSchema,
    v.pipe(v.any(), v.description('The name of the log pattern.')),
  ]),
})

export type DescribeLogPatternRequest = v.InferOutput<typeof DescribeLogPatternRequestSchema>

export const ObservationIdSchema = v.pipe(
  v.string(),
  v.regex(/o-[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}/),
  v.codePoints(38),
)

export type ObservationId = v.InferOutput<typeof ObservationIdSchema>

export const StartTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StartTime = v.InferOutput<typeof StartTimeSchema>

export const EndTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EndTime = v.InferOutput<typeof EndTimeSchema>

export const SourceTypeSchema = v.string()

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const SourceARNSchema = v.string()

export type SourceARN = v.InferOutput<typeof SourceARNSchema>

export const LogGroupSchema = v.string()

export type LogGroup = v.InferOutput<typeof LogGroupSchema>

export const LineTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LineTime = v.InferOutput<typeof LineTimeSchema>

export const LogTextSchema = v.string()

export type LogText = v.InferOutput<typeof LogTextSchema>

export const LogFilterSchema = v.picklist(['ERROR', 'WARN', 'INFO'])

export type LogFilter = v.InferOutput<typeof LogFilterSchema>

export const MetricNamespaceSchema = v.string()

export type MetricNamespace = v.InferOutput<typeof MetricNamespaceSchema>

export const MetricNameSchema = v.string()

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const UnitSchema = v.string()

export type Unit = v.InferOutput<typeof UnitSchema>

export const ValueSchema = v.number()

export type Value = v.InferOutput<typeof ValueSchema>

export const CloudWatchEventIdSchema = v.string()

export type CloudWatchEventId = v.InferOutput<typeof CloudWatchEventIdSchema>

export const CloudWatchEventSourceSchema = v.picklist(['EC2', 'CODE_DEPLOY', 'HEALTH', 'RDS'])

export type CloudWatchEventSource = v.InferOutput<typeof CloudWatchEventSourceSchema>

export const CloudWatchEventDetailTypeSchema = v.string()

export type CloudWatchEventDetailType = v.InferOutput<typeof CloudWatchEventDetailTypeSchema>

export const HealthEventArnSchema = v.string()

export type HealthEventArn = v.InferOutput<typeof HealthEventArnSchema>

export const HealthServiceSchema = v.string()

export type HealthService = v.InferOutput<typeof HealthServiceSchema>

export const HealthEventTypeCodeSchema = v.string()

export type HealthEventTypeCode = v.InferOutput<typeof HealthEventTypeCodeSchema>

export const HealthEventTypeCategorySchema = v.string()

export type HealthEventTypeCategory = v.InferOutput<typeof HealthEventTypeCategorySchema>

export const HealthEventDescriptionSchema = v.string()

export type HealthEventDescription = v.InferOutput<typeof HealthEventDescriptionSchema>

export const CodeDeployDeploymentIdSchema = v.string()

export type CodeDeployDeploymentId = v.InferOutput<typeof CodeDeployDeploymentIdSchema>

export const CodeDeployDeploymentGroupSchema = v.string()

export type CodeDeployDeploymentGroup = v.InferOutput<typeof CodeDeployDeploymentGroupSchema>

export const CodeDeployStateSchema = v.string()

export type CodeDeployState = v.InferOutput<typeof CodeDeployStateSchema>

export const CodeDeployApplicationSchema = v.string()

export type CodeDeployApplication = v.InferOutput<typeof CodeDeployApplicationSchema>

export const CodeDeployInstanceGroupIdSchema = v.string()

export type CodeDeployInstanceGroupId = v.InferOutput<typeof CodeDeployInstanceGroupIdSchema>

export const Ec2StateSchema = v.string()

export type Ec2State = v.InferOutput<typeof Ec2StateSchema>

export const RdsEventCategoriesSchema = v.string()

export type RdsEventCategories = v.InferOutput<typeof RdsEventCategoriesSchema>

export const RdsEventMessageSchema = v.string()

export type RdsEventMessage = v.InferOutput<typeof RdsEventMessageSchema>

export const S3EventNameSchema = v.string()

export type S3EventName = v.InferOutput<typeof S3EventNameSchema>

export const StatesExecutionArnSchema = v.string()

export type StatesExecutionArn = v.InferOutput<typeof StatesExecutionArnSchema>

export const StatesArnSchema = v.string()

export type StatesArn = v.InferOutput<typeof StatesArnSchema>

export const StatesStatusSchema = v.string()

export type StatesStatus = v.InferOutput<typeof StatesStatusSchema>

export const StatesInputSchema = v.string()

export type StatesInput = v.InferOutput<typeof StatesInputSchema>

export const EbsEventSchema = v.string()

export type EbsEvent = v.InferOutput<typeof EbsEventSchema>

export const EbsResultSchema = v.string()

export type EbsResult = v.InferOutput<typeof EbsResultSchema>

export const EbsCauseSchema = v.string()

export type EbsCause = v.InferOutput<typeof EbsCauseSchema>

export const EbsRequestIdSchema = v.string()

export type EbsRequestId = v.InferOutput<typeof EbsRequestIdSchema>

export const XRayFaultPercentSchema = v.pipe(v.number(), v.integer())

export type XRayFaultPercent = v.InferOutput<typeof XRayFaultPercentSchema>

export const XRayThrottlePercentSchema = v.pipe(v.number(), v.integer())

export type XRayThrottlePercent = v.InferOutput<typeof XRayThrottlePercentSchema>

export const XRayErrorPercentSchema = v.pipe(v.number(), v.integer())

export type XRayErrorPercent = v.InferOutput<typeof XRayErrorPercentSchema>

export const XRayRequestCountSchema = v.pipe(v.number(), v.integer())

export type XRayRequestCount = v.InferOutput<typeof XRayRequestCountSchema>

export const XRayRequestAverageLatencySchema = v.pipe(v.number(), v.integer())

export type XRayRequestAverageLatency = v.InferOutput<typeof XRayRequestAverageLatencySchema>

export const XRayNodeNameSchema = v.string()

export type XRayNodeName = v.InferOutput<typeof XRayNodeNameSchema>

export const XRayNodeTypeSchema = v.string()

export type XRayNodeType = v.InferOutput<typeof XRayNodeTypeSchema>

export const ObservationSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ObservationIdSchema,
        v.pipe(v.any(), v.description('The ID of the observation type.')),
      ]),
      StartTime: v.intersect([
        StartTimeSchema,
        v.pipe(
          v.any(),
          v.description('The time when the observation was first detected, in epoch seconds.'),
        ),
      ]),
      EndTime: v.intersect([
        EndTimeSchema,
        v.pipe(v.any(), v.description('The time when the observation ended, in epoch seconds.')),
      ]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(v.any(), v.description('The source type of the observation.')),
      ]),
      SourceARN: v.intersect([
        SourceARNSchema,
        v.pipe(v.any(), v.description('The source resource ARN of the observation.')),
      ]),
      LogGroup: v.intersect([
        LogGroupSchema,
        v.pipe(v.any(), v.description('The log group name.')),
      ]),
      LineTime: v.intersect([
        LineTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp in the CloudWatch Logs that specifies when the matched line occurred.',
          ),
        ),
      ]),
      LogText: v.intersect([
        LogTextSchema,
        v.pipe(v.any(), v.description('The log text of the observation.')),
      ]),
      LogFilter: v.intersect([
        LogFilterSchema,
        v.pipe(v.any(), v.description('The log filter of the observation.')),
      ]),
      MetricNamespace: v.intersect([
        MetricNamespaceSchema,
        v.pipe(v.any(), v.description('The namespace of the observation metric.')),
      ]),
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(v.any(), v.description('The name of the observation metric.')),
      ]),
      Unit: v.intersect([
        UnitSchema,
        v.pipe(v.any(), v.description('The unit of the source observation metric.')),
      ]),
      Value: v.intersect([
        ValueSchema,
        v.pipe(v.any(), v.description('The value of the source observation metric.')),
      ]),
      CloudWatchEventId: v.intersect([
        CloudWatchEventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ID of the CloudWatch Event-based observation related to the detected problem. ',
          ),
        ),
      ]),
      CloudWatchEventSource: v.intersect([
        CloudWatchEventSourceSchema,
        v.pipe(v.any(), v.description(' The source of the CloudWatch Event. ')),
      ]),
      CloudWatchEventDetailType: v.intersect([
        CloudWatchEventDetailTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The detail type of the CloudWatch Event-based observation, for example, <code>EC2 Instance State-change Notification</code>. ',
          ),
        ),
      ]),
      HealthEventArn: v.intersect([
        HealthEventArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the AWS Health Event-based observation.',
          ),
        ),
      ]),
      HealthService: v.intersect([
        HealthServiceSchema,
        v.pipe(
          v.any(),
          v.description(' The service to which the AWS Health Event belongs, such as EC2. '),
        ),
      ]),
      HealthEventTypeCode: v.intersect([
        HealthEventTypeCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The type of the AWS Health event, for example, <code>AWS_EC2_POWER_CONNECTIVITY_ISSUE</code>. ',
          ),
        ),
      ]),
      HealthEventTypeCategory: v.intersect([
        HealthEventTypeCategorySchema,
        v.pipe(
          v.any(),
          v.description(' The category of the AWS Health event, such as <code>issue</code>. '),
        ),
      ]),
      HealthEventDescription: v.intersect([
        HealthEventDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The description of the AWS Health event provided by the service, such as Amazon EC2. ',
          ),
        ),
      ]),
      CodeDeployDeploymentId: v.intersect([
        CodeDeployDeploymentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The deployment ID of the CodeDeploy-based observation related to the detected problem. ',
          ),
        ),
      ]),
      CodeDeployDeploymentGroup: v.intersect([
        CodeDeployDeploymentGroupSchema,
        v.pipe(
          v.any(),
          v.description(' The deployment group to which the CodeDeploy deployment belongs. '),
        ),
      ]),
      CodeDeployState: v.intersect([
        CodeDeployStateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The status of the CodeDeploy deployment, for example <code>SUCCESS</code> or <code> FAILURE</code>. ',
          ),
        ),
      ]),
      CodeDeployApplication: v.intersect([
        CodeDeployApplicationSchema,
        v.pipe(
          v.any(),
          v.description(' The CodeDeploy application to which the deployment belongs. '),
        ),
      ]),
      CodeDeployInstanceGroupId: v.intersect([
        CodeDeployInstanceGroupIdSchema,
        v.pipe(
          v.any(),
          v.description(' The instance group to which the CodeDeploy instance belongs. '),
        ),
      ]),
      Ec2State: v.intersect([
        Ec2StateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The state of the instance, such as <code>STOPPING</code> or <code>TERMINATING</code>. ',
          ),
        ),
      ]),
      RdsEventCategories: v.intersect([
        RdsEventCategoriesSchema,
        v.pipe(v.any(), v.description(' The category of an RDS event. ')),
      ]),
      RdsEventMessage: v.intersect([
        RdsEventMessageSchema,
        v.pipe(v.any(), v.description(' The message of an RDS event. ')),
      ]),
      S3EventName: v.intersect([
        S3EventNameSchema,
        v.pipe(v.any(), v.description(' The name of the S3 CloudWatch Event-based observation. ')),
      ]),
      StatesExecutionArn: v.intersect([
        StatesExecutionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the step function execution-based observation. ',
          ),
        ),
      ]),
      StatesArn: v.intersect([
        StatesArnSchema,
        v.pipe(
          v.any(),
          v.description(' The Amazon Resource Name (ARN) of the step function-based observation. '),
        ),
      ]),
      StatesStatus: v.intersect([
        StatesStatusSchema,
        v.pipe(v.any(), v.description(' The status of the step function-related observation. ')),
      ]),
      StatesInput: v.intersect([
        StatesInputSchema,
        v.pipe(v.any(), v.description(' The input to the step function-based observation. ')),
      ]),
      EbsEvent: v.intersect([
        EbsEventSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The type of EBS CloudWatch event, such as <code>createVolume</code>, <code>deleteVolume</code> or <code>attachVolume</code>. ',
          ),
        ),
      ]),
      EbsResult: v.intersect([
        EbsResultSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The result of an EBS CloudWatch event, such as <code>failed</code> or <code>succeeded</code>. ',
          ),
        ),
      ]),
      EbsCause: v.intersect([
        EbsCauseSchema,
        v.pipe(v.any(), v.description(' The cause of an EBS CloudWatch event. ')),
      ]),
      EbsRequestId: v.intersect([
        EbsRequestIdSchema,
        v.pipe(v.any(), v.description(' The request ID of an EBS CloudWatch event. ')),
      ]),
      XRayFaultPercent: v.intersect([
        XRayFaultPercentSchema,
        v.pipe(v.any(), v.description(' The X-Ray request fault percentage for this node. ')),
      ]),
      XRayThrottlePercent: v.intersect([
        XRayThrottlePercentSchema,
        v.pipe(v.any(), v.description(' The X-Ray request throttle percentage for this node. ')),
      ]),
      XRayErrorPercent: v.intersect([
        XRayErrorPercentSchema,
        v.pipe(v.any(), v.description(' The X-Ray request error percentage for this node. ')),
      ]),
      XRayRequestCount: v.intersect([
        XRayRequestCountSchema,
        v.pipe(v.any(), v.description(' The X-Ray request count for this node. ')),
      ]),
      XRayRequestAverageLatency: v.intersect([
        XRayRequestAverageLatencySchema,
        v.pipe(v.any(), v.description(' The X-Ray node request average latency for this node. ')),
      ]),
      XRayNodeName: v.intersect([
        XRayNodeNameSchema,
        v.pipe(v.any(), v.description(' The name of the X-Ray node. ')),
      ]),
      XRayNodeType: v.intersect([
        XRayNodeTypeSchema,
        v.pipe(v.any(), v.description(' The type of the X-Ray node. ')),
      ]),
    }),
  ),
  v.description('Describes an anomaly or error with the application.'),
)

export type Observation = v.InferOutput<typeof ObservationSchema>

export const DescribeObservationResponseSchema = v.partial(
  v.object({
    Observation: v.intersect([
      ObservationSchema,
      v.pipe(v.any(), v.description('Information about the observation.')),
    ]),
  }),
)

export type DescribeObservationResponse = v.InferOutput<typeof DescribeObservationResponseSchema>

export const DescribeObservationRequestSchema = v.object({
  ObservationId: v.intersect([
    ObservationIdSchema,
    v.pipe(v.any(), v.description('The ID of the observation.')),
  ]),
})

export type DescribeObservationRequest = v.InferOutput<typeof DescribeObservationRequestSchema>

export const ProblemIdSchema = v.pipe(
  v.string(),
  v.regex(/p-[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}/),
  v.codePoints(38),
)

export type ProblemId = v.InferOutput<typeof ProblemIdSchema>

export const TitleSchema = v.string()

export type Title = v.InferOutput<typeof TitleSchema>

export const InsightsSchema = v.string()

export type Insights = v.InferOutput<typeof InsightsSchema>

export const StatusSchema = v.picklist(['IGNORE', 'RESOLVED', 'PENDING', 'RECURRING'])

export type Status = v.InferOutput<typeof StatusSchema>

export const AffectedResourceSchema = v.string()

export type AffectedResource = v.InferOutput<typeof AffectedResourceSchema>

export const SeverityLevelSchema = v.picklist(['Informative', 'Low', 'Medium', 'High'])

export type SeverityLevel = v.InferOutput<typeof SeverityLevelSchema>

export const FeedbackValueSchema = v.picklist(['NOT_SPECIFIED', 'USEFUL', 'NOT_USEFUL'])

export type FeedbackValue = v.InferOutput<typeof FeedbackValueSchema>

export const FeedbackSchema = v.record(v.string(), FeedbackValueSchema)

export type Feedback = v.InferOutput<typeof FeedbackSchema>

export const RecurringCountSchema = v.pipe(v.number(), v.integer())

export type RecurringCount = v.InferOutput<typeof RecurringCountSchema>

export const LastRecurrenceTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastRecurrenceTime = v.InferOutput<typeof LastRecurrenceTimeSchema>

export const ProblemSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([ProblemIdSchema, v.pipe(v.any(), v.description('The ID of the problem.'))]),
      Title: v.intersect([TitleSchema, v.pipe(v.any(), v.description('The name of the problem.'))]),
      Insights: v.intersect([
        InsightsSchema,
        v.pipe(
          v.any(),
          v.description('A detailed analysis of the problem using machine learning.'),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the problem.')),
      ]),
      AffectedResource: v.intersect([
        AffectedResourceSchema,
        v.pipe(v.any(), v.description('The resource affected by the problem.')),
      ]),
      StartTime: v.intersect([
        StartTimeSchema,
        v.pipe(v.any(), v.description('The time when the problem started, in epoch seconds.')),
      ]),
      EndTime: v.intersect([
        EndTimeSchema,
        v.pipe(v.any(), v.description('The time when the problem ended, in epoch seconds.')),
      ]),
      SeverityLevel: v.intersect([
        SeverityLevelSchema,
        v.pipe(v.any(), v.description('A measure of the level of impact of the problem.')),
      ]),
      ResourceGroupName: v.intersect([
        ResourceGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the resource group affected by the problem.')),
      ]),
      Feedback: v.intersect([
        FeedbackSchema,
        v.pipe(v.any(), v.description('Feedback provided by the user about the problem.')),
      ]),
      RecurringCount: v.intersect([
        RecurringCountSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The number of times that the same problem reoccurred after the first time it was resolved. ',
          ),
        ),
      ]),
      LastRecurrenceTime: v.intersect([
        LastRecurrenceTimeSchema,
        v.pipe(
          v.any(),
          v.description(' The last time that the problem reoccurred after its last resolution. '),
        ),
      ]),
    }),
  ),
  v.description('Describes a problem that is detected by correlating observations.'),
)

export type Problem = v.InferOutput<typeof ProblemSchema>

export const DescribeProblemResponseSchema = v.partial(
  v.object({
    Problem: v.intersect([
      ProblemSchema,
      v.pipe(v.any(), v.description('Information about the problem. ')),
    ]),
  }),
)

export type DescribeProblemResponse = v.InferOutput<typeof DescribeProblemResponseSchema>

export const DescribeProblemRequestSchema = v.object({
  ProblemId: v.intersect([
    ProblemIdSchema,
    v.pipe(v.any(), v.description('The ID of the problem.')),
  ]),
})

export type DescribeProblemRequest = v.InferOutput<typeof DescribeProblemRequestSchema>

export const ObservationListSchema = v.array(ObservationSchema)

export type ObservationList = v.InferOutput<typeof ObservationListSchema>

export const RelatedObservationsSchema = v.pipe(
  v.partial(
    v.object({
      ObservationList: v.intersect([
        ObservationListSchema,
        v.pipe(v.any(), v.description('The list of observations related to the problem.')),
      ]),
    }),
  ),
  v.description('Describes observations related to the problem.'),
)

export type RelatedObservations = v.InferOutput<typeof RelatedObservationsSchema>

export const DescribeProblemObservationsResponseSchema = v.partial(
  v.object({
    RelatedObservations: v.intersect([
      RelatedObservationsSchema,
      v.pipe(v.any(), v.description('Observations related to the problem.')),
    ]),
  }),
)

export type DescribeProblemObservationsResponse = v.InferOutput<
  typeof DescribeProblemObservationsResponseSchema
>

export const DescribeProblemObservationsRequestSchema = v.object({
  ProblemId: v.intersect([
    ProblemIdSchema,
    v.pipe(v.any(), v.description('The ID of the problem.')),
  ]),
})

export type DescribeProblemObservationsRequest = v.InferOutput<
  typeof DescribeProblemObservationsRequestSchema
>

export const ApplicationInfoListSchema = v.array(ApplicationInfoSchema)

export type ApplicationInfoList = v.InferOutput<typeof ApplicationInfoListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/.+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListApplicationsResponseSchema = v.partial(
  v.object({
    ApplicationInfoList: v.intersect([
      ApplicationInfoListSchema,
      v.pipe(v.any(), v.description('The list of applications.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        ),
      ),
    ]),
  }),
)

export type ListApplicationsResponse = v.InferOutput<typeof ListApplicationsResponseSchema>

export const MaxEntitiesSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(40))

export type MaxEntities = v.InferOutput<typeof MaxEntitiesSchema>

export const ListApplicationsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxEntitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token to request the next page of results.')),
    ]),
  }),
)

export type ListApplicationsRequest = v.InferOutput<typeof ListApplicationsRequestSchema>

export const ApplicationComponentListSchema = v.array(ApplicationComponentSchema)

export type ApplicationComponentList = v.InferOutput<typeof ApplicationComponentListSchema>

export const ListComponentsResponseSchema = v.partial(
  v.object({
    ApplicationComponentList: v.intersect([
      ApplicationComponentListSchema,
      v.pipe(v.any(), v.description('The list of application components.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token to request the next page of results.')),
    ]),
  }),
)

export type ListComponentsResponse = v.InferOutput<typeof ListComponentsResponseSchema>

export const ListComponentsRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxEntitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token to request the next page of results.')),
    ]),
  ),
})

export type ListComponentsRequest = v.InferOutput<typeof ListComponentsRequestSchema>

export const ConfigurationEventMonitoredResourceARNSchema = v.string()

export type ConfigurationEventMonitoredResourceARN = v.InferOutput<
  typeof ConfigurationEventMonitoredResourceARNSchema
>

export const ConfigurationEventStatusSchema = v.picklist(['INFO', 'WARN', 'ERROR'])

export type ConfigurationEventStatus = v.InferOutput<typeof ConfigurationEventStatusSchema>

export const ConfigurationEventResourceTypeSchema = v.picklist([
  'CLOUDWATCH_ALARM',
  'CLOUDWATCH_LOG',
  'CLOUDFORMATION',
  'SSM_ASSOCIATION',
])

export type ConfigurationEventResourceType = v.InferOutput<
  typeof ConfigurationEventResourceTypeSchema
>

export const ConfigurationEventTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ConfigurationEventTime = v.InferOutput<typeof ConfigurationEventTimeSchema>

export const ConfigurationEventDetailSchema = v.string()

export type ConfigurationEventDetail = v.InferOutput<typeof ConfigurationEventDetailSchema>

export const ConfigurationEventResourceNameSchema = v.string()

export type ConfigurationEventResourceName = v.InferOutput<
  typeof ConfigurationEventResourceNameSchema
>

export const ConfigurationEventSchema = v.pipe(
  v.partial(
    v.object({
      MonitoredResourceARN: v.intersect([
        ConfigurationEventMonitoredResourceARNSchema,
        v.pipe(v.any(), v.description(' The resource monitored by Application Insights. ')),
      ]),
      EventStatus: v.intersect([
        ConfigurationEventStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The status of the configuration update event. Possible values include INFO, WARN, and ERROR. ',
          ),
        ),
      ]),
      EventResourceType: v.intersect([
        ConfigurationEventResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The resource type that Application Insights attempted to configure, for example, CLOUDWATCH_ALARM. ',
          ),
        ),
      ]),
      EventTime: v.intersect([
        ConfigurationEventTimeSchema,
        v.pipe(v.any(), v.description(' The timestamp of the event. ')),
      ]),
      EventDetail: v.intersect([
        ConfigurationEventDetailSchema,
        v.pipe(v.any(), v.description(' The details of the event in plain text. ')),
      ]),
      EventResourceName: v.intersect([
        ConfigurationEventResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(' The name of the resource Application Insights attempted to configure. '),
        ),
      ]),
    }),
  ),
  v.description(' The event information. '),
)

export type ConfigurationEvent = v.InferOutput<typeof ConfigurationEventSchema>

export const ConfigurationEventListSchema = v.array(ConfigurationEventSchema)

export type ConfigurationEventList = v.InferOutput<typeof ConfigurationEventListSchema>

export const ListConfigurationHistoryResponseSchema = v.partial(
  v.object({
    EventList: v.intersect([
      ConfigurationEventListSchema,
      v.pipe(
        v.any(),
        v.description(' The list of configuration events and their corresponding details. '),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>NextToken</code> value to include in a future <code>ListConfigurationHistory</code> request. When the results of a <code>ListConfigurationHistory</code> request exceed <code>MaxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListConfigurationHistoryResponse = v.InferOutput<
  typeof ListConfigurationHistoryResponseSchema
>

export const ListConfigurationHistoryRequestSchema = v.partial(
  v.object({
    ResourceGroupName: v.intersect([
      ResourceGroupNameSchema,
      v.pipe(v.any(), v.description('Resource group to which the application belongs. ')),
    ]),
    StartTime: v.intersect([
      StartTimeSchema,
      v.pipe(v.any(), v.description('The start time of the event. ')),
    ]),
    EndTime: v.intersect([
      EndTimeSchema,
      v.pipe(v.any(), v.description('The end time of the event.')),
    ]),
    EventStatus: v.intersect([
      ConfigurationEventStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the configuration update event. Possible values include INFO, WARN, and ERROR.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxEntitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The maximum number of results returned by <code>ListConfigurationHistory</code> in paginated output. When this parameter is used, <code>ListConfigurationHistory</code> returns only <code>MaxResults</code> in a single page along with a <code>NextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListConfigurationHistory</code> request with the returned <code>NextToken</code> value. If this parameter is not used, then <code>ListConfigurationHistory</code> returns all results. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>NextToken</code> value returned from a previous paginated <code>ListConfigurationHistory</code> request where <code>MaxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>NextToken</code> value. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListConfigurationHistoryRequest = v.InferOutput<
  typeof ListConfigurationHistoryRequestSchema
>

export const LogPatternSetListSchema = v.array(LogPatternSetNameSchema)

export type LogPatternSetList = v.InferOutput<typeof LogPatternSetListSchema>

export const ListLogPatternSetsResponseSchema = v.partial(
  v.object({
    ResourceGroupName: v.intersect([
      ResourceGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the resource group.')),
    ]),
    LogPatternSets: v.intersect([
      LogPatternSetListSchema,
      v.pipe(v.any(), v.description('The list of log pattern sets.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        ),
      ),
    ]),
  }),
)

export type ListLogPatternSetsResponse = v.InferOutput<typeof ListLogPatternSetsResponseSchema>

export const ListLogPatternSetsRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxEntitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token to request the next page of results.')),
    ]),
  ),
})

export type ListLogPatternSetsRequest = v.InferOutput<typeof ListLogPatternSetsRequestSchema>

export const LogPatternListSchema = v.array(LogPatternSchema)

export type LogPatternList = v.InferOutput<typeof LogPatternListSchema>

export const ListLogPatternsResponseSchema = v.partial(
  v.object({
    ResourceGroupName: v.intersect([
      ResourceGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the resource group.')),
    ]),
    LogPatterns: v.intersect([
      LogPatternListSchema,
      v.pipe(v.any(), v.description('The list of log patterns.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        ),
      ),
    ]),
  }),
)

export type ListLogPatternsResponse = v.InferOutput<typeof ListLogPatternsResponseSchema>

export const ListLogPatternsRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  PatternSetName: v.optional(
    v.intersect([
      LogPatternSetNameSchema,
      v.pipe(v.any(), v.description('The name of the log pattern set.')),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxEntitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token to request the next page of results.')),
    ]),
  ),
})

export type ListLogPatternsRequest = v.InferOutput<typeof ListLogPatternsRequestSchema>

export const ProblemListSchema = v.array(ProblemSchema)

export type ProblemList = v.InferOutput<typeof ProblemListSchema>

export const ListProblemsResponseSchema = v.partial(
  v.object({
    ProblemList: v.intersect([
      ProblemListSchema,
      v.pipe(v.any(), v.description('The list of problems. ')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        ),
      ),
    ]),
    ResourceGroupName: v.intersect([
      ResourceGroupNameSchema,
      v.pipe(v.any(), v.description(' The name of the resource group. ')),
    ]),
  }),
)

export type ListProblemsResponse = v.InferOutput<typeof ListProblemsResponseSchema>

export const ListProblemsRequestSchema = v.partial(
  v.object({
    ResourceGroupName: v.intersect([
      ResourceGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the resource group.')),
    ]),
    StartTime: v.intersect([
      StartTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The time when the problem was detected, in epoch seconds. If you don't specify a time frame for the request, problems within the past seven days are returned.",
        ),
      ),
    ]),
    EndTime: v.intersect([
      EndTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time when the problem ended, in epoch seconds. If not specified, problems within the past seven days are returned.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxEntitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token to request the next page of results.')),
    ]),
    ComponentName: v.intersect([
      ComponentNameSchema,
      v.pipe(v.any(), v.description(' The name of the component. ')),
    ]),
  }),
)

export type ListProblemsRequest = v.InferOutput<typeof ListProblemsRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array that lists all the tags that are associated with the application. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>).',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the application that you want to retrieve tag information for.',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the application that you want to add one or more tags to.',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of tags that to add to the application. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the application that you want to remove one or more tags from.',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The tags (tag keys) that you want to remove from the resource. When you specify a tag key, the action removes both that key and its associated tag value.</p> <p>To remove more than one tag from the application, append the <code>TagKeys</code> parameter and argument for each additional tag to remove, separated by an ampersand. </p>',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationResponseSchema = v.partial(
  v.object({
    ApplicationInfo: v.intersect([
      ApplicationInfoSchema,
      v.pipe(v.any(), v.description('Information about the application. ')),
    ]),
  }),
)

export type UpdateApplicationResponse = v.InferOutput<typeof UpdateApplicationResponseSchema>

export const RemoveSNSTopicSchema = v.boolean()

export type RemoveSNSTopic = v.InferOutput<typeof RemoveSNSTopicSchema>

export const UpdateApplicationRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  OpsCenterEnabled: v.optional(
    v.intersect([
      OpsCenterEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          ' When set to <code>true</code>, creates opsItems for any problems detected on an application. ',
        ),
      ),
    ]),
  ),
  CWEMonitorEnabled: v.optional(
    v.intersect([
      CWEMonitorEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
        ),
      ),
    ]),
  ),
  OpsItemSNSTopicArn: v.optional(
    v.intersect([
      OpsItemSNSTopicArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The SNS topic provided to Application Insights that is associated to the created opsItem. Allows you to receive notifications for updates to the opsItem.',
        ),
      ),
    ]),
  ),
  RemoveSNSTopic: v.optional(
    v.intersect([
      RemoveSNSTopicSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Disassociates the SNS topic from the opsItem created for detected problems.',
        ),
      ),
    ]),
  ),
  AutoConfigEnabled: v.optional(
    v.intersect([
      AutoConfigEnabledSchema,
      v.pipe(v.any(), v.description(' Turns auto-configuration on or off. ')),
    ]),
  ),
})

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const UpdateComponentResponseSchema = v.partial(v.object({}))

export type UpdateComponentResponse = v.InferOutput<typeof UpdateComponentResponseSchema>

export const UpdateComponentRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  ComponentName: v.intersect([
    CustomComponentNameSchema,
    v.pipe(v.any(), v.description('The name of the component.')),
  ]),
  NewComponentName: v.optional(
    v.intersect([
      CustomComponentNameSchema,
      v.pipe(v.any(), v.description('The new name of the component.')),
    ]),
  ),
  ResourceList: v.optional(
    v.intersect([
      ResourceListSchema,
      v.pipe(v.any(), v.description('The list of resource ARNs that belong to the component.')),
    ]),
  ),
})

export type UpdateComponentRequest = v.InferOutput<typeof UpdateComponentRequestSchema>

export const UpdateComponentConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateComponentConfigurationResponse = v.InferOutput<
  typeof UpdateComponentConfigurationResponseSchema
>

export const UpdateComponentConfigurationRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  ComponentName: v.intersect([
    ComponentNameSchema,
    v.pipe(v.any(), v.description('The name of the component.')),
  ]),
  Monitor: v.optional(
    v.intersect([
      MonitorSchema,
      v.pipe(v.any(), v.description('Indicates whether the application component is monitored.')),
    ]),
  ),
  Tier: v.optional(
    v.intersect([
      TierSchema,
      v.pipe(v.any(), v.description('The tier of the application component.')),
    ]),
  ),
  ComponentConfiguration: v.optional(
    v.intersect([
      ComponentConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration settings of the component. The value is the escaped JSON of the configuration. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/sdk-for-javascript/v2/developer-guide/working-with-json.html">Working with JSON</a>. You can send a request to <code>DescribeComponentConfigurationRecommendation</code> to see the recommended configuration for a component. For the complete format of the component configuration file, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/component-config.html">Component Configuration</a>.',
        ),
      ),
    ]),
  ),
  AutoConfigEnabled: v.optional(
    v.intersect([
      AutoConfigEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Automatically configures the component by applying the recommended configurations. ',
        ),
      ),
    ]),
  ),
})

export type UpdateComponentConfigurationRequest = v.InferOutput<
  typeof UpdateComponentConfigurationRequestSchema
>

export const UpdateLogPatternResponseSchema = v.partial(
  v.object({
    ResourceGroupName: v.intersect([
      ResourceGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the resource group.')),
    ]),
    LogPattern: v.intersect([
      LogPatternSchema,
      v.pipe(v.any(), v.description('The successfully created log pattern.')),
    ]),
  }),
)

export type UpdateLogPatternResponse = v.InferOutput<typeof UpdateLogPatternResponseSchema>

export const UpdateLogPatternRequestSchema = v.object({
  ResourceGroupName: v.intersect([
    ResourceGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the resource group.')),
  ]),
  PatternSetName: v.intersect([
    LogPatternSetNameSchema,
    v.pipe(v.any(), v.description('The name of the log pattern set.')),
  ]),
  PatternName: v.intersect([
    LogPatternNameSchema,
    v.pipe(v.any(), v.description('The name of the log pattern.')),
  ]),
  Pattern: v.optional(
    v.intersect([
      LogPatternRegexSchema,
      v.pipe(
        v.any(),
        v.description(
          'The log pattern. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
        ),
      ),
    ]),
  ),
  Rank: v.optional(
    v.intersect([
      LogPatternRankSchema,
      v.pipe(
        v.any(),
        v.description(
          'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
        ),
      ),
    ]),
  ),
})

export type UpdateLogPatternRequest = v.InferOutput<typeof UpdateLogPatternRequestSchema>

export const FeedbackKeySchema = v.literal('INSIGHTS_FEEDBACK')

export type FeedbackKey = v.InferOutput<typeof FeedbackKeySchema>

export const MetaDataKeySchema = v.string()

export type MetaDataKey = v.InferOutput<typeof MetaDataKeySchema>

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

export const postXAmzTargetEC2WindowsBarleyServiceCreateApplicationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.CreateApplication'),
  }),
  json: CreateApplicationRequestSchema,
  response: CreateApplicationResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceCreateComponentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.CreateComponent'),
  }),
  json: CreateComponentRequestSchema,
  response: CreateComponentResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceCreateLogPatternHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.CreateLogPattern'),
  }),
  json: CreateLogPatternRequestSchema,
  response: CreateLogPatternResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceDeleteApplicationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.DeleteApplication'),
  }),
  json: DeleteApplicationRequestSchema,
  response: DeleteApplicationResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceDeleteComponentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.DeleteComponent'),
  }),
  json: DeleteComponentRequestSchema,
  response: DeleteComponentResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceDeleteLogPatternHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.DeleteLogPattern'),
  }),
  json: DeleteLogPatternRequestSchema,
  response: DeleteLogPatternResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeApplicationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.DescribeApplication'),
  }),
  json: DescribeApplicationRequestSchema,
  response: DescribeApplicationResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeComponentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.DescribeComponent'),
  }),
  json: DescribeComponentRequestSchema,
  response: DescribeComponentResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('EC2WindowsBarleyService.DescribeComponentConfiguration'),
    }),
    json: DescribeComponentConfigurationRequestSchema,
    response: DescribeComponentConfigurationResponseSchema,
  })

export const postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
      ),
    }),
    json: DescribeComponentConfigurationRecommendationRequestSchema,
    response: DescribeComponentConfigurationRecommendationResponseSchema,
  })

export const postXAmzTargetEC2WindowsBarleyServiceDescribeLogPatternHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.DescribeLogPattern'),
  }),
  json: DescribeLogPatternRequestSchema,
  response: DescribeLogPatternResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeObservationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.DescribeObservation'),
  }),
  json: DescribeObservationRequestSchema,
  response: DescribeObservationResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeProblemHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.DescribeProblem'),
  }),
  json: DescribeProblemRequestSchema,
  response: DescribeProblemResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('EC2WindowsBarleyService.DescribeProblemObservations'),
    }),
    json: DescribeProblemObservationsRequestSchema,
    response: DescribeProblemObservationsResponseSchema,
  })

export const postXAmzTargetEC2WindowsBarleyServiceListApplicationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.ListApplications'),
  }),
  json: ListApplicationsRequestSchema,
  response: ListApplicationsResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceListComponentsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.ListComponents'),
  }),
  json: ListComponentsRequestSchema,
  response: ListComponentsResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.ListConfigurationHistory'),
  }),
  json: ListConfigurationHistoryRequestSchema,
  response: ListConfigurationHistoryResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceListLogPatternSetsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.ListLogPatternSets'),
  }),
  json: ListLogPatternSetsRequestSchema,
  response: ListLogPatternSetsResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceListLogPatternsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.ListLogPatterns'),
  }),
  json: ListLogPatternsRequestSchema,
  response: ListLogPatternsResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceListProblemsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.ListProblems'),
  }),
  json: ListProblemsRequestSchema,
  response: ListProblemsResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceUpdateApplicationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.UpdateApplication'),
  }),
  json: UpdateApplicationRequestSchema,
  response: UpdateApplicationResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceUpdateComponentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.UpdateComponent'),
  }),
  json: UpdateComponentRequestSchema,
  response: UpdateComponentResponseSchema,
})

export const postXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('EC2WindowsBarleyService.UpdateComponentConfiguration'),
    }),
    json: UpdateComponentConfigurationRequestSchema,
    response: UpdateComponentConfigurationResponseSchema,
  })

export const postXAmzTargetEC2WindowsBarleyServiceUpdateLogPatternHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('EC2WindowsBarleyService.UpdateLogPattern'),
  }),
  json: UpdateLogPatternRequestSchema,
  response: UpdateLogPatternResponseSchema,
})
