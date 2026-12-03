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

export const ResourceGroupNameSchema = Type.String({
  ref: 'ResourceGroupName',
  pattern: '[a-zA-Z0-9\\.\\-_]*',
  minLength: 1,
  maxLength: 256,
})

export type ResourceGroupName = Static<typeof ResourceGroupNameSchema>

export const LifeCycleSchema = Type.String({ ref: 'LifeCycle' })

export type LifeCycle = Static<typeof LifeCycleSchema>

export const OpsItemSNSTopicArnSchema = Type.String({
  ref: 'OpsItemSNSTopicArn',
  pattern: '^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$',
  minLength: 20,
  maxLength: 300,
})

export type OpsItemSNSTopicArn = Static<typeof OpsItemSNSTopicArnSchema>

export const OpsCenterEnabledSchema = Type.Boolean({ ref: 'OpsCenterEnabled' })

export type OpsCenterEnabled = Static<typeof OpsCenterEnabledSchema>

export const CWEMonitorEnabledSchema = Type.Boolean({ ref: 'CWEMonitorEnabled' })

export type CWEMonitorEnabled = Static<typeof CWEMonitorEnabledSchema>

export const RemarksSchema = Type.String({ ref: 'Remarks' })

export type Remarks = Static<typeof RemarksSchema>

export const AutoConfigEnabledSchema = Type.Boolean({ ref: 'AutoConfigEnabled' })

export type AutoConfigEnabled = Static<typeof AutoConfigEnabledSchema>

export const DiscoveryTypeSchema = Type.Union(
  [Type.Literal('RESOURCE_GROUP_BASED'), Type.Literal('ACCOUNT_BASED')],
  { ref: 'DiscoveryType' },
)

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
  { ref: 'ApplicationInfo', description: 'Describes the status of the application.' },
)

export type ApplicationInfo = Static<typeof ApplicationInfoSchema>

export const CreateApplicationResponseSchema = Type.Object(
  {
    ApplicationInfo: Type.Optional(
      Type.Intersect([
        ApplicationInfoSchema,
        Type.Any({ description: 'Information about the application.' }),
      ]),
    ),
  },
  { ref: 'CreateApplicationResponse' },
)

export type CreateApplicationResponse = Static<typeof CreateApplicationResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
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
    ref: 'Tag',
    description:
      "<p>An object that defines the tags associated with an application. A <i>tag</i> is a label that you optionally define and associate with an application. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by AWS; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. </p> </li> </ul>",
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const AutoCreateSchema = Type.Boolean({ ref: 'AutoCreate' })

export type AutoCreate = Static<typeof AutoCreateSchema>

export const GroupingTypeSchema = Type.Literal('ACCOUNT_BASED', { ref: 'GroupingType' })

export type GroupingType = Static<typeof GroupingTypeSchema>

export const CreateApplicationRequestSchema = Type.Object(
  {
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
  },
  { ref: 'CreateApplicationRequest' },
)

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const TagsAlreadyExistExceptionSchema = Type.Any({ ref: 'TagsAlreadyExistException' })

export type TagsAlreadyExistException = Static<typeof TagsAlreadyExistExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const CreateComponentResponseSchema = Type.Object({}, { ref: 'CreateComponentResponse' })

export type CreateComponentResponse = Static<typeof CreateComponentResponseSchema>

export const CustomComponentNameSchema = Type.String({
  ref: 'CustomComponentName',
  pattern: '^[\\d\\w\\-_\\.+]*$',
  minLength: 1,
  maxLength: 128,
})

export type CustomComponentName = Static<typeof CustomComponentNameSchema>

