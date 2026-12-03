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

export const GroupArnSchema = Type.String({
  ref: 'GroupArn',
  pattern:
    'arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group/[a-zA-Z0-9_\\.-]{1,300}',
  minLength: 12,
  maxLength: 1600,
})

export type GroupArn = Static<typeof GroupArnSchema>

export const GroupNameSchema = Type.String({
  ref: 'GroupName',
  pattern: '[a-zA-Z0-9_\\.-]+',
  minLength: 1,
  maxLength: 300,
})

export type GroupName = Static<typeof GroupNameSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '[\\sa-zA-Z0-9_\\.-]*',
  maxLength: 1024,
})

export type Description = Static<typeof DescriptionSchema>

export const GroupSchema = Type.Object(
  {
    GroupArn: Type.Intersect([
      GroupArnSchema,
      Type.Any({ description: 'The ARN of the resource group.' }),
    ]),
    Name: Type.Intersect([
      GroupNameSchema,
      Type.Any({ description: 'The name of the resource group.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the resource group.' }),
      ]),
    ),
  },
  {
    ref: 'Group',
    description:
      '<p>A resource group that contains Amazon Web Services resources. You can assign resources to the group by associating either of the following elements with the group:</p> <ul> <li> <p> <a>ResourceQuery</a> - Use a resource query to specify a set of tag keys and values. All resources in the same Amazon Web Services Region and Amazon Web Services account that have those keys with the same values are included in the group. You can add a resource query when you create the group, or later by using the <a>PutGroupConfiguration</a> operation.</p> </li> <li> <p> <a>GroupConfiguration</a> - Use a service configuration to associate the group with an Amazon Web Services service. The configuration specifies which resource types can be included in the group.</p> </li> </ul>',
  },
)

export type Group = Static<typeof GroupSchema>

export const QueryTypeSchema = Type.Union(
  [Type.Literal('TAG_FILTERS_1_0'), Type.Literal('CLOUDFORMATION_STACK_1_0')],
  { ref: 'QueryType' },
)

export type QueryType = Static<typeof QueryTypeSchema>

export const QuerySchema = Type.String({ ref: 'Query', pattern: '[\\s\\S]*', maxLength: 4096 })

export type Query = Static<typeof QuerySchema>

