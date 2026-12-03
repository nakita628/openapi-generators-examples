import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceGroupNameSchema = type('string')
  .and(/[a-zA-Z0-9\.\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceGroupName = typeof ResourceGroupNameSchema.infer

export const LifeCycleSchema = type('string')

export type LifeCycle = typeof LifeCycleSchema.infer

export const OpsItemSNSTopicArnSchema = type('string')
  .and(/^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type OpsItemSNSTopicArn = typeof OpsItemSNSTopicArnSchema.infer

export const OpsCenterEnabledSchema = type('boolean')

export type OpsCenterEnabled = typeof OpsCenterEnabledSchema.infer

export const CWEMonitorEnabledSchema = type('boolean')

export type CWEMonitorEnabled = typeof CWEMonitorEnabledSchema.infer

export const RemarksSchema = type('string')

export type Remarks = typeof RemarksSchema.infer

export const AutoConfigEnabledSchema = type('boolean')

export type AutoConfigEnabled = typeof AutoConfigEnabledSchema.infer

export const DiscoveryTypeSchema = type("'RESOURCE_GROUP_BASED' | 'ACCOUNT_BASED'")

export type DiscoveryType = typeof DiscoveryTypeSchema.infer

export const ApplicationInfoSchema = type({
  'ResourceGroupName?': type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group used for the application.'),
  ),
  'LifeCycle?': type(LifeCycleSchema).and(
    type('unknown').describe('The lifecycle of the application. '),
  ),
  'OpsItemSNSTopicArn?': type(OpsItemSNSTopicArnSchema).and(
    type('unknown').describe(
      ' The SNS topic provided to Application Insights that is associated to the created opsItems to receive SNS notifications for opsItem updates. ',
    ),
  ),
  'OpsCenterEnabled?': type(OpsCenterEnabledSchema).and(
    type('unknown').describe(
      ' Indicates whether Application Insights will create opsItems for any problem detected by Application Insights for an application. ',
    ),
  ),
  'CWEMonitorEnabled?': type(CWEMonitorEnabledSchema).and(
    type('unknown').describe(
      ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
    ),
  ),
  'Remarks?': type(RemarksSchema).and(
    type('unknown').describe(
      '<p>The issues on the user side that block Application Insights from successfully monitoring an application. Example remarks include:</p> <ul> <li> <p>“Configuring application, detected 1 Errors, 3 Warnings”</p> </li> <li> <p>“Configuring application, detected 1 Unconfigured Components”</p> </li> </ul>',
    ),
  ),
  'AutoConfigEnabled?': type(AutoConfigEnabledSchema).and(
    type('unknown').describe(
      ' Indicates whether auto-configuration is turned on for this application. ',
    ),
  ),
  'DiscoveryType?': type(DiscoveryTypeSchema).and(
    type('unknown').describe(
      ' The method used by Application Insights to onboard your resources. ',
    ),
  ),
}).describe('Describes the status of the application.')

export type ApplicationInfo = typeof ApplicationInfoSchema.infer

export const CreateApplicationResponseSchema = type({
  'ApplicationInfo?': type(ApplicationInfoSchema).and(
    type('unknown').describe('Information about the application.'),
  ),
})

export type CreateApplicationResponse = typeof CreateApplicationResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      "The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don't want an application to have a specific tag value, don't specify a value for this parameter.",
    ),
  ),
}).describe(
  "<p>An object that defines the tags associated with an application. A <i>tag</i> is a label that you optionally define and associate with an application. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by AWS; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. </p> </li> </ul>",
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const AutoCreateSchema = type('boolean')

export type AutoCreate = typeof AutoCreateSchema.infer

export const GroupingTypeSchema = type("'ACCOUNT_BASED'")

export type GroupingType = typeof GroupingTypeSchema.infer

export const CreateApplicationRequestSchema = type({
  'ResourceGroupName?': type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  'OpsCenterEnabled?': type(OpsCenterEnabledSchema).and(
    type('unknown').describe(
      ' When set to <code>true</code>, creates opsItems for any problems detected on an application. ',
    ),
  ),
  'CWEMonitorEnabled?': type(CWEMonitorEnabledSchema).and(
    type('unknown').describe(
      ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
    ),
  ),
  'OpsItemSNSTopicArn?': type(OpsItemSNSTopicArnSchema).and(
    type('unknown').describe(
      ' The SNS topic provided to Application Insights that is associated to the created opsItem. Allows you to receive notifications for updates to the opsItem. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'List of tags to add to the application. tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
    ),
  ),
  'AutoConfigEnabled?': type(AutoConfigEnabledSchema).and(
    type('unknown').describe(
      ' Indicates whether Application Insights automatically configures unmonitored resources in the resource group. ',
    ),
  ),
  'AutoCreate?': type(AutoCreateSchema).and(
    type('unknown').describe(
      ' Configures all of the resources in the resource group by applying the recommended configurations. ',
    ),
  ),
  'GroupingType?': type(GroupingTypeSchema).and(
    type('unknown').describe(
      'Application Insights can create applications based on a resource group or on an account. To create an account-based application using all of the resources in the account, set this parameter to <code>ACCOUNT_BASED</code>. ',
    ),
  ),
})

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const TagsAlreadyExistExceptionSchema = type('unknown')

export type TagsAlreadyExistException = typeof TagsAlreadyExistExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const CreateComponentResponseSchema = type({})

export type CreateComponentResponse = typeof CreateComponentResponseSchema.infer

export const CustomComponentNameSchema = type('string')
  .and(/^[\d\w\-_\.+]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CustomComponentName = typeof CustomComponentNameSchema.infer

export const ResourceARNSchema = type('string')
  .and(/^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type ResourceARN = typeof ResourceARNSchema.infer

export const ResourceListSchema = type(ResourceARNSchema).array()

export type ResourceList = typeof ResourceListSchema.infer

export const CreateComponentRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  ComponentName: type(CustomComponentNameSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  ResourceList: type(ResourceListSchema).and(
    type('unknown').describe('The list of resource ARNs that belong to the component.'),
  ),
})

export type CreateComponentRequest = typeof CreateComponentRequestSchema.infer

export const LogPatternSetNameSchema = type('string')
  .and(/[a-zA-Z0-9\.\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type LogPatternSetName = typeof LogPatternSetNameSchema.infer

export const LogPatternNameSchema = type('string')
  .and(/[a-zA-Z0-9\.\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type LogPatternName = typeof LogPatternNameSchema.infer

export const LogPatternRegexSchema = type('string')
  .and(/[\S\s]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type LogPatternRegex = typeof LogPatternRegexSchema.infer

export const LogPatternRankSchema = type('number.integer')

export type LogPatternRank = typeof LogPatternRankSchema.infer

export const LogPatternSchema = type({
  'PatternSetName?': type(LogPatternSetNameSchema).and(
    type('unknown').describe(
      'The name of the log pattern. A log pattern name can contain as many as 30 characters, and it cannot be empty. The characters can be Unicode letters, digits, or one of the following symbols: period, dash, underscore.',
    ),
  ),
  'PatternName?': type(LogPatternNameSchema).and(
    type('unknown').describe(
      'The name of the log pattern. A log pattern name can contain as many as 50 characters, and it cannot be empty. The characters can be Unicode letters, digits, or one of the following symbols: period, dash, underscore.',
    ),
  ),
  'Pattern?': type(LogPatternRegexSchema).and(
    type('unknown').describe(
      'A regular expression that defines the log pattern. A log pattern can contain as many as 50 characters, and it cannot be empty. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
    ),
  ),
  'Rank?': type(LogPatternRankSchema).and(
    type('unknown').describe(
      'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
    ),
  ),
}).describe('An object that defines the log patterns that belongs to a <code>LogPatternSet</code>.')

export type LogPattern = typeof LogPatternSchema.infer

export const CreateLogPatternResponseSchema = type({
  'LogPattern?': type(LogPatternSchema).and(
    type('unknown').describe('The successfully created log pattern.'),
  ),
  'ResourceGroupName?': type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
})

export type CreateLogPatternResponse = typeof CreateLogPatternResponseSchema.infer

export const CreateLogPatternRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  PatternSetName: type(LogPatternSetNameSchema).and(
    type('unknown').describe('The name of the log pattern set.'),
  ),
  PatternName: type(LogPatternNameSchema).and(
    type('unknown').describe('The name of the log pattern.'),
  ),
  Pattern: type(LogPatternRegexSchema).and(
    type('unknown').describe(
      'The log pattern. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
    ),
  ),
  Rank: type(LogPatternRankSchema).and(
    type('unknown').describe(
      'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
    ),
  ),
})

export type CreateLogPatternRequest = typeof CreateLogPatternRequestSchema.infer

export const DeleteApplicationResponseSchema = type({})

export type DeleteApplicationResponse = typeof DeleteApplicationResponseSchema.infer

export const DeleteApplicationRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
})

export type DeleteApplicationRequest = typeof DeleteApplicationRequestSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const DeleteComponentResponseSchema = type({})

export type DeleteComponentResponse = typeof DeleteComponentResponseSchema.infer

export const DeleteComponentRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  ComponentName: type(CustomComponentNameSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
})

export type DeleteComponentRequest = typeof DeleteComponentRequestSchema.infer

export const DeleteLogPatternResponseSchema = type({})

export type DeleteLogPatternResponse = typeof DeleteLogPatternResponseSchema.infer

export const DeleteLogPatternRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  PatternSetName: type(LogPatternSetNameSchema).and(
    type('unknown').describe('The name of the log pattern set.'),
  ),
  PatternName: type(LogPatternNameSchema).and(
    type('unknown').describe('The name of the log pattern.'),
  ),
})

