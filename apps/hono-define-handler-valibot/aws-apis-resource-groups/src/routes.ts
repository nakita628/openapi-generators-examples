import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GroupArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
  ),
  v.minCodePoints(12),
  v.maxCodePoints(1600),
)

export type GroupArn = v.InferOutput<typeof GroupArnSchema>

export const GroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_\.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(300),
)

export type GroupName = v.InferOutput<typeof GroupNameSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\sa-zA-Z0-9_\.-]*/),
  v.maxCodePoints(1024),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const GroupSchema = v.pipe(
  v.object({
    GroupArn: v.intersect([
      GroupArnSchema,
      v.pipe(v.any(), v.description('The ARN of the resource group.')),
    ]),
    Name: v.intersect([
      GroupNameSchema,
      v.pipe(v.any(), v.description('The name of the resource group.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the resource group.')),
      ]),
    ),
  }),
  v.description(
    '<p>A resource group that contains Amazon Web Services resources. You can assign resources to the group by associating either of the following elements with the group:</p> <ul> <li> <p> <a>ResourceQuery</a> - Use a resource query to specify a set of tag keys and values. All resources in the same Amazon Web Services Region and Amazon Web Services account that have those keys with the same values are included in the group. You can add a resource query when you create the group, or later by using the <a>PutGroupConfiguration</a> operation.</p> </li> <li> <p> <a>GroupConfiguration</a> - Use a service configuration to associate the group with an Amazon Web Services service. The configuration specifies which resource types can be included in the group.</p> </li> </ul>',
  ),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const QueryTypeSchema = v.picklist(['TAG_FILTERS_1_0', 'CLOUDFORMATION_STACK_1_0'])

export type QueryType = v.InferOutput<typeof QueryTypeSchema>

export const QuerySchema = v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(4096))

export type Query = v.InferOutput<typeof QuerySchema>

export const ResourceQuerySchema = v.pipe(
  v.object({
    Type: v.intersect([
      QueryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
        ),
      ),
    ]),
    Query: v.intersect([
      QuerySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
  ),
)

export type ResourceQuery = v.InferOutput<typeof ResourceQuerySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsSchema = v.record(v.string(), TagValueSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const GroupConfigurationTypeSchema = v.pipe(
  v.string(),
  v.regex(/AWS::[a-zA-Z0-9]+::[a-zA-Z0-9]+/),
  v.maxCodePoints(40),
)

export type GroupConfigurationType = v.InferOutput<typeof GroupConfigurationTypeSchema>

export const GroupConfigurationParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-z-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(80),
)

export type GroupConfigurationParameterName = v.InferOutput<
  typeof GroupConfigurationParameterNameSchema
>

export const GroupConfigurationParameterValueSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:\/\._-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type GroupConfigurationParameterValue = v.InferOutput<
  typeof GroupConfigurationParameterValueSchema
>

export const GroupConfigurationParameterValueListSchema = v.array(
  GroupConfigurationParameterValueSchema,
)

export type GroupConfigurationParameterValueList = v.InferOutput<
  typeof GroupConfigurationParameterValueListSchema
>

export const GroupConfigurationParameterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      GroupConfigurationParameterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the group configuration parameter. For the list of parameters that you can use with each configuration item type, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
        ),
      ),
    ]),
    Values: v.optional(
      v.intersect([
        GroupConfigurationParameterValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value or values to be used for the specified parameter. For the list of values you can use with each parameter, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A parameter for a group configuration item. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  ),
)

export type GroupConfigurationParameter = v.InferOutput<typeof GroupConfigurationParameterSchema>

export const GroupParameterListSchema = v.array(GroupConfigurationParameterSchema)

export type GroupParameterList = v.InferOutput<typeof GroupParameterListSchema>

export const GroupConfigurationItemSchema = v.pipe(
  v.object({
    Type: v.intersect([
      GroupConfigurationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the type of group configuration item. Each item must have a unique value for <code>type</code>. For the list of types that you can specify for a configuration item, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
        ),
      ),
    ]),
    Parameters: v.optional(
      v.intersect([
        GroupParameterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of parameters for this group configuration item. For the list of parameters that you can use with each configuration item type, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An item in a group configuration. A group service configuration can have one or more items. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  ),
)

export type GroupConfigurationItem = v.InferOutput<typeof GroupConfigurationItemSchema>

export const GroupConfigurationListSchema = v.pipe(
  v.array(GroupConfigurationItemSchema),
  v.maxLength(2),
)

export type GroupConfigurationList = v.InferOutput<typeof GroupConfigurationListSchema>

export const GroupConfigurationStatusSchema = v.picklist([
  'UPDATING',
  'UPDATE_COMPLETE',
  'UPDATE_FAILED',
])

export type GroupConfigurationStatus = v.InferOutput<typeof GroupConfigurationStatusSchema>

export const GroupConfigurationFailureReasonSchema = v.string()

export type GroupConfigurationFailureReason = v.InferOutput<
  typeof GroupConfigurationFailureReasonSchema
>

export const GroupConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Configuration: v.intersect([
        GroupConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description('The configuration currently associated with the group and in effect.'),
        ),
      ]),
      ProposedConfiguration: v.intersect([
        GroupConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If present, the new configuration that is in the process of being applied to the group.',
          ),
        ),
      ]),
      Status: v.intersect([
        GroupConfigurationStatusSchema,
        v.pipe(
          v.any(),
          v.description('The current status of an attempt to update the group configuration.'),
        ),
      ]),
      FailureReason: v.intersect([
        GroupConfigurationFailureReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'If present, the reason why a request to update the group configuration failed.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A service configuration associated with a resource group. The configuration options are determined by the Amazon Web Services service that defines the <code>Type</code>, and specifies which resources can be included in the group. You can add a service configuration when you create the group by using <a>CreateGroup</a>, or later by using the <a>PutGroupConfiguration</a> operation. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  ),
)

export type GroupConfiguration = v.InferOutput<typeof GroupConfigurationSchema>

export const CreateGroupOutputSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupSchema,
      v.pipe(v.any(), v.description('The description of the resource group.')),
    ]),
    ResourceQuery: v.intersect([
      ResourceQuerySchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource query associated with the group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>. ',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The tags associated with the group.')),
    ]),
    GroupConfiguration: v.intersect([
      GroupConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The service configuration associated with the resource group. For details about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.',
        ),
      ),
    ]),
  }),
)