export const ResourceQuerySchema = Type.Object(
  {
    Type: Type.Intersect([
      QueryTypeSchema,
      Type.Any({
        description:
          '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
      }),
    ]),
    Query: Type.Intersect([
      QuerySchema,
      Type.Any({
        description:
          '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'ResourceQuery',
    description:
      '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
  },
)

export type ResourceQuery = Static<typeof ResourceQuerySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const GroupConfigurationTypeSchema = Type.String({
  ref: 'GroupConfigurationType',
  pattern: 'AWS::[a-zA-Z0-9]+::[a-zA-Z0-9]+',
  maxLength: 40,
})

export type GroupConfigurationType = Static<typeof GroupConfigurationTypeSchema>

export const GroupConfigurationParameterNameSchema = Type.String({
  ref: 'GroupConfigurationParameterName',
  pattern: '[a-z-]+',
  minLength: 1,
  maxLength: 80,
})

export type GroupConfigurationParameterName = Static<typeof GroupConfigurationParameterNameSchema>

export const GroupConfigurationParameterValueSchema = Type.String({
  ref: 'GroupConfigurationParameterValue',
  pattern: '[a-zA-Z0-9:\\/\\._-]+',
  minLength: 1,
  maxLength: 256,
})

export type GroupConfigurationParameterValue = Static<typeof GroupConfigurationParameterValueSchema>

export const GroupConfigurationParameterValueListSchema = Type.Array(
  GroupConfigurationParameterValueSchema,
  { ref: 'GroupConfigurationParameterValueList' },
)

export type GroupConfigurationParameterValueList = Static<
  typeof GroupConfigurationParameterValueListSchema
>

export const GroupConfigurationParameterSchema = Type.Object(
  {
    Name: Type.Intersect([
      GroupConfigurationParameterNameSchema,
      Type.Any({
        description:
          'The name of the group configuration parameter. For the list of parameters that you can use with each configuration item type, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
      }),
    ]),
    Values: Type.Optional(
      Type.Intersect([
        GroupConfigurationParameterValueListSchema,
        Type.Any({
          description:
            'The value or values to be used for the specified parameter. For the list of values you can use with each parameter, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GroupConfigurationParameter',
    description:
      'A parameter for a group configuration item. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  },
)

export type GroupConfigurationParameter = Static<typeof GroupConfigurationParameterSchema>

export const GroupParameterListSchema = Type.Array(GroupConfigurationParameterSchema, {
  ref: 'GroupParameterList',
})

export type GroupParameterList = Static<typeof GroupParameterListSchema>

export const GroupConfigurationItemSchema = Type.Object(
  {
    Type: Type.Intersect([
      GroupConfigurationTypeSchema,
      Type.Any({
        description:
          'Specifies the type of group configuration item. Each item must have a unique value for <code>type</code>. For the list of types that you can specify for a configuration item, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        GroupParameterListSchema,
        Type.Any({
          description:
            'A collection of parameters for this group configuration item. For the list of parameters that you can use with each configuration item type, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GroupConfigurationItem',
    description:
      'An item in a group configuration. A group service configuration can have one or more items. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  },
)

export type GroupConfigurationItem = Static<typeof GroupConfigurationItemSchema>

export const GroupConfigurationListSchema = Type.Array(GroupConfigurationItemSchema, {
  ref: 'GroupConfigurationList',
  maxItems: 2,
})

export type GroupConfigurationList = Static<typeof GroupConfigurationListSchema>

export const GroupConfigurationStatusSchema = Type.Union(
  [Type.Literal('UPDATING'), Type.Literal('UPDATE_COMPLETE'), Type.Literal('UPDATE_FAILED')],
  { ref: 'GroupConfigurationStatus' },
)

export type GroupConfigurationStatus = Static<typeof GroupConfigurationStatusSchema>

export const GroupConfigurationFailureReasonSchema = Type.String({
  ref: 'GroupConfigurationFailureReason',
})

export type GroupConfigurationFailureReason = Static<typeof GroupConfigurationFailureReasonSchema>

export const GroupConfigurationSchema = Type.Object(
  {
    Configuration: Type.Optional(
      Type.Intersect([
        GroupConfigurationListSchema,
        Type.Any({
          description: 'The configuration currently associated with the group and in effect.',
        }),
      ]),
    ),
    ProposedConfiguration: Type.Optional(
      Type.Intersect([
        GroupConfigurationListSchema,
        Type.Any({
          description:
            'If present, the new configuration that is in the process of being applied to the group.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        GroupConfigurationStatusSchema,
        Type.Any({
          description: 'The current status of an attempt to update the group configuration.',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        GroupConfigurationFailureReasonSchema,
        Type.Any({
          description:
            'If present, the reason why a request to update the group configuration failed.',
        }),
      ]),
    ),
  },
  {
    ref: 'GroupConfiguration',
    description:
      'A service configuration associated with a resource group. The configuration options are determined by the Amazon Web Services service that defines the <code>Type</code>, and specifies which resources can be included in the group. You can add a service configuration when you create the group by using <a>CreateGroup</a>, or later by using the <a>PutGroupConfiguration</a> operation. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  },
)

export type GroupConfiguration = Static<typeof GroupConfigurationSchema>

export const CreateGroupOutputSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupSchema,
        Type.Any({ description: 'The description of the resource group.' }),
      ]),
    ),
    ResourceQuery: Type.Optional(
      Type.Intersect([
        ResourceQuerySchema,
        Type.Any({
          description:
            'The resource query associated with the group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags associated with the group.' }),
      ]),
    ),
    GroupConfiguration: Type.Optional(
      Type.Intersect([
        GroupConfigurationSchema,
        Type.Any({
          description:
            'The service configuration associated with the resource group. For details about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateGroupOutput' },
)

export type CreateGroupOutput = Static<typeof CreateGroupOutputSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const MethodNotAllowedExceptionSchema = Type.Any({ ref: 'MethodNotAllowedException' })

export type MethodNotAllowedException = Static<typeof MethodNotAllowedExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const DeleteGroupOutputSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupSchema,
        Type.Any({ description: 'A full description of the deleted resource group.' }),
      ]),
    ),
  },
  { ref: 'DeleteGroupOutput' },
)

export type DeleteGroupOutput = Static<typeof DeleteGroupOutputSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const GroupLifecycleEventsDesiredStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'GroupLifecycleEventsDesiredStatus' },
)

export type GroupLifecycleEventsDesiredStatus = Static<
  typeof GroupLifecycleEventsDesiredStatusSchema
>

export const GroupLifecycleEventsStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('INACTIVE'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('ERROR'),
  ],
  { ref: 'GroupLifecycleEventsStatus' },
)

export type GroupLifecycleEventsStatus = Static<typeof GroupLifecycleEventsStatusSchema>

export const GroupLifecycleEventsStatusMessageSchema = Type.String({
  ref: 'GroupLifecycleEventsStatusMessage',
  minLength: 1,
  maxLength: 1024,
})

export type GroupLifecycleEventsStatusMessage = Static<
  typeof GroupLifecycleEventsStatusMessageSchema
>

export const AccountSettingsSchema = Type.Object(
  {
    GroupLifecycleEventsDesiredStatus: Type.Optional(
      Type.Intersect([
        GroupLifecycleEventsDesiredStatusSchema,
        Type.Any({
          description: 'The desired target status of the group lifecycle events feature. If',
        }),
      ]),
    ),
    GroupLifecycleEventsStatus: Type.Optional(
      Type.Intersect([
        GroupLifecycleEventsStatusSchema,
        Type.Any({ description: 'The current status of the group lifecycle events feature.' }),
      ]),
    ),
    GroupLifecycleEventsStatusMessage: Type.Optional(
      Type.Intersect([
        GroupLifecycleEventsStatusMessageSchema,
        Type.Any({
          description:
            'The text of any error message occurs during an attempt to turn group lifecycle events on or off.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountSettings',
    description: 'The Resource Groups settings for this Amazon Web Services account.',
  },
)

export type AccountSettings = Static<typeof AccountSettingsSchema>

export const GetAccountSettingsOutputSchema = Type.Object(
  {
    AccountSettings: Type.Optional(
      Type.Intersect([
        AccountSettingsSchema,
        Type.Any({
          description: 'The current settings for the optional features in Resource Groups.',
        }),
      ]),
    ),
  },
  { ref: 'GetAccountSettingsOutput' },
)

export type GetAccountSettingsOutput = Static<typeof GetAccountSettingsOutputSchema>

export const GetGroupOutputSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupSchema,
        Type.Any({
          description:
            'A structure that contains the metadata details for the specified resource group. Use <a>GetGroupQuery</a> and <a>GetGroupConfiguration</a> to get those additional details of the resource group.',
        }),
      ]),
    ),
  },
  { ref: 'GetGroupOutput' },
)

export type GetGroupOutput = Static<typeof GetGroupOutputSchema>

export const GetGroupConfigurationOutputSchema = Type.Object(
  {
    GroupConfiguration: Type.Optional(
      Type.Intersect([
        GroupConfigurationSchema,
        Type.Any({
          description:
            'A structure that describes the service configuration attached with the specified group. For details about the service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.',
        }),
      ]),
    ),
  },
  { ref: 'GetGroupConfigurationOutput' },
)

export type GetGroupConfigurationOutput = Static<typeof GetGroupConfigurationOutputSchema>

export const GroupQuerySchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameSchema,
      Type.Any({
        description:
          'The name of the resource group that is associated with the specified resource query.',
      }),
    ]),
    ResourceQuery: Type.Intersect([
      ResourceQuerySchema,
      Type.Any({
        description:
          'The resource query that determines which Amazon Web Services resources are members of the associated resource group.',
      }),
    ]),
  },
  {
    ref: 'GroupQuery',
    description:
      'A mapping of a query attached to a resource group that determines the Amazon Web Services resources that are members of the group.',
  },
)

export type GroupQuery = Static<typeof GroupQuerySchema>

export const GetGroupQueryOutputSchema = Type.Object(
  {
    GroupQuery: Type.Optional(
      Type.Intersect([
        GroupQuerySchema,
        Type.Any({
          description:
            'The resource query associated with the specified group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>.',
        }),
      ]),
    ),
  },
  { ref: 'GetGroupQueryOutput' },
)

export type GetGroupQueryOutput = Static<typeof GetGroupQueryOutputSchema>

export const GetTagsOutputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        GroupArnSchema,
        Type.Any({ description: 'The ARN of the tagged resource group.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags associated with the specified resource group.' }),
      ]),
    ),
  },
  { ref: 'GetTagsOutput' },
)

export type GetTagsOutput = Static<typeof GetTagsOutputSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: 'arn:aws(-[a-z]+)*:[a-z0-9\\-]*:([a-z]{2}(-[a-z]+)+-\\d{1})?:([0-9]{12})?:.+',
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ResourceArnListSchema = Type.Array(ResourceArnSchema, {
  ref: 'ResourceArnList',
  minItems: 1,
  maxItems: 10,
})

export type ResourceArnList = Static<typeof ResourceArnListSchema>

export const ErrorMessageSchema = Type.String({
  ref: 'ErrorMessage',
  minLength: 1,
  maxLength: 1024,
})

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode', minLength: 1, maxLength: 128 })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const FailedResourceSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The ARN of the resource that failed to be added or removed.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The error message text associated with the failure.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: 'The error code associated with the failure.' }),
      ]),
    ),
  },
  {
    ref: 'FailedResource',
    description: 'A resource that failed to be added to or removed from a group.',
  },
)

