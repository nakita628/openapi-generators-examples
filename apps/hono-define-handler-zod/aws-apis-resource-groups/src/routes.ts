import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GroupArnSchema = z
  .string()
  .regex(
    /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
  )
  .min(12)
  .max(1600)

export type GroupArn = z.infer<typeof GroupArnSchema>

export const GroupNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_\.-]+/)
  .min(1)
  .max(300)

export type GroupName = z.infer<typeof GroupNameSchema>

export const DescriptionSchema = z
  .string()
  .regex(/[\sa-zA-Z0-9_\.-]*/)
  .max(1024)

export type Description = z.infer<typeof DescriptionSchema>

export const GroupSchema = z
  .object({
    GroupArn: z.intersection(
      GroupArnSchema,
      z.any().meta({ description: 'The ARN of the resource group.' }),
    ),
    Name: z.intersection(
      GroupNameSchema,
      z.any().meta({ description: 'The name of the resource group.' }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the resource group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A resource group that contains Amazon Web Services resources. You can assign resources to the group by associating either of the following elements with the group:</p> <ul> <li> <p> <a>ResourceQuery</a> - Use a resource query to specify a set of tag keys and values. All resources in the same Amazon Web Services Region and Amazon Web Services account that have those keys with the same values are included in the group. You can add a resource query when you create the group, or later by using the <a>PutGroupConfiguration</a> operation.</p> </li> <li> <p> <a>GroupConfiguration</a> - Use a service configuration to associate the group with an Amazon Web Services service. The configuration specifies which resource types can be included in the group.</p> </li> </ul>',
  })

export type Group = z.infer<typeof GroupSchema>

export const QueryTypeSchema = z.enum(['TAG_FILTERS_1_0', 'CLOUDFORMATION_STACK_1_0'])

export type QueryType = z.infer<typeof QueryTypeSchema>

export const QuerySchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(4096)

export type Query = z.infer<typeof QuerySchema>

export const ResourceQuerySchema = z
  .object({
    Type: z.intersection(
      QueryTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
        }),
    ),
    Query: z.intersection(
      QuerySchema,
      z
        .any()
        .meta({
          description:
            '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
  })

export type ResourceQuery = z.infer<typeof ResourceQuerySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema)

export type Tags = z.infer<typeof TagsSchema>

export const GroupConfigurationTypeSchema = z
  .string()
  .regex(/AWS::[a-zA-Z0-9]+::[a-zA-Z0-9]+/)
  .max(40)

export type GroupConfigurationType = z.infer<typeof GroupConfigurationTypeSchema>

export const GroupConfigurationParameterNameSchema = z
  .string()
  .regex(/[a-z-]+/)
  .min(1)
  .max(80)

export type GroupConfigurationParameterName = z.infer<typeof GroupConfigurationParameterNameSchema>

export const GroupConfigurationParameterValueSchema = z
  .string()
  .regex(/[a-zA-Z0-9:\/\._-]+/)
  .min(1)
  .max(256)

export type GroupConfigurationParameterValue = z.infer<
  typeof GroupConfigurationParameterValueSchema
>

export const GroupConfigurationParameterValueListSchema = z.array(
  GroupConfigurationParameterValueSchema,
)

export type GroupConfigurationParameterValueList = z.infer<
  typeof GroupConfigurationParameterValueListSchema
>

export const GroupConfigurationParameterSchema = z
  .object({
    Name: z.intersection(
      GroupConfigurationParameterNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the group configuration parameter. For the list of parameters that you can use with each configuration item type, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
        }),
    ),
    Values: z
      .intersection(
        GroupConfigurationParameterValueListSchema,
        z
          .any()
          .meta({
            description:
              'The value or values to be used for the specified parameter. For the list of values you can use with each parameter, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A parameter for a group configuration item. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  })

export type GroupConfigurationParameter = z.infer<typeof GroupConfigurationParameterSchema>

export const GroupParameterListSchema = z.array(GroupConfigurationParameterSchema)

export type GroupParameterList = z.infer<typeof GroupParameterListSchema>

export const GroupConfigurationItemSchema = z
  .object({
    Type: z.intersection(
      GroupConfigurationTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the type of group configuration item. Each item must have a unique value for <code>type</code>. For the list of types that you can specify for a configuration item, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
        }),
    ),
    Parameters: z
      .intersection(
        GroupParameterListSchema,
        z
          .any()
          .meta({
            description:
              'A collection of parameters for this group configuration item. For the list of parameters that you can use with each configuration item type, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html#about-slg-types">Supported resource types and parameters</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An item in a group configuration. A group service configuration can have one or more items. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  })

export type GroupConfigurationItem = z.infer<typeof GroupConfigurationItemSchema>

export const GroupConfigurationListSchema = z.array(GroupConfigurationItemSchema).max(2)

export type GroupConfigurationList = z.infer<typeof GroupConfigurationListSchema>

export const GroupConfigurationStatusSchema = z.enum([
  'UPDATING',
  'UPDATE_COMPLETE',
  'UPDATE_FAILED',
])

export type GroupConfigurationStatus = z.infer<typeof GroupConfigurationStatusSchema>

export const GroupConfigurationFailureReasonSchema = z.string()

export type GroupConfigurationFailureReason = z.infer<typeof GroupConfigurationFailureReasonSchema>

export const GroupConfigurationSchema = z
  .object({
    Configuration: z
      .intersection(
        GroupConfigurationListSchema,
        z
          .any()
          .meta({
            description: 'The configuration currently associated with the group and in effect.',
          }),
      )
      .exactOptional(),
    ProposedConfiguration: z
      .intersection(
        GroupConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'If present, the new configuration that is in the process of being applied to the group.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        GroupConfigurationStatusSchema,
        z
          .any()
          .meta({
            description: 'The current status of an attempt to update the group configuration.',
          }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        GroupConfigurationFailureReasonSchema,
        z
          .any()
          .meta({
            description:
              'If present, the reason why a request to update the group configuration failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A service configuration associated with a resource group. The configuration options are determined by the Amazon Web Services service that defines the <code>Type</code>, and specifies which resources can be included in the group. You can add a service configuration when you create the group by using <a>CreateGroup</a>, or later by using the <a>PutGroupConfiguration</a> operation. For details about group service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for resource groups</a>.',
  })

export type GroupConfiguration = z.infer<typeof GroupConfigurationSchema>

export const CreateGroupOutputSchema = z.object({
  Group: z
    .intersection(
      GroupSchema,
      z.any().meta({ description: 'The description of the resource group.' }),
    )
    .exactOptional(),
  ResourceQuery: z
    .intersection(
      ResourceQuerySchema,
      z
        .any()
        .meta({
          description:
            'The resource query associated with the group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'The tags associated with the group.' }))
    .exactOptional(),
  GroupConfiguration: z
    .intersection(
      GroupConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The service configuration associated with the resource group. For details about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateGroupOutput = z.infer<typeof CreateGroupOutputSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const MethodNotAllowedExceptionSchema = z.any()

export type MethodNotAllowedException = z.infer<typeof MethodNotAllowedExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const DeleteGroupOutputSchema = z.object({
  Group: z
    .intersection(
      GroupSchema,
      z.any().meta({ description: 'A full description of the deleted resource group.' }),
    )
    .exactOptional(),
})

export type DeleteGroupOutput = z.infer<typeof DeleteGroupOutputSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const GroupLifecycleEventsDesiredStatusSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type GroupLifecycleEventsDesiredStatus = z.infer<
  typeof GroupLifecycleEventsDesiredStatusSchema
>

export const GroupLifecycleEventsStatusSchema = z.enum([
  'ACTIVE',
  'INACTIVE',
  'IN_PROGRESS',
  'ERROR',
])

export type GroupLifecycleEventsStatus = z.infer<typeof GroupLifecycleEventsStatusSchema>

export const GroupLifecycleEventsStatusMessageSchema = z.string().min(1).max(1024)

export type GroupLifecycleEventsStatusMessage = z.infer<
  typeof GroupLifecycleEventsStatusMessageSchema
>

export const AccountSettingsSchema = z
  .object({
    GroupLifecycleEventsDesiredStatus: z
      .intersection(
        GroupLifecycleEventsDesiredStatusSchema,
        z
          .any()
          .meta({
            description: 'The desired target status of the group lifecycle events feature. If',
          }),
      )
      .exactOptional(),
    GroupLifecycleEventsStatus: z
      .intersection(
        GroupLifecycleEventsStatusSchema,
        z.any().meta({ description: 'The current status of the group lifecycle events feature.' }),
      )
      .exactOptional(),
    GroupLifecycleEventsStatusMessage: z
      .intersection(
        GroupLifecycleEventsStatusMessageSchema,
        z
          .any()
          .meta({
            description:
              'The text of any error message occurs during an attempt to turn group lifecycle events on or off.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Resource Groups settings for this Amazon Web Services account.' })

export type AccountSettings = z.infer<typeof AccountSettingsSchema>

export const GetAccountSettingsOutputSchema = z.object({
  AccountSettings: z
    .intersection(
      AccountSettingsSchema,
      z
        .any()
        .meta({
          description: 'The current settings for the optional features in Resource Groups.',
        }),
    )
    .exactOptional(),
})

export type GetAccountSettingsOutput = z.infer<typeof GetAccountSettingsOutputSchema>

export const GetGroupOutputSchema = z.object({
  Group: z
    .intersection(
      GroupSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains the metadata details for the specified resource group. Use <a>GetGroupQuery</a> and <a>GetGroupConfiguration</a> to get those additional details of the resource group.',
        }),
    )
    .exactOptional(),
})

export type GetGroupOutput = z.infer<typeof GetGroupOutputSchema>

export const GetGroupConfigurationOutputSchema = z.object({
  GroupConfiguration: z
    .intersection(
      GroupConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A structure that describes the service configuration attached with the specified group. For details about the service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.',
        }),
    )
    .exactOptional(),
})

export type GetGroupConfigurationOutput = z.infer<typeof GetGroupConfigurationOutputSchema>

export const GroupQuerySchema = z
  .object({
    GroupName: z.intersection(
      GroupNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the resource group that is associated with the specified resource query.',
        }),
    ),
    ResourceQuery: z.intersection(
      ResourceQuerySchema,
      z
        .any()
        .meta({
          description:
            'The resource query that determines which Amazon Web Services resources are members of the associated resource group.',
        }),
    ),
  })
  .meta({
    description:
      'A mapping of a query attached to a resource group that determines the Amazon Web Services resources that are members of the group.',
  })

export type GroupQuery = z.infer<typeof GroupQuerySchema>

export const GetGroupQueryOutputSchema = z.object({
  GroupQuery: z
    .intersection(
      GroupQuerySchema,
      z
        .any()
        .meta({
          description:
            'The resource query associated with the specified group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>.',
        }),
    )
    .exactOptional(),
})

export type GetGroupQueryOutput = z.infer<typeof GetGroupQueryOutputSchema>

export const GetTagsOutputSchema = z.object({
  Arn: z
    .intersection(
      GroupArnSchema,
      z.any().meta({ description: 'The ARN of the tagged resource group.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The tags associated with the specified resource group.' }),
    )
    .exactOptional(),
})

export type GetTagsOutput = z.infer<typeof GetTagsOutputSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/arn:aws(-[a-z]+)*:[a-z0-9\-]*:([a-z]{2}(-[a-z]+)+-\d{1})?:([0-9]{12})?:.+/)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ResourceArnListSchema = z.array(ResourceArnSchema).min(1).max(10)

export type ResourceArnList = z.infer<typeof ResourceArnListSchema>

export const ErrorMessageSchema = z.string().min(1).max(1024)

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const ErrorCodeSchema = z.string().min(1).max(128)

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const FailedResourceSchema = z
  .object({
    ResourceArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the resource that failed to be added or removed.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'The error message text associated with the failure.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z.any().meta({ description: 'The error code associated with the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A resource that failed to be added to or removed from a group.' })

export type FailedResource = z.infer<typeof FailedResourceSchema>

export const FailedResourceListSchema = z.array(FailedResourceSchema)

export type FailedResourceList = z.infer<typeof FailedResourceListSchema>

export const PendingResourceSchema = z
  .object({
    ResourceArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon resource name (ARN) of the resource that's in a pending state.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A structure that identifies a resource that is currently pending addition to the group as a member. Adding a resource to a resource group happens asynchronously as a background task and this one isn't completed yet.",
  })

export type PendingResource = z.infer<typeof PendingResourceSchema>

export const PendingResourceListSchema = z.array(PendingResourceSchema)

export type PendingResourceList = z.infer<typeof PendingResourceListSchema>

export const GroupResourcesOutputSchema = z.object({
  Succeeded: z
    .intersection(
      ResourceArnListSchema,
      z
        .any()
        .meta({
          description:
            'A list of ARNs of the resources that this operation successfully added to the group.',
        }),
    )
    .exactOptional(),
  Failed: z
    .intersection(
      FailedResourceListSchema,
      z
        .any()
        .meta({
          description:
            'A list of ARNs of any resources that this operation failed to add to the group.',
        }),
    )
    .exactOptional(),
  Pending: z
    .intersection(
      PendingResourceListSchema,
      z
        .any()
        .meta({
          description:
            'A list of ARNs of any resources that this operation is still in the process adding to the group. These pending additions continue asynchronously. You can check the status of pending additions by using the <code> <a>ListGroupResources</a> </code> operation, and checking the <code>Resources</code> array in the response and the <code>Status</code> field of each object in that array. ',
        }),
    )
    .exactOptional(),
})

export type GroupResourcesOutput = z.infer<typeof GroupResourcesOutputSchema>

export const ResourceTypeSchema = z.string().regex(/AWS::[a-zA-Z0-9]+::\w+/)

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ResourceIdentifierSchema = z
  .object({
    ResourceArn: z
      .intersection(ResourceArnSchema, z.any().meta({ description: 'The ARN of a resource.' }))
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The resource type of a resource, such as <code>AWS::EC2::Instance</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that contains the ARN of a resource and its resource type.' })

export type ResourceIdentifier = z.infer<typeof ResourceIdentifierSchema>

export const ResourceStatusValueSchema = z.literal('PENDING')

export type ResourceStatusValue = z.infer<typeof ResourceStatusValueSchema>

export const ResourceStatusSchema = z
  .object({
    Name: z
      .intersection(ResourceStatusValueSchema, z.any().meta({ description: 'The current status.' }))
      .exactOptional(),
  })
  .meta({
    description:
      "A structure that identifies the current group membership status for a resource. Adding a resource to a resource group is performed asynchronously as a background task. A <code>PENDING</code> status indicates, for this resource, that the process isn't completed yet.",
  })

export type ResourceStatus = z.infer<typeof ResourceStatusSchema>

export const ListGroupResourcesItemSchema = z
  .object({
    Identifier: ResourceIdentifierSchema.exactOptional(),
    Status: z
      .intersection(
        ResourceStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>A structure that contains the status of this resource's membership in the group.</p> <note> <p>This field is present in the response only if the group is of type <code>AWS::EC2::HostManagement</code>.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure returned by the <a>ListGroupResources</a> operation that contains identity and group membership status information for one of the resources in the group.',
  })

export type ListGroupResourcesItem = z.infer<typeof ListGroupResourcesItemSchema>

export const ListGroupResourcesItemListSchema = z.array(ListGroupResourcesItemSchema)

export type ListGroupResourcesItemList = z.infer<typeof ListGroupResourcesItemListSchema>

export const ResourceIdentifierListSchema = z.array(ResourceIdentifierSchema)

export type ResourceIdentifierList = z.infer<typeof ResourceIdentifierListSchema>

export const NextTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9+\/]*={0,2}$/)
  .min(0)
  .max(8192)

export type NextToken = z.infer<typeof NextTokenSchema>

export const QueryErrorCodeSchema = z.enum([
  'CLOUDFORMATION_STACK_INACTIVE',
  'CLOUDFORMATION_STACK_NOT_EXISTING',
  'CLOUDFORMATION_STACK_UNASSUMABLE_ROLE',
])

export type QueryErrorCode = z.infer<typeof QueryErrorCodeSchema>

export const QueryErrorMessageSchema = z.string()

export type QueryErrorMessage = z.infer<typeof QueryErrorMessageSchema>

export const QueryErrorSchema = z
  .object({
    ErrorCode: z
      .intersection(
        QueryErrorCodeSchema,
        z.any().meta({ description: 'Specifies the error code that was raised.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        QueryErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'A message that explains the <code>ErrorCode</code> value. Messages might state that the specified CloudFront stack does not exist (or no longer exists). For <code>CLOUDFORMATION_STACK_INACTIVE</code>, the message typically states that the CloudFront stack has a status that is not (or no longer) active, such as <code>CREATE_FAILED</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A two-part error structure that can occur in <code>ListGroupResources</code> or <code>SearchResources</code> operations on CloudFront stack-based queries. The error occurs if the CloudFront stack on which the query is based either does not exist, or has a status that renders the stack inactive. A <code>QueryError</code> occurrence does not necessarily mean that Resource Groups could not complete the operation, but the resulting group might have no member resources.',
  })

export type QueryError = z.infer<typeof QueryErrorSchema>

export const QueryErrorListSchema = z.array(QueryErrorSchema)

export type QueryErrorList = z.infer<typeof QueryErrorListSchema>

export const ListGroupResourcesOutputSchema = z.object({
  Resources: z
    .intersection(
      ListGroupResourcesItemListSchema,
      z
        .any()
        .meta({
          description:
            "An array of resources from which you can determine each resource's identity, type, and group membership status.",
        }),
    )
    .exactOptional(),
  ResourceIdentifiers: z
    .intersection(
      ResourceIdentifierListSchema,
      z
        .any()
        .meta({
          description:
            "<important> <p> <b> <i>Deprecated - don't use this parameter. Use the <code>Resources</code> response field instead.</i> </b> </p> </important>This field is deprecated, use Resources instead.",
          deprecated: true,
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
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
    )
    .exactOptional(),
  QueryErrors: z
    .intersection(
      QueryErrorListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>QueryError</code> objects. Each error is an object that contains <code>ErrorCode</code> and <code>Message</code> structures. Possible values for <code>ErrorCode</code> are <code>CLOUDFORMATION_STACK_INACTIVE</code> and <code>CLOUDFORMATION_STACK_NOT_EXISTING</code>.',
        }),
    )
    .exactOptional(),
})

export type ListGroupResourcesOutput = z.infer<typeof ListGroupResourcesOutputSchema>

export const ResourceFilterNameSchema = z.literal('resource-type')

export type ResourceFilterName = z.infer<typeof ResourceFilterNameSchema>

export const ResourceFilterValueSchema = z
  .string()
  .regex(/AWS::[a-zA-Z0-9]+::[a-zA-Z0-9]+/)
  .min(1)
  .max(128)

export type ResourceFilterValue = z.infer<typeof ResourceFilterValueSchema>

export const ResourceFilterValuesSchema = z.array(ResourceFilterValueSchema).min(1).max(5)

export type ResourceFilterValues = z.infer<typeof ResourceFilterValuesSchema>

export const ResourceFilterSchema = z
  .object({
    Name: z.intersection(
      ResourceFilterNameSchema,
      z.any().meta({ description: 'The name of the filter. Filter names are case-sensitive.' }),
    ),
    Values: z.intersection(
      ResourceFilterValuesSchema,
      z
        .any()
        .meta({
          description:
            'One or more filter values. Allowed filter values vary by resource filter name, and are case-sensitive.',
        }),
    ),
  })
  .meta({
    description:
      'A filter name and value pair that is used to obtain more specific results from a list of resources.',
  })

export type ResourceFilter = z.infer<typeof ResourceFilterSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const GroupIdentifierSchema = z
  .object({
    GroupName: z
      .intersection(
        GroupNameSchema,
        z.any().meta({ description: 'The name of the resource group.' }),
      )
      .exactOptional(),
    GroupArn: z
      .intersection(GroupArnSchema, z.any().meta({ description: 'The ARN of the resource group.' }))
      .exactOptional(),
  })
  .meta({ description: 'The unique identifiers for a resource group.' })

export type GroupIdentifier = z.infer<typeof GroupIdentifierSchema>

export const GroupIdentifierListSchema = z.array(GroupIdentifierSchema)

export type GroupIdentifierList = z.infer<typeof GroupIdentifierListSchema>

export const GroupListSchema = z.array(GroupSchema)

export type GroupList = z.infer<typeof GroupListSchema>

export const ListGroupsOutputSchema = z.object({
  GroupIdentifiers: z
    .intersection(
      GroupIdentifierListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a>GroupIdentifier</a> objects. Each identifier is an object that contains both the <code>Name</code> and the <code>GroupArn</code>.',
        }),
    )
    .exactOptional(),
  Groups: z
    .intersection(
      GroupListSchema,
      z
        .any()
        .meta({
          description:
            "<important> <p> <i> <b>Deprecated - don't use this field. Use the <code>GroupIdentifiers</code> response field instead.</b> </i> </p> </important>This field is deprecated, use GroupIdentifiers instead.",
          deprecated: true,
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
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
    )
    .exactOptional(),
})

export type ListGroupsOutput = z.infer<typeof ListGroupsOutputSchema>

export const GroupFilterNameSchema = z.enum(['resource-type', 'configuration-type'])

export type GroupFilterName = z.infer<typeof GroupFilterNameSchema>

export const GroupFilterValueSchema = z
  .string()
  .regex(/AWS::(AllSupported|[a-zA-Z0-9]+::[a-zA-Z0-9]+)/)
  .min(1)
  .max(128)

export type GroupFilterValue = z.infer<typeof GroupFilterValueSchema>

export const GroupFilterValuesSchema = z.array(GroupFilterValueSchema).min(1).max(5)

export type GroupFilterValues = z.infer<typeof GroupFilterValuesSchema>

export const GroupFilterSchema = z
  .object({
    Name: z.intersection(
      GroupFilterNameSchema,
      z.any().meta({ description: 'The name of the filter. Filter names are case-sensitive.' }),
    ),
    Values: z.intersection(
      GroupFilterValuesSchema,
      z
        .any()
        .meta({
          description:
            'One or more filter values. Allowed filter values vary by group filter name, and are case-sensitive.',
        }),
    ),
  })
  .meta({
    description:
      'A filter collection that you can use to restrict the results from a <code>List</code> operation to only those you want to include.',
  })

export type GroupFilter = z.infer<typeof GroupFilterSchema>

export const PutGroupConfigurationOutputSchema = z.object({})

export type PutGroupConfigurationOutput = z.infer<typeof PutGroupConfigurationOutputSchema>

export const SearchResourcesOutputSchema = z.object({
  ResourceIdentifiers: z
    .intersection(
      ResourceIdentifierListSchema,
      z
        .any()
        .meta({
          description:
            'The ARNs and resource types of resources that are members of the group that you specified.',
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
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
    )
    .exactOptional(),
  QueryErrors: z
    .intersection(
      QueryErrorListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of <code>QueryError</code> objects. Each error is an object that contains <code>ErrorCode</code> and <code>Message</code> structures.</p> <p>Possible values for <code>ErrorCode</code>:</p> <ul> <li> <p> <code>CLOUDFORMATION_STACK_INACTIVE</code> </p> </li> <li> <p> <code>CLOUDFORMATION_STACK_NOT_EXISTING</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type SearchResourcesOutput = z.infer<typeof SearchResourcesOutputSchema>

export const TagOutputSchema = z.object({
  Arn: z
    .intersection(GroupArnSchema, z.any().meta({ description: 'The ARN of the tagged resource.' }))
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({ description: 'The tags that have been added to the specified resource group.' }),
    )
    .exactOptional(),
})

export type TagOutput = z.infer<typeof TagOutputSchema>

export const UngroupResourcesOutputSchema = z.object({
  Succeeded: z
    .intersection(
      ResourceArnListSchema,
      z
        .any()
        .meta({
          description:
            'A list of resources that were successfully removed from the group by this operation.',
        }),
    )
    .exactOptional(),
  Failed: z
    .intersection(
      FailedResourceListSchema,
      z
        .any()
        .meta({
          description:
            'A list of any resources that failed to be removed from the group by this operation.',
        }),
    )
    .exactOptional(),
  Pending: z
    .intersection(
      PendingResourceListSchema,
      z
        .any()
        .meta({
          description:
            'A list of any resources that are still in the process of being removed from the group by this operation. These pending removals continue asynchronously. You can check the status of pending removals by using the <code> <a>ListGroupResources</a> </code> operation. After the resource is successfully removed, it no longer appears in the response.',
        }),
    )
    .exactOptional(),
})

export type UngroupResourcesOutput = z.infer<typeof UngroupResourcesOutputSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagOutputSchema = z.object({
  Arn: z
    .intersection(
      GroupArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the resource group from which tags have been removed.' }),
    )
    .exactOptional(),
  Keys: z
    .intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'The keys of the tags that were removed.' }),
    )
    .exactOptional(),
})

export type UntagOutput = z.infer<typeof UntagOutputSchema>

export const UpdateAccountSettingsOutputSchema = z.object({
  AccountSettings: z
    .intersection(
      AccountSettingsSchema,
      z
        .any()
        .meta({
          description:
            'A structure that displays the status of the optional features in the account.',
        }),
    )
    .exactOptional(),
})

export type UpdateAccountSettingsOutput = z.infer<typeof UpdateAccountSettingsOutputSchema>

export const UpdateGroupOutputSchema = z.object({
  Group: z
    .intersection(
      GroupSchema,
      z.any().meta({ description: 'The update description of the resource group.' }),
    )
    .exactOptional(),
})

export type UpdateGroupOutput = z.infer<typeof UpdateGroupOutputSchema>

export const UpdateGroupQueryOutputSchema = z.object({
  GroupQuery: z
    .intersection(
      GroupQuerySchema,
      z
        .any()
        .meta({
          description:
            'The updated resource query associated with the resource group after the update.',
        }),
    )
    .exactOptional(),
})

export type UpdateGroupQueryOutput = z.infer<typeof UpdateGroupQueryOutputSchema>

export const CreateGroupInputSchema = z.object({
  Name: z.intersection(
    GroupNameSchema,
    z
      .any()
      .meta({
        description:
          "The name of the group, which is the identifier of the group in other operations. You can't change the name of a resource group after you create it. A resource group name can consist of letters, numbers, hyphens, periods, and underscores. The name cannot start with <code>AWS</code> or <code>aws</code>; these are reserved. A resource group name must be unique within each Amazon Web Services Region in your Amazon Web Services account.",
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'The description of the resource group. Descriptions can consist of letters, numbers, hyphens, underscores, periods, and spaces.',
        }),
    )
    .exactOptional(),
  ResourceQuery: z
    .intersection(
      ResourceQuerySchema,
      z
        .any()
        .meta({
          description:
            '<p>The resource query that determines which Amazon Web Services resources are members of this group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>. </p> <note> <p>A resource group can contain either a <code>ResourceQuery</code> or a <code>Configuration</code>, but not both.</p> </note>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({ description: 'The tags to add to the group. A tag is key-value pair string.' }),
    )
    .exactOptional(),
  Configuration: z
    .intersection(
      GroupConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements. For details about the syntax of service configurations, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateGroupInput = z.infer<typeof CreateGroupInputSchema>

export const GroupStringSchema = z
  .string()
  .regex(
    /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
  )
  .min(1)
  .max(1600)

export type GroupString = z.infer<typeof GroupStringSchema>

export const DeleteGroupInputSchema = z.object({
  GroupName: z
    .intersection(
      GroupNameSchema,
      z
        .any()
        .meta({
          description:
            "Deprecated - don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
          deprecated: true,
        }),
    )
    .exactOptional(),
  Group: z
    .intersection(
      GroupStringSchema,
      z.any().meta({ description: 'The name or the ARN of the resource group to delete.' }),
    )
    .exactOptional(),
})

export type DeleteGroupInput = z.infer<typeof DeleteGroupInputSchema>

export const GetGroupConfigurationInputSchema = z.object({
  Group: z
    .intersection(
      GroupStringSchema,
      z
        .any()
        .meta({
          description:
            'The name or the ARN of the resource group for which you want to retrive the service configuration.',
        }),
    )
    .exactOptional(),
})

export type GetGroupConfigurationInput = z.infer<typeof GetGroupConfigurationInputSchema>

export const GetGroupInputSchema = z.object({
  GroupName: z
    .intersection(
      GroupNameSchema,
      z
        .any()
        .meta({
          description:
            "Deprecated - don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
          deprecated: true,
        }),
    )
    .exactOptional(),
  Group: z
    .intersection(
      GroupStringSchema,
      z.any().meta({ description: 'The name or the ARN of the resource group to retrieve.' }),
    )
    .exactOptional(),
})

export type GetGroupInput = z.infer<typeof GetGroupInputSchema>

export const GetGroupQueryInputSchema = z.object({
  GroupName: z
    .intersection(
      GroupNameSchema,
      z
        .any()
        .meta({
          description:
            "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
          deprecated: true,
        }),
    )
    .exactOptional(),
  Group: z
    .intersection(
      GroupStringSchema,
      z.any().meta({ description: 'The name or the ARN of the resource group to query.' }),
    )
    .exactOptional(),
})

export type GetGroupQueryInput = z.infer<typeof GetGroupQueryInputSchema>

export const GetTagsInputSchema = z.object({})

export type GetTagsInput = z.infer<typeof GetTagsInputSchema>

export const GroupFilterListSchema = z.array(GroupFilterSchema)

export type GroupFilterList = z.infer<typeof GroupFilterListSchema>

export const GroupResourcesInputSchema = z.object({
  Group: z.intersection(
    GroupStringSchema,
    z.any().meta({ description: 'The name or the ARN of the resource group to add resources to.' }),
  ),
  ResourceArns: z.intersection(
    ResourceArnListSchema,
    z.any().meta({ description: 'The list of ARNs of the resources to be added to the group. ' }),
  ),
})

export type GroupResourcesInput = z.infer<typeof GroupResourcesInputSchema>

export const ResourceFilterListSchema = z.array(ResourceFilterSchema)

export type ResourceFilterList = z.infer<typeof ResourceFilterListSchema>

export const MaxResultsSchema = z.int().min(1).max(50)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListGroupResourcesInputSchema = z.object({
  GroupName: z
    .intersection(
      GroupNameSchema,
      z
        .any()
        .meta({
          description:
            "<important> <p> <i> <b>Deprecated - don't use this parameter. Use the <code>Group</code> request field instead.</b> </i> </p> </important>This field is deprecated, use Group instead.",
          deprecated: true,
        }),
    )
    .exactOptional(),
  Group: z
    .intersection(
      GroupStringSchema,
      z.any().meta({ description: 'The name or the ARN of the resource group' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      ResourceFilterListSchema,
      z
        .any()
        .meta({
          description:
            "<p>Filters, formatted as <a>ResourceFilter</a> objects, that you want to apply to a <code>ListGroupResources</code> operation. Filters the results to include only those of the specified resource types.</p> <ul> <li> <p> <code>resource-type</code> - Filter resources by their type. Specify up to five resource types in the format <code>AWS::ServiceCode::ResourceType</code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>. </p> </li> </ul> <p>When you specify a <code>resource-type</code> filter for <code>ListGroupResources</code>, Resource Groups validates your filter resource types against the types that are defined in the query associated with the group. For example, if a group contains only S3 buckets because its query specifies only that resource type, but your <code>resource-type</code> filter includes EC2 instances, AWS Resource Groups does not filter for EC2 instances. In this case, a <code>ListGroupResources</code> request returns a <code>BadRequestException</code> error with a message similar to the following:</p> <p> <code>The resource types specified as filters in the request are not valid.</code> </p> <p>The error includes a list of resource types that failed the validation because they are not part of the query associated with the group. This validation doesn't occur when the group query specifies <code>AWS::AllSupported</code>, because a group based on such a query can contain any of the allowed resource types for the query type (tag-based or Amazon CloudFront stack-based queries).</p>",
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
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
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
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
})

export type ListGroupResourcesInput = z.infer<typeof ListGroupResourcesInputSchema>

export const ListGroupsInputSchema = z.object({
  Filters: z
    .intersection(
      GroupFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListGroupsInput = z.infer<typeof ListGroupsInputSchema>

export const PutGroupConfigurationInputSchema = z.object({
  Group: z
    .intersection(
      GroupStringSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the resource group with the configuration that you want to update.',
        }),
    )
    .exactOptional(),
  Configuration: z
    .intersection(
      GroupConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The new configuration to associate with the specified group. A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements.</p> <p>For information about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type PutGroupConfigurationInput = z.infer<typeof PutGroupConfigurationInputSchema>

export const SearchResourcesInputSchema = z.object({
  ResourceQuery: z.intersection(
    ResourceQuerySchema,
    z
      .any()
      .meta({
        description:
          'The search query, using the same formats that are supported for resource group definition. For more information, see <a>CreateGroup</a>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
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
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
})

export type SearchResourcesInput = z.infer<typeof SearchResourcesInputSchema>

export const TagInputSchema = z.object({
  Tags: z.intersection(
    TagsSchema,
    z
      .any()
      .meta({
        description:
          'The tags to add to the specified resource group. A tag is a string-to-string map of key-value pairs.',
      }),
  ),
})

export type TagInput = z.infer<typeof TagInputSchema>

export const UngroupResourcesInputSchema = z.object({
  Group: z.intersection(
    GroupStringSchema,
    z
      .any()
      .meta({
        description:
          'The name or the ARN of the resource group from which to remove the resources.',
      }),
  ),
  ResourceArns: z.intersection(
    ResourceArnListSchema,
    z.any().meta({ description: 'The ARNs of the resources to be removed from the group.' }),
  ),
})

export type UngroupResourcesInput = z.infer<typeof UngroupResourcesInputSchema>

export const UntagInputSchema = z.object({
  Keys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The keys of the tags to be removed.' }),
  ),
})

export type UntagInput = z.infer<typeof UntagInputSchema>

export const UpdateAccountSettingsInputSchema = z.object({
  GroupLifecycleEventsDesiredStatus: z
    .intersection(
      GroupLifecycleEventsDesiredStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
        }),
    )
    .exactOptional(),
})

export type UpdateAccountSettingsInput = z.infer<typeof UpdateAccountSettingsInputSchema>

export const UpdateGroupInputSchema = z.object({
  GroupName: z
    .intersection(
      GroupNameSchema,
      z
        .any()
        .meta({
          description:
            "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
          deprecated: true,
        }),
    )
    .exactOptional(),
  Group: z
    .intersection(
      GroupStringSchema,
      z.any().meta({ description: 'The name or the ARN of the resource group to modify.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
        }),
    )
    .exactOptional(),
})

export type UpdateGroupInput = z.infer<typeof UpdateGroupInputSchema>

export const UpdateGroupQueryInputSchema = z.object({
  GroupName: z
    .intersection(
      GroupNameSchema,
      z
        .any()
        .meta({
          description:
            "Don't use this parameter. Use <code>Group</code> instead.This field is deprecated, use Group instead.",
          deprecated: true,
        }),
    )
    .exactOptional(),
  Group: z
    .intersection(
      GroupStringSchema,
      z.any().meta({ description: 'The name or the ARN of the resource group to query.' }),
    )
    .exactOptional(),
  ResourceQuery: z.intersection(
    ResourceQuerySchema,
    z
      .any()
      .meta({
        description:
          '<p>The resource query to determine which Amazon Web Services resources are members of this resource group.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
      }),
  ),
})

export type UpdateGroupQueryInput = z.infer<typeof UpdateGroupQueryInputSchema>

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

export const postGroupsHandler = defineHandler({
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
      .regex(/[a-zA-Z0-9_\.-]+/)
      .min(1)
      .max(300)
      .meta({
        description:
          "The name of the group, which is the identifier of the group in other operations. You can't change the name of a resource group after you create it. A resource group name can consist of letters, numbers, hyphens, periods, and underscores. The name cannot start with <code>AWS</code> or <code>aws</code>; these are reserved. A resource group name must be unique within each Amazon Web Services Region in your Amazon Web Services account.",
      }),
    Description: z
      .string()
      .regex(/[\sa-zA-Z0-9_\.-]*/)
      .max(1024)
      .meta({
        description:
          'The description of the resource group. Descriptions can consist of letters, numbers, hyphens, underscores, periods, and spaces.',
      })
      .exactOptional(),
    ResourceQuery: z
      .object({
        Type: z
          .intersection(
            QueryTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
        Query: z
          .intersection(
            QuerySchema,
            z
              .any()
              .meta({
                description:
                  '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags to add to the group. A tag is key-value pair string.' })
      .exactOptional(),
    Configuration: z
      .array(GroupConfigurationItemSchema)
      .max(2)
      .meta({
        description:
          '<p>A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements. For details about the syntax of service configurations, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
      })
      .exactOptional(),
  }),
  response: CreateGroupOutputSchema,
})

export const postDeleteGroupHandler = defineHandler({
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
    GroupName: z
      .string()
      .regex(/[a-zA-Z0-9_\.-]+/)
      .min(1)
      .max(300)
      .meta({
        description: "Deprecated - don't use this parameter. Use <code>Group</code> instead.",
      })
      .exactOptional(),
    Group: z
      .string()
      .regex(
        /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(1)
      .max(1600)
      .meta({ description: 'The name or the ARN of the resource group to delete.' })
      .exactOptional(),
  }),
  response: DeleteGroupOutputSchema,
})

export const postGetAccountSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAccountSettingsOutputSchema,
})

export const postGetGroupHandler = defineHandler({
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
    GroupName: z
      .string()
      .regex(/[a-zA-Z0-9_\.-]+/)
      .min(1)
      .max(300)
      .meta({
        description: "Deprecated - don't use this parameter. Use <code>Group</code> instead.",
      })
      .exactOptional(),
    Group: z
      .string()
      .regex(
        /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(1)
      .max(1600)
      .meta({ description: 'The name or the ARN of the resource group to retrieve.' })
      .exactOptional(),
  }),
  response: GetGroupOutputSchema,
})

export const postGetGroupConfigurationHandler = defineHandler({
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
    Group: z
      .string()
      .regex(
        /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(1)
      .max(1600)
      .meta({
        description:
          'The name or the ARN of the resource group for which you want to retrive the service configuration.',
      })
      .exactOptional(),
  }),
  response: GetGroupConfigurationOutputSchema,
})

export const postGetGroupQueryHandler = defineHandler({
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
    GroupName: z
      .string()
      .regex(/[a-zA-Z0-9_\.-]+/)
      .min(1)
      .max(300)
      .meta({ description: "Don't use this parameter. Use <code>Group</code> instead." })
      .exactOptional(),
    Group: z
      .string()
      .regex(
        /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(1)
      .max(1600)
      .meta({ description: 'The name or the ARN of the resource group to query.' })
      .exactOptional(),
  }),
  response: GetGroupQueryOutputSchema,
})

export const getResourcesArnTagsHandler = defineHandler({
  param: z.object({
    Arn: z
      .string()
      .regex(
        /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(12)
      .max(1600),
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
  response: GetTagsOutputSchema,
})

export const putResourcesArnTagsHandler = defineHandler({
  param: z.object({
    Arn: z
      .string()
      .regex(
        /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(12)
      .max(1600),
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
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The tags to add to the specified resource group. A tag is a string-to-string map of key-value pairs.',
      }),
  }),
  response: TagOutputSchema,
})

export const patchResourcesArnTagsHandler = defineHandler({
  param: z.object({
    Arn: z
      .string()
      .regex(
        /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(12)
      .max(1600),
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
    Keys: z.array(TagKeySchema).meta({ description: 'The keys of the tags to be removed.' }),
  }),
  response: UntagOutputSchema,
})

export const postResourcesSearchHandler = defineHandler({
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
    ResourceQuery: z
      .object({
        Type: z
          .intersection(
            QueryTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
        Query: z
          .intersection(
            QuerySchema,
            z
              .any()
              .meta({
                description:
                  '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
      }),
    MaxResults: z
      .int()
      .min(1)
      .max(50)
      .meta({
        description:
          'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[a-zA-Z0-9+\/]*={0,2}$/)
      .min(0)
      .max(8192)
      .meta({
        description:
          "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
      })
      .exactOptional(),
  }),
  response: SearchResourcesOutputSchema,
})

export const postGroupResourcesHandler = defineHandler({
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
    Group: z
      .string()
      .regex(
        /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(1)
      .max(1600)
      .meta({ description: 'The name or the ARN of the resource group to add resources to.' }),
    ResourceArns: z
      .array(ResourceArnSchema)
      .min(1)
      .max(10)
      .meta({ description: 'The list of ARNs of the resources to be added to the group. ' }),
  }),
  response: GroupResourcesOutputSchema,
})

export const postListGroupResourcesHandler = defineHandler({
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
    GroupName: z
      .string()
      .regex(/[a-zA-Z0-9_\.-]+/)
      .min(1)
      .max(300)
      .meta({
        description:
          "<important> <p> <i> <b>Deprecated - don't use this parameter. Use the <code>Group</code> request field instead.</b> </i> </p> </important>",
      })
      .exactOptional(),
    Group: z
      .string()
      .regex(
        /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(1)
      .max(1600)
      .meta({ description: 'The name or the ARN of the resource group' })
      .exactOptional(),
    Filters: z
      .array(ResourceFilterSchema)
      .meta({
        description:
          "<p>Filters, formatted as <a>ResourceFilter</a> objects, that you want to apply to a <code>ListGroupResources</code> operation. Filters the results to include only those of the specified resource types.</p> <ul> <li> <p> <code>resource-type</code> - Filter resources by their type. Specify up to five resource types in the format <code>AWS::ServiceCode::ResourceType</code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>. </p> </li> </ul> <p>When you specify a <code>resource-type</code> filter for <code>ListGroupResources</code>, Resource Groups validates your filter resource types against the types that are defined in the query associated with the group. For example, if a group contains only S3 buckets because its query specifies only that resource type, but your <code>resource-type</code> filter includes EC2 instances, AWS Resource Groups does not filter for EC2 instances. In this case, a <code>ListGroupResources</code> request returns a <code>BadRequestException</code> error with a message similar to the following:</p> <p> <code>The resource types specified as filters in the request are not valid.</code> </p> <p>The error includes a list of resource types that failed the validation because they are not part of the query associated with the group. This validation doesn't occur when the group query specifies <code>AWS::AllSupported</code>, because a group based on such a query can contain any of the allowed resource types for the query type (tag-based or Amazon CloudFront stack-based queries).</p>",
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(50)
      .meta({
        description:
          'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[a-zA-Z0-9+\/]*={0,2}$/)
      .min(0)
      .max(8192)
      .meta({
        description:
          "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
      })
      .exactOptional(),
  }),
  response: ListGroupResourcesOutputSchema,
})

export const postGroupsListHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[a-zA-Z0-9+\/]*={0,2}$/)
      .min(0)
      .max(8192)
      .exactOptional(),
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
      .array(GroupFilterSchema)
      .meta({
        description:
          '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: ListGroupsOutputSchema,
})

export const postPutGroupConfigurationHandler = defineHandler({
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
    Group: z
      .string()
      .regex(
        /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(1)
      .max(1600)
      .meta({
        description:
          'The name or ARN of the resource group with the configuration that you want to update.',
      })
      .exactOptional(),
    Configuration: z
      .array(GroupConfigurationItemSchema)
      .max(2)
      .meta({
        description:
          '<p>The new configuration to associate with the specified group. A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements.</p> <p>For information about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
      })
      .exactOptional(),
  }),
  response: PutGroupConfigurationOutputSchema,
})

export const postUngroupResourcesHandler = defineHandler({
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
    Group: z
      .string()
      .regex(
        /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(1)
      .max(1600)
      .meta({
        description:
          'The name or the ARN of the resource group from which to remove the resources.',
      }),
    ResourceArns: z
      .array(ResourceArnSchema)
      .min(1)
      .max(10)
      .meta({ description: 'The ARNs of the resources to be removed from the group.' }),
  }),
  response: UngroupResourcesOutputSchema,
})

export const postUpdateAccountSettingsHandler = defineHandler({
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
    GroupLifecycleEventsDesiredStatus: z
      .enum(['ACTIVE', 'INACTIVE'])
      .meta({
        description:
          'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
      })
      .exactOptional(),
  }),
  response: UpdateAccountSettingsOutputSchema,
})

export const postUpdateGroupHandler = defineHandler({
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
    GroupName: z
      .string()
      .regex(/[a-zA-Z0-9_\.-]+/)
      .min(1)
      .max(300)
      .meta({ description: "Don't use this parameter. Use <code>Group</code> instead." })
      .exactOptional(),
    Group: z
      .string()
      .regex(
        /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(1)
      .max(1600)
      .meta({ description: 'The name or the ARN of the resource group to modify.' })
      .exactOptional(),
    Description: z
      .string()
      .regex(/[\sa-zA-Z0-9_\.-]*/)
      .max(1024)
      .meta({
        description:
          'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
      })
      .exactOptional(),
  }),
  response: UpdateGroupOutputSchema,
})

export const postUpdateGroupQueryHandler = defineHandler({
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
    GroupName: z
      .string()
      .regex(/[a-zA-Z0-9_\.-]+/)
      .min(1)
      .max(300)
      .meta({ description: "Don't use this parameter. Use <code>Group</code> instead." })
      .exactOptional(),
    Group: z
      .string()
      .regex(
        /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
      )
      .min(1)
      .max(1600)
      .meta({ description: 'The name or the ARN of the resource group to query.' })
      .exactOptional(),
    ResourceQuery: z
      .object({
        Type: z
          .intersection(
            QueryTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
        Query: z
          .intersection(
            QuerySchema,
            z
              .any()
              .meta({
                description:
                  '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
      }),
  }),
  response: UpdateGroupQueryOutputSchema,
})