export type DeleteLogPatternRequest = typeof DeleteLogPatternRequestSchema.infer

export const DescribeApplicationResponseSchema = type({
  'ApplicationInfo?': type(ApplicationInfoSchema).and(
    type('unknown').describe('Information about the application.'),
  ),
})

export type DescribeApplicationResponse = typeof DescribeApplicationResponseSchema.infer

export const DescribeApplicationRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
})

export type DescribeApplicationRequest = typeof DescribeApplicationRequestSchema.infer

export const ComponentNameSchema = type('string')
  .and(/(?:^[\d\w\-_\.+]*$)|(?:^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type ComponentName = typeof ComponentNameSchema.infer

export const ResourceTypeSchema = type('string')
  .and(/[0-9a-zA-Z:_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ResourceType = typeof ResourceTypeSchema.infer

export const OsTypeSchema = type("'WINDOWS' | 'LINUX'")

export type OsType = typeof OsTypeSchema.infer

export const TierSchema = type.enumerated(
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
)

export type Tier = typeof TierSchema.infer

export const MonitorSchema = type('boolean')

export type Monitor = typeof MonitorSchema.infer

export const MetaDataValueSchema = type('string')

export type MetaDataValue = typeof MetaDataValueSchema.infer

export const WorkloadMetaDataSchema = type({ '[string]': MetaDataValueSchema })

export type WorkloadMetaData = typeof WorkloadMetaDataSchema.infer

export const DetectedWorkloadSchema = type({ '[string]': WorkloadMetaDataSchema })

export type DetectedWorkload = typeof DetectedWorkloadSchema.infer

export const ApplicationComponentSchema = type({
  'ComponentName?': type(ComponentNameSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  'ComponentRemarks?': type(RemarksSchema).and(
    type('unknown').describe(
      ' If logging is supported for the resource type, indicates whether the component has configured logs to be monitored. ',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type. Supported resource types include EC2 instances, Auto Scaling group, Classic ELB, Application ELB, and SQS Queue.',
    ),
  ),
  'OsType?': type(OsTypeSchema).and(
    type('unknown').describe(' The operating system of the component. '),
  ),
  'Tier?': type(TierSchema).and(
    type('unknown').describe('The stack tier of the application component.'),
  ),
  'Monitor?': type(MonitorSchema).and(
    type('unknown').describe('Indicates whether the application component is monitored. '),
  ),
  'DetectedWorkload?': type(DetectedWorkloadSchema).and(
    type('unknown').describe(' Workloads detected in the application component. '),
  ),
}).describe(
  'Describes a standalone resource or similarly grouped resources that the application is made up of.',
)

export type ApplicationComponent = typeof ApplicationComponentSchema.infer

export const DescribeComponentResponseSchema = type({
  'ApplicationComponent?': ApplicationComponentSchema,
  'ResourceList?': type(ResourceListSchema).and(
    type('unknown').describe('The list of resource ARNs that belong to the component.'),
  ),
})

export type DescribeComponentResponse = typeof DescribeComponentResponseSchema.infer

export const DescribeComponentRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  ComponentName: type(ComponentNameSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
})

export type DescribeComponentRequest = typeof DescribeComponentRequestSchema.infer

export const ComponentConfigurationSchema = type('string')
  .and(/[\S\s]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type ComponentConfiguration = typeof ComponentConfigurationSchema.infer

export const DescribeComponentConfigurationResponseSchema = type({
  'Monitor?': type(MonitorSchema).and(
    type('unknown').describe('Indicates whether the application component is monitored.'),
  ),
  'Tier?': type(TierSchema).and(
    type('unknown').describe(
      'The tier of the application component. Supported tiers include <code>DOT_NET_CORE</code>, <code>DOT_NET_WORKER</code>, <code>DOT_NET_WEB</code>, <code>SQL_SERVER</code>, and <code>DEFAULT</code> ',
    ),
  ),
  'ComponentConfiguration?': type(ComponentConfigurationSchema).and(
    type('unknown').describe(
      'The configuration settings of the component. The value is the escaped JSON of the configuration.',
    ),
  ),
})

export type DescribeComponentConfigurationResponse =
  typeof DescribeComponentConfigurationResponseSchema.infer

export const DescribeComponentConfigurationRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  ComponentName: type(ComponentNameSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
})

export type DescribeComponentConfigurationRequest =
  typeof DescribeComponentConfigurationRequestSchema.infer

export const DescribeComponentConfigurationRecommendationResponseSchema = type({
  'ComponentConfiguration?': type(ComponentConfigurationSchema).and(
    type('unknown').describe(
      'The recommended configuration settings of the component. The value is the escaped JSON of the configuration.',
    ),
  ),
})

export type DescribeComponentConfigurationRecommendationResponse =
  typeof DescribeComponentConfigurationRecommendationResponseSchema.infer

export const DescribeComponentConfigurationRecommendationRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  ComponentName: type(ComponentNameSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  Tier: type(TierSchema).and(type('unknown').describe('The tier of the application component.')),
})

export type DescribeComponentConfigurationRecommendationRequest =
  typeof DescribeComponentConfigurationRecommendationRequestSchema.infer

export const DescribeLogPatternResponseSchema = type({
  'ResourceGroupName?': type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  'LogPattern?': type(LogPatternSchema).and(
    type('unknown').describe('The successfully created log pattern.'),
  ),
})

export type DescribeLogPatternResponse = typeof DescribeLogPatternResponseSchema.infer

export const DescribeLogPatternRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  PatternSetName: type(LogPatternSetNameSchema).and(
    type('unknown').describe('The name of the log pattern set.'),
  ),
  PatternName: type(LogPatternNameSchema).and(
    type('unknown').describe('The name of the log pattern.'),
  ),
})

export type DescribeLogPatternRequest = typeof DescribeLogPatternRequestSchema.infer

export const ObservationIdSchema = type('string')
  .and(/o-[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}/)
  .narrow((data, ctx) => [...data].length === 38 || ctx.mustBe('exactly 38 characters'))

export type ObservationId = typeof ObservationIdSchema.infer

export const StartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type StartTime = typeof StartTimeSchema.infer

export const EndTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type EndTime = typeof EndTimeSchema.infer

export const SourceTypeSchema = type('string')

export type SourceType = typeof SourceTypeSchema.infer

export const SourceARNSchema = type('string')

export type SourceARN = typeof SourceARNSchema.infer

export const LogGroupSchema = type('string')

export type LogGroup = typeof LogGroupSchema.infer

export const LineTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LineTime = typeof LineTimeSchema.infer

export const LogTextSchema = type('string')

export type LogText = typeof LogTextSchema.infer

export const LogFilterSchema = type("'ERROR' | 'WARN' | 'INFO'")

export type LogFilter = typeof LogFilterSchema.infer

export const MetricNamespaceSchema = type('string')

export type MetricNamespace = typeof MetricNamespaceSchema.infer

export const MetricNameSchema = type('string')

export type MetricName = typeof MetricNameSchema.infer

export const UnitSchema = type('string')

export type Unit = typeof UnitSchema.infer

export const ValueSchema = type('number')

export type Value = typeof ValueSchema.infer

export const CloudWatchEventIdSchema = type('string')

export type CloudWatchEventId = typeof CloudWatchEventIdSchema.infer

export const CloudWatchEventSourceSchema = type("'EC2' | 'CODE_DEPLOY' | 'HEALTH' | 'RDS'")

export type CloudWatchEventSource = typeof CloudWatchEventSourceSchema.infer

export const CloudWatchEventDetailTypeSchema = type('string')

export type CloudWatchEventDetailType = typeof CloudWatchEventDetailTypeSchema.infer

export const HealthEventArnSchema = type('string')

export type HealthEventArn = typeof HealthEventArnSchema.infer

export const HealthServiceSchema = type('string')

export type HealthService = typeof HealthServiceSchema.infer

export const HealthEventTypeCodeSchema = type('string')

export type HealthEventTypeCode = typeof HealthEventTypeCodeSchema.infer

export const HealthEventTypeCategorySchema = type('string')

export type HealthEventTypeCategory = typeof HealthEventTypeCategorySchema.infer

export const HealthEventDescriptionSchema = type('string')

export type HealthEventDescription = typeof HealthEventDescriptionSchema.infer

export const CodeDeployDeploymentIdSchema = type('string')

export type CodeDeployDeploymentId = typeof CodeDeployDeploymentIdSchema.infer

export const CodeDeployDeploymentGroupSchema = type('string')

export type CodeDeployDeploymentGroup = typeof CodeDeployDeploymentGroupSchema.infer

export const CodeDeployStateSchema = type('string')

export type CodeDeployState = typeof CodeDeployStateSchema.infer

export const CodeDeployApplicationSchema = type('string')

export type CodeDeployApplication = typeof CodeDeployApplicationSchema.infer

export const CodeDeployInstanceGroupIdSchema = type('string')

export type CodeDeployInstanceGroupId = typeof CodeDeployInstanceGroupIdSchema.infer

export const Ec2StateSchema = type('string')

export type Ec2State = typeof Ec2StateSchema.infer

export const RdsEventCategoriesSchema = type('string')

export type RdsEventCategories = typeof RdsEventCategoriesSchema.infer

export const RdsEventMessageSchema = type('string')

export type RdsEventMessage = typeof RdsEventMessageSchema.infer

export const S3EventNameSchema = type('string')

export type S3EventName = typeof S3EventNameSchema.infer

export const StatesExecutionArnSchema = type('string')

export type StatesExecutionArn = typeof StatesExecutionArnSchema.infer

export const StatesArnSchema = type('string')

export type StatesArn = typeof StatesArnSchema.infer

export const StatesStatusSchema = type('string')

export type StatesStatus = typeof StatesStatusSchema.infer

export const StatesInputSchema = type('string')

export type StatesInput = typeof StatesInputSchema.infer

export const EbsEventSchema = type('string')

export type EbsEvent = typeof EbsEventSchema.infer

export const EbsResultSchema = type('string')

export type EbsResult = typeof EbsResultSchema.infer

export const EbsCauseSchema = type('string')

export type EbsCause = typeof EbsCauseSchema.infer

export const EbsRequestIdSchema = type('string')

export type EbsRequestId = typeof EbsRequestIdSchema.infer

export const XRayFaultPercentSchema = type('number.integer')

export type XRayFaultPercent = typeof XRayFaultPercentSchema.infer

export const XRayThrottlePercentSchema = type('number.integer')

export type XRayThrottlePercent = typeof XRayThrottlePercentSchema.infer

export const XRayErrorPercentSchema = type('number.integer')

export type XRayErrorPercent = typeof XRayErrorPercentSchema.infer

export const XRayRequestCountSchema = type('number.integer')

export type XRayRequestCount = typeof XRayRequestCountSchema.infer

export const XRayRequestAverageLatencySchema = type('number.integer')

export type XRayRequestAverageLatency = typeof XRayRequestAverageLatencySchema.infer

export const XRayNodeNameSchema = type('string')

export type XRayNodeName = typeof XRayNodeNameSchema.infer

export const XRayNodeTypeSchema = type('string')

export type XRayNodeType = typeof XRayNodeTypeSchema.infer

export const ObservationSchema = type({
  'Id?': type(ObservationIdSchema).and(type('unknown').describe('The ID of the observation type.')),
  'StartTime?': type(StartTimeSchema).and(
    type('unknown').describe('The time when the observation was first detected, in epoch seconds.'),
  ),
  'EndTime?': type(EndTimeSchema).and(
    type('unknown').describe('The time when the observation ended, in epoch seconds.'),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe('The source type of the observation.'),
  ),
  'SourceARN?': type(SourceARNSchema).and(
    type('unknown').describe('The source resource ARN of the observation.'),
  ),
  'LogGroup?': type(LogGroupSchema).and(type('unknown').describe('The log group name.')),
  'LineTime?': type(LineTimeSchema).and(
    type('unknown').describe(
      'The timestamp in the CloudWatch Logs that specifies when the matched line occurred.',
    ),
  ),
  'LogText?': type(LogTextSchema).and(type('unknown').describe('The log text of the observation.')),
  'LogFilter?': type(LogFilterSchema).and(
    type('unknown').describe('The log filter of the observation.'),
  ),
  'MetricNamespace?': type(MetricNamespaceSchema).and(
    type('unknown').describe('The namespace of the observation metric.'),
  ),
  'MetricName?': type(MetricNameSchema).and(
    type('unknown').describe('The name of the observation metric.'),
  ),
  'Unit?': type(UnitSchema).and(
    type('unknown').describe('The unit of the source observation metric.'),
  ),
  'Value?': type(ValueSchema).and(
    type('unknown').describe('The value of the source observation metric.'),
  ),
  'CloudWatchEventId?': type(CloudWatchEventIdSchema).and(
    type('unknown').describe(
      ' The ID of the CloudWatch Event-based observation related to the detected problem. ',
    ),
  ),
  'CloudWatchEventSource?': type(CloudWatchEventSourceSchema).and(
    type('unknown').describe(' The source of the CloudWatch Event. '),
  ),
  'CloudWatchEventDetailType?': type(CloudWatchEventDetailTypeSchema).and(
    type('unknown').describe(
      ' The detail type of the CloudWatch Event-based observation, for example, <code>EC2 Instance State-change Notification</code>. ',
    ),
  ),
  'HealthEventArn?': type(HealthEventArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the AWS Health Event-based observation.',
    ),
  ),
  'HealthService?': type(HealthServiceSchema).and(
    type('unknown').describe(' The service to which the AWS Health Event belongs, such as EC2. '),
  ),
  'HealthEventTypeCode?': type(HealthEventTypeCodeSchema).and(
    type('unknown').describe(
      ' The type of the AWS Health event, for example, <code>AWS_EC2_POWER_CONNECTIVITY_ISSUE</code>. ',
    ),
  ),
  'HealthEventTypeCategory?': type(HealthEventTypeCategorySchema).and(
    type('unknown').describe(' The category of the AWS Health event, such as <code>issue</code>. '),
  ),
  'HealthEventDescription?': type(HealthEventDescriptionSchema).and(
    type('unknown').describe(
      ' The description of the AWS Health event provided by the service, such as Amazon EC2. ',
    ),
  ),
  'CodeDeployDeploymentId?': type(CodeDeployDeploymentIdSchema).and(
    type('unknown').describe(
      ' The deployment ID of the CodeDeploy-based observation related to the detected problem. ',
    ),
  ),
  'CodeDeployDeploymentGroup?': type(CodeDeployDeploymentGroupSchema).and(
    type('unknown').describe(' The deployment group to which the CodeDeploy deployment belongs. '),
  ),
  'CodeDeployState?': type(CodeDeployStateSchema).and(
    type('unknown').describe(
      ' The status of the CodeDeploy deployment, for example <code>SUCCESS</code> or <code> FAILURE</code>. ',
    ),
  ),
  'CodeDeployApplication?': type(CodeDeployApplicationSchema).and(
    type('unknown').describe(' The CodeDeploy application to which the deployment belongs. '),
  ),
  'CodeDeployInstanceGroupId?': type(CodeDeployInstanceGroupIdSchema).and(
    type('unknown').describe(' The instance group to which the CodeDeploy instance belongs. '),
  ),
  'Ec2State?': type(Ec2StateSchema).and(
    type('unknown').describe(
      ' The state of the instance, such as <code>STOPPING</code> or <code>TERMINATING</code>. ',
    ),
  ),
  'RdsEventCategories?': type(RdsEventCategoriesSchema).and(
    type('unknown').describe(' The category of an RDS event. '),
  ),
  'RdsEventMessage?': type(RdsEventMessageSchema).and(
    type('unknown').describe(' The message of an RDS event. '),
  ),
  'S3EventName?': type(S3EventNameSchema).and(
    type('unknown').describe(' The name of the S3 CloudWatch Event-based observation. '),
  ),
  'StatesExecutionArn?': type(StatesExecutionArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the step function execution-based observation. ',
    ),
  ),
  'StatesArn?': type(StatesArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the step function-based observation. ',
    ),
  ),
  'StatesStatus?': type(StatesStatusSchema).and(
    type('unknown').describe(' The status of the step function-related observation. '),
  ),
  'StatesInput?': type(StatesInputSchema).and(
    type('unknown').describe(' The input to the step function-based observation. '),
  ),
  'EbsEvent?': type(EbsEventSchema).and(
    type('unknown').describe(
      ' The type of EBS CloudWatch event, such as <code>createVolume</code>, <code>deleteVolume</code> or <code>attachVolume</code>. ',
    ),
  ),
  'EbsResult?': type(EbsResultSchema).and(
    type('unknown').describe(
      ' The result of an EBS CloudWatch event, such as <code>failed</code> or <code>succeeded</code>. ',
    ),
  ),
  'EbsCause?': type(EbsCauseSchema).and(
    type('unknown').describe(' The cause of an EBS CloudWatch event. '),
  ),
  'EbsRequestId?': type(EbsRequestIdSchema).and(
    type('unknown').describe(' The request ID of an EBS CloudWatch event. '),
  ),
  'XRayFaultPercent?': type(XRayFaultPercentSchema).and(
    type('unknown').describe(' The X-Ray request fault percentage for this node. '),
  ),
  'XRayThrottlePercent?': type(XRayThrottlePercentSchema).and(
    type('unknown').describe(' The X-Ray request throttle percentage for this node. '),
  ),
  'XRayErrorPercent?': type(XRayErrorPercentSchema).and(
    type('unknown').describe(' The X-Ray request error percentage for this node. '),
  ),
  'XRayRequestCount?': type(XRayRequestCountSchema).and(
    type('unknown').describe(' The X-Ray request count for this node. '),
  ),
  'XRayRequestAverageLatency?': type(XRayRequestAverageLatencySchema).and(
    type('unknown').describe(' The X-Ray node request average latency for this node. '),
  ),
  'XRayNodeName?': type(XRayNodeNameSchema).and(
    type('unknown').describe(' The name of the X-Ray node. '),
  ),
  'XRayNodeType?': type(XRayNodeTypeSchema).and(
    type('unknown').describe(' The type of the X-Ray node. '),
  ),
}).describe('Describes an anomaly or error with the application.')