export const ResourceARNSchema = Type.String({
  ref: 'ResourceARN',
  pattern: '^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$',
  minLength: 1,
  maxLength: 1011,
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const ResourceListSchema = Type.Array(ResourceARNSchema, { ref: 'ResourceList' })

export type ResourceList = Static<typeof ResourceListSchema>

export const CreateComponentRequestSchema = Type.Object(
  {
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
  },
  { ref: 'CreateComponentRequest' },
)

export type CreateComponentRequest = Static<typeof CreateComponentRequestSchema>

export const LogPatternSetNameSchema = Type.String({
  ref: 'LogPatternSetName',
  pattern: '[a-zA-Z0-9\\.\\-_]*',
  minLength: 1,
  maxLength: 30,
})

export type LogPatternSetName = Static<typeof LogPatternSetNameSchema>

export const LogPatternNameSchema = Type.String({
  ref: 'LogPatternName',
  pattern: '[a-zA-Z0-9\\.\\-_]*',
  minLength: 1,
  maxLength: 50,
})

export type LogPatternName = Static<typeof LogPatternNameSchema>

export const LogPatternRegexSchema = Type.String({
  ref: 'LogPatternRegex',
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 50,
})

export type LogPatternRegex = Static<typeof LogPatternRegexSchema>

export const LogPatternRankSchema = Type.Integer({ ref: 'LogPatternRank' })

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
    ref: 'LogPattern',
    description:
      'An object that defines the log patterns that belongs to a <code>LogPatternSet</code>.',
  },
)

export type LogPattern = Static<typeof LogPatternSchema>

export const CreateLogPatternResponseSchema = Type.Object(
  {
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
  },
  { ref: 'CreateLogPatternResponse' },
)

export type CreateLogPatternResponse = Static<typeof CreateLogPatternResponseSchema>

export const CreateLogPatternRequestSchema = Type.Object(
  {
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
  },
  { ref: 'CreateLogPatternRequest' },
)

export type CreateLogPatternRequest = Static<typeof CreateLogPatternRequestSchema>

export const DeleteApplicationResponseSchema = Type.Object({}, { ref: 'DeleteApplicationResponse' })

export type DeleteApplicationResponse = Static<typeof DeleteApplicationResponseSchema>

export const DeleteApplicationRequestSchema = Type.Object(
  {
    ResourceGroupName: Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
  },
  { ref: 'DeleteApplicationRequest' },
)

export type DeleteApplicationRequest = Static<typeof DeleteApplicationRequestSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const DeleteComponentResponseSchema = Type.Object({}, { ref: 'DeleteComponentResponse' })

export type DeleteComponentResponse = Static<typeof DeleteComponentResponseSchema>

export const DeleteComponentRequestSchema = Type.Object(
  {
    ResourceGroupName: Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
    ComponentName: Type.Intersect([
      CustomComponentNameSchema,
      Type.Any({ description: 'The name of the component.' }),
    ]),
  },
  { ref: 'DeleteComponentRequest' },
)

export type DeleteComponentRequest = Static<typeof DeleteComponentRequestSchema>

export const DeleteLogPatternResponseSchema = Type.Object({}, { ref: 'DeleteLogPatternResponse' })

export type DeleteLogPatternResponse = Static<typeof DeleteLogPatternResponseSchema>

export const DeleteLogPatternRequestSchema = Type.Object(
  {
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
  },
  { ref: 'DeleteLogPatternRequest' },
)

export type DeleteLogPatternRequest = Static<typeof DeleteLogPatternRequestSchema>

export const DescribeApplicationResponseSchema = Type.Object(
  {
    ApplicationInfo: Type.Optional(
      Type.Intersect([
        ApplicationInfoSchema,
        Type.Any({ description: 'Information about the application.' }),
      ]),
    ),
  },
  { ref: 'DescribeApplicationResponse' },
)

export type DescribeApplicationResponse = Static<typeof DescribeApplicationResponseSchema>

export const DescribeApplicationRequestSchema = Type.Object(
  {
    ResourceGroupName: Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
  },
  { ref: 'DescribeApplicationRequest' },
)

export type DescribeApplicationRequest = Static<typeof DescribeApplicationRequestSchema>

export const ComponentNameSchema = Type.String({
  ref: 'ComponentName',
  pattern:
    '(?:^[\\d\\w\\-_\\.+]*$)|(?:^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$)',
  minLength: 1,
  maxLength: 1011,
})

export type ComponentName = Static<typeof ComponentNameSchema>