export type CreateGroupOutput = v.InferOutput<typeof CreateGroupOutputSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const MethodNotAllowedExceptionSchema = v.any()

export type MethodNotAllowedException = v.InferOutput<typeof MethodNotAllowedExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const DeleteGroupOutputSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupSchema,
      v.pipe(v.any(), v.description('A full description of the deleted resource group.')),
    ]),
  }),
)

export type DeleteGroupOutput = v.InferOutput<typeof DeleteGroupOutputSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const GroupLifecycleEventsDesiredStatusSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type GroupLifecycleEventsDesiredStatus = v.InferOutput<
  typeof GroupLifecycleEventsDesiredStatusSchema
>

export const GroupLifecycleEventsStatusSchema = v.picklist([
  'ACTIVE',
  'INACTIVE',
  'IN_PROGRESS',
  'ERROR',
])

export type GroupLifecycleEventsStatus = v.InferOutput<typeof GroupLifecycleEventsStatusSchema>

export const GroupLifecycleEventsStatusMessageSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type GroupLifecycleEventsStatusMessage = v.InferOutput<
  typeof GroupLifecycleEventsStatusMessageSchema
>

export const AccountSettingsSchema = v.pipe(
  v.partial(
    v.object({
      GroupLifecycleEventsDesiredStatus: v.intersect([
        GroupLifecycleEventsDesiredStatusSchema,
        v.pipe(
          v.any(),
          v.description('The desired target status of the group lifecycle events feature. If'),
        ),
      ]),
      GroupLifecycleEventsStatus: v.intersect([
        GroupLifecycleEventsStatusSchema,
        v.pipe(v.any(), v.description('The current status of the group lifecycle events feature.')),
      ]),
      GroupLifecycleEventsStatusMessage: v.intersect([
        GroupLifecycleEventsStatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The text of any error message occurs during an attempt to turn group lifecycle events on or off.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The Resource Groups settings for this Amazon Web Services account.'),
)

export type AccountSettings = v.InferOutput<typeof AccountSettingsSchema>

export const GetAccountSettingsOutputSchema = v.partial(
  v.object({
    AccountSettings: v.intersect([
      AccountSettingsSchema,
      v.pipe(
        v.any(),
        v.description('The current settings for the optional features in Resource Groups.'),
      ),
    ]),
  }),
)

export type GetAccountSettingsOutput = v.InferOutput<typeof GetAccountSettingsOutputSchema>

export const GetGroupOutputSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains the metadata details for the specified resource group. Use <a>GetGroupQuery</a> and <a>GetGroupConfiguration</a> to get those additional details of the resource group.',
        ),
      ),
    ]),
  }),
)

export type GetGroupOutput = v.InferOutput<typeof GetGroupOutputSchema>

export const GetGroupConfigurationOutputSchema = v.partial(
  v.object({
    GroupConfiguration: v.intersect([
      GroupConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that describes the service configuration attached with the specified group. For details about the service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.',
        ),
      ),
    ]),
  }),
)

export type GetGroupConfigurationOutput = v.InferOutput<typeof GetGroupConfigurationOutputSchema>

export const GroupQuerySchema = v.pipe(
  v.object({
    GroupName: v.intersect([
      GroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the resource group that is associated with the specified resource query.',
        ),
      ),
    ]),
    ResourceQuery: v.intersect([
      ResourceQuerySchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource query that determines which Amazon Web Services resources are members of the associated resource group.',
        ),
      ),
    ]),
  }),
  v.description(
    'A mapping of a query attached to a resource group that determines the Amazon Web Services resources that are members of the group.',
  ),
)

export type GroupQuery = v.InferOutput<typeof GroupQuerySchema>

export const GetGroupQueryOutputSchema = v.partial(
  v.object({
    GroupQuery: v.intersect([
      GroupQuerySchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource query associated with the specified group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>.',
        ),
      ),
    ]),
  }),
)

export type GetGroupQueryOutput = v.InferOutput<typeof GetGroupQueryOutputSchema>

export const GetTagsOutputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      GroupArnSchema,
      v.pipe(v.any(), v.description('The ARN of the tagged resource group.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The tags associated with the specified resource group.')),
    ]),
  }),
)