export type Observation = typeof ObservationSchema.infer

export const DescribeObservationResponseSchema = type({
  'Observation?': type(ObservationSchema).and(
    type('unknown').describe('Information about the observation.'),
  ),
})

export type DescribeObservationResponse = typeof DescribeObservationResponseSchema.infer

export const DescribeObservationRequestSchema = type({
  ObservationId: type(ObservationIdSchema).and(
    type('unknown').describe('The ID of the observation.'),
  ),
})

export type DescribeObservationRequest = typeof DescribeObservationRequestSchema.infer

export const ProblemIdSchema = type('string')
  .and(/p-[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}/)
  .narrow((data, ctx) => [...data].length === 38 || ctx.mustBe('exactly 38 characters'))

export type ProblemId = typeof ProblemIdSchema.infer

export const TitleSchema = type('string')

export type Title = typeof TitleSchema.infer

export const InsightsSchema = type('string')

export type Insights = typeof InsightsSchema.infer

export const StatusSchema = type("'IGNORE' | 'RESOLVED' | 'PENDING' | 'RECURRING'")

export type Status = typeof StatusSchema.infer

export const AffectedResourceSchema = type('string')

export type AffectedResource = typeof AffectedResourceSchema.infer

export const SeverityLevelSchema = type("'Informative' | 'Low' | 'Medium' | 'High'")