export const ResourceTypeSchema = Type.String({
  ref: 'ResourceType',
  pattern: '[0-9a-zA-Z:_]*',
  minLength: 1,
  maxLength: 50,
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const OsTypeSchema = Type.Union([Type.Literal('WINDOWS'), Type.Literal('LINUX')], {
  ref: 'OsType',
})

export type OsType = Static<typeof OsTypeSchema>

export const TierSchema = Type.Union(
  [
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
  ],
  { ref: 'Tier' },
)

export type Tier = Static<typeof TierSchema>

export const MonitorSchema = Type.Boolean({ ref: 'Monitor' })

export type Monitor = Static<typeof MonitorSchema>

export const MetaDataValueSchema = Type.String({ ref: 'MetaDataValue' })

export type MetaDataValue = Static<typeof MetaDataValueSchema>

export const WorkloadMetaDataSchema = Type.Record(Type.String(), MetaDataValueSchema, {
  ref: 'WorkloadMetaData',
})

export type WorkloadMetaData = Static<typeof WorkloadMetaDataSchema>

export const DetectedWorkloadSchema = Type.Record(Type.String(), WorkloadMetaDataSchema, {
  ref: 'DetectedWorkload',
})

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
    ref: 'ApplicationComponent',
    description:
      'Describes a standalone resource or similarly grouped resources that the application is made up of.',
  },
)

export type ApplicationComponent = Static<typeof ApplicationComponentSchema>

export const DescribeComponentResponseSchema = Type.Object(
  {
    ApplicationComponent: Type.Optional(ApplicationComponentSchema),
    ResourceList: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({ description: 'The list of resource ARNs that belong to the component.' }),
      ]),
    ),
  },
  { ref: 'DescribeComponentResponse' },
)

export type DescribeComponentResponse = Static<typeof DescribeComponentResponseSchema>

export const DescribeComponentRequestSchema = Type.Object(
  {
    ResourceGroupName: Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
    ComponentName: Type.Intersect([
      ComponentNameSchema,
      Type.Any({ description: 'The name of the component.' }),
    ]),
  },
  { ref: 'DescribeComponentRequest' },
)

export type DescribeComponentRequest = Static<typeof DescribeComponentRequestSchema>

export const ComponentConfigurationSchema = Type.String({
  ref: 'ComponentConfiguration',
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 10000,
})

export type ComponentConfiguration = Static<typeof ComponentConfigurationSchema>

export const DescribeComponentConfigurationResponseSchema = Type.Object(
  {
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
  },
  { ref: 'DescribeComponentConfigurationResponse' },
)

export type DescribeComponentConfigurationResponse = Static<
  typeof DescribeComponentConfigurationResponseSchema
>

