import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GroupArnSchema = type('string')
  .and(
    /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
  )
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type GroupArn = typeof GroupArnSchema.infer

export const GroupNameSchema = type('string')
  .and(/[a-zA-Z0-9_\.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type GroupName = typeof GroupNameSchema.infer

export const DescriptionSchema = type('string')
  .and(/[\sa-zA-Z0-9_\.-]*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Description = typeof DescriptionSchema.infer

export const GroupSchema = type({
  GroupArn: type(GroupArnSchema).and(type('unknown').describe('The ARN of the resource group.')),
  Name: type(GroupNameSchema).and(type('unknown').describe('The name of the resource group.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the resource group.'),
  ),
}).describe(
  '<p>A resource group that contains Amazon Web Services resources. You can assign resources to the group by associating either of the following elements with the group:</p> <ul> <li> <p> <a>ResourceQuery</a> - Use a resource query to specify a set of tag keys and values. All resources in the same Amazon Web Services Region and Amazon Web Services account that have those keys with the same values are included in the group. You can add a resource query when you create the group, or later by using the <a>PutGroupConfiguration</a> operation.</p> </li> <li> <p> <a>GroupConfiguration</a> - Use a service configuration to associate the group with an Amazon Web Services service. The configuration specifies which resource types can be included in the group.</p> </li> </ul>',
)

export type Group = typeof GroupSchema.infer

export const QueryTypeSchema = type("'TAG_FILTERS_1_0' | 'CLOUDFORMATION_STACK_1_0'")

export type QueryType = typeof QueryTypeSchema.infer

export const QuerySchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type Query = typeof QuerySchema.infer

export const ResourceQuerySchema = type({
  Type: type(QueryTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
    ),
  ),
  Query: type(QuerySchema).and(
    type('unknown').describe(
      '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
)

export type ResourceQuery = typeof ResourceQuerySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema })

export type Tags = typeof TagsSchema.infer

export const GroupConfigurationTypeSchema = type('string')
  .and(/AWS::[a-zA-Z0-9]+::[a-zA-Z0-9]+/)
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type GroupConfigurationType = typeof GroupConfigurationTypeSchema.infer

export const GroupConfigurationParameterNameSchema = type('string')
  .and(/[a-z-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))

export type GroupConfigurationParameterName = typeof GroupConfigurationParameterNameSchema.infer

export const GroupConfigurationParameterValueSchema = type('string')
  .and(/[a-zA-Z0-9:\/\._-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type GroupConfigurationParameterValue = typeof GroupConfigurationParameterValueSchema.infer

export const GroupConfigurationParameterValueListSchema = type(
  GroupConfigurationParameterValueSchema,
).array()

export type GroupConfigurationParameterValueList =
  typeof GroupConfigurationParameterValueListSchema.infer

export const GroupConfigurationParameterSchema = type({
  Name: type(GroupConfigurationParameterNameSchema).and(
    type('unknown').describe(
      'The name of the group configuration parameter. For the list of parameters that you can use with each configuration item type, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
    ),
  ),
  'Values?': type(GroupConfigurationParameterValueListSchema).and(
    type('unknown').describe(
      'The value or values to be used for the specified parameter. For the list of values you can use with each parameter, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
    ),
  ),
}).describe(
  'A parameter for a group configuration item. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
)

export type GroupConfigurationParameter = typeof GroupConfigurationParameterSchema.infer

export const GroupParameterListSchema = type(GroupConfigurationParameterSchema).array()

export type GroupParameterList = typeof GroupParameterListSchema.infer

export const GroupConfigurationItemSchema = type({
  Type: type(GroupConfigurationTypeSchema).and(
    type('unknown').describe(
      'Specifies the type of group configuration item. Each item must have a unique value for <code>type</code>. For the list of types that you can specify for a configuration item, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
    ),
  ),
  'Parameters?': type(GroupParameterListSchema).and(
    type('unknown').describe(
      'A collection of parameters for this group configuration item. For the list of parameters that you can use with each configuration item type, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
    ),
  ),
}).describe(
  'An item in a group configuration. A group service configuration can have one or more items. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
)

export type GroupConfigurationItem = typeof GroupConfigurationItemSchema.infer

export const GroupConfigurationListSchema = type(type(GroupConfigurationItemSchema).array()).and(
  type('unknown[] <= 2'),
)

export type GroupConfigurationList = typeof GroupConfigurationListSchema.infer

export const GroupConfigurationStatusSchema = type(
  "'UPDATING' | 'UPDATE_COMPLETE' | 'UPDATE_FAILED'",
)

export type GroupConfigurationStatus = typeof GroupConfigurationStatusSchema.infer

export const GroupConfigurationFailureReasonSchema = type('string')

export type GroupConfigurationFailureReason = typeof GroupConfigurationFailureReasonSchema.infer

export const GroupConfigurationSchema = type({
  'Configuration?': type(GroupConfigurationListSchema).and(
    type('unknown').describe(
      'The configuration currently associated with the group and in effect.',
    ),
  ),
  'ProposedConfiguration?': type(GroupConfigurationListSchema).and(
    type('unknown').describe(
      'If present, the new configuration that is in the process of being applied to the group.',
    ),
  ),
  'Status?': type(GroupConfigurationStatusSchema).and(
    type('unknown').describe('The current status of an attempt to update the group configuration.'),
  ),
  'FailureReason?': type(GroupConfigurationFailureReasonSchema).and(
    type('unknown').describe(
      'If present, the reason why a request to update the group configuration failed.',
    ),
  ),
}).describe(
  'A service configuration associated with a resource group. The configuration options are determined by the Amazon Web Services service that defines the <code>Type</code>, and specifies which resources can be included in the group. You can add a service configuration when you create the group by using <a>CreateGroup</a>, or later by using the <a>PutGroupConfiguration</a> operation. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
)

export type GroupConfiguration = typeof GroupConfigurationSchema.infer

export const CreateGroupOutputSchema = type({
  'Group?': type(GroupSchema).and(
    type('unknown').describe('The description of the resource group.'),
  ),
  'ResourceQuery?': type(ResourceQuerySchema).and(
    type('unknown').describe(
      'The resource query associated with the group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>. ',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('The tags associated with the group.')),
  'GroupConfiguration?': type(GroupConfigurationSchema).and(
    type('unknown').describe(
      'The service configuration associated with the resource group. For details about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.',
    ),
  ),
})

export type CreateGroupOutput = typeof CreateGroupOutputSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const MethodNotAllowedExceptionSchema = type('unknown')

export type MethodNotAllowedException = typeof MethodNotAllowedExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const DeleteGroupOutputSchema = type({
  'Group?': type(GroupSchema).and(
    type('unknown').describe('A full description of the deleted resource group.'),
  ),
})

export type DeleteGroupOutput = typeof DeleteGroupOutputSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const GroupLifecycleEventsDesiredStatusSchema = type("'ACTIVE' | 'INACTIVE'")

export type GroupLifecycleEventsDesiredStatus = typeof GroupLifecycleEventsDesiredStatusSchema.infer

export const GroupLifecycleEventsStatusSchema = type(
  "'ACTIVE' | 'INACTIVE' | 'IN_PROGRESS' | 'ERROR'",
)

export type GroupLifecycleEventsStatus = typeof GroupLifecycleEventsStatusSchema.infer

export const GroupLifecycleEventsStatusMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type GroupLifecycleEventsStatusMessage = typeof GroupLifecycleEventsStatusMessageSchema.infer

export const AccountSettingsSchema = type({
  'GroupLifecycleEventsDesiredStatus?': type(GroupLifecycleEventsDesiredStatusSchema).and(
    type('unknown').describe('The desired target status of the group lifecycle events feature. If'),
  ),
  'GroupLifecycleEventsStatus?': type(GroupLifecycleEventsStatusSchema).and(
    type('unknown').describe('The current status of the group lifecycle events feature.'),
  ),
  'GroupLifecycleEventsStatusMessage?': type(GroupLifecycleEventsStatusMessageSchema).and(
    type('unknown').describe(
      'The text of any error message occurs during an attempt to turn group lifecycle events on or off.',
    ),
  ),
}).describe('The Resource Groups settings for this Amazon Web Services account.')

export type AccountSettings = typeof AccountSettingsSchema.infer

export const GetAccountSettingsOutputSchema = type({
  'AccountSettings?': type(AccountSettingsSchema).and(
    type('unknown').describe('The current settings for the optional features in Resource Groups.'),
  ),
})

export type GetAccountSettingsOutput = typeof GetAccountSettingsOutputSchema.infer

export const GetGroupOutputSchema = type({
  'Group?': type(GroupSchema).and(
    type('unknown').describe(
      'A structure that contains the metadata details for the specified resource group. Use <a>GetGroupQuery</a> and <a>GetGroupConfiguration</a> to get those additional details of the resource group.',
    ),
  ),
})

export type GetGroupOutput = typeof GetGroupOutputSchema.infer

export const GetGroupConfigurationOutputSchema = type({
  'GroupConfiguration?': type(GroupConfigurationSchema).and(
    type('unknown').describe(
      'A structure that describes the service configuration attached with the specified group. For details about the service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.',
    ),
  ),
})

export type GetGroupConfigurationOutput = typeof GetGroupConfigurationOutputSchema.infer

export const GroupQuerySchema = type({
  GroupName: type(GroupNameSchema).and(
    type('unknown').describe(
      'The name of the resource group that is associated with the specified resource query.',
    ),
  ),
  ResourceQuery: type(ResourceQuerySchema).and(
    type('unknown').describe(
      'The resource query that determines which Amazon Web Services resources are members of the associated resource group.',
    ),
  ),
}).describe(
  'A mapping of a query attached to a resource group that determines the Amazon Web Services resources that are members of the group.',
)

export type GroupQuery = typeof GroupQuerySchema.infer

export const GetGroupQueryOutputSchema = type({
  'GroupQuery?': type(GroupQuerySchema).and(
    type('unknown').describe(
      'The resource query associated with the specified group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>.',
    ),
  ),
})

export type GetGroupQueryOutput = typeof GetGroupQueryOutputSchema.infer

export const GetTagsOutputSchema = type({
  'Arn?': type(GroupArnSchema).and(
    type('unknown').describe('The ARN of the tagged resource group.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The tags associated with the specified resource group.'),
  ),
})

export type GetTagsOutput = typeof GetTagsOutputSchema.infer

export const ResourceArnSchema = type('string').and(
  /arn:aws(-[a-z]+)*:[a-z0-9\-]*:([a-z]{2}(-[a-z]+)+-\d{1})?:([0-9]{12})?:.+/,
)

export type ResourceArn = typeof ResourceArnSchema.infer

export const ResourceArnListSchema = type(type(ResourceArnSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type ResourceArnList = typeof ResourceArnListSchema.infer

export const ErrorMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const ErrorCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ErrorCode = typeof ErrorCodeSchema.infer

export const FailedResourceSchema = type({
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN of the resource that failed to be added or removed.'),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The error message text associated with the failure.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('The error code associated with the failure.'),
  ),
}).describe('A resource that failed to be added to or removed from a group.')

export type FailedResource = typeof FailedResourceSchema.infer

export const FailedResourceListSchema = type(FailedResourceSchema).array()

export type FailedResourceList = typeof FailedResourceListSchema.infer

export const PendingResourceSchema = type({
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      "The Amazon resource name (ARN) of the resource that's in a pending state.",
    ),
  ),
}).describe(
  "A structure that identifies a resource that is currently pending addition to the group as a member. Adding a resource to a resource group happens asynchronously as a background task and this one isn't completed yet.",
)

export type PendingResource = typeof PendingResourceSchema.infer

export const PendingResourceListSchema = type(PendingResourceSchema).array()

export type PendingResourceList = typeof PendingResourceListSchema.infer

export const GroupResourcesOutputSchema = type({
  'Succeeded?': type(ResourceArnListSchema).and(
    type('unknown').describe(
      'A list of ARNs of the resources that this operation successfully added to the group.',
    ),
  ),
  'Failed?': type(FailedResourceListSchema).and(
    type('unknown').describe(
      'A list of ARNs of any resources that this operation failed to add to the group.',
    ),
  ),
  'Pending?': type(PendingResourceListSchema).and(
    type('unknown').describe(
      'A list of ARNs of any resources that this operation is still in the process adding to the group. These pending additions continue asynchronously. You can check the status of pending additions by using the <code> <a>ListGroupResources</a> </code> operation, and checking the <code>Resources</code> array in the response and the <code>Status</code> field of each object in that array. ',
    ),
  ),
})

export type GroupResourcesOutput = typeof GroupResourcesOutputSchema.infer

export const ResourceTypeSchema = type('string').and(/AWS::[a-zA-Z0-9]+::\w+/)

export type ResourceType = typeof ResourceTypeSchema.infer

export const ResourceIdentifierSchema = type({
  'ResourceArn?': type(ResourceArnSchema).and(type('unknown').describe('The ARN of a resource.')),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type of a resource, such as <code>AWS::EC2::Instance</code>.',
    ),
  ),
}).describe('A structure that contains the ARN of a resource and its resource type.')

export type ResourceIdentifier = typeof ResourceIdentifierSchema.infer

export const ResourceStatusValueSchema = type("'PENDING'")

export type ResourceStatusValue = typeof ResourceStatusValueSchema.infer

export const ResourceStatusSchema = type({
  'Name?': type(ResourceStatusValueSchema).and(type('unknown').describe('The current status.')),
}).describe(
  "A structure that identifies the current group membership status for a resource. Adding a resource to a resource group is performed asynchronously as a background task. A <code>PENDING</code> status indicates, for this resource, that the process isn't completed yet.",
)

export type ResourceStatus = typeof ResourceStatusSchema.infer

export const ListGroupResourcesItemSchema = type({
  'Identifier?': ResourceIdentifierSchema,
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe(
      "<p>A structure that contains the status of this resource's membership in the group.</p> <note> <p>This field is present in the response only if the group is of type <code>AWS::EC2::HostManagement</code>.</p> </note>",
    ),
  ),
}).describe(
  'A structure returned by the <a>ListGroupResources</a> operation that contains identity and group membership status information for one of the resources in the group.',
)

export type ListGroupResourcesItem = typeof ListGroupResourcesItemSchema.infer

export const ListGroupResourcesItemListSchema = type(ListGroupResourcesItemSchema).array()

export type ListGroupResourcesItemList = typeof ListGroupResourcesItemListSchema.infer

export const ResourceIdentifierListSchema = type(ResourceIdentifierSchema).array()

export type ResourceIdentifierList = typeof ResourceIdentifierListSchema.infer

export const NextTokenSchema = type('string')
  .and(/^[a-zA-Z0-9+\/]*={0,2}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const QueryErrorCodeSchema = type(
  "'CLOUDFORMATION_STACK_INACTIVE' | 'CLOUDFORMATION_STACK_NOT_EXISTING' | 'CLOUDFORMATION_STACK_UNASSUMABLE_ROLE'",
)

export type QueryErrorCode = typeof QueryErrorCodeSchema.infer

export const QueryErrorMessageSchema = type('string')

export type QueryErrorMessage = typeof QueryErrorMessageSchema.infer

export const QueryErrorSchema = type({
  'ErrorCode?': type(QueryErrorCodeSchema).and(
    type('unknown').describe('Specifies the error code that was raised.'),
  ),
  'Message?': type(QueryErrorMessageSchema).and(
    type('unknown').describe(
      'A message that explains the <code>ErrorCode</code> value. Messages might state that the specified CloudFront stack does not exist (or no longer exists). For <code>CLOUDFORMATION_STACK_INACTIVE</code>, the message typically states that the CloudFront stack has a status that is not (or no longer) active, such as <code>CREATE_FAILED</code>.',
    ),
  ),
}).describe(
  'A two-part error structure that can occur in <code>ListGroupResources</code> or <code>SearchResources</code> operations on CloudFront stack-based queries. The error occurs if the CloudFront stack on which the query is based either does not exist, or has a status that renders the stack inactive. A <code>QueryError</code> occurrence does not necessarily mean that Resource Groups could not complete the operation, but the resulting group might have no member resources.',
)

export type QueryError = typeof QueryErrorSchema.infer

export const QueryErrorListSchema = type(QueryErrorSchema).array()

export type QueryErrorList = typeof QueryErrorListSchema.infer

export const ListGroupResourcesOutputSchema = type({
  'Resources?': type(ListGroupResourcesItemListSchema).and(
    type('unknown').describe(
      "An array of resources from which you can determine each resource's identity, type, and group membership status.",
    ),
  ),
  'ResourceIdentifiers?': type(ResourceIdentifierListSchema).and(
    type('unknown').describe(
      "<important> <p> <b> <i>Deprecated - don't use this parameter. Use the <code>Resources</code> response field instead.</i> </b> </p> </important>This field is deprecated, use Resources instead.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
  'QueryErrors?': type(QueryErrorListSchema).and(
    type('unknown').describe(
      'A list of <code>QueryError</code> objects. Each error is an object that contains <code>ErrorCode</code> and <code>Message</code> structures. Possible values for <code>ErrorCode</code> are <code>CLOUDFORMATION_STACK_INACTIVE</code> and <code>CLOUDFORMATION_STACK_NOT_EXISTING</code>.',
    ),
  ),
})

export type ListGroupResourcesOutput = typeof ListGroupResourcesOutputSchema.infer

export const ResourceFilterNameSchema = type("'resource-type'")

export type ResourceFilterName = typeof ResourceFilterNameSchema.infer

export const ResourceFilterValueSchema = type('string')
  .and(/AWS::[a-zA-Z0-9]+::[a-zA-Z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceFilterValue = typeof ResourceFilterValueSchema.infer

export const ResourceFilterValuesSchema = type(type(ResourceFilterValueSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type ResourceFilterValues = typeof ResourceFilterValuesSchema.infer

export const ResourceFilterSchema = type({
  Name: type(ResourceFilterNameSchema).and(
    type('unknown').describe('The name of the filter. Filter names are case-sensitive.'),
  ),
  Values: type(ResourceFilterValuesSchema).and(
    type('unknown').describe(
      'One or more filter values. Allowed filter values vary by resource filter name, and are case-sensitive.',
    ),
  ),
}).describe(
  'A filter name and value pair that is used to obtain more specific results from a list of resources.',
)

export type ResourceFilter = typeof ResourceFilterSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const GroupIdentifierSchema = type({
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe('The name of the resource group.'),
  ),
  'GroupArn?': type(GroupArnSchema).and(type('unknown').describe('The ARN of the resource group.')),
}).describe('The unique identifiers for a resource group.')

export type GroupIdentifier = typeof GroupIdentifierSchema.infer

export const GroupIdentifierListSchema = type(GroupIdentifierSchema).array()

export type GroupIdentifierList = typeof GroupIdentifierListSchema.infer

export const GroupListSchema = type(GroupSchema).array()

export type GroupList = typeof GroupListSchema.infer

export const ListGroupsOutputSchema = type({
  'GroupIdentifiers?': type(GroupIdentifierListSchema).and(
    type('unknown').describe(
      'A list of <a>GroupIdentifier</a> objects. Each identifier is an object that contains both the <code>Name</code> and the <code>GroupArn</code>.',
    ),
  ),
  'Groups?': type(GroupListSchema).and(
    type('unknown').describe(
      "<important> <p> <i> <b>Deprecated - don't use this field. Use the <code>GroupIdentifiers</code> response field instead.</b> </i> </p> </important>This field is deprecated, use GroupIdentifiers instead.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListGroupsOutput = typeof ListGroupsOutputSchema.infer

export const GroupFilterNameSchema = type("'resource-type' | 'configuration-type'")

export type GroupFilterName = typeof GroupFilterNameSchema.infer

export const GroupFilterValueSchema = type('string')
  .and(/AWS::(AllSupported|[a-zA-Z0-9]+::[a-zA-Z0-9]+)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type GroupFilterValue = typeof GroupFilterValueSchema.infer

export const GroupFilterValuesSchema = type(type(GroupFilterValueSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type GroupFilterValues = typeof GroupFilterValuesSchema.infer

export const GroupFilterSchema = type({
  Name: type(GroupFilterNameSchema).and(
    type('unknown').describe('The name of the filter. Filter names are case-sensitive.'),
  ),
  Values: type(GroupFilterValuesSchema).and(
    type('unknown').describe(
      'One or more filter values. Allowed filter values vary by group filter name, and are case-sensitive.',
    ),
  ),
}).describe(
  'A filter collection that you can use to restrict the results from a <code>List</code> operation to only those you want to include.',
)

export type GroupFilter = typeof GroupFilterSchema.infer

export const PutGroupConfigurationOutputSchema = type({})

export type PutGroupConfigurationOutput = typeof PutGroupConfigurationOutputSchema.infer

export const SearchResourcesOutputSchema = type({
  'ResourceIdentifiers?': type(ResourceIdentifierListSchema).and(
    type('unknown').describe(
      'The ARNs and resource types of resources that are members of the group that you specified.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
  'QueryErrors?': type(QueryErrorListSchema).and(
    type('unknown').describe(
      '<p>A list of <code>QueryError</code> objects. Each error is an object that contains <code>ErrorCode</code> and <code>Message</code> structures.</p> <p>Possible values for <code>ErrorCode</code>:</p> <ul> <li> <p> <code>CLOUDFORMATION_STACK_INACTIVE</code> </p> </li> <li> <p> <code>CLOUDFORMATION_STACK_NOT_EXISTING</code> </p> </li> </ul>',
    ),
  ),
})

export type SearchResourcesOutput = typeof SearchResourcesOutputSchema.infer

export const TagOutputSchema = type({
  'Arn?': type(GroupArnSchema).and(type('unknown').describe('The ARN of the tagged resource.')),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The tags that have been added to the specified resource group.'),
  ),
})

export type TagOutput = typeof TagOutputSchema.infer

export const UngroupResourcesOutputSchema = type({
  'Succeeded?': type(ResourceArnListSchema).and(
    type('unknown').describe(
      'A list of resources that were successfully removed from the group by this operation.',
    ),
  ),
  'Failed?': type(FailedResourceListSchema).and(
    type('unknown').describe(
      'A list of any resources that failed to be removed from the group by this operation.',
    ),
  ),
  'Pending?': type(PendingResourceListSchema).and(
    type('unknown').describe(
      'A list of any resources that are still in the process of being removed from the group by this operation. These pending removals continue asynchronously. You can check the status of pending removals by using the <code> <a>ListGroupResources</a> </code> operation. After the resource is successfully removed, it no longer appears in the response.',
    ),
  ),
})

export type UngroupResourcesOutput = typeof UngroupResourcesOutputSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagOutputSchema = type({
  'Arn?': type(GroupArnSchema).and(
    type('unknown').describe('The ARN of the resource group from which tags have been removed.'),
  ),
  'Keys?': type(TagKeyListSchema).and(
    type('unknown').describe('The keys of the tags that were removed.'),
  ),
})

export type UntagOutput = typeof UntagOutputSchema.infer

export const UpdateAccountSettingsOutputSchema = type({
  'AccountSettings?': type(AccountSettingsSchema).and(
    type('unknown').describe(
      'A structure that displays the status of the optional features in the account.',
    ),
  ),
})

export type UpdateAccountSettingsOutput = typeof UpdateAccountSettingsOutputSchema.infer

export const UpdateGroupOutputSchema = type({
  'Group?': type(GroupSchema).and(
    type('unknown').describe('The update description of the resource group.'),
  ),
})

export type UpdateGroupOutput = typeof UpdateGroupOutputSchema.infer

export const UpdateGroupQueryOutputSchema = type({
  'GroupQuery?': type(GroupQuerySchema).and(
    type('unknown').describe(
      'The updated resource query associated with the resource group after the update.',
    ),
  ),
})

export type UpdateGroupQueryOutput = typeof UpdateGroupQueryOutputSchema.infer

export const CreateGroupInputSchema = type({
  Name: type(GroupNameSchema).and(
    type('unknown').describe(
      "The name of the group, which is the identifier of the group in other operations. You can't change the name of a resource group after you create it. A resource group name can consist of letters, numbers, hyphens, periods, and underscores. The name cannot start with <code>AWS</code> or <code>aws</code>; these are reserved. A resource group name must be unique within each Amazon Web Services Region in your Amazon Web Services account.",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The description of the resource group. Descriptions can consist of letters, numbers, hyphens, underscores, periods, and spaces.',
    ),
  ),
  'ResourceQuery?': type(ResourceQuerySchema).and(
    type('unknown').describe(
      '<p>The resource query that determines which Amazon Web Services resources are members of this group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>. </p> <note> <p>A resource group can contain either a <code>ResourceQuery</code> or a <code>Configuration</code>, but not both.</p> </note>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The tags to add to the group. A tag is key-value pair string.'),
  ),
  'Configuration?': type(GroupConfigurationListSchema).and(
    type('unknown').describe(
      '<p>A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements. For details about the syntax of service configurations, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
    ),
  ),
})

export type CreateGroupInput = typeof CreateGroupInputSchema.infer

export const GroupStringSchema = type('string')
  .and(
    /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type GroupString = typeof GroupStringSchema.infer

export const DeleteGroupInputSchema = type({
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      "Deprecated - don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
    ),
  ),
  'Group?': type(GroupStringSchema).and(
    type('unknown').describe('The name or the ARN of the resource group to delete.'),
  ),
})

export type DeleteGroupInput = typeof DeleteGroupInputSchema.infer

export const GetGroupConfigurationInputSchema = type({
  'Group?': type(GroupStringSchema).and(
    type('unknown').describe(
      'The name or the ARN of the resource group for which you want to retrive the service configuration.',
    ),
  ),
})

export type GetGroupConfigurationInput = typeof GetGroupConfigurationInputSchema.infer

export const GetGroupInputSchema = type({
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      "Deprecated - don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
    ),
  ),
  'Group?': type(GroupStringSchema).and(
    type('unknown').describe('The name or the ARN of the resource group to retrieve.'),
  ),
})

export type GetGroupInput = typeof GetGroupInputSchema.infer

export const GetGroupQueryInputSchema = type({
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
    ),
  ),
  'Group?': type(GroupStringSchema).and(
    type('unknown').describe('The name or the ARN of the resource group to query.'),
  ),
})

export type GetGroupQueryInput = typeof GetGroupQueryInputSchema.infer

export const GetTagsInputSchema = type({})

export type GetTagsInput = typeof GetTagsInputSchema.infer

export const GroupFilterListSchema = type(GroupFilterSchema).array()

export type GroupFilterList = typeof GroupFilterListSchema.infer

export const GroupResourcesInputSchema = type({
  Group: type(GroupStringSchema).and(
    type('unknown').describe('The name or the ARN of the resource group to add resources to.'),
  ),
  ResourceArns: type(ResourceArnListSchema).and(
    type('unknown').describe('The list of ARNs of the resources to be added to the group. '),
  ),
})

export type GroupResourcesInput = typeof GroupResourcesInputSchema.infer

export const ResourceFilterListSchema = type(ResourceFilterSchema).array()

export type ResourceFilterList = typeof ResourceFilterListSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListGroupResourcesInputSchema = type({
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      "<important> <p> <i> <b>Deprecated - don't use this parameter. Use the <code>Group</code> request field instead.</b> </i> </p> </important>This field is deprecated, use Group instead.",
    ),
  ),
  'Group?': type(GroupStringSchema).and(
    type('unknown').describe('The name or the ARN of the resource group'),
  ),
  'Filters?': type(ResourceFilterListSchema).and(
    type('unknown').describe(
      "<p>Filters, formatted as <a>ResourceFilter</a> objects, that you want to apply to a <code>ListGroupResources</code> operation. Filters the results to include only those of the specified resource types.</p> <ul> <li> <p> <code>resource-type</code> - Filter resources by their type. Specify up to five resource types in the format <code>AWS::ServiceCode::ResourceType</code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>. </p> </li> </ul> <p>When you specify a <code>resource-type</code> filter for <code>ListGroupResources</code>, Resource Groups validates your filter resource types against the types that are defined in the query associated with the group. For example, if a group contains only S3 buckets because its query specifies only that resource type, but your <code>resource-type</code> filter includes EC2 instances, AWS Resource Groups does not filter for EC2 instances. In this case, a <code>ListGroupResources</code> request returns a <code>BadRequestException</code> error with a message similar to the following:</p> <p> <code>The resource types specified as filters in the request are not valid.</code> </p> <p>The error includes a list of resource types that failed the validation because they are not part of the query associated with the group. This validation doesn't occur when the group query specifies <code>AWS::AllSupported</code>, because a group based on such a query can contain any of the allowed resource types for the query type (tag-based or Amazon CloudFront stack-based queries).</p>",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
})

export type ListGroupResourcesInput = typeof ListGroupResourcesInputSchema.infer

export const ListGroupsInputSchema = type({
  'Filters?': type(GroupFilterListSchema).and(
    type('unknown').describe(
      '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
    ),
  ),
})

export type ListGroupsInput = typeof ListGroupsInputSchema.infer

export const PutGroupConfigurationInputSchema = type({
  'Group?': type(GroupStringSchema).and(
    type('unknown').describe(
      'The name or ARN of the resource group with the configuration that you want to update.',
    ),
  ),
  'Configuration?': type(GroupConfigurationListSchema).and(
    type('unknown').describe(
      '<p>The new configuration to associate with the specified group. A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements.</p> <p>For information about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
    ),
  ),
})

export type PutGroupConfigurationInput = typeof PutGroupConfigurationInputSchema.infer

export const SearchResourcesInputSchema = type({
  ResourceQuery: type(ResourceQuerySchema).and(
    type('unknown').describe(
      'The search query, using the same formats that are supported for resource group definition. For more information, see <a>CreateGroup</a>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
})

export type SearchResourcesInput = typeof SearchResourcesInputSchema.infer

export const TagInputSchema = type({
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'The tags to add to the specified resource group. A tag is a string-to-string map of key-value pairs.',
    ),
  ),
})

export type TagInput = typeof TagInputSchema.infer

export const UngroupResourcesInputSchema = type({
  Group: type(GroupStringSchema).and(
    type('unknown').describe(
      'The name or the ARN of the resource group from which to remove the resources.',
    ),
  ),
  ResourceArns: type(ResourceArnListSchema).and(
    type('unknown').describe('The ARNs of the resources to be removed from the group.'),
  ),
})

export type UngroupResourcesInput = typeof UngroupResourcesInputSchema.infer

export const UntagInputSchema = type({
  Keys: type(TagKeyListSchema).and(type('unknown').describe('The keys of the tags to be removed.')),
})

export type UntagInput = typeof UntagInputSchema.infer

export const UpdateAccountSettingsInputSchema = type({
  'GroupLifecycleEventsDesiredStatus?': type(GroupLifecycleEventsDesiredStatusSchema).and(
    type('unknown').describe(
      'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
    ),
  ),
})

export type UpdateAccountSettingsInput = typeof UpdateAccountSettingsInputSchema.infer

export const UpdateGroupInputSchema = type({
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
    ),
  ),
  'Group?': type(GroupStringSchema).and(
    type('unknown').describe('The name or the ARN of the resource group to modify.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
    ),
  ),
})

export type UpdateGroupInput = typeof UpdateGroupInputSchema.infer

export const UpdateGroupQueryInputSchema = type({
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
    ),
  ),
  'Group?': type(GroupStringSchema).and(
    type('unknown').describe('The name or the ARN of the resource group to query.'),
  ),
  ResourceQuery: type(ResourceQuerySchema).and(
    type('unknown').describe(
      '<p>The resource query to determine which Amazon Web Services resources are members of this resource group.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
    ),
  ),
})

export type UpdateGroupQueryInput = typeof UpdateGroupQueryInputSchema.infer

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

export const postGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Name: type('string')
        .and(/[a-zA-Z0-9_\.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(
          "The name of the group, which is the identifier of the group in other operations. You can't change the name of a resource group after you create it. A resource group name can consist of letters, numbers, hyphens, periods, and underscores. The name cannot start with <code>AWS</code> or <code>aws</code>; these are reserved. A resource group name must be unique within each Amazon Web Services Region in your Amazon Web Services account.",
        ),
      'Description?': type('string')
        .and(/[\sa-zA-Z0-9_\.-]*/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The description of the resource group. Descriptions can consist of letters, numbers, hyphens, underscores, periods, and spaces.',
        ),
      'ResourceQuery?': type({
        'Type?': type(QueryTypeSchema).and(
          type('unknown').describe(
            '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
          ),
        ),
        'Query?': type(QuerySchema).and(
          type('unknown').describe(
            '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
          ),
        ),
      }).describe(
        '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags to add to the group. A tag is key-value pair string.',
      ),
      'Configuration?': type(type(GroupConfigurationItemSchema).array())
        .and(type('unknown[] <= 2'))
        .describe(
          '<p>A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements. For details about the syntax of service configurations, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateGroupOutputSchema['~standard'] },
})

export const postDeleteGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'GroupName?': type('string')
        .and(/[a-zA-Z0-9_\.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe("Deprecated - don't use this parameter. Use <code>Group</code> instead."),
      'Group?': type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The name or the ARN of the resource group to delete.'),
    })['~standard'],
  },
  response: { '~standard': DeleteGroupOutputSchema['~standard'] },
})

export const postGetAccountSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAccountSettingsOutputSchema['~standard'] },
})

export const postGetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'GroupName?': type('string')
        .and(/[a-zA-Z0-9_\.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe("Deprecated - don't use this parameter. Use <code>Group</code> instead."),
      'Group?': type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The name or the ARN of the resource group to retrieve.'),
    })['~standard'],
  },
  response: { '~standard': GetGroupOutputSchema['~standard'] },
})