export type SeverityLevel = typeof SeverityLevelSchema.infer

export const FeedbackValueSchema = type("'NOT_SPECIFIED' | 'USEFUL' | 'NOT_USEFUL'")

export type FeedbackValue = typeof FeedbackValueSchema.infer

export const FeedbackSchema = type({ '[string]': FeedbackValueSchema })

export type Feedback = typeof FeedbackSchema.infer

export const RecurringCountSchema = type('number.integer')

export type RecurringCount = typeof RecurringCountSchema.infer

export const LastRecurrenceTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastRecurrenceTime = typeof LastRecurrenceTimeSchema.infer

export const ProblemSchema = type({
  'Id?': type(ProblemIdSchema).and(type('unknown').describe('The ID of the problem.')),
  'Title?': type(TitleSchema).and(type('unknown').describe('The name of the problem.')),
  'Insights?': type(InsightsSchema).and(
    type('unknown').describe('A detailed analysis of the problem using machine learning.'),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the problem.')),
  'AffectedResource?': type(AffectedResourceSchema).and(
    type('unknown').describe('The resource affected by the problem.'),
  ),
  'StartTime?': type(StartTimeSchema).and(
    type('unknown').describe('The time when the problem started, in epoch seconds.'),
  ),
  'EndTime?': type(EndTimeSchema).and(
    type('unknown').describe('The time when the problem ended, in epoch seconds.'),
  ),
  'SeverityLevel?': type(SeverityLevelSchema).and(
    type('unknown').describe('A measure of the level of impact of the problem.'),
  ),
  'ResourceGroupName?': type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group affected by the problem.'),
  ),
  'Feedback?': type(FeedbackSchema).and(
    type('unknown').describe('Feedback provided by the user about the problem.'),
  ),
  'RecurringCount?': type(RecurringCountSchema).and(
    type('unknown').describe(
      ' The number of times that the same problem reoccurred after the first time it was resolved. ',
    ),
  ),
  'LastRecurrenceTime?': type(LastRecurrenceTimeSchema).and(
    type('unknown').describe(
      ' The last time that the problem reoccurred after its last resolution. ',
    ),
  ),
}).describe('Describes a problem that is detected by correlating observations.')