export const DescribeComponentConfigurationRequestSchema = Type.Object(
  {
    ResourceGroupName: Type.Intersect([
      ResourceGroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
    ComponentName: Type.Intersect([
      ComponentNameSchema,
      Type.Any({ description: 'The name of the component.' }),
    ]),
  },
  { ref: 'DescribeComponentConfigurationRequest' },
)

export type DescribeComponentConfigurationRequest = Static<
  typeof DescribeComponentConfigurationRequestSchema
>

export const DescribeComponentConfigurationRecommendationResponseSchema = Type.Object(
  {
    ComponentConfiguration: Type.Optional(
      Type.Intersect([
        ComponentConfigurationSchema,
        Type.Any({
          description:
            'The recommended configuration settings of the component. The value is the escaped JSON of the configuration.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeComponentConfigurationRecommendationResponse' },
)

export type DescribeComponentConfigurationRecommendationResponse = Static<
  typeof DescribeComponentConfigurationRecommendationResponseSchema
>

export const DescribeComponentConfigurationRecommendationRequestSchema = Type.Object(
  {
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
  },
  { ref: 'DescribeComponentConfigurationRecommendationRequest' },
)

export type DescribeComponentConfigurationRecommendationRequest = Static<
  typeof DescribeComponentConfigurationRecommendationRequestSchema
>

export const DescribeLogPatternResponseSchema = Type.Object(
  {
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
  },
  { ref: 'DescribeLogPatternResponse' },
)

export type DescribeLogPatternResponse = Static<typeof DescribeLogPatternResponseSchema>

export const DescribeLogPatternRequestSchema = Type.Object(
  {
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
  },
  { ref: 'DescribeLogPatternRequest' },
)

export type DescribeLogPatternRequest = Static<typeof DescribeLogPatternRequestSchema>

export const ObservationIdSchema = Type.String({
  ref: 'ObservationId',
  pattern: 'o-[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}',
  minLength: 38,
  maxLength: 38,
})

export type ObservationId = Static<typeof ObservationIdSchema>

export const StartTimeSchema = Type.String({ ref: 'StartTime', format: 'date-time' })

export type StartTime = Static<typeof StartTimeSchema>

export const EndTimeSchema = Type.String({ ref: 'EndTime', format: 'date-time' })

export type EndTime = Static<typeof EndTimeSchema>

export const SourceTypeSchema = Type.String({ ref: 'SourceType' })

export type SourceType = Static<typeof SourceTypeSchema>

export const SourceARNSchema = Type.String({ ref: 'SourceARN' })

export type SourceARN = Static<typeof SourceARNSchema>

export const LogGroupSchema = Type.String({ ref: 'LogGroup' })

export type LogGroup = Static<typeof LogGroupSchema>

export const LineTimeSchema = Type.String({ ref: 'LineTime', format: 'date-time' })

export type LineTime = Static<typeof LineTimeSchema>

export const LogTextSchema = Type.String({ ref: 'LogText' })

export type LogText = Static<typeof LogTextSchema>

export const LogFilterSchema = Type.Union(
  [Type.Literal('ERROR'), Type.Literal('WARN'), Type.Literal('INFO')],
  { ref: 'LogFilter' },
)

export type LogFilter = Static<typeof LogFilterSchema>

export const MetricNamespaceSchema = Type.String({ ref: 'MetricNamespace' })

export type MetricNamespace = Static<typeof MetricNamespaceSchema>

export const MetricNameSchema = Type.String({ ref: 'MetricName' })

export type MetricName = Static<typeof MetricNameSchema>

export const UnitSchema = Type.String({ ref: 'Unit' })

export type Unit = Static<typeof UnitSchema>

export const ValueSchema = Type.Number({ ref: 'Value' })

export type Value = Static<typeof ValueSchema>

export const CloudWatchEventIdSchema = Type.String({ ref: 'CloudWatchEventId' })

export type CloudWatchEventId = Static<typeof CloudWatchEventIdSchema>

export const CloudWatchEventSourceSchema = Type.Union(
  [Type.Literal('EC2'), Type.Literal('CODE_DEPLOY'), Type.Literal('HEALTH'), Type.Literal('RDS')],
  { ref: 'CloudWatchEventSource' },
)

export type CloudWatchEventSource = Static<typeof CloudWatchEventSourceSchema>

export const CloudWatchEventDetailTypeSchema = Type.String({ ref: 'CloudWatchEventDetailType' })

export type CloudWatchEventDetailType = Static<typeof CloudWatchEventDetailTypeSchema>

export const HealthEventArnSchema = Type.String({ ref: 'HealthEventArn' })

export type HealthEventArn = Static<typeof HealthEventArnSchema>

export const HealthServiceSchema = Type.String({ ref: 'HealthService' })

export type HealthService = Static<typeof HealthServiceSchema>

export const HealthEventTypeCodeSchema = Type.String({ ref: 'HealthEventTypeCode' })

export type HealthEventTypeCode = Static<typeof HealthEventTypeCodeSchema>

export const HealthEventTypeCategorySchema = Type.String({ ref: 'HealthEventTypeCategory' })

export type HealthEventTypeCategory = Static<typeof HealthEventTypeCategorySchema>

export const HealthEventDescriptionSchema = Type.String({ ref: 'HealthEventDescription' })

export type HealthEventDescription = Static<typeof HealthEventDescriptionSchema>

export const CodeDeployDeploymentIdSchema = Type.String({ ref: 'CodeDeployDeploymentId' })

export type CodeDeployDeploymentId = Static<typeof CodeDeployDeploymentIdSchema>

export const CodeDeployDeploymentGroupSchema = Type.String({ ref: 'CodeDeployDeploymentGroup' })

export type CodeDeployDeploymentGroup = Static<typeof CodeDeployDeploymentGroupSchema>

export const CodeDeployStateSchema = Type.String({ ref: 'CodeDeployState' })

export type CodeDeployState = Static<typeof CodeDeployStateSchema>

export const CodeDeployApplicationSchema = Type.String({ ref: 'CodeDeployApplication' })

export type CodeDeployApplication = Static<typeof CodeDeployApplicationSchema>

export const CodeDeployInstanceGroupIdSchema = Type.String({ ref: 'CodeDeployInstanceGroupId' })

export type CodeDeployInstanceGroupId = Static<typeof CodeDeployInstanceGroupIdSchema>

export const Ec2StateSchema = Type.String({ ref: 'Ec2State' })

export type Ec2State = Static<typeof Ec2StateSchema>

export const RdsEventCategoriesSchema = Type.String({ ref: 'RdsEventCategories' })

export type RdsEventCategories = Static<typeof RdsEventCategoriesSchema>

export const RdsEventMessageSchema = Type.String({ ref: 'RdsEventMessage' })

export type RdsEventMessage = Static<typeof RdsEventMessageSchema>

export const S3EventNameSchema = Type.String({ ref: 'S3EventName' })

export type S3EventName = Static<typeof S3EventNameSchema>

export const StatesExecutionArnSchema = Type.String({ ref: 'StatesExecutionArn' })

export type StatesExecutionArn = Static<typeof StatesExecutionArnSchema>

export const StatesArnSchema = Type.String({ ref: 'StatesArn' })

export type StatesArn = Static<typeof StatesArnSchema>

export const StatesStatusSchema = Type.String({ ref: 'StatesStatus' })

export type StatesStatus = Static<typeof StatesStatusSchema>

export const StatesInputSchema = Type.String({ ref: 'StatesInput' })

export type StatesInput = Static<typeof StatesInputSchema>

export const EbsEventSchema = Type.String({ ref: 'EbsEvent' })

export type EbsEvent = Static<typeof EbsEventSchema>

export const EbsResultSchema = Type.String({ ref: 'EbsResult' })

export type EbsResult = Static<typeof EbsResultSchema>

export const EbsCauseSchema = Type.String({ ref: 'EbsCause' })

export type EbsCause = Static<typeof EbsCauseSchema>

export const EbsRequestIdSchema = Type.String({ ref: 'EbsRequestId' })

export type EbsRequestId = Static<typeof EbsRequestIdSchema>

export const XRayFaultPercentSchema = Type.Integer({ ref: 'XRayFaultPercent' })

export type XRayFaultPercent = Static<typeof XRayFaultPercentSchema>

export const XRayThrottlePercentSchema = Type.Integer({ ref: 'XRayThrottlePercent' })

export type XRayThrottlePercent = Static<typeof XRayThrottlePercentSchema>

export const XRayErrorPercentSchema = Type.Integer({ ref: 'XRayErrorPercent' })

export type XRayErrorPercent = Static<typeof XRayErrorPercentSchema>

export const XRayRequestCountSchema = Type.Integer({ ref: 'XRayRequestCount' })

export type XRayRequestCount = Static<typeof XRayRequestCountSchema>

export const XRayRequestAverageLatencySchema = Type.Integer({ ref: 'XRayRequestAverageLatency' })

export type XRayRequestAverageLatency = Static<typeof XRayRequestAverageLatencySchema>

export const XRayNodeNameSchema = Type.String({ ref: 'XRayNodeName' })

export type XRayNodeName = Static<typeof XRayNodeNameSchema>

export const XRayNodeTypeSchema = Type.String({ ref: 'XRayNodeType' })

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
  { ref: 'Observation', description: 'Describes an anomaly or error with the application.' },
)

export type Observation = Static<typeof ObservationSchema>

export const DescribeObservationResponseSchema = Type.Object(
  {
    Observation: Type.Optional(
      Type.Intersect([
        ObservationSchema,
        Type.Any({ description: 'Information about the observation.' }),
      ]),
    ),
  },
  { ref: 'DescribeObservationResponse' },
)

export type DescribeObservationResponse = Static<typeof DescribeObservationResponseSchema>

export const DescribeObservationRequestSchema = Type.Object(
  {
    ObservationId: Type.Intersect([
      ObservationIdSchema,
      Type.Any({ description: 'The ID of the observation.' }),
    ]),
  },
  { ref: 'DescribeObservationRequest' },
)

export type DescribeObservationRequest = Static<typeof DescribeObservationRequestSchema>

export const ProblemIdSchema = Type.String({
  ref: 'ProblemId',
  pattern: 'p-[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}',
  minLength: 38,
  maxLength: 38,
})

export type ProblemId = Static<typeof ProblemIdSchema>

export const TitleSchema = Type.String({ ref: 'Title' })

export type Title = Static<typeof TitleSchema>

export const InsightsSchema = Type.String({ ref: 'Insights' })

export type Insights = Static<typeof InsightsSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('IGNORE'),
    Type.Literal('RESOLVED'),
    Type.Literal('PENDING'),
    Type.Literal('RECURRING'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const AffectedResourceSchema = Type.String({ ref: 'AffectedResource' })

export type AffectedResource = Static<typeof AffectedResourceSchema>

export const SeverityLevelSchema = Type.Union(
  [Type.Literal('Informative'), Type.Literal('Low'), Type.Literal('Medium'), Type.Literal('High')],
  { ref: 'SeverityLevel' },
)

export type SeverityLevel = Static<typeof SeverityLevelSchema>

export const FeedbackValueSchema = Type.Union(
  [Type.Literal('NOT_SPECIFIED'), Type.Literal('USEFUL'), Type.Literal('NOT_USEFUL')],
  { ref: 'FeedbackValue' },
)

export type FeedbackValue = Static<typeof FeedbackValueSchema>

export const FeedbackSchema = Type.Record(Type.String(), FeedbackValueSchema, {
  ref: 'Feedback',
  maxProperties: 10,
})

export type Feedback = Static<typeof FeedbackSchema>

export const RecurringCountSchema = Type.Integer({ ref: 'RecurringCount' })

export type RecurringCount = Static<typeof RecurringCountSchema>

export const LastRecurrenceTimeSchema = Type.String({
  ref: 'LastRecurrenceTime',
  format: 'date-time',
})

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
  {
    ref: 'Problem',
    description: 'Describes a problem that is detected by correlating observations.',
  },
)

export type Problem = Static<typeof ProblemSchema>

export const DescribeProblemResponseSchema = Type.Object(
  {
    Problem: Type.Optional(
      Type.Intersect([ProblemSchema, Type.Any({ description: 'Information about the problem. ' })]),
    ),
  },
  { ref: 'DescribeProblemResponse' },
)

export type DescribeProblemResponse = Static<typeof DescribeProblemResponseSchema>

export const DescribeProblemRequestSchema = Type.Object(
  {
    ProblemId: Type.Intersect([
      ProblemIdSchema,
      Type.Any({ description: 'The ID of the problem.' }),
    ]),
  },
  { ref: 'DescribeProblemRequest' },
)

export type DescribeProblemRequest = Static<typeof DescribeProblemRequestSchema>

export const ObservationListSchema = Type.Array(ObservationSchema, { ref: 'ObservationList' })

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
  { ref: 'RelatedObservations', description: 'Describes observations related to the problem.' },
)

export type RelatedObservations = Static<typeof RelatedObservationsSchema>

export const DescribeProblemObservationsResponseSchema = Type.Object(
  {
    RelatedObservations: Type.Optional(
      Type.Intersect([
        RelatedObservationsSchema,
        Type.Any({ description: 'Observations related to the problem.' }),
      ]),
    ),
  },
  { ref: 'DescribeProblemObservationsResponse' },
)

export type DescribeProblemObservationsResponse = Static<
  typeof DescribeProblemObservationsResponseSchema
>

export const DescribeProblemObservationsRequestSchema = Type.Object(
  {
    ProblemId: Type.Intersect([
      ProblemIdSchema,
      Type.Any({ description: 'The ID of the problem.' }),
    ]),
  },
  { ref: 'DescribeProblemObservationsRequest' },
)

export type DescribeProblemObservationsRequest = Static<
  typeof DescribeProblemObservationsRequestSchema
>

export const ApplicationInfoListSchema = Type.Array(ApplicationInfoSchema, {
  ref: 'ApplicationInfoList',
})

export type ApplicationInfoList = Static<typeof ApplicationInfoListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '.+',
  minLength: 1,
  maxLength: 1024,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListApplicationsResponseSchema = Type.Object(
  {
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
  },
  { ref: 'ListApplicationsResponse' },
)

export type ListApplicationsResponse = Static<typeof ListApplicationsResponseSchema>

export const MaxEntitiesSchema = Type.Integer({ ref: 'MaxEntities', minimum: 1, maximum: 40 })

export type MaxEntities = Static<typeof MaxEntitiesSchema>

export const ListApplicationsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListApplicationsRequest' },
)

export type ListApplicationsRequest = Static<typeof ListApplicationsRequestSchema>

export const ApplicationComponentListSchema = Type.Array(ApplicationComponentSchema, {
  ref: 'ApplicationComponentList',
})

export type ApplicationComponentList = Static<typeof ApplicationComponentListSchema>

export const ListComponentsResponseSchema = Type.Object(
  {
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
  },
  { ref: 'ListComponentsResponse' },
)

export type ListComponentsResponse = Static<typeof ListComponentsResponseSchema>

export const ListComponentsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListComponentsRequest' },
)

export type ListComponentsRequest = Static<typeof ListComponentsRequestSchema>

export const ConfigurationEventMonitoredResourceARNSchema = Type.String({
  ref: 'ConfigurationEventMonitoredResourceARN',
})

export type ConfigurationEventMonitoredResourceARN = Static<
  typeof ConfigurationEventMonitoredResourceARNSchema
>

export const ConfigurationEventStatusSchema = Type.Union(
  [Type.Literal('INFO'), Type.Literal('WARN'), Type.Literal('ERROR')],
  { ref: 'ConfigurationEventStatus' },
)

export type ConfigurationEventStatus = Static<typeof ConfigurationEventStatusSchema>

export const ConfigurationEventResourceTypeSchema = Type.Union(
  [
    Type.Literal('CLOUDWATCH_ALARM'),
    Type.Literal('CLOUDWATCH_LOG'),
    Type.Literal('CLOUDFORMATION'),
    Type.Literal('SSM_ASSOCIATION'),
  ],
  { ref: 'ConfigurationEventResourceType' },
)

export type ConfigurationEventResourceType = Static<typeof ConfigurationEventResourceTypeSchema>

export const ConfigurationEventTimeSchema = Type.String({
  ref: 'ConfigurationEventTime',
  format: 'date-time',
})

export type ConfigurationEventTime = Static<typeof ConfigurationEventTimeSchema>

export const ConfigurationEventDetailSchema = Type.String({ ref: 'ConfigurationEventDetail' })

export type ConfigurationEventDetail = Static<typeof ConfigurationEventDetailSchema>

export const ConfigurationEventResourceNameSchema = Type.String({
  ref: 'ConfigurationEventResourceName',
})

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
  { ref: 'ConfigurationEvent', description: ' The event information. ' },
)

export type ConfigurationEvent = Static<typeof ConfigurationEventSchema>

export const ConfigurationEventListSchema = Type.Array(ConfigurationEventSchema, {
  ref: 'ConfigurationEventList',
})

export type ConfigurationEventList = Static<typeof ConfigurationEventListSchema>

export const ListConfigurationHistoryResponseSchema = Type.Object(
  {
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
  },
  { ref: 'ListConfigurationHistoryResponse' },
)

export type ListConfigurationHistoryResponse = Static<typeof ListConfigurationHistoryResponseSchema>

export const ListConfigurationHistoryRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListConfigurationHistoryRequest' },
)

export type ListConfigurationHistoryRequest = Static<typeof ListConfigurationHistoryRequestSchema>

export const LogPatternSetListSchema = Type.Array(LogPatternSetNameSchema, {
  ref: 'LogPatternSetList',
})

export type LogPatternSetList = Static<typeof LogPatternSetListSchema>

export const ListLogPatternSetsResponseSchema = Type.Object(
  {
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
  },
  { ref: 'ListLogPatternSetsResponse' },
)

export type ListLogPatternSetsResponse = Static<typeof ListLogPatternSetsResponseSchema>

export const ListLogPatternSetsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListLogPatternSetsRequest' },
)