export type FailedResource = Static<typeof FailedResourceSchema>

export const FailedResourceListSchema = Type.Array(FailedResourceSchema, {
  ref: 'FailedResourceList',
})

export type FailedResourceList = Static<typeof FailedResourceListSchema>

export const PendingResourceSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description: "The Amazon resource name (ARN) of the resource that's in a pending state.",
        }),
      ]),
    ),
  },
  {
    ref: 'PendingResource',
    description:
      "A structure that identifies a resource that is currently pending addition to the group as a member. Adding a resource to a resource group happens asynchronously as a background task and this one isn't completed yet.",
  },
)

export type PendingResource = Static<typeof PendingResourceSchema>

export const PendingResourceListSchema = Type.Array(PendingResourceSchema, {
  ref: 'PendingResourceList',
})

export type PendingResourceList = Static<typeof PendingResourceListSchema>

export const GroupResourcesOutputSchema = Type.Object(
  {
    Succeeded: Type.Optional(
      Type.Intersect([
        ResourceArnListSchema,
        Type.Any({
          description:
            'A list of ARNs of the resources that this operation successfully added to the group.',
        }),
      ]),
    ),
    Failed: Type.Optional(
      Type.Intersect([
        FailedResourceListSchema,
        Type.Any({
          description:
            'A list of ARNs of any resources that this operation failed to add to the group.',
        }),
      ]),
    ),
    Pending: Type.Optional(
      Type.Intersect([
        PendingResourceListSchema,
        Type.Any({
          description:
            'A list of ARNs of any resources that this operation is still in the process adding to the group. These pending additions continue asynchronously. You can check the status of pending additions by using the <code> <a>ListGroupResources</a> </code> operation, and checking the <code>Resources</code> array in the response and the <code>Status</code> field of each object in that array. ',
        }),
      ]),
    ),
  },
  { ref: 'GroupResourcesOutput' },
)