export type Problem = typeof ProblemSchema.infer

export const DescribeProblemResponseSchema = type({
  'Problem?': type(ProblemSchema).and(type('unknown').describe('Information about the problem. ')),
})

export type DescribeProblemResponse = typeof DescribeProblemResponseSchema.infer

export const DescribeProblemRequestSchema = type({
  ProblemId: type(ProblemIdSchema).and(type('unknown').describe('The ID of the problem.')),
})

export type DescribeProblemRequest = typeof DescribeProblemRequestSchema.infer

export const ObservationListSchema = type(ObservationSchema).array()

export type ObservationList = typeof ObservationListSchema.infer

export const RelatedObservationsSchema = type({
  'ObservationList?': type(ObservationListSchema).and(
    type('unknown').describe('The list of observations related to the problem.'),
  ),
}).describe('Describes observations related to the problem.')

export type RelatedObservations = typeof RelatedObservationsSchema.infer

export const DescribeProblemObservationsResponseSchema = type({
  'RelatedObservations?': type(RelatedObservationsSchema).and(
    type('unknown').describe('Observations related to the problem.'),
  ),
})

export type DescribeProblemObservationsResponse =
  typeof DescribeProblemObservationsResponseSchema.infer

export const DescribeProblemObservationsRequestSchema = type({
  ProblemId: type(ProblemIdSchema).and(type('unknown').describe('The ID of the problem.')),
})