export type ListLogPatternSetsRequest = Static<typeof ListLogPatternSetsRequestSchema>

export const LogPatternListSchema = Type.Array(LogPatternSchema, { ref: 'LogPatternList' })

export type LogPatternList = Static<typeof LogPatternListSchema>

export const ListLogPatternsResponseSchema = Type.Object(
  {
    ResourceGroupName: Type.Optional(
      Type.Intersect([
        ResourceGroupNameSchema,
        Type.Any({ description: 'The name of the resource group.' }),
      ]),
    ),
    LogPatterns: Type.Optional(
      Type.Intersect([
        LogPatternListSchema,
        Type.Any({ description: 'The list of log patterns.' }),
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
  },
  { ref: 'ListLogPatternsResponse' },
)

export type ListLogPatternsResponse = Static<typeof ListLogPatternsResponseSchema>

export const ListLogPatternsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListLogPatternsRequest' },
)

export type ListLogPatternsRequest = Static<typeof ListLogPatternsRequestSchema>

export const ProblemListSchema = Type.Array(ProblemSchema, { ref: 'ProblemList' })

export type ProblemList = Static<typeof ProblemListSchema>

export const ListProblemsResponseSchema = Type.Object(
  {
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
  },
  { ref: 'ListProblemsResponse' },
)

export type ListProblemsResponse = Static<typeof ListProblemsResponseSchema>

export const ListProblemsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListProblemsRequest' },
)

export type ListProblemsRequest = Static<typeof ListProblemsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array that lists all the tags that are associated with the application. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>).',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  pattern: '^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the application that you want to retrieve tag information for.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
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
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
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
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApplicationResponseSchema = Type.Object(
  {
    ApplicationInfo: Type.Optional(
      Type.Intersect([
        ApplicationInfoSchema,
        Type.Any({ description: 'Information about the application. ' }),
      ]),
    ),
  },
  { ref: 'UpdateApplicationResponse' },
)