export type GroupResourcesOutput = Static<typeof GroupResourcesOutputSchema>

export const ResourceTypeSchema = Type.String({
  ref: 'ResourceType',
  pattern: 'AWS::[a-zA-Z0-9]+::\\w+',
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceIdentifierSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([ResourceArnSchema, Type.Any({ description: 'The ARN of a resource.' })]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description: 'The resource type of a resource, such as <code>AWS::EC2::Instance</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceIdentifier',
    description: 'A structure that contains the ARN of a resource and its resource type.',
  },
)

export type ResourceIdentifier = Static<typeof ResourceIdentifierSchema>

export const ResourceStatusValueSchema = Type.Literal('PENDING', { ref: 'ResourceStatusValue' })

export type ResourceStatusValue = Static<typeof ResourceStatusValueSchema>

export const ResourceStatusSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([ResourceStatusValueSchema, Type.Any({ description: 'The current status.' })]),
    ),
  },
  {
    ref: 'ResourceStatus',
    description:
      "A structure that identifies the current group membership status for a resource. Adding a resource to a resource group is performed asynchronously as a background task. A <code>PENDING</code> status indicates, for this resource, that the process isn't completed yet.",
  },
)

export type ResourceStatus = Static<typeof ResourceStatusSchema>

export const ListGroupResourcesItemSchema = Type.Object(
  {
    Identifier: Type.Optional(ResourceIdentifierSchema),
    Status: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({
          description:
            "<p>A structure that contains the status of this resource's membership in the group.</p> <note> <p>This field is present in the response only if the group is of type <code>AWS::EC2::HostManagement</code>.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ListGroupResourcesItem',
    description:
      'A structure returned by the <a>ListGroupResources</a> operation that contains identity and group membership status information for one of the resources in the group.',
  },
)

export type ListGroupResourcesItem = Static<typeof ListGroupResourcesItemSchema>

export const ListGroupResourcesItemListSchema = Type.Array(ListGroupResourcesItemSchema, {
  ref: 'ListGroupResourcesItemList',
})

export type ListGroupResourcesItemList = Static<typeof ListGroupResourcesItemListSchema>

export const ResourceIdentifierListSchema = Type.Array(ResourceIdentifierSchema, {
  ref: 'ResourceIdentifierList',
})

export type ResourceIdentifierList = Static<typeof ResourceIdentifierListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '^[a-zA-Z0-9+/]*={0,2}$',
  minLength: 0,
  maxLength: 8192,
})

export type NextToken = Static<typeof NextTokenSchema>

export const QueryErrorCodeSchema = Type.Union(
  [
    Type.Literal('CLOUDFORMATION_STACK_INACTIVE'),
    Type.Literal('CLOUDFORMATION_STACK_NOT_EXISTING'),
    Type.Literal('CLOUDFORMATION_STACK_UNASSUMABLE_ROLE'),
  ],
  { ref: 'QueryErrorCode' },
)

export type QueryErrorCode = Static<typeof QueryErrorCodeSchema>

export const QueryErrorMessageSchema = Type.String({ ref: 'QueryErrorMessage' })

export type QueryErrorMessage = Static<typeof QueryErrorMessageSchema>