export type GetTagsOutput = v.InferOutput<typeof GetTagsOutputSchema>

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[a-z]+)*:[a-z0-9\-]*:([a-z]{2}(-[a-z]+)+-\d{1})?:([0-9]{12})?:.+/),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ResourceArnListSchema = v.pipe(
  v.array(ResourceArnSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type ResourceArnList = v.InferOutput<typeof ResourceArnListSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const ErrorCodeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const FailedResourceSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the resource that failed to be added or removed.'),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('The error message text associated with the failure.')),
      ]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(v.any(), v.description('The error code associated with the failure.')),
      ]),
    }),
  ),
  v.description('A resource that failed to be added to or removed from a group.'),
)

export type FailedResource = v.InferOutput<typeof FailedResourceSchema>

export const FailedResourceListSchema = v.array(FailedResourceSchema)

export type FailedResourceList = v.InferOutput<typeof FailedResourceListSchema>

export const PendingResourceSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon resource name (ARN) of the resource that's in a pending state.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "A structure that identifies a resource that is currently pending addition to the group as a member. Adding a resource to a resource group happens asynchronously as a background task and this one isn't completed yet.",
  ),
)

export type PendingResource = v.InferOutput<typeof PendingResourceSchema>

export const PendingResourceListSchema = v.array(PendingResourceSchema)

export type PendingResourceList = v.InferOutput<typeof PendingResourceListSchema>

export const GroupResourcesOutputSchema = v.partial(
  v.object({
    Succeeded: v.intersect([
      ResourceArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of ARNs of the resources that this operation successfully added to the group.',
        ),
      ),
    ]),
    Failed: v.intersect([
      FailedResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of ARNs of any resources that this operation failed to add to the group.',
        ),
      ),
    ]),
    Pending: v.intersect([
      PendingResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of ARNs of any resources that this operation is still in the process adding to the group. These pending additions continue asynchronously. You can check the status of pending additions by using the <code> <a>ListGroupResources</a> </code> operation, and checking the <code>Resources</code> array in the response and the <code>Status</code> field of each object in that array. ',
        ),
      ),
    ]),
  }),
)

export type GroupResourcesOutput = v.InferOutput<typeof GroupResourcesOutputSchema>

export const ResourceTypeSchema = v.pipe(v.string(), v.regex(/AWS::[a-zA-Z0-9]+::\w+/))

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN of a resource.')),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource type of a resource, such as <code>AWS::EC2::Instance</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A structure that contains the ARN of a resource and its resource type.'),
)

export type ResourceIdentifier = v.InferOutput<typeof ResourceIdentifierSchema>

export const ResourceStatusValueSchema = v.literal('PENDING')

export type ResourceStatusValue = v.InferOutput<typeof ResourceStatusValueSchema>

export const ResourceStatusSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceStatusValueSchema,
        v.pipe(v.any(), v.description('The current status.')),
      ]),
    }),
  ),
  v.description(
    "A structure that identifies the current group membership status for a resource. Adding a resource to a resource group is performed asynchronously as a background task. A <code>PENDING</code> status indicates, for this resource, that the process isn't completed yet.",
  ),
)

export type ResourceStatus = v.InferOutput<typeof ResourceStatusSchema>