export type DescribeProblemObservationsRequest =
  typeof DescribeProblemObservationsRequestSchema.infer

export const ApplicationInfoListSchema = type(ApplicationInfoSchema).array()

export type ApplicationInfoList = typeof ApplicationInfoListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListApplicationsResponseSchema = type({
  'ApplicationInfoList?': type(ApplicationInfoListSchema).and(
    type('unknown').describe('The list of applications.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
    ),
  ),
})

export type ListApplicationsResponse = typeof ListApplicationsResponseSchema.infer

export const MaxEntitiesSchema = type('number.integer >= 1 & number.integer <= 40')

export type MaxEntities = typeof MaxEntitiesSchema.infer

export const ListApplicationsRequestSchema = type({
  'MaxResults?': type(MaxEntitiesSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
})

export type ListApplicationsRequest = typeof ListApplicationsRequestSchema.infer

export const ApplicationComponentListSchema = type(ApplicationComponentSchema).array()

export type ApplicationComponentList = typeof ApplicationComponentListSchema.infer

export const ListComponentsResponseSchema = type({
  'ApplicationComponentList?': type(ApplicationComponentListSchema).and(
    type('unknown').describe('The list of application components.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
})

export type ListComponentsResponse = typeof ListComponentsResponseSchema.infer

export const ListComponentsRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  'MaxResults?': type(MaxEntitiesSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
})

export type ListComponentsRequest = typeof ListComponentsRequestSchema.infer

export const ConfigurationEventMonitoredResourceARNSchema = type('string')

export type ConfigurationEventMonitoredResourceARN =
  typeof ConfigurationEventMonitoredResourceARNSchema.infer

export const ConfigurationEventStatusSchema = type("'INFO' | 'WARN' | 'ERROR'")

export type ConfigurationEventStatus = typeof ConfigurationEventStatusSchema.infer

export const ConfigurationEventResourceTypeSchema = type(
  "'CLOUDWATCH_ALARM' | 'CLOUDWATCH_LOG' | 'CLOUDFORMATION' | 'SSM_ASSOCIATION'",
)

export type ConfigurationEventResourceType = typeof ConfigurationEventResourceTypeSchema.infer

export const ConfigurationEventTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ConfigurationEventTime = typeof ConfigurationEventTimeSchema.infer

export const ConfigurationEventDetailSchema = type('string')

export type ConfigurationEventDetail = typeof ConfigurationEventDetailSchema.infer

export const ConfigurationEventResourceNameSchema = type('string')

export type ConfigurationEventResourceName = typeof ConfigurationEventResourceNameSchema.infer

export const ConfigurationEventSchema = type({
  'MonitoredResourceARN?': type(ConfigurationEventMonitoredResourceARNSchema).and(
    type('unknown').describe(' The resource monitored by Application Insights. '),
  ),
  'EventStatus?': type(ConfigurationEventStatusSchema).and(
    type('unknown').describe(
      ' The status of the configuration update event. Possible values include INFO, WARN, and ERROR. ',
    ),
  ),
  'EventResourceType?': type(ConfigurationEventResourceTypeSchema).and(
    type('unknown').describe(
      ' The resource type that Application Insights attempted to configure, for example, CLOUDWATCH_ALARM. ',
    ),
  ),
  'EventTime?': type(ConfigurationEventTimeSchema).and(
    type('unknown').describe(' The timestamp of the event. '),
  ),
  'EventDetail?': type(ConfigurationEventDetailSchema).and(
    type('unknown').describe(' The details of the event in plain text. '),
  ),
  'EventResourceName?': type(ConfigurationEventResourceNameSchema).and(
    type('unknown').describe(
      ' The name of the resource Application Insights attempted to configure. ',
    ),
  ),
}).describe(' The event information. ')

export type ConfigurationEvent = typeof ConfigurationEventSchema.infer

export const ConfigurationEventListSchema = type(ConfigurationEventSchema).array()

export type ConfigurationEventList = typeof ConfigurationEventListSchema.infer

export const ListConfigurationHistoryResponseSchema = type({
  'EventList?': type(ConfigurationEventListSchema).and(
    type('unknown').describe(' The list of configuration events and their corresponding details. '),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The <code>NextToken</code> value to include in a future <code>ListConfigurationHistory</code> request. When the results of a <code>ListConfigurationHistory</code> request exceed <code>MaxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListConfigurationHistoryResponse = typeof ListConfigurationHistoryResponseSchema.infer

export const ListConfigurationHistoryRequestSchema = type({
  'ResourceGroupName?': type(ResourceGroupNameSchema).and(
    type('unknown').describe('Resource group to which the application belongs. '),
  ),
  'StartTime?': type(StartTimeSchema).and(
    type('unknown').describe('The start time of the event. '),
  ),
  'EndTime?': type(EndTimeSchema).and(type('unknown').describe('The end time of the event.')),
  'EventStatus?': type(ConfigurationEventStatusSchema).and(
    type('unknown').describe(
      'The status of the configuration update event. Possible values include INFO, WARN, and ERROR.',
    ),
  ),
  'MaxResults?': type(MaxEntitiesSchema).and(
    type('unknown').describe(
      ' The maximum number of results returned by <code>ListConfigurationHistory</code> in paginated output. When this parameter is used, <code>ListConfigurationHistory</code> returns only <code>MaxResults</code> in a single page along with a <code>NextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListConfigurationHistory</code> request with the returned <code>NextToken</code> value. If this parameter is not used, then <code>ListConfigurationHistory</code> returns all results. ',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The <code>NextToken</code> value returned from a previous paginated <code>ListConfigurationHistory</code> request where <code>MaxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>NextToken</code> value. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListConfigurationHistoryRequest = typeof ListConfigurationHistoryRequestSchema.infer

export const LogPatternSetListSchema = type(LogPatternSetNameSchema).array()

export type LogPatternSetList = typeof LogPatternSetListSchema.infer

export const ListLogPatternSetsResponseSchema = type({
  'ResourceGroupName?': type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  'LogPatternSets?': type(LogPatternSetListSchema).and(
    type('unknown').describe('The list of log pattern sets.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
    ),
  ),
})

export type ListLogPatternSetsResponse = typeof ListLogPatternSetsResponseSchema.infer

export const ListLogPatternSetsRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  'MaxResults?': type(MaxEntitiesSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
})

export type ListLogPatternSetsRequest = typeof ListLogPatternSetsRequestSchema.infer

export const LogPatternListSchema = type(LogPatternSchema).array()

export type LogPatternList = typeof LogPatternListSchema.infer

export const ListLogPatternsResponseSchema = type({
  'ResourceGroupName?': type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  'LogPatterns?': type(LogPatternListSchema).and(
    type('unknown').describe('The list of log patterns.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
    ),
  ),
})

export type ListLogPatternsResponse = typeof ListLogPatternsResponseSchema.infer

export const ListLogPatternsRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  'PatternSetName?': type(LogPatternSetNameSchema).and(
    type('unknown').describe('The name of the log pattern set.'),
  ),
  'MaxResults?': type(MaxEntitiesSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
})

export type ListLogPatternsRequest = typeof ListLogPatternsRequestSchema.infer

export const ProblemListSchema = type(ProblemSchema).array()

export type ProblemList = typeof ProblemListSchema.infer

export const ListProblemsResponseSchema = type({
  'ProblemList?': type(ProblemListSchema).and(type('unknown').describe('The list of problems. ')),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
    ),
  ),
  'ResourceGroupName?': type(ResourceGroupNameSchema).and(
    type('unknown').describe(' The name of the resource group. '),
  ),
})

export type ListProblemsResponse = typeof ListProblemsResponseSchema.infer

export const ListProblemsRequestSchema = type({
  'ResourceGroupName?': type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  'StartTime?': type(StartTimeSchema).and(
    type('unknown').describe(
      "The time when the problem was detected, in epoch seconds. If you don't specify a time frame for the request, problems within the past seven days are returned.",
    ),
  ),
  'EndTime?': type(EndTimeSchema).and(
    type('unknown').describe(
      'The time when the problem ended, in epoch seconds. If not specified, problems within the past seven days are returned.',
    ),
  ),
  'MaxResults?': type(MaxEntitiesSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
  'ComponentName?': type(ComponentNameSchema).and(
    type('unknown').describe(' The name of the component. '),
  ),
})

export type ListProblemsRequest = typeof ListProblemsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array that lists all the tags that are associated with the application. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>).',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .and(/^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the application that you want to retrieve tag information for.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the application that you want to add one or more tags to.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags that to add to the application. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the application that you want to remove one or more tags from.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      '<p>The tags (tag keys) that you want to remove from the resource. When you specify a tag key, the action removes both that key and its associated tag value.</p> <p>To remove more than one tag from the application, append the <code>TagKeys</code> parameter and argument for each additional tag to remove, separated by an ampersand. </p>',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateApplicationResponseSchema = type({
  'ApplicationInfo?': type(ApplicationInfoSchema).and(
    type('unknown').describe('Information about the application. '),
  ),
})

export type UpdateApplicationResponse = typeof UpdateApplicationResponseSchema.infer

export const RemoveSNSTopicSchema = type('boolean')

export type RemoveSNSTopic = typeof RemoveSNSTopicSchema.infer

export const UpdateApplicationRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  'OpsCenterEnabled?': type(OpsCenterEnabledSchema).and(
    type('unknown').describe(
      ' When set to <code>true</code>, creates opsItems for any problems detected on an application. ',
    ),
  ),
  'CWEMonitorEnabled?': type(CWEMonitorEnabledSchema).and(
    type('unknown').describe(
      ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
    ),
  ),
  'OpsItemSNSTopicArn?': type(OpsItemSNSTopicArnSchema).and(
    type('unknown').describe(
      ' The SNS topic provided to Application Insights that is associated to the created opsItem. Allows you to receive notifications for updates to the opsItem.',
    ),
  ),
  'RemoveSNSTopic?': type(RemoveSNSTopicSchema).and(
    type('unknown').describe(
      ' Disassociates the SNS topic from the opsItem created for detected problems.',
    ),
  ),
  'AutoConfigEnabled?': type(AutoConfigEnabledSchema).and(
    type('unknown').describe(' Turns auto-configuration on or off. '),
  ),
})

export type UpdateApplicationRequest = typeof UpdateApplicationRequestSchema.infer

export const UpdateComponentResponseSchema = type({})

export type UpdateComponentResponse = typeof UpdateComponentResponseSchema.infer

export const UpdateComponentRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  ComponentName: type(CustomComponentNameSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  'NewComponentName?': type(CustomComponentNameSchema).and(
    type('unknown').describe('The new name of the component.'),
  ),
  'ResourceList?': type(ResourceListSchema).and(
    type('unknown').describe('The list of resource ARNs that belong to the component.'),
  ),
})