export const QueryErrorSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        QueryErrorCodeSchema,
        Type.Any({ description: 'Specifies the error code that was raised.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        QueryErrorMessageSchema,
        Type.Any({
          description:
            'A message that explains the <code>ErrorCode</code> value. Messages might state that the specified CloudFront stack does not exist (or no longer exists). For <code>CLOUDFORMATION_STACK_INACTIVE</code>, the message typically states that the CloudFront stack has a status that is not (or no longer) active, such as <code>CREATE_FAILED</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryError',
    description:
      'A two-part error structure that can occur in <code>ListGroupResources</code> or <code>SearchResources</code> operations on CloudFront stack-based queries. The error occurs if the CloudFront stack on which the query is based either does not exist, or has a status that renders the stack inactive. A <code>QueryError</code> occurrence does not necessarily mean that Resource Groups could not complete the operation, but the resulting group might have no member resources.',
  },
)

export type QueryError = Static<typeof QueryErrorSchema>

export const QueryErrorListSchema = Type.Array(QueryErrorSchema, { ref: 'QueryErrorList' })

export type QueryErrorList = Static<typeof QueryErrorListSchema>

export const ListGroupResourcesOutputSchema = Type.Object(
  {
    Resources: Type.Optional(
      Type.Intersect([
        ListGroupResourcesItemListSchema,
        Type.Any({
          description:
            "An array of resources from which you can determine each resource's identity, type, and group membership status.",
        }),
      ]),
    ),
    ResourceIdentifiers: Type.Optional(
      Type.Intersect([
        ResourceIdentifierListSchema,
        Type.Any({
          description:
            "<important> <p> <b> <i>Deprecated - don't use this parameter. Use the <code>Resources</code> response field instead.</i> </b> </p> </important>This field is deprecated, use Resources instead.",
          deprecated: true,
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
    QueryErrors: Type.Optional(
      Type.Intersect([
        QueryErrorListSchema,
        Type.Any({
          description:
            'A list of <code>QueryError</code> objects. Each error is an object that contains <code>ErrorCode</code> and <code>Message</code> structures. Possible values for <code>ErrorCode</code> are <code>CLOUDFORMATION_STACK_INACTIVE</code> and <code>CLOUDFORMATION_STACK_NOT_EXISTING</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupResourcesOutput' },
)

export type ListGroupResourcesOutput = Static<typeof ListGroupResourcesOutputSchema>

export const ResourceFilterNameSchema = Type.Literal('resource-type', { ref: 'ResourceFilterName' })

export type ResourceFilterName = Static<typeof ResourceFilterNameSchema>

export const ResourceFilterValueSchema = Type.String({
  ref: 'ResourceFilterValue',
  pattern: 'AWS::[a-zA-Z0-9]+::[a-zA-Z0-9]+',
  minLength: 1,
  maxLength: 128,
})

export type ResourceFilterValue = Static<typeof ResourceFilterValueSchema>

export const ResourceFilterValuesSchema = Type.Array(ResourceFilterValueSchema, {
  ref: 'ResourceFilterValues',
  minItems: 1,
  maxItems: 5,
})

export type ResourceFilterValues = Static<typeof ResourceFilterValuesSchema>

export const ResourceFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResourceFilterNameSchema,
      Type.Any({ description: 'The name of the filter. Filter names are case-sensitive.' }),
    ]),
    Values: Type.Intersect([
      ResourceFilterValuesSchema,
      Type.Any({
        description:
          'One or more filter values. Allowed filter values vary by resource filter name, and are case-sensitive.',
      }),
    ]),
  },
  {
    ref: 'ResourceFilter',
    description:
      'A filter name and value pair that is used to obtain more specific results from a list of resources.',
  },
)

export type ResourceFilter = Static<typeof ResourceFilterSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const GroupIdentifierSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({ description: 'The name of the resource group.' }),
      ]),
    ),
    GroupArn: Type.Optional(
      Type.Intersect([GroupArnSchema, Type.Any({ description: 'The ARN of the resource group.' })]),
    ),
  },
  { ref: 'GroupIdentifier', description: 'The unique identifiers for a resource group.' },
)

export type GroupIdentifier = Static<typeof GroupIdentifierSchema>

export const GroupIdentifierListSchema = Type.Array(GroupIdentifierSchema, {
  ref: 'GroupIdentifierList',
})

export type GroupIdentifierList = Static<typeof GroupIdentifierListSchema>

export const GroupListSchema = Type.Array(GroupSchema, { ref: 'GroupList' })

export type GroupList = Static<typeof GroupListSchema>

export const ListGroupsOutputSchema = Type.Object(
  {
    GroupIdentifiers: Type.Optional(
      Type.Intersect([
        GroupIdentifierListSchema,
        Type.Any({
          description:
            'A list of <a>GroupIdentifier</a> objects. Each identifier is an object that contains both the <code>Name</code> and the <code>GroupArn</code>.',
        }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        GroupListSchema,
        Type.Any({
          description:
            "<important> <p> <i> <b>Deprecated - don't use this field. Use the <code>GroupIdentifiers</code> response field instead.</b> </i> </p> </important>This field is deprecated, use GroupIdentifiers instead.",
          deprecated: true,
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupsOutput' },
)

export type ListGroupsOutput = Static<typeof ListGroupsOutputSchema>

export const GroupFilterNameSchema = Type.Union(
  [Type.Literal('resource-type'), Type.Literal('configuration-type')],
  { ref: 'GroupFilterName' },
)

export type GroupFilterName = Static<typeof GroupFilterNameSchema>

export const GroupFilterValueSchema = Type.String({
  ref: 'GroupFilterValue',
  pattern: 'AWS::(AllSupported|[a-zA-Z0-9]+::[a-zA-Z0-9]+)',
  minLength: 1,
  maxLength: 128,
})

export type GroupFilterValue = Static<typeof GroupFilterValueSchema>

export const GroupFilterValuesSchema = Type.Array(GroupFilterValueSchema, {
  ref: 'GroupFilterValues',
  minItems: 1,
  maxItems: 5,
})

export type GroupFilterValues = Static<typeof GroupFilterValuesSchema>

export const GroupFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      GroupFilterNameSchema,
      Type.Any({ description: 'The name of the filter. Filter names are case-sensitive.' }),
    ]),
    Values: Type.Intersect([
      GroupFilterValuesSchema,
      Type.Any({
        description:
          'One or more filter values. Allowed filter values vary by group filter name, and are case-sensitive.',
      }),
    ]),
  },
  {
    ref: 'GroupFilter',
    description:
      'A filter collection that you can use to restrict the results from a <code>List</code> operation to only those you want to include.',
  },
)

export type GroupFilter = Static<typeof GroupFilterSchema>

export const PutGroupConfigurationOutputSchema = Type.Object(
  {},
  { ref: 'PutGroupConfigurationOutput' },
)

export type PutGroupConfigurationOutput = Static<typeof PutGroupConfigurationOutputSchema>

export const SearchResourcesOutputSchema = Type.Object(
  {
    ResourceIdentifiers: Type.Optional(
      Type.Intersect([
        ResourceIdentifierListSchema,
        Type.Any({
          description:
            'The ARNs and resource types of resources that are members of the group that you specified.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
    QueryErrors: Type.Optional(
      Type.Intersect([
        QueryErrorListSchema,
        Type.Any({
          description:
            '<p>A list of <code>QueryError</code> objects. Each error is an object that contains <code>ErrorCode</code> and <code>Message</code> structures.</p> <p>Possible values for <code>ErrorCode</code>:</p> <ul> <li> <p> <code>CLOUDFORMATION_STACK_INACTIVE</code> </p> </li> <li> <p> <code>CLOUDFORMATION_STACK_NOT_EXISTING</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'SearchResourcesOutput' },
)

export type SearchResourcesOutput = Static<typeof SearchResourcesOutputSchema>

export const TagOutputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        GroupArnSchema,
        Type.Any({ description: 'The ARN of the tagged resource.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags that have been added to the specified resource group.' }),
      ]),
    ),
  },
  { ref: 'TagOutput' },
)

export type TagOutput = Static<typeof TagOutputSchema>

export const UngroupResourcesOutputSchema = Type.Object(
  {
    Succeeded: Type.Optional(
      Type.Intersect([
        ResourceArnListSchema,
        Type.Any({
          description:
            'A list of resources that were successfully removed from the group by this operation.',
        }),
      ]),
    ),
    Failed: Type.Optional(
      Type.Intersect([
        FailedResourceListSchema,
        Type.Any({
          description:
            'A list of any resources that failed to be removed from the group by this operation.',
        }),
      ]),
    ),
    Pending: Type.Optional(
      Type.Intersect([
        PendingResourceListSchema,
        Type.Any({
          description:
            'A list of any resources that are still in the process of being removed from the group by this operation. These pending removals continue asynchronously. You can check the status of pending removals by using the <code> <a>ListGroupResources</a> </code> operation. After the resource is successfully removed, it no longer appears in the response.',
        }),
      ]),
    ),
  },
  { ref: 'UngroupResourcesOutput' },
)

export type UngroupResourcesOutput = Static<typeof UngroupResourcesOutputSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagOutputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        GroupArnSchema,
        Type.Any({
          description: 'The ARN of the resource group from which tags have been removed.',
        }),
      ]),
    ),
    Keys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({ description: 'The keys of the tags that were removed.' }),
      ]),
    ),
  },
  { ref: 'UntagOutput' },
)

export type UntagOutput = Static<typeof UntagOutputSchema>

export const UpdateAccountSettingsOutputSchema = Type.Object(
  {
    AccountSettings: Type.Optional(
      Type.Intersect([
        AccountSettingsSchema,
        Type.Any({
          description:
            'A structure that displays the status of the optional features in the account.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAccountSettingsOutput' },
)

export type UpdateAccountSettingsOutput = Static<typeof UpdateAccountSettingsOutputSchema>

export const UpdateGroupOutputSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupSchema,
        Type.Any({ description: 'The update description of the resource group.' }),
      ]),
    ),
  },
  { ref: 'UpdateGroupOutput' },
)

export type UpdateGroupOutput = Static<typeof UpdateGroupOutputSchema>

export const UpdateGroupQueryOutputSchema = Type.Object(
  {
    GroupQuery: Type.Optional(
      Type.Intersect([
        GroupQuerySchema,
        Type.Any({
          description:
            'The updated resource query associated with the resource group after the update.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGroupQueryOutput' },
)

export type UpdateGroupQueryOutput = Static<typeof UpdateGroupQueryOutputSchema>

export const CreateGroupInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      GroupNameSchema,
      Type.Any({
        description:
          "The name of the group, which is the identifier of the group in other operations. You can't change the name of a resource group after you create it. A resource group name can consist of letters, numbers, hyphens, periods, and underscores. The name cannot start with <code>AWS</code> or <code>aws</code>; these are reserved. A resource group name must be unique within each Amazon Web Services Region in your Amazon Web Services account.",
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The description of the resource group. Descriptions can consist of letters, numbers, hyphens, underscores, periods, and spaces.',
        }),
      ]),
    ),
    ResourceQuery: Type.Optional(
      Type.Intersect([
        ResourceQuerySchema,
        Type.Any({
          description:
            '<p>The resource query that determines which Amazon Web Services resources are members of this group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>. </p> <note> <p>A resource group can contain either a <code>ResourceQuery</code> or a <code>Configuration</code>, but not both.</p> </note>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags to add to the group. A tag is key-value pair string.' }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        GroupConfigurationListSchema,
        Type.Any({
          description:
            '<p>A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements. For details about the syntax of service configurations, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateGroupInput' },
)

export type CreateGroupInput = Static<typeof CreateGroupInputSchema>

export const GroupStringSchema = Type.String({
  ref: 'GroupString',
  pattern:
    '(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group/)?[a-zA-Z0-9_\\.-]{1,300}',
  minLength: 1,
  maxLength: 1600,
})

export type GroupString = Static<typeof GroupStringSchema>

export const DeleteGroupInputSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description:
            "Deprecated - don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
          deprecated: true,
        }),
      ]),
    ),
    Group: Type.Optional(
      Type.Intersect([
        GroupStringSchema,
        Type.Any({ description: 'The name or the ARN of the resource group to delete.' }),
      ]),
    ),
  },
  { ref: 'DeleteGroupInput' },
)

export type DeleteGroupInput = Static<typeof DeleteGroupInputSchema>

export const GetGroupConfigurationInputSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupStringSchema,
        Type.Any({
          description:
            'The name or the ARN of the resource group for which you want to retrive the service configuration.',
        }),
      ]),
    ),
  },
  { ref: 'GetGroupConfigurationInput' },
)