export const ListGroupResourcesItemSchema = v.pipe(
  v.partial(
    v.object({
      Identifier: ResourceIdentifierSchema,
      Status: v.intersect([
        ResourceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A structure that contains the status of this resource's membership in the group.</p> <note> <p>This field is present in the response only if the group is of type <code>AWS::EC2::HostManagement</code>.</p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A structure returned by the <a>ListGroupResources</a> operation that contains identity and group membership status information for one of the resources in the group.',
  ),
)

export type ListGroupResourcesItem = v.InferOutput<typeof ListGroupResourcesItemSchema>

export const ListGroupResourcesItemListSchema = v.array(ListGroupResourcesItemSchema)

export type ListGroupResourcesItemList = v.InferOutput<typeof ListGroupResourcesItemListSchema>

export const ResourceIdentifierListSchema = v.array(ResourceIdentifierSchema)

export type ResourceIdentifierList = v.InferOutput<typeof ResourceIdentifierListSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9+\/]*={0,2}$/),
  v.minCodePoints(0),
  v.maxCodePoints(8192),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const QueryErrorCodeSchema = v.picklist([
  'CLOUDFORMATION_STACK_INACTIVE',
  'CLOUDFORMATION_STACK_NOT_EXISTING',
  'CLOUDFORMATION_STACK_UNASSUMABLE_ROLE',
])

export type QueryErrorCode = v.InferOutput<typeof QueryErrorCodeSchema>

export const QueryErrorMessageSchema = v.string()

export type QueryErrorMessage = v.InferOutput<typeof QueryErrorMessageSchema>

export const QueryErrorSchema = v.pipe(
  v.partial(
    v.object({
      ErrorCode: v.intersect([
        QueryErrorCodeSchema,
        v.pipe(v.any(), v.description('Specifies the error code that was raised.')),
      ]),
      Message: v.intersect([
        QueryErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A message that explains the <code>ErrorCode</code> value. Messages might state that the specified CloudFront stack does not exist (or no longer exists). For <code>CLOUDFORMATION_STACK_INACTIVE</code>, the message typically states that the CloudFront stack has a status that is not (or no longer) active, such as <code>CREATE_FAILED</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A two-part error structure that can occur in <code>ListGroupResources</code> or <code>SearchResources</code> operations on CloudFront stack-based queries. The error occurs if the CloudFront stack on which the query is based either does not exist, or has a status that renders the stack inactive. A <code>QueryError</code> occurrence does not necessarily mean that Resource Groups could not complete the operation, but the resulting group might have no member resources.',
  ),
)

export type QueryError = v.InferOutput<typeof QueryErrorSchema>

export const QueryErrorListSchema = v.array(QueryErrorSchema)

export type QueryErrorList = v.InferOutput<typeof QueryErrorListSchema>

export const ListGroupResourcesOutputSchema = v.partial(
  v.object({
    Resources: v.intersect([
      ListGroupResourcesItemListSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of resources from which you can determine each resource's identity, type, and group membership status.",
        ),
      ),
    ]),
    ResourceIdentifiers: v.intersect([
      ResourceIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<important> <p> <b> <i>Deprecated - don't use this parameter. Use the <code>Resources</code> response field instead.</i> </b> </p> </important>This field is deprecated, use Resources instead.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        ),
      ),
    ]),
    QueryErrors: v.intersect([
      QueryErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>QueryError</code> objects. Each error is an object that contains <code>ErrorCode</code> and <code>Message</code> structures. Possible values for <code>ErrorCode</code> are <code>CLOUDFORMATION_STACK_INACTIVE</code> and <code>CLOUDFORMATION_STACK_NOT_EXISTING</code>.',
        ),
      ),
    ]),
  }),
)

export type ListGroupResourcesOutput = v.InferOutput<typeof ListGroupResourcesOutputSchema>

export const ResourceFilterNameSchema = v.literal('resource-type')

export type ResourceFilterName = v.InferOutput<typeof ResourceFilterNameSchema>

export const ResourceFilterValueSchema = v.pipe(
  v.string(),
  v.regex(/AWS::[a-zA-Z0-9]+::[a-zA-Z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ResourceFilterValue = v.InferOutput<typeof ResourceFilterValueSchema>

export const ResourceFilterValuesSchema = v.pipe(
  v.array(ResourceFilterValueSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type ResourceFilterValues = v.InferOutput<typeof ResourceFilterValuesSchema>

export const ResourceFilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ResourceFilterNameSchema,
      v.pipe(v.any(), v.description('The name of the filter. Filter names are case-sensitive.')),
    ]),
    Values: v.intersect([
      ResourceFilterValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more filter values. Allowed filter values vary by resource filter name, and are case-sensitive.',
        ),
      ),
    ]),
  }),
  v.description(
    'A filter name and value pair that is used to obtain more specific results from a list of resources.',
  ),
)

export type ResourceFilter = v.InferOutput<typeof ResourceFilterSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const GroupIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      GroupName: v.intersect([
        GroupNameSchema,
        v.pipe(v.any(), v.description('The name of the resource group.')),
      ]),
      GroupArn: v.intersect([
        GroupArnSchema,
        v.pipe(v.any(), v.description('The ARN of the resource group.')),
      ]),
    }),
  ),
  v.description('The unique identifiers for a resource group.'),
)

export type GroupIdentifier = v.InferOutput<typeof GroupIdentifierSchema>

export const GroupIdentifierListSchema = v.array(GroupIdentifierSchema)

export type GroupIdentifierList = v.InferOutput<typeof GroupIdentifierListSchema>

export const GroupListSchema = v.array(GroupSchema)

export type GroupList = v.InferOutput<typeof GroupListSchema>

export const ListGroupsOutputSchema = v.partial(
  v.object({
    GroupIdentifiers: v.intersect([
      GroupIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <a>GroupIdentifier</a> objects. Each identifier is an object that contains both the <code>Name</code> and the <code>GroupArn</code>.',
        ),
      ),
    ]),
    Groups: v.intersect([
      GroupListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<important> <p> <i> <b>Deprecated - don't use this field. Use the <code>GroupIdentifiers</code> response field instead.</b> </i> </p> </important>This field is deprecated, use GroupIdentifiers instead.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        ),
      ),
    ]),
  }),
)

export type ListGroupsOutput = v.InferOutput<typeof ListGroupsOutputSchema>

export const GroupFilterNameSchema = v.picklist(['resource-type', 'configuration-type'])

export type GroupFilterName = v.InferOutput<typeof GroupFilterNameSchema>

export const GroupFilterValueSchema = v.pipe(
  v.string(),
  v.regex(/AWS::(AllSupported|[a-zA-Z0-9]+::[a-zA-Z0-9]+)/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type GroupFilterValue = v.InferOutput<typeof GroupFilterValueSchema>

export const GroupFilterValuesSchema = v.pipe(
  v.array(GroupFilterValueSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type GroupFilterValues = v.InferOutput<typeof GroupFilterValuesSchema>

export const GroupFilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      GroupFilterNameSchema,
      v.pipe(v.any(), v.description('The name of the filter. Filter names are case-sensitive.')),
    ]),
    Values: v.intersect([
      GroupFilterValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more filter values. Allowed filter values vary by group filter name, and are case-sensitive.',
        ),
      ),
    ]),
  }),
  v.description(
    'A filter collection that you can use to restrict the results from a <code>List</code> operation to only those you want to include.',
  ),
)