export const postGetGroupConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Group?': type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          'The name or the ARN of the resource group for which you want to retrive the service configuration.',
        ),
    })['~standard'],
  },
  response: { '~standard': GetGroupConfigurationOutputSchema['~standard'] },
})

export const postGetGroupQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'GroupName?': type('string')
        .and(/[a-zA-Z0-9_\.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe("Don't use this parameter. Use <code>Group</code> instead."),
      'Group?': type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The name or the ARN of the resource group to query.'),
    })['~standard'],
  },
  response: { '~standard': GetGroupQueryOutputSchema['~standard'] },
})

export const getResourcesArnTagsHandler = defineHandler({
  param: {
    '~standard': type({
      Arn: type('string')
        .and(
          /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTagsOutputSchema['~standard'] },
})

export const putResourcesArnTagsHandler = defineHandler({
  param: {
    '~standard': type({
      Arn: type('string')
        .and(
          /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Tags: type({ '[string]': TagValueSchema }).describe(
        'The tags to add to the specified resource group. A tag is a string-to-string map of key-value pairs.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagOutputSchema['~standard'] },
})

export const patchResourcesArnTagsHandler = defineHandler({
  param: {
    '~standard': type({
      Arn: type('string')
        .and(
          /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Keys: type(TagKeySchema).array().describe('The keys of the tags to be removed.'),
    })['~standard'],
  },
  response: { '~standard': UntagOutputSchema['~standard'] },
})

export const postResourcesSearchHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      ResourceQuery: type({
        'Type?': type(QueryTypeSchema).and(
          type('unknown').describe(
            '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
          ),
        ),
        'Query?': type(QuerySchema).and(
          type('unknown').describe(
            '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
          ),
        ),
      }).describe(
        '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
      'NextToken?': type('string')
        .and(/^[a-zA-Z0-9+\/]*={0,2}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
        .describe(
          "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        ),
    })['~standard'],
  },
  response: { '~standard': SearchResourcesOutputSchema['~standard'] },
})

export const postGroupResourcesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Group: type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The name or the ARN of the resource group to add resources to.'),
      ResourceArns: type(type(ResourceArnSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('The list of ARNs of the resources to be added to the group. '),
    })['~standard'],
  },
  response: { '~standard': GroupResourcesOutputSchema['~standard'] },
})

export const postListGroupResourcesHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'GroupName?': type('string')
        .and(/[a-zA-Z0-9_\.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(
          "<important> <p> <i> <b>Deprecated - don't use this parameter. Use the <code>Group</code> request field instead.</b> </i> </p> </important>",
        ),
      'Group?': type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The name or the ARN of the resource group'),
      'Filters?': type(ResourceFilterSchema)
        .array()
        .describe(
          "<p>Filters, formatted as <a>ResourceFilter</a> objects, that you want to apply to a <code>ListGroupResources</code> operation. Filters the results to include only those of the specified resource types.</p> <ul> <li> <p> <code>resource-type</code> - Filter resources by their type. Specify up to five resource types in the format <code>AWS::ServiceCode::ResourceType</code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>. </p> </li> </ul> <p>When you specify a <code>resource-type</code> filter for <code>ListGroupResources</code>, Resource Groups validates your filter resource types against the types that are defined in the query associated with the group. For example, if a group contains only S3 buckets because its query specifies only that resource type, but your <code>resource-type</code> filter includes EC2 instances, AWS Resource Groups does not filter for EC2 instances. In this case, a <code>ListGroupResources</code> request returns a <code>BadRequestException</code> error with a message similar to the following:</p> <p> <code>The resource types specified as filters in the request are not valid.</code> </p> <p>The error includes a list of resource types that failed the validation because they are not part of the query associated with the group. This validation doesn't occur when the group query specifies <code>AWS::AllSupported</code>, because a group based on such a query can contain any of the allowed resource types for the query type (tag-based or Amazon CloudFront stack-based queries).</p>",
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
      'NextToken?': type('string')
        .and(/^[a-zA-Z0-9+\/]*={0,2}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
        .describe(
          "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        ),
    })['~standard'],
  },
  response: { '~standard': ListGroupResourcesOutputSchema['~standard'] },
})

export const postGroupsListHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nextToken?': type('string')
        .and(/^[a-zA-Z0-9+\/]*={0,2}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Filters?': type(GroupFilterSchema)
        .array()
        .describe(
          '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
        ),
    })['~standard'],
  },
  response: { '~standard': ListGroupsOutputSchema['~standard'] },
})