export type UpdateComponentRequest = typeof UpdateComponentRequestSchema.infer

export const UpdateComponentConfigurationResponseSchema = type({})

export type UpdateComponentConfigurationResponse =
  typeof UpdateComponentConfigurationResponseSchema.infer

export const UpdateComponentConfigurationRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  ComponentName: type(ComponentNameSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  'Monitor?': type(MonitorSchema).and(
    type('unknown').describe('Indicates whether the application component is monitored.'),
  ),
  'Tier?': type(TierSchema).and(type('unknown').describe('The tier of the application component.')),
  'ComponentConfiguration?': type(ComponentConfigurationSchema).and(
    type('unknown').describe(
      'The configuration settings of the component. The value is the escaped JSON of the configuration. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/sdk-for-javascript/v2/developer-guide/working-with-json.html">Working with JSON</a>. You can send a request to <code>DescribeComponentConfigurationRecommendation</code> to see the recommended configuration for a component. For the complete format of the component configuration file, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/component-config.html">Component Configuration</a>.',
    ),
  ),
  'AutoConfigEnabled?': type(AutoConfigEnabledSchema).and(
    type('unknown').describe(
      ' Automatically configures the component by applying the recommended configurations. ',
    ),
  ),
})

export type UpdateComponentConfigurationRequest =
  typeof UpdateComponentConfigurationRequestSchema.infer

export const UpdateLogPatternResponseSchema = type({
  'ResourceGroupName?': type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  'LogPattern?': type(LogPatternSchema).and(
    type('unknown').describe('The successfully created log pattern.'),
  ),
})

export type UpdateLogPatternResponse = typeof UpdateLogPatternResponseSchema.infer