export type GroupFilter = v.InferOutput<typeof GroupFilterSchema>

export const PutGroupConfigurationOutputSchema = v.partial(v.object({}))

export type PutGroupConfigurationOutput = v.InferOutput<typeof PutGroupConfigurationOutputSchema>

export const SearchResourcesOutputSchema = v.partial(
  v.object({
    ResourceIdentifiers: v.intersect([
      ResourceIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARNs and resource types of resources that are members of the group that you specified.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        ),
      ),
    ]),
    QueryErrors: v.intersect([
      QueryErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of <code>QueryError</code> objects. Each error is an object that contains <code>ErrorCode</code> and <code>Message</code> structures.</p> <p>Possible values for <code>ErrorCode</code>:</p> <ul> <li> <p> <code>CLOUDFORMATION_STACK_INACTIVE</code> </p> </li> <li> <p> <code>CLOUDFORMATION_STACK_NOT_EXISTING</code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type SearchResourcesOutput = v.InferOutput<typeof SearchResourcesOutputSchema>

export const TagOutputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      GroupArnSchema,
      v.pipe(v.any(), v.description('The ARN of the tagged resource.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description('The tags that have been added to the specified resource group.'),
      ),
    ]),
  }),
)

export type TagOutput = v.InferOutput<typeof TagOutputSchema>

export const UngroupResourcesOutputSchema = v.partial(
  v.object({
    Succeeded: v.intersect([
      ResourceArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of resources that were successfully removed from the group by this operation.',
        ),
      ),
    ]),
    Failed: v.intersect([
      FailedResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of any resources that failed to be removed from the group by this operation.',
        ),
      ),
    ]),
    Pending: v.intersect([
      PendingResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of any resources that are still in the process of being removed from the group by this operation. These pending removals continue asynchronously. You can check the status of pending removals by using the <code> <a>ListGroupResources</a> </code> operation. After the resource is successfully removed, it no longer appears in the response.',
        ),
      ),
    ]),
  }),
)

export type UngroupResourcesOutput = v.InferOutput<typeof UngroupResourcesOutputSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagOutputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      GroupArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the resource group from which tags have been removed.'),
      ),
    ]),
    Keys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('The keys of the tags that were removed.')),
    ]),
  }),
)

export type UntagOutput = v.InferOutput<typeof UntagOutputSchema>

export const UpdateAccountSettingsOutputSchema = v.partial(
  v.object({
    AccountSettings: v.intersect([
      AccountSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that displays the status of the optional features in the account.',
        ),
      ),
    ]),
  }),
)

export type UpdateAccountSettingsOutput = v.InferOutput<typeof UpdateAccountSettingsOutputSchema>

export const UpdateGroupOutputSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupSchema,
      v.pipe(v.any(), v.description('The update description of the resource group.')),
    ]),
  }),
)

export type UpdateGroupOutput = v.InferOutput<typeof UpdateGroupOutputSchema>

export const UpdateGroupQueryOutputSchema = v.partial(
  v.object({
    GroupQuery: v.intersect([
      GroupQuerySchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated resource query associated with the resource group after the update.',
        ),
      ),
    ]),
  }),
)

export type UpdateGroupQueryOutput = v.InferOutput<typeof UpdateGroupQueryOutputSchema>

export const CreateGroupInputSchema = v.object({
  Name: v.intersect([
    GroupNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "The name of the group, which is the identifier of the group in other operations. You can't change the name of a resource group after you create it. A resource group name can consist of letters, numbers, hyphens, periods, and underscores. The name cannot start with <code>AWS</code> or <code>aws</code>; these are reserved. A resource group name must be unique within each Amazon Web Services Region in your Amazon Web Services account.",
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The description of the resource group. Descriptions can consist of letters, numbers, hyphens, underscores, periods, and spaces.',
        ),
      ),
    ]),
  ),
  ResourceQuery: v.optional(
    v.intersect([
      ResourceQuerySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The resource query that determines which Amazon Web Services resources are members of this group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>. </p> <note> <p>A resource group can contain either a <code>ResourceQuery</code> or a <code>Configuration</code>, but not both.</p> </note>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description('The tags to add to the group. A tag is key-value pair string.'),
      ),
    ]),
  ),
  Configuration: v.optional(
    v.intersect([
      GroupConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements. For details about the syntax of service configurations, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateGroupInput = v.InferOutput<typeof CreateGroupInputSchema>

export const GroupStringSchema = v.pipe(
  v.string(),
  v.regex(
    /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type GroupString = v.InferOutput<typeof GroupStringSchema>

export const DeleteGroupInputSchema = v.partial(
  v.object({
    GroupName: v.intersect([
      GroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "Deprecated - don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Group: v.intersect([
      GroupStringSchema,
      v.pipe(v.any(), v.description('The name or the ARN of the resource group to delete.')),
    ]),
  }),
)

export type DeleteGroupInput = v.InferOutput<typeof DeleteGroupInputSchema>

export const GetGroupConfigurationInputSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or the ARN of the resource group for which you want to retrive the service configuration.',
        ),
      ),
    ]),
  }),
)

export type GetGroupConfigurationInput = v.InferOutput<typeof GetGroupConfigurationInputSchema>

