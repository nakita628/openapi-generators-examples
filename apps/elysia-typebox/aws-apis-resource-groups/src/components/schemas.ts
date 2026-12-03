import { t } from 'elysia'

export const GroupArnSchema = t.String({
  pattern:
    'arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group/[a-zA-Z0-9_\\.-]{1,300}',
  minLength: 12,
  maxLength: 1600,
})

export const GroupNameSchema = t.String({
  pattern: '[a-zA-Z0-9_\\.-]+',
  minLength: 1,
  maxLength: 300,
})

export const DescriptionSchema = t.String({ pattern: '[\\sa-zA-Z0-9_\\.-]*', maxLength: 1024 })

export const GroupSchema = t.Object(
  {
    GroupArn: t.Intersect([GroupArnSchema, t.Unknown()]),
    Name: t.Intersect([GroupNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A resource group that contains Amazon Web Services resources. You can assign resources to the group by associating either of the following elements with the group:</p> <ul> <li> <p> <a>ResourceQuery</a> - Use a resource query to specify a set of tag keys and values. All resources in the same Amazon Web Services Region and Amazon Web Services account that have those keys with the same values are included in the group. You can add a resource query when you create the group, or later by using the <a>PutGroupConfiguration</a> operation.</p> </li> <li> <p> <a>GroupConfiguration</a> - Use a service configuration to associate the group with an Amazon Web Services service. The configuration specifies which resource types can be included in the group.</p> </li> </ul>',
  },
)

export const QueryTypeSchema = t.UnionEnum(['TAG_FILTERS_1_0', 'CLOUDFORMATION_STACK_1_0'], {
  default: undefined,
})

export const QuerySchema = t.String({ pattern: '[\\s\\S]*', maxLength: 4096 })

export const ResourceQuerySchema = t.Object(
  {
    Type: t.Intersect([QueryTypeSchema, t.Unknown()]),
    Query: t.Intersect([QuerySchema, t.Unknown()]),
  },
  {
    description:
      '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
  },
)

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagsSchema = t.Record(t.String(), TagValueSchema)

export const GroupConfigurationTypeSchema = t.String({
  pattern: 'AWS::[a-zA-Z0-9]+::[a-zA-Z0-9]+',
  maxLength: 40,
})

export const GroupConfigurationParameterNameSchema = t.String({
  pattern: '[a-z-]+',
  minLength: 1,
  maxLength: 80,
})

export const GroupConfigurationParameterValueSchema = t.String({
  pattern: '[a-zA-Z0-9:\\/\\._-]+',
  minLength: 1,
  maxLength: 256,
})

export const GroupConfigurationParameterValueListSchema = t.Array(
  GroupConfigurationParameterValueSchema,
)

export const GroupConfigurationParameterSchema = t.Object(
  {
    Name: t.Intersect([GroupConfigurationParameterNameSchema, t.Unknown()]),
    Values: t.Optional(t.Intersect([GroupConfigurationParameterValueListSchema, t.Unknown()])),
  },
  {
    description:
      'A parameter for a group configuration item. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  },
)

export const GroupParameterListSchema = t.Array(GroupConfigurationParameterSchema)

export const GroupConfigurationItemSchema = t.Object(
  {
    Type: t.Intersect([GroupConfigurationTypeSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([GroupParameterListSchema, t.Unknown()])),
  },
  {
    description:
      'An item in a group configuration. A group service configuration can have one or more items. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  },
)

export const GroupConfigurationListSchema = t.Array(GroupConfigurationItemSchema, { maxItems: 2 })

export const GroupConfigurationStatusSchema = t.UnionEnum(
  ['UPDATING', 'UPDATE_COMPLETE', 'UPDATE_FAILED'],
  { default: undefined },
)

export const GroupConfigurationFailureReasonSchema = t.String()

export const GroupConfigurationSchema = t.Object(
  {
    Configuration: t.Optional(t.Intersect([GroupConfigurationListSchema, t.Unknown()])),
    ProposedConfiguration: t.Optional(t.Intersect([GroupConfigurationListSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([GroupConfigurationStatusSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([GroupConfigurationFailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'A service configuration associated with a resource group. The configuration options are determined by the Amazon Web Services service that defines the <code>Type</code>, and specifies which resources can be included in the group. You can add a service configuration when you create the group by using <a>CreateGroup</a>, or later by using the <a>PutGroupConfiguration</a> operation. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  },
)

export const CreateGroupOutputSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
  ResourceQuery: t.Optional(t.Intersect([ResourceQuerySchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  GroupConfiguration: t.Optional(t.Intersect([GroupConfigurationSchema, t.Unknown()])),
})

export const BadRequestExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const MethodNotAllowedExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const DeleteGroupOutputSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
})

export const NotFoundExceptionSchema = t.Unknown()

export const GroupLifecycleEventsDesiredStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], {
  default: undefined,
})

export const GroupLifecycleEventsStatusSchema = t.UnionEnum(
  ['ACTIVE', 'INACTIVE', 'IN_PROGRESS', 'ERROR'],
  { default: undefined },
)

export const GroupLifecycleEventsStatusMessageSchema = t.String({ minLength: 1, maxLength: 1024 })

export const AccountSettingsSchema = t.Object(
  {
    GroupLifecycleEventsDesiredStatus: t.Optional(
      t.Intersect([GroupLifecycleEventsDesiredStatusSchema, t.Unknown()]),
    ),
    GroupLifecycleEventsStatus: t.Optional(
      t.Intersect([GroupLifecycleEventsStatusSchema, t.Unknown()]),
    ),
    GroupLifecycleEventsStatusMessage: t.Optional(
      t.Intersect([GroupLifecycleEventsStatusMessageSchema, t.Unknown()]),
    ),
  },
  { description: 'The Resource Groups settings for this Amazon Web Services account.' },
)

export const GetAccountSettingsOutputSchema = t.Object({
  AccountSettings: t.Optional(t.Intersect([AccountSettingsSchema, t.Unknown()])),
})

export const GetGroupOutputSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
})

export const GetGroupConfigurationOutputSchema = t.Object({
  GroupConfiguration: t.Optional(t.Intersect([GroupConfigurationSchema, t.Unknown()])),
})

export const GroupQuerySchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameSchema, t.Unknown()]),
    ResourceQuery: t.Intersect([ResourceQuerySchema, t.Unknown()]),
  },
  {
    description:
      'A mapping of a query attached to a resource group that determines the Amazon Web Services resources that are members of the group.',
  },
)

export const GetGroupQueryOutputSchema = t.Object({
  GroupQuery: t.Optional(t.Intersect([GroupQuerySchema, t.Unknown()])),
})

export const GetTagsOutputSchema = t.Object({
  Arn: t.Optional(t.Intersect([GroupArnSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ResourceArnSchema = t.String({
  pattern: 'arn:aws(-[a-z]+)*:[a-z0-9\\-]*:([a-z]{2}(-[a-z]+)+-\\d{1})?:([0-9]{12})?:.+',
})

export const ResourceArnListSchema = t.Array(ResourceArnSchema, { minItems: 1, maxItems: 10 })

export const ErrorMessageSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ErrorCodeSchema = t.String({ minLength: 1, maxLength: 128 })

export const FailedResourceSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
  },
  { description: 'A resource that failed to be added to or removed from a group.' },
)

export const FailedResourceListSchema = t.Array(FailedResourceSchema)

export const PendingResourceSchema = t.Object(
  { ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])) },
  {
    description:
      "A structure that identifies a resource that is currently pending addition to the group as a member. Adding a resource to a resource group happens asynchronously as a background task and this one isn't completed yet.",
  },
)

export const PendingResourceListSchema = t.Array(PendingResourceSchema)

export const GroupResourcesOutputSchema = t.Object({
  Succeeded: t.Optional(t.Intersect([ResourceArnListSchema, t.Unknown()])),
  Failed: t.Optional(t.Intersect([FailedResourceListSchema, t.Unknown()])),
  Pending: t.Optional(t.Intersect([PendingResourceListSchema, t.Unknown()])),
})

export const ResourceTypeSchema = t.String({ pattern: 'AWS::[a-zA-Z0-9]+::\\w+' })

export const ResourceIdentifierSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  },
  { description: 'A structure that contains the ARN of a resource and its resource type.' },
)

export const ResourceStatusValueSchema = t.Literal('PENDING')

export const ResourceStatusSchema = t.Object(
  { Name: t.Optional(t.Intersect([ResourceStatusValueSchema, t.Unknown()])) },
  {
    description:
      "A structure that identifies the current group membership status for a resource. Adding a resource to a resource group is performed asynchronously as a background task. A <code>PENDING</code> status indicates, for this resource, that the process isn't completed yet.",
  },
)

export const ListGroupResourcesItemSchema = t.Object(
  {
    Identifier: t.Optional(ResourceIdentifierSchema),
    Status: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
  },
  {
    description:
      'A structure returned by the <a>ListGroupResources</a> operation that contains identity and group membership status information for one of the resources in the group.',
  },
)

export const ListGroupResourcesItemListSchema = t.Array(ListGroupResourcesItemSchema)

export const ResourceIdentifierListSchema = t.Array(ResourceIdentifierSchema)

export const NextTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9+/]*={0,2}$',
  minLength: 0,
  maxLength: 8192,
})