export type GetGroupConfigurationInput = Static<typeof GetGroupConfigurationInputSchema>

export const GetGroupInputSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description:
            "Deprecated - don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
          deprecated: true,
        }),
      ]),
    ),
    Group: Type.Optional(
      Type.Intersect([
        GroupStringSchema,
        Type.Any({ description: 'The name or the ARN of the resource group to retrieve.' }),
      ]),
    ),
  },
  { ref: 'GetGroupInput' },
)

export type GetGroupInput = Static<typeof GetGroupInputSchema>

export const GetGroupQueryInputSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description:
            "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
          deprecated: true,
        }),
      ]),
    ),
    Group: Type.Optional(
      Type.Intersect([
        GroupStringSchema,
        Type.Any({ description: 'The name or the ARN of the resource group to query.' }),
      ]),
    ),
  },
  { ref: 'GetGroupQueryInput' },
)

export type GetGroupQueryInput = Static<typeof GetGroupQueryInputSchema>

export const GetTagsInputSchema = Type.Object({}, { ref: 'GetTagsInput' })

export type GetTagsInput = Static<typeof GetTagsInputSchema>

export const GroupFilterListSchema = Type.Array(GroupFilterSchema, { ref: 'GroupFilterList' })

export type GroupFilterList = Static<typeof GroupFilterListSchema>