export const GetGroupInputSchema = v.partial(
  v.object({
    GroupName: v.intersect([
      GroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "Deprecated - don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Group: v.intersect([
      GroupStringSchema,
      v.pipe(v.any(), v.description('The name or the ARN of the resource group to retrieve.')),
    ]),
  }),
)

export type GetGroupInput = v.InferOutput<typeof GetGroupInputSchema>

export const GetGroupQueryInputSchema = v.partial(
  v.object({
    GroupName: v.intersect([
      GroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Group: v.intersect([
      GroupStringSchema,
      v.pipe(v.any(), v.description('The name or the ARN of the resource group to query.')),
    ]),
  }),
)

export type GetGroupQueryInput = v.InferOutput<typeof GetGroupQueryInputSchema>

export const GetTagsInputSchema = v.partial(v.object({}))

export type GetTagsInput = v.InferOutput<typeof GetTagsInputSchema>

export const GroupFilterListSchema = v.array(GroupFilterSchema)

export type GroupFilterList = v.InferOutput<typeof GroupFilterListSchema>

export const GroupResourcesInputSchema = v.object({
  Group: v.intersect([
    GroupStringSchema,
    v.pipe(
      v.any(),
      v.description('The name or the ARN of the resource group to add resources to.'),
    ),
  ]),
  ResourceArns: v.intersect([
    ResourceArnListSchema,
    v.pipe(v.any(), v.description('The list of ARNs of the resources to be added to the group. ')),
  ]),
})

export type GroupResourcesInput = v.InferOutput<typeof GroupResourcesInputSchema>

export const ResourceFilterListSchema = v.array(ResourceFilterSchema)

export type ResourceFilterList = v.InferOutput<typeof ResourceFilterListSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListGroupResourcesInputSchema = v.partial(
  v.object({
    GroupName: v.intersect([
      GroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<important> <p> <i> <b>Deprecated - don't use this parameter. Use the <code>Group</code> request field instead.</b> </i> </p> </important>This field is deprecated, use Group instead.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Group: v.intersect([
      GroupStringSchema,
      v.pipe(v.any(), v.description('The name or the ARN of the resource group')),
    ]),
    Filters: v.intersect([
      ResourceFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Filters, formatted as <a>ResourceFilter</a> objects, that you want to apply to a <code>ListGroupResources</code> operation. Filters the results to include only those of the specified resource types.</p> <ul> <li> <p> <code>resource-type</code> - Filter resources by their type. Specify up to five resource types in the format <code>AWS::ServiceCode::ResourceType</code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>. </p> </li> </ul> <p>When you specify a <code>resource-type</code> filter for <code>ListGroupResources</code>, Resource Groups validates your filter resource types against the types that are defined in the query associated with the group. For example, if a group contains only S3 buckets because its query specifies only that resource type, but your <code>resource-type</code> filter includes EC2 instances, AWS Resource Groups does not filter for EC2 instances. In this case, a <code>ListGroupResources</code> request returns a <code>BadRequestException</code> error with a message similar to the following:</p> <p> <code>The resource types specified as filters in the request are not valid.</code> </p> <p>The error includes a list of resource types that failed the validation because they are not part of the query associated with the group. This validation doesn't occur when the group query specifies <code>AWS::AllSupported</code>, because a group based on such a query can contain any of the allowed resource types for the query type (tag-based or Amazon CloudFront stack-based queries).</p>",
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        ),
      ),
    ]),
  }),
)

export type ListGroupResourcesInput = v.InferOutput<typeof ListGroupResourcesInputSchema>

export const ListGroupsInputSchema = v.partial(
  v.object({
    Filters: v.intersect([
      GroupFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type ListGroupsInput = v.InferOutput<typeof ListGroupsInputSchema>

export const PutGroupConfigurationInputSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the resource group with the configuration that you want to update.',
        ),
      ),
    ]),
    Configuration: v.intersect([
      GroupConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new configuration to associate with the specified group. A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements.</p> <p>For information about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type PutGroupConfigurationInput = v.InferOutput<typeof PutGroupConfigurationInputSchema>

export const SearchResourcesInputSchema = v.object({
  ResourceQuery: v.intersect([
    ResourceQuerySchema,
    v.pipe(
      v.any(),
      v.description(
        'The search query, using the same formats that are supported for resource group definition. For more information, see <a>CreateGroup</a>.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        ),
      ),
    ]),
  ),
})

export type SearchResourcesInput = v.InferOutput<typeof SearchResourcesInputSchema>

export const TagInputSchema = v.object({
  Tags: v.intersect([
    TagsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The tags to add to the specified resource group. A tag is a string-to-string map of key-value pairs.',
      ),
    ),
  ]),
})

export type TagInput = v.InferOutput<typeof TagInputSchema>

export const UngroupResourcesInputSchema = v.object({
  Group: v.intersect([
    GroupStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or the ARN of the resource group from which to remove the resources.',
      ),
    ),
  ]),
  ResourceArns: v.intersect([
    ResourceArnListSchema,
    v.pipe(v.any(), v.description('The ARNs of the resources to be removed from the group.')),
  ]),
})

export type UngroupResourcesInput = v.InferOutput<typeof UngroupResourcesInputSchema>