export const QueryErrorCodeSchema = t.UnionEnum(
  [
    'CLOUDFORMATION_STACK_INACTIVE',
    'CLOUDFORMATION_STACK_NOT_EXISTING',
    'CLOUDFORMATION_STACK_UNASSUMABLE_ROLE',
  ],
  { default: undefined },
)

export const QueryErrorMessageSchema = t.String()

export const QueryErrorSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([QueryErrorCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([QueryErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'A two-part error structure that can occur in <code>ListGroupResources</code> or <code>SearchResources</code> operations on CloudFront stack-based queries. The error occurs if the CloudFront stack on which the query is based either does not exist, or has a status that renders the stack inactive. A <code>QueryError</code> occurrence does not necessarily mean that Resource Groups could not complete the operation, but the resulting group might have no member resources.',
  },
)

export const QueryErrorListSchema = t.Array(QueryErrorSchema)

export const ListGroupResourcesOutputSchema = t.Object({
  Resources: t.Optional(t.Intersect([ListGroupResourcesItemListSchema, t.Unknown()])),
  ResourceIdentifiers: t.Optional(t.Intersect([ResourceIdentifierListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  QueryErrors: t.Optional(t.Intersect([QueryErrorListSchema, t.Unknown()])),
})

export const ResourceFilterNameSchema = t.Literal('resource-type')

export const ResourceFilterValueSchema = t.String({
  pattern: 'AWS::[a-zA-Z0-9]+::[a-zA-Z0-9]+',
  minLength: 1,
  maxLength: 128,
})

export const ResourceFilterValuesSchema = t.Array(ResourceFilterValueSchema, {
  minItems: 1,
  maxItems: 5,
})

export const ResourceFilterSchema = t.Object(
  {
    Name: t.Intersect([ResourceFilterNameSchema, t.Unknown()]),
    Values: t.Intersect([ResourceFilterValuesSchema, t.Unknown()]),
  },
  {
    description:
      'A filter name and value pair that is used to obtain more specific results from a list of resources.',
  },
)

export const UnauthorizedExceptionSchema = t.Unknown()

export const GroupIdentifierSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    GroupArn: t.Optional(t.Intersect([GroupArnSchema, t.Unknown()])),
  },
  { description: 'The unique identifiers for a resource group.' },
)

export const GroupIdentifierListSchema = t.Array(GroupIdentifierSchema)

export const GroupListSchema = t.Array(GroupSchema)

export const ListGroupsOutputSchema = t.Object({
  GroupIdentifiers: t.Optional(t.Intersect([GroupIdentifierListSchema, t.Unknown()])),
  Groups: t.Optional(t.Intersect([GroupListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GroupFilterNameSchema = t.UnionEnum(['resource-type', 'configuration-type'], {
  default: undefined,
})

export const GroupFilterValueSchema = t.String({
  pattern: 'AWS::(AllSupported|[a-zA-Z0-9]+::[a-zA-Z0-9]+)',
  minLength: 1,
  maxLength: 128,
})

export const GroupFilterValuesSchema = t.Array(GroupFilterValueSchema, { minItems: 1, maxItems: 5 })

export const GroupFilterSchema = t.Object(
  {
    Name: t.Intersect([GroupFilterNameSchema, t.Unknown()]),
    Values: t.Intersect([GroupFilterValuesSchema, t.Unknown()]),
  },
  {
    description:
      'A filter collection that you can use to restrict the results from a <code>List</code> operation to only those you want to include.',
  },
)

export const PutGroupConfigurationOutputSchema = t.Object({})

export const SearchResourcesOutputSchema = t.Object({
  ResourceIdentifiers: t.Optional(t.Intersect([ResourceIdentifierListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  QueryErrors: t.Optional(t.Intersect([QueryErrorListSchema, t.Unknown()])),
})

export const TagOutputSchema = t.Object({
  Arn: t.Optional(t.Intersect([GroupArnSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UngroupResourcesOutputSchema = t.Object({
  Succeeded: t.Optional(t.Intersect([ResourceArnListSchema, t.Unknown()])),
  Failed: t.Optional(t.Intersect([FailedResourceListSchema, t.Unknown()])),
  Pending: t.Optional(t.Intersect([PendingResourceListSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagOutputSchema = t.Object({
  Arn: t.Optional(t.Intersect([GroupArnSchema, t.Unknown()])),
  Keys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
})

export const UpdateAccountSettingsOutputSchema = t.Object({
  AccountSettings: t.Optional(t.Intersect([AccountSettingsSchema, t.Unknown()])),
})

export const UpdateGroupOutputSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
})

export const UpdateGroupQueryOutputSchema = t.Object({
  GroupQuery: t.Optional(t.Intersect([GroupQuerySchema, t.Unknown()])),
})

export const CreateGroupInputSchema = t.Object(
  {
    Name: t.Intersect([GroupNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ResourceQuery: t.Optional(t.Intersect([ResourceQuerySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([GroupConfigurationListSchema, t.Unknown()])),
  },
  { title: 'CreateGroupInput' },
)

export const GroupStringSchema = t.String({
  pattern:
    '(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group/)?[a-zA-Z0-9_\\.-]{1,300}',
  minLength: 1,
  maxLength: 1600,
})

export const DeleteGroupInputSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    Group: t.Optional(t.Intersect([GroupStringSchema, t.Unknown()])),
  },
  { title: 'DeleteGroupInput' },
)

export const GetGroupConfigurationInputSchema = t.Object(
  { Group: t.Optional(t.Intersect([GroupStringSchema, t.Unknown()])) },
  { title: 'GetGroupConfigurationInput' },
)

export const GetGroupInputSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    Group: t.Optional(t.Intersect([GroupStringSchema, t.Unknown()])),
  },
  { title: 'GetGroupInput' },
)

export const GetGroupQueryInputSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    Group: t.Optional(t.Intersect([GroupStringSchema, t.Unknown()])),
  },
  { title: 'GetGroupQueryInput' },
)

export const GetTagsInputSchema = t.Object({}, { title: 'GetTagsInput' })

export const GroupFilterListSchema = t.Array(GroupFilterSchema)

export const GroupResourcesInputSchema = t.Object(
  {
    Group: t.Intersect([GroupStringSchema, t.Unknown()]),
    ResourceArns: t.Intersect([ResourceArnListSchema, t.Unknown()]),
  },
  { title: 'GroupResourcesInput' },
)

export const ResourceFilterListSchema = t.Array(ResourceFilterSchema)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListGroupResourcesInputSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    Group: t.Optional(t.Intersect([GroupStringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([ResourceFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListGroupResourcesInput' },
)

export const ListGroupsInputSchema = t.Object(
  { Filters: t.Optional(t.Intersect([GroupFilterListSchema, t.Unknown()])) },
  { title: 'ListGroupsInput' },
)

export const PutGroupConfigurationInputSchema = t.Object(
  {
    Group: t.Optional(t.Intersect([GroupStringSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([GroupConfigurationListSchema, t.Unknown()])),
  },
  { title: 'PutGroupConfigurationInput' },
)

export const SearchResourcesInputSchema = t.Object(
  {
    ResourceQuery: t.Intersect([ResourceQuerySchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'SearchResourcesInput' },
)

export const TagInputSchema = t.Object(
  { Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagInput' },
)

export const UngroupResourcesInputSchema = t.Object(
  {
    Group: t.Intersect([GroupStringSchema, t.Unknown()]),
    ResourceArns: t.Intersect([ResourceArnListSchema, t.Unknown()]),
  },
  { title: 'UngroupResourcesInput' },
)

export const UntagInputSchema = t.Object(
  { Keys: t.Intersect([TagKeyListSchema, t.Unknown()]) },
  { title: 'UntagInput' },
)

export const UpdateAccountSettingsInputSchema = t.Object(
  {
    GroupLifecycleEventsDesiredStatus: t.Optional(
      t.Intersect([GroupLifecycleEventsDesiredStatusSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateAccountSettingsInput' },
)

export const UpdateGroupInputSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    Group: t.Optional(t.Intersect([GroupStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateGroupInput' },
)

export const UpdateGroupQueryInputSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    Group: t.Optional(t.Intersect([GroupStringSchema, t.Unknown()])),
    ResourceQuery: t.Intersect([ResourceQuerySchema, t.Unknown()]),
  },
  { title: 'UpdateGroupQueryInput' },
)