export const GroupResourcesInputSchema = Type.Object(
  {
    Group: Type.Intersect([
      GroupStringSchema,
      Type.Any({ description: 'The name or the ARN of the resource group to add resources to.' }),
    ]),
    ResourceArns: Type.Intersect([
      ResourceArnListSchema,
      Type.Any({ description: 'The list of ARNs of the resources to be added to the group. ' }),
    ]),
  },
  { ref: 'GroupResourcesInput' },
)

export type GroupResourcesInput = Static<typeof GroupResourcesInputSchema>

export const ResourceFilterListSchema = Type.Array(ResourceFilterSchema, {
  ref: 'ResourceFilterList',
})

export type ResourceFilterList = Static<typeof ResourceFilterListSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 50 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListGroupResourcesInputSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description:
            "<important> <p> <i> <b>Deprecated - don't use this parameter. Use the <code>Group</code> request field instead.</b> </i> </p> </important>This field is deprecated, use Group instead.",
          deprecated: true,
        }),
      ]),
    ),
    Group: Type.Optional(
      Type.Intersect([
        GroupStringSchema,
        Type.Any({ description: 'The name or the ARN of the resource group' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        ResourceFilterListSchema,
        Type.Any({
          description:
            "<p>Filters, formatted as <a>ResourceFilter</a> objects, that you want to apply to a <code>ListGroupResources</code> operation. Filters the results to include only those of the specified resource types.</p> <ul> <li> <p> <code>resource-type</code> - Filter resources by their type. Specify up to five resource types in the format <code>AWS::ServiceCode::ResourceType</code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>. </p> </li> </ul> <p>When you specify a <code>resource-type</code> filter for <code>ListGroupResources</code>, Resource Groups validates your filter resource types against the types that are defined in the query associated with the group. For example, if a group contains only S3 buckets because its query specifies only that resource type, but your <code>resource-type</code> filter includes EC2 instances, AWS Resource Groups does not filter for EC2 instances. In this case, a <code>ListGroupResources</code> request returns a <code>BadRequestException</code> error with a message similar to the following:</p> <p> <code>The resource types specified as filters in the request are not valid.</code> </p> <p>The error includes a list of resource types that failed the validation because they are not part of the query associated with the group. This validation doesn't occur when the group query specifies <code>AWS::AllSupported</code>, because a group based on such a query can contain any of the allowed resource types for the query type (tag-based or Amazon CloudFront stack-based queries).</p>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
  },
  { ref: 'ListGroupResourcesInput' },
)

export type ListGroupResourcesInput = Static<typeof ListGroupResourcesInputSchema>

export const ListGroupsInputSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        GroupFilterListSchema,
        Type.Any({
          description:
            '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupsInput' },
)

export type ListGroupsInput = Static<typeof ListGroupsInputSchema>

export const PutGroupConfigurationInputSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupStringSchema,
        Type.Any({
          description:
            'The name or ARN of the resource group with the configuration that you want to update.',
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        GroupConfigurationListSchema,
        Type.Any({
          description:
            '<p>The new configuration to associate with the specified group. A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements.</p> <p>For information about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'PutGroupConfigurationInput' },
)

export type PutGroupConfigurationInput = Static<typeof PutGroupConfigurationInputSchema>

export const SearchResourcesInputSchema = Type.Object(
  {
    ResourceQuery: Type.Intersect([
      ResourceQuerySchema,
      Type.Any({
        description:
          'The search query, using the same formats that are supported for resource group definition. For more information, see <a>CreateGroup</a>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
  },
  { ref: 'SearchResourcesInput' },
)

export type SearchResourcesInput = Static<typeof SearchResourcesInputSchema>

export const TagInputSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'The tags to add to the specified resource group. A tag is a string-to-string map of key-value pairs.',
      }),
    ]),
  },
  { ref: 'TagInput' },
)

export type TagInput = Static<typeof TagInputSchema>

export const UngroupResourcesInputSchema = Type.Object(
  {
    Group: Type.Intersect([
      GroupStringSchema,
      Type.Any({
        description:
          'The name or the ARN of the resource group from which to remove the resources.',
      }),
    ]),
    ResourceArns: Type.Intersect([
      ResourceArnListSchema,
      Type.Any({ description: 'The ARNs of the resources to be removed from the group.' }),
    ]),
  },
  { ref: 'UngroupResourcesInput' },
)

export type UngroupResourcesInput = Static<typeof UngroupResourcesInputSchema>

export const UntagInputSchema = Type.Object(
  {
    Keys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The keys of the tags to be removed.' }),
    ]),
  },
  { ref: 'UntagInput' },
)

export type UntagInput = Static<typeof UntagInputSchema>

export const UpdateAccountSettingsInputSchema = Type.Object(
  {
    GroupLifecycleEventsDesiredStatus: Type.Optional(
      Type.Intersect([
        GroupLifecycleEventsDesiredStatusSchema,
        Type.Any({
          description:
            'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAccountSettingsInput' },
)

export type UpdateAccountSettingsInput = Static<typeof UpdateAccountSettingsInputSchema>

export const UpdateGroupInputSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description:
            "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
          deprecated: true,
        }),
      ]),
    ),
    Group: Type.Optional(
      Type.Intersect([
        GroupStringSchema,
        Type.Any({ description: 'The name or the ARN of the resource group to modify.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGroupInput' },
)

export type UpdateGroupInput = Static<typeof UpdateGroupInputSchema>

export const UpdateGroupQueryInputSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description:
            "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
          deprecated: true,
        }),
      ]),
    ),
    Group: Type.Optional(
      Type.Intersect([
        GroupStringSchema,
        Type.Any({ description: 'The name or the ARN of the resource group to query.' }),
      ]),
    ),
    ResourceQuery: Type.Intersect([
      ResourceQuerySchema,
      Type.Any({
        description:
          '<p>The resource query to determine which Amazon Web Services resources are members of this resource group.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
      }),
    ]),
  },
  { ref: 'UpdateGroupQueryInput' },
)

export type UpdateGroupQueryInput = Static<typeof UpdateGroupQueryInputSchema>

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