export const UpdateLogPatternRequestSchema = type({
  ResourceGroupName: type(ResourceGroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  PatternSetName: type(LogPatternSetNameSchema).and(
    type('unknown').describe('The name of the log pattern set.'),
  ),
  PatternName: type(LogPatternNameSchema).and(
    type('unknown').describe('The name of the log pattern.'),
  ),
  'Pattern?': type(LogPatternRegexSchema).and(
    type('unknown').describe(
      'The log pattern. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
    ),
  ),
  'Rank?': type(LogPatternRankSchema).and(
    type('unknown').describe(
      'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
    ),
  ),
})

export type UpdateLogPatternRequest = typeof UpdateLogPatternRequestSchema.infer

export const FeedbackKeySchema = type("'INSIGHTS_FEEDBACK'")

export type FeedbackKey = typeof FeedbackKeySchema.infer

export const MetaDataKeySchema = type('string')

export type MetaDataKey = typeof MetaDataKeySchema.infer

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

export const postXAmzTargetEC2WindowsBarleyServiceCreateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.CreateApplication'",
    })['~standard'],
  },
  json: { '~standard': CreateApplicationRequestSchema['~standard'] },
  response: { '~standard': CreateApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceCreateComponentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.CreateComponent'",
    })['~standard'],
  },
  json: { '~standard': CreateComponentRequestSchema['~standard'] },
  response: { '~standard': CreateComponentResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceCreateLogPatternHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.CreateLogPattern'",
    })['~standard'],
  },
  json: { '~standard': CreateLogPatternRequestSchema['~standard'] },
  response: { '~standard': CreateLogPatternResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceDeleteApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.DeleteApplication'",
    })['~standard'],
  },
  json: { '~standard': DeleteApplicationRequestSchema['~standard'] },
  response: { '~standard': DeleteApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceDeleteComponentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.DeleteComponent'",
    })['~standard'],
  },
  json: { '~standard': DeleteComponentRequestSchema['~standard'] },
  response: { '~standard': DeleteComponentResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceDeleteLogPatternHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.DeleteLogPattern'",
    })['~standard'],
  },
  json: { '~standard': DeleteLogPatternRequestSchema['~standard'] },
  response: { '~standard': DeleteLogPatternResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.DescribeApplication'",
    })['~standard'],
  },
  json: { '~standard': DescribeApplicationRequestSchema['~standard'] },
  response: { '~standard': DescribeApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeComponentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.DescribeComponent'",
    })['~standard'],
  },
  json: { '~standard': DescribeComponentRequestSchema['~standard'] },
  response: { '~standard': DescribeComponentResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'EC2WindowsBarleyService.DescribeComponentConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DescribeComponentConfigurationRequestSchema['~standard'] },
    response: { '~standard': DescribeComponentConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation'",
      })['~standard'],
    },
    json: { '~standard': DescribeComponentConfigurationRecommendationRequestSchema['~standard'] },
    response: {
      '~standard': DescribeComponentConfigurationRecommendationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetEC2WindowsBarleyServiceDescribeLogPatternHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.DescribeLogPattern'",
    })['~standard'],
  },
  json: { '~standard': DescribeLogPatternRequestSchema['~standard'] },
  response: { '~standard': DescribeLogPatternResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeObservationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.DescribeObservation'",
    })['~standard'],
  },
  json: { '~standard': DescribeObservationRequestSchema['~standard'] },
  response: { '~standard': DescribeObservationResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeProblemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.DescribeProblem'",
    })['~standard'],
  },
  json: { '~standard': DescribeProblemRequestSchema['~standard'] },
  response: { '~standard': DescribeProblemResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'EC2WindowsBarleyService.DescribeProblemObservations'",
      })['~standard'],
    },
    json: { '~standard': DescribeProblemObservationsRequestSchema['~standard'] },
    response: { '~standard': DescribeProblemObservationsResponseSchema['~standard'] },
  })

export const postXAmzTargetEC2WindowsBarleyServiceListApplicationsHandler = defineHandler({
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
      'x-amz-target': "'EC2WindowsBarleyService.ListApplications'",
    })['~standard'],
  },
  json: { '~standard': ListApplicationsRequestSchema['~standard'] },
  response: { '~standard': ListApplicationsResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceListComponentsHandler = defineHandler({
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
      'x-amz-target': "'EC2WindowsBarleyService.ListComponents'",
    })['~standard'],
  },
  json: { '~standard': ListComponentsRequestSchema['~standard'] },
  response: { '~standard': ListComponentsResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryHandler = defineHandler({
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
      'x-amz-target': "'EC2WindowsBarleyService.ListConfigurationHistory'",
    })['~standard'],
  },
  json: { '~standard': ListConfigurationHistoryRequestSchema['~standard'] },
  response: { '~standard': ListConfigurationHistoryResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceListLogPatternSetsHandler = defineHandler({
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
      'x-amz-target': "'EC2WindowsBarleyService.ListLogPatternSets'",
    })['~standard'],
  },
  json: { '~standard': ListLogPatternSetsRequestSchema['~standard'] },
  response: { '~standard': ListLogPatternSetsResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceListLogPatternsHandler = defineHandler({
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
      'x-amz-target': "'EC2WindowsBarleyService.ListLogPatterns'",
    })['~standard'],
  },
  json: { '~standard': ListLogPatternsRequestSchema['~standard'] },
  response: { '~standard': ListLogPatternsResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceListProblemsHandler = defineHandler({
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
      'x-amz-target': "'EC2WindowsBarleyService.ListProblems'",
    })['~standard'],
  },
  json: { '~standard': ListProblemsRequestSchema['~standard'] },
  response: { '~standard': ListProblemsResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceUpdateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.UpdateApplication'",
    })['~standard'],
  },
  json: { '~standard': UpdateApplicationRequestSchema['~standard'] },
  response: { '~standard': UpdateApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceUpdateComponentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.UpdateComponent'",
    })['~standard'],
  },
  json: { '~standard': UpdateComponentRequestSchema['~standard'] },
  response: { '~standard': UpdateComponentResponseSchema['~standard'] },
})

export const postXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'EC2WindowsBarleyService.UpdateComponentConfiguration'",
      })['~standard'],
    },
    json: { '~standard': UpdateComponentConfigurationRequestSchema['~standard'] },
    response: { '~standard': UpdateComponentConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetEC2WindowsBarleyServiceUpdateLogPatternHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.UpdateLogPattern'",
    })['~standard'],
  },
  json: { '~standard': UpdateLogPatternRequestSchema['~standard'] },
  response: { '~standard': UpdateLogPatternResponseSchema['~standard'] },
})