export const UntagInputSchema = v.object({
  Keys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The keys of the tags to be removed.')),
  ]),
})

export type UntagInput = v.InferOutput<typeof UntagInputSchema>

export const UpdateAccountSettingsInputSchema = v.partial(
  v.object({
    GroupLifecycleEventsDesiredStatus: v.intersect([
      GroupLifecycleEventsDesiredStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
        ),
      ),
    ]),
  }),
)

export type UpdateAccountSettingsInput = v.InferOutput<typeof UpdateAccountSettingsInputSchema>

export const UpdateGroupInputSchema = v.partial(
  v.object({
    GroupName: v.intersect([
      GroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Group: v.intersect([
      GroupStringSchema,
      v.pipe(v.any(), v.description('The name or the ARN of the resource group to modify.')),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
        ),
      ),
    ]),
  }),
)

export type UpdateGroupInput = v.InferOutput<typeof UpdateGroupInputSchema>

export const UpdateGroupQueryInputSchema = v.object({
  GroupName: v.optional(
    v.intersect([
      GroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Group: v.optional(
    v.intersect([
      GroupStringSchema,
      v.pipe(v.any(), v.description('The name or the ARN of the resource group to query.')),
    ]),
  ),
  ResourceQuery: v.intersect([
    ResourceQuerySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The resource query to determine which Amazon Web Services resources are members of this resource group.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
      ),
    ),
  ]),
})

export type UpdateGroupQueryInput = v.InferOutput<typeof UpdateGroupQueryInputSchema>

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

export const postGroupsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\.-]+/), v.minCodePoints(1), v.maxCodePoints(300)),
      v.description(
        "The name of the group, which is the identifier of the group in other operations. You can't change the name of a resource group after you create it. A resource group name can consist of letters, numbers, hyphens, periods, and underscores. The name cannot start with <code>AWS</code> or <code>aws</code>; these are reserved. A resource group name must be unique within each Amazon Web Services Region in your Amazon Web Services account.",
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\sa-zA-Z0-9_\.-]*/), v.maxCodePoints(1024)),
        v.description(
          'The description of the resource group. Descriptions can consist of letters, numbers, hyphens, underscores, periods, and spaces.',
        ),
      ),
    ),
    ResourceQuery: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Type: v.intersect([
              QueryTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
                ),
              ),
            ]),
            Query: v.intersect([
              QuerySchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags to add to the group. A tag is key-value pair string.'),
      ),
    ),
    Configuration: v.optional(
      v.pipe(
        v.pipe(v.array(GroupConfigurationItemSchema), v.maxLength(2)),
        v.description(
          '<p>A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements. For details about the syntax of service configurations, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
        ),
      ),
    ),
  }),
  response: CreateGroupOutputSchema,
})

export const postDeleteGroupHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      GroupName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\.-]+/), v.minCodePoints(1), v.maxCodePoints(300)),
        v.description("Deprecated - don't use this parameter. Use <code>Group</code> instead."),
      ),
      Group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        v.description('The name or the ARN of the resource group to delete.'),
      ),
    }),
  ),
  response: DeleteGroupOutputSchema,
})

export const postGetAccountSettingsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetAccountSettingsOutputSchema,
})

export const postGetGroupHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      GroupName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\.-]+/), v.minCodePoints(1), v.maxCodePoints(300)),
        v.description("Deprecated - don't use this parameter. Use <code>Group</code> instead."),
      ),
      Group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        v.description('The name or the ARN of the resource group to retrieve.'),
      ),
    }),
  ),
  response: GetGroupOutputSchema,
})

export const postGetGroupConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        v.description(
          'The name or the ARN of the resource group for which you want to retrive the service configuration.',
        ),
      ),
    }),
  ),
  response: GetGroupConfigurationOutputSchema,
})

export const postGetGroupQueryHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      GroupName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\.-]+/), v.minCodePoints(1), v.maxCodePoints(300)),
        v.description("Don't use this parameter. Use <code>Group</code> instead."),
      ),
      Group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        v.description('The name or the ARN of the resource group to query.'),
      ),
    }),
  ),
  response: GetGroupQueryOutputSchema,
})

export const getResourcesArnTagsHandler = defineHandler({
  param: v.object({
    Arn: v.pipe(
      v.string(),
      v.regex(
        /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
      ),
      v.minCodePoints(12),
      v.maxCodePoints(1600),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetTagsOutputSchema,
})

export const putResourcesArnTagsHandler = defineHandler({
  param: v.object({
    Arn: v.pipe(
      v.string(),
      v.regex(
        /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
      ),
      v.minCodePoints(12),
      v.maxCodePoints(1600),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        'The tags to add to the specified resource group. A tag is a string-to-string map of key-value pairs.',
      ),
    ),
  }),
  response: TagOutputSchema,
})

export const patchResourcesArnTagsHandler = defineHandler({
  param: v.object({
    Arn: v.pipe(
      v.string(),
      v.regex(
        /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
      ),
      v.minCodePoints(12),
      v.maxCodePoints(1600),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Keys: v.pipe(v.array(TagKeySchema), v.description('The keys of the tags to be removed.')),
  }),
  response: UntagOutputSchema,
})

export const postResourcesSearchHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ResourceQuery: v.pipe(
      v.partial(
        v.object({
          Type: v.intersect([
            QueryTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
              ),
            ),
          ]),
          Query: v.intersect([
            QuerySchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        v.description(
          'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9+\/]*={0,2}$/),
          v.minCodePoints(0),
          v.maxCodePoints(8192),
        ),
        v.description(
          "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        ),
      ),
    ),
  }),
  response: SearchResourcesOutputSchema,
})

export const postGroupResourcesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Group: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(1600),
      ),
      v.description('The name or the ARN of the resource group to add resources to.'),
    ),
    ResourceArns: v.pipe(
      v.pipe(v.array(ResourceArnSchema), v.minLength(1), v.maxLength(10)),
      v.description('The list of ARNs of the resources to be added to the group. '),
    ),
  }),
  response: GroupResourcesOutputSchema,
})