export type UpdateApplicationResponse = Static<typeof UpdateApplicationResponseSchema>

export const RemoveSNSTopicSchema = Type.Boolean({ ref: 'RemoveSNSTopic' })

export type RemoveSNSTopic = Static<typeof RemoveSNSTopicSchema>

export const UpdateApplicationRequestSchema = Type.Object(
  {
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
          description:
            ' Disassociates the SNS topic from the opsItem created for detected problems.',
        }),
      ]),
    ),
    AutoConfigEnabled: Type.Optional(
      Type.Intersect([
        AutoConfigEnabledSchema,
        Type.Any({ description: ' Turns auto-configuration on or off. ' }),
      ]),
    ),
  },
  { ref: 'UpdateApplicationRequest' },
)

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

export const UpdateComponentResponseSchema = Type.Object({}, { ref: 'UpdateComponentResponse' })

export type UpdateComponentResponse = Static<typeof UpdateComponentResponseSchema>

export const UpdateComponentRequestSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateComponentRequest' },
)

export type UpdateComponentRequest = Static<typeof UpdateComponentRequestSchema>

export const UpdateComponentConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateComponentConfigurationResponse' },
)

export type UpdateComponentConfigurationResponse = Static<
  typeof UpdateComponentConfigurationResponseSchema
>

export const UpdateComponentConfigurationRequestSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateComponentConfigurationRequest' },
)

export type UpdateComponentConfigurationRequest = Static<
  typeof UpdateComponentConfigurationRequestSchema
>

export const UpdateLogPatternResponseSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateLogPatternResponse' },
)

export type UpdateLogPatternResponse = Static<typeof UpdateLogPatternResponseSchema>

export const UpdateLogPatternRequestSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateLogPatternRequest' },
)

export type UpdateLogPatternRequest = Static<typeof UpdateLogPatternRequestSchema>

export const FeedbackKeySchema = Type.Literal('INSIGHTS_FEEDBACK', { ref: 'FeedbackKey' })

export type FeedbackKey = Static<typeof FeedbackKeySchema>

export const MetaDataKeySchema = Type.String({ ref: 'MetaDataKey' })

export type MetaDataKey = Static<typeof MetaDataKeySchema>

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