export const postPutGroupConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Group?': type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          'The name or ARN of the resource group with the configuration that you want to update.',
        ),
      'Configuration?': type(type(GroupConfigurationItemSchema).array())
        .and(type('unknown[] <= 2'))
        .describe(
          '<p>The new configuration to associate with the specified group. A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements.</p> <p>For information about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
        ),
    })['~standard'],
  },
  response: { '~standard': PutGroupConfigurationOutputSchema['~standard'] },
})

export const postUngroupResourcesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Group: type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The name or the ARN of the resource group from which to remove the resources.'),
      ResourceArns: type(type(ResourceArnSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('The ARNs of the resources to be removed from the group.'),
    })['~standard'],
  },
  response: { '~standard': UngroupResourcesOutputSchema['~standard'] },
})

export const postUpdateAccountSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'GroupLifecycleEventsDesiredStatus?': type("'ACTIVE' | 'INACTIVE'").describe(
        'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateAccountSettingsOutputSchema['~standard'] },
})

export const postUpdateGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'GroupName?': type('string')
        .and(/[a-zA-Z0-9_\.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe("Don't use this parameter. Use <code>Group</code> instead."),
      'Group?': type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The name or the ARN of the resource group to modify.'),
      'Description?': type('string')
        .and(/[\sa-zA-Z0-9_\.-]*/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateGroupOutputSchema['~standard'] },
})

export const postUpdateGroupQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'GroupName?': type('string')
        .and(/[a-zA-Z0-9_\.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe("Don't use this parameter. Use <code>Group</code> instead."),
      'Group?': type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The name or the ARN of the resource group to query.'),
      ResourceQuery: type({
        'Type?': type(QueryTypeSchema).and(
          type('unknown').describe(
            '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
          ),
        ),
        'Query?': type(QuerySchema).and(
          type('unknown').describe(
            '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
          ),
        ),
      }).describe(
        '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateGroupQueryOutputSchema['~standard'] },
})