export const postListGroupResourcesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      GroupName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\.-]+/), v.minCodePoints(1), v.maxCodePoints(300)),
        v.description(
          "<important> <p> <i> <b>Deprecated - don't use this parameter. Use the <code>Group</code> request field instead.</b> </i> </p> </important>",
        ),
      ),
      Group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        v.description('The name or the ARN of the resource group'),
      ),
      Filters: v.pipe(
        v.array(ResourceFilterSchema),
        v.description(
          "<p>Filters, formatted as <a>ResourceFilter</a> objects, that you want to apply to a <code>ListGroupResources</code> operation. Filters the results to include only those of the specified resource types.</p> <ul> <li> <p> <code>resource-type</code> - Filter resources by their type. Specify up to five resource types in the format <code>AWS::ServiceCode::ResourceType</code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>. </p> </li> </ul> <p>When you specify a <code>resource-type</code> filter for <code>ListGroupResources</code>, Resource Groups validates your filter resource types against the types that are defined in the query associated with the group. For example, if a group contains only S3 buckets because its query specifies only that resource type, but your <code>resource-type</code> filter includes EC2 instances, AWS Resource Groups does not filter for EC2 instances. In this case, a <code>ListGroupResources</code> request returns a <code>BadRequestException</code> error with a message similar to the following:</p> <p> <code>The resource types specified as filters in the request are not valid.</code> </p> <p>The error includes a list of resource types that failed the validation because they are not part of the query associated with the group. This validation doesn't occur when the group query specifies <code>AWS::AllSupported</code>, because a group based on such a query can contain any of the allowed resource types for the query type (tag-based or Amazon CloudFront stack-based queries).</p>",
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        v.description(
          'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9+\/]*={0,2}$/),
          v.minCodePoints(0),
          v.maxCodePoints(8192),
        ),
        v.description(
          "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        ),
      ),
    }),
  ),
  response: ListGroupResourcesOutputSchema,
})

export const postGroupsListHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      nextToken: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9+\/]*={0,2}$/),
        v.minCodePoints(0),
        v.maxCodePoints(8192),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Filters: v.pipe(
        v.array(GroupFilterSchema),
        v.description(
          '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
        ),
      ),
    }),
  ),
  response: ListGroupsOutputSchema,
})

export const postPutGroupConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        v.description(
          'The name or ARN of the resource group with the configuration that you want to update.',
        ),
      ),
      Configuration: v.pipe(
        v.pipe(v.array(GroupConfigurationItemSchema), v.maxLength(2)),
        v.description(
          '<p>The new configuration to associate with the specified group. A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements.</p> <p>For information about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
        ),
      ),
    }),
  ),
  response: PutGroupConfigurationOutputSchema,
})

export const postUngroupResourcesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Group: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(1600),
      ),
      v.description(
        'The name or the ARN of the resource group from which to remove the resources.',
      ),
    ),
    ResourceArns: v.pipe(
      v.pipe(v.array(ResourceArnSchema), v.minLength(1), v.maxLength(10)),
      v.description('The ARNs of the resources to be removed from the group.'),
    ),
  }),
  response: UngroupResourcesOutputSchema,
})

export const postUpdateAccountSettingsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      GroupLifecycleEventsDesiredStatus: v.pipe(
        v.picklist(['ACTIVE', 'INACTIVE']),
        v.description(
          'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
        ),
      ),
    }),
  ),
  response: UpdateAccountSettingsOutputSchema,
})

export const postUpdateGroupHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      GroupName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\.-]+/), v.minCodePoints(1), v.maxCodePoints(300)),
        v.description("Don't use this parameter. Use <code>Group</code> instead."),
      ),
      Group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        v.description('The name or the ARN of the resource group to modify.'),
      ),
      Description: v.pipe(
        v.pipe(v.string(), v.regex(/[\sa-zA-Z0-9_\.-]*/), v.maxCodePoints(1024)),
        v.description(
          'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
        ),
      ),
    }),
  ),
  response: UpdateGroupOutputSchema,
})

export const postUpdateGroupQueryHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    GroupName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\.-]+/), v.minCodePoints(1), v.maxCodePoints(300)),
        v.description("Don't use this parameter. Use <code>Group</code> instead."),
      ),
    ),
    Group: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        v.description('The name or the ARN of the resource group to query.'),
      ),
    ),
    ResourceQuery: v.pipe(
      v.partial(
        v.object({
          Type: v.intersect([
            QueryTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
              ),
            ),
          ]),
          Query: v.intersect([
            QuerySchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
      ),
    ),
  }),
  response: UpdateGroupQueryOutputSchema,
})
