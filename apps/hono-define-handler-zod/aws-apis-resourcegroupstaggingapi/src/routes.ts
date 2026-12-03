import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StatusSchema = z.string()

export type Status = z.infer<typeof StatusSchema>

export const S3LocationSchema = z.string()

export type S3Location = z.infer<typeof S3LocationSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const DescribeReportCreationOutputSchema = z.object({
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Reports the status of the operation.</p> <p>The operation status can be one of the following:</p> <ul> <li> <p> <code>RUNNING</code> - Report creation is in progress.</p> </li> <li> <p> <code>SUCCEEDED</code> - Report creation is complete. You can open the report from the Amazon S3 bucket that you specified when you ran <code>StartReportCreation</code>.</p> </li> <li> <p> <code>FAILED</code> - Report creation timed out or the Amazon S3 bucket is not accessible. </p> </li> <li> <p> <code>NO REPORT</code> - No report was generated in the last 90 days.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  S3Location: z
    .intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description: 'The path to the Amazon S3 bucket where the report was stored on creation.',
        }),
    )
    .exactOptional(),
  ErrorMessage: z
    .intersection(
      ErrorMessageSchema,
      z.any().meta({ description: 'Details of the common errors that all operations return.' }),
    )
    .exactOptional(),
})

export type DescribeReportCreationOutput = z.infer<typeof DescribeReportCreationOutputSchema>

export const DescribeReportCreationInputSchema = z.object({})

export type DescribeReportCreationInput = z.infer<typeof DescribeReportCreationInputSchema>

export const ConstraintViolationExceptionSchema = z.any()

export type ConstraintViolationException = z.infer<typeof ConstraintViolationExceptionSchema>

export const InternalServiceExceptionSchema = z.any()

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const ThrottledExceptionSchema = z.any()

export type ThrottledException = z.infer<typeof ThrottledExceptionSchema>

export const LastUpdatedSchema = z.string()

export type LastUpdated = z.infer<typeof LastUpdatedSchema>

export const TargetIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9-]*/)
  .min(6)
  .max(68)

export type TargetId = z.infer<typeof TargetIdSchema>

export const TargetIdTypeSchema = z.enum(['ACCOUNT', 'OU', 'ROOT'])

export type TargetIdType = z.infer<typeof TargetIdTypeSchema>

export const RegionSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(256)

export type Region = z.infer<typeof RegionSchema>

export const AmazonResourceTypeSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(256)

export type AmazonResourceType = z.infer<typeof AmazonResourceTypeSchema>

export const NonCompliantResourcesSchema = z.int()

export type NonCompliantResources = z.infer<typeof NonCompliantResourcesSchema>

export const SummarySchema = z
  .object({
    LastUpdated: z
      .intersection(
        LastUpdatedSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp that shows when this summary was generated in this Region. ',
          }),
      )
      .exactOptional(),
    TargetId: z
      .intersection(
        TargetIdSchema,
        z
          .any()
          .meta({
            description:
              'The account identifier or the root identifier of the organization. If you don\'t know the root ID, you can call the Organizations <a href="https://docs.aws.amazon.com/organizations/latest/APIReference/API_ListRoots.html">ListRoots</a> API.',
          }),
      )
      .exactOptional(),
    TargetIdType: z
      .intersection(
        TargetIdTypeSchema,
        z
          .any()
          .meta({
            description: 'Whether the target is an account, an OU, or the organization root.',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region that the summary applies to.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        AmazonResourceTypeSchema,
        z.any().meta({ description: 'The Amazon Web Services resource type.' }),
      )
      .exactOptional(),
    NonCompliantResources: z
      .intersection(
        NonCompliantResourcesSchema,
        z.any().meta({ description: 'The count of noncompliant resources.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A count of noncompliant resources.' })

export type Summary = z.infer<typeof SummarySchema>

export const SummaryListSchema = z.array(SummarySchema)

export type SummaryList = z.infer<typeof SummaryListSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(2048)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const GetComplianceSummaryOutputSchema = z.object({
  SummaryList: z
    .intersection(
      SummaryListSchema,
      z.any().meta({ description: 'A table that shows counts of noncompliant resources.' }),
    )
    .exactOptional(),
  PaginationToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
        }),
    )
    .exactOptional(),
})

export type GetComplianceSummaryOutput = z.infer<typeof GetComplianceSummaryOutputSchema>

export const TargetIdFilterListSchema = z.array(TargetIdSchema).min(1).max(100)

export type TargetIdFilterList = z.infer<typeof TargetIdFilterListSchema>

export const RegionFilterListSchema = z.array(RegionSchema).min(1).max(100)

export type RegionFilterList = z.infer<typeof RegionFilterListSchema>

export const ResourceTypeFilterListSchema = z.array(AmazonResourceTypeSchema)

export type ResourceTypeFilterList = z.infer<typeof ResourceTypeFilterListSchema>

export const TagKeySchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagKeyFilterListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyFilterList = z.infer<typeof TagKeyFilterListSchema>

export const GroupByAttributeSchema = z.enum(['TARGET_ID', 'REGION', 'RESOURCE_TYPE'])

export type GroupByAttribute = z.infer<typeof GroupByAttributeSchema>

export const GroupBySchema = z.array(GroupByAttributeSchema)

export type GroupBy = z.infer<typeof GroupBySchema>

export const MaxResultsGetComplianceSummarySchema = z.int().min(1).max(1000)

export type MaxResultsGetComplianceSummary = z.infer<typeof MaxResultsGetComplianceSummarySchema>

export const GetComplianceSummaryInputSchema = z.object({
  TargetIdFilters: z
    .intersection(
      TargetIdFilterListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies target identifiers (usually, specific account IDs) to limit the output by. If you use this parameter, the count of returned noncompliant resources includes only resources with the specified target IDs.',
        }),
    )
    .exactOptional(),
  RegionFilters: z
    .intersection(
      RegionFilterListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a list of Amazon Web Services Regions to limit the output to. If you use this parameter, the count of returned noncompliant resources includes only resources in the specified Regions.',
        }),
    )
    .exactOptional(),
  ResourceTypeFilters: z
    .intersection(
      ResourceTypeFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies that you want the response to include information for only resources of the specified types. The format of each resource type is <code>service[:resourceType]</code>. For example, specifying a resource type of <code>ec2</code> returns all Amazon EC2 resources (which includes EC2 instances). Specifying a resource type of <code>ec2:instance</code> returns only EC2 instances.</p> <p>The string for each service name and resource type is the same as that embedded in a resource\'s Amazon Resource Name (ARN). Consult the <i> <a href="https://docs.aws.amazon.com/general/latest/gr/">Amazon Web Services General Reference</a> </i> for the following:</p> <ul> <li> <p>For a list of service name strings, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services Service Namespaces</a>.</p> </li> <li> <p>For resource type strings, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arns-syntax">Example ARNs</a>.</p> </li> <li> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> </li> </ul> <p>You can specify multiple resource types by using a comma separated array. The array can include up to 100 items. Note that the length constraint requirement applies to each resource type filter. </p>',
        }),
    )
    .exactOptional(),
  TagKeyFilters: z
    .intersection(
      TagKeyFilterListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want the response to include information for only resources that have tags with the specified tag keys. If you use this parameter, the count of returned noncompliant resources includes only resources that have the specified tag keys.',
        }),
    )
    .exactOptional(),
  GroupBy: z
    .intersection(
      GroupBySchema,
      z
        .any()
        .meta({
          description:
            'Specifies a list of attributes to group the counts of noncompliant resources by. If supplied, the counts are sorted by those attributes.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsGetComplianceSummarySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the maximum number of results to be returned in each page. A query can return fewer than this maximum, even if there are more results still to return. You should always check the <code>PaginationToken</code> response value to see if there are more results. You can specify a minimum of 1 and a maximum value of 100.',
        }),
    )
    .exactOptional(),
  PaginationToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
        }),
    )
    .exactOptional(),
})

export type GetComplianceSummaryInput = z.infer<typeof GetComplianceSummaryInputSchema>

export const ResourceARNSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(1011)

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const TagValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'One part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). The value can be empty or null.',
        }),
    ),
  })
  .meta({
    description:
      'The metadata that you apply to Amazon Web Services resources to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const ComplianceStatusSchema = z.boolean()

export type ComplianceStatus = z.infer<typeof ComplianceStatusSchema>

export const ComplianceDetailsSchema = z
  .object({
    NoncompliantKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'These tag keys on the resource are noncompliant with the effective tag policy.',
          }),
      )
      .exactOptional(),
    KeysWithNoncompliantValues: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'These are keys defined in the effective policy that are on the resource with either incorrect case treatment or noncompliant values. ',
          }),
      )
      .exactOptional(),
    ComplianceStatus: z
      .intersection(
        ComplianceStatusSchema,
        z
          .any()
          .meta({ description: 'Whether a resource is compliant with the effective tag policy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information that shows whether a resource is compliant with the effective tag policy, including details on any noncompliant tag keys.',
  })

export type ComplianceDetails = z.infer<typeof ComplianceDetailsSchema>

export const ResourceTagMappingSchema = z
  .object({
    ResourceARN: z
      .intersection(ResourceARNSchema, z.any().meta({ description: 'The ARN of the resource.' }))
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tags that have been applied to one or more Amazon Web Services resources.',
          }),
      )
      .exactOptional(),
    ComplianceDetails: z
      .intersection(
        ComplianceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Information that shows whether a resource is compliant with the effective tag policy, including details on any noncompliant tag keys.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of resource ARNs and the tags (keys and values) that are associated with each.',
  })

export type ResourceTagMapping = z.infer<typeof ResourceTagMappingSchema>

export const ResourceTagMappingListSchema = z.array(ResourceTagMappingSchema)

export type ResourceTagMappingList = z.infer<typeof ResourceTagMappingListSchema>

export const GetResourcesOutputSchema = z.object({
  PaginationToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
        }),
    )
    .exactOptional(),
  ResourceTagMappingList: z
    .intersection(
      ResourceTagMappingListSchema,
      z
        .any()
        .meta({
          description:
            'A list of resource ARNs and the tags (keys and values) associated with each.',
        }),
    )
    .exactOptional(),
})

export type GetResourcesOutput = z.infer<typeof GetResourcesOutputSchema>

export const TagValueListSchema = z.array(TagValueSchema).min(0).max(20)

export type TagValueList = z.infer<typeof TagValueListSchema>

export const TagFilterSchema = z
  .object({
    Key: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'One part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). The value can be empty or null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of tags (keys and values) that are used to specify the associated resources.',
  })

export type TagFilter = z.infer<typeof TagFilterSchema>

export const TagFilterListSchema = z.array(TagFilterSchema).min(0).max(50)

export type TagFilterList = z.infer<typeof TagFilterListSchema>

export const ResourcesPerPageSchema = z.int()

export type ResourcesPerPage = z.infer<typeof ResourcesPerPageSchema>

export const TagsPerPageSchema = z.int()

export type TagsPerPage = z.infer<typeof TagsPerPageSchema>

export const IncludeComplianceDetailsSchema = z.boolean()

export type IncludeComplianceDetails = z.infer<typeof IncludeComplianceDetailsSchema>

export const ExcludeCompliantResourcesSchema = z.boolean()

export type ExcludeCompliantResources = z.infer<typeof ExcludeCompliantResourcesSchema>

export const ResourceARNListForGetSchema = z.array(ResourceARNSchema).min(1).max(100)

export type ResourceARNListForGet = z.infer<typeof ResourceARNListForGetSchema>

export const GetResourcesInputSchema = z.object({
  PaginationToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
        }),
    )
    .exactOptional(),
  TagFilters: z
    .intersection(
      TagFilterListSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies a list of TagFilters (keys and values) to restrict the output to only those resources that have tags with the specified keys and, if included, the specified values. Each <code>TagFilter</code> must contain a key with values optional. A request can include up to 50 keys, and each key can include up to 20 values. </p> <p>Note the following when deciding how to use TagFilters:</p> <ul> <li> <p>If you <i>don't</i> specify a <code>TagFilter</code>, the response includes all resources that are currently tagged or ever had a tag. Resources that currently don't have tags are shown with an empty tag set, like this: <code>\"Tags\": []</code>.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns only those resources that satisfy all filters.</p> </li> <li> <p>If you specify a filter that contains more than one value for a key, the response returns resources that match <i>any</i> of the specified values for that key.</p> </li> <li> <p>If you don't specify a value for a key, the response returns all resources that are tagged with that key, with any or no value.</p> <p>For example, for the following filters: <code>filter1= {keyA,{value1}}</code>, <code>filter2={keyB,{value2,value3,value4}}</code>, <code>filter3= {keyC}</code>:</p> <ul> <li> <p> <code>GetResources({filter1})</code> returns resources tagged with <code>key1=value1</code> </p> </li> <li> <p> <code>GetResources({filter2})</code> returns resources tagged with <code>key2=value2</code> or <code>key2=value3</code> or <code>key2=value4</code> </p> </li> <li> <p> <code>GetResources({filter3})</code> returns resources tagged with any tag with the key <code>key3</code>, and with any or no value</p> </li> <li> <p> <code>GetResources({filter1,filter2,filter3})</code> returns resources tagged with <code>(key1=value1) and (key2=value2 or key2=value3 or key2=value4) and (key3, any or no value)</code> </p> </li> </ul> </li> </ul>",
        }),
    )
    .exactOptional(),
  ResourcesPerPage: z
    .intersection(
      ResourcesPerPageSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the maximum number of results to be returned in each page. A query can return fewer than this maximum, even if there are more results still to return. You should always check the <code>PaginationToken</code> response value to see if there are more results. You can specify a minimum of 1 and a maximum value of 100.',
        }),
    )
    .exactOptional(),
  TagsPerPage: z
    .intersection(
      TagsPerPageSchema,
      z
        .any()
        .meta({
          description:
            '<p>Amazon Web Services recommends using <code>ResourcesPerPage</code> instead of this parameter.</p> <p>A limit that restricts the number of tags (key and value pairs) returned by <code>GetResources</code> in paginated output. A resource with no tags is counted as having one tag (one key and value pair).</p> <p> <code>GetResources</code> does not split a resource and its associated tags across pages. If the specified <code>TagsPerPage</code> would cause such a break, a <code>PaginationToken</code> is returned in place of the affected resource and its tags. Use that token in another request to get the remaining data. For example, if you specify a <code>TagsPerPage</code> of <code>100</code> and the account has 22 resources with 10 tags each (meaning that each resource has 10 key and value pairs), the output will consist of three pages. The first page displays the first 10 resources, each with its 10 tags. The second page displays the next 10 resources, each with its 10 tags. The third page displays the remaining 2 resources, each with its 10 tags.</p> <p>You can set <code>TagsPerPage</code> to a minimum of 100 items up to a maximum of 500 items.</p>',
        }),
    )
    .exactOptional(),
  ResourceTypeFilters: z
    .intersection(
      ResourceTypeFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the resource types that you want included in the response. The format of each resource type is <code>service[:resourceType]</code>. For example, specifying a resource type of <code>ec2</code> returns all Amazon EC2 resources (which includes EC2 instances). Specifying a resource type of <code>ec2:instance</code> returns only EC2 instances. </p> <p>The string for each service name and resource type is the same as that embedded in a resource\'s Amazon Resource Name (ARN). For the list of services whose resources you can use in this parameter, see <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/supported-services.html">Services that support the Resource Groups Tagging API</a>.</p> <p>You can specify multiple resource types by using an array. The array can include up to 100 items. Note that the length constraint requirement applies to each resource type filter. For example, the following string would limit the response to only Amazon EC2 instances, Amazon S3 buckets, or any Audit Manager resource:</p> <p> <code>ec2:instance,s3:bucket,auditmanager</code> </p>',
        }),
    )
    .exactOptional(),
  IncludeComplianceDetails: z
    .intersection(
      IncludeComplianceDetailsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to include details regarding the compliance with the effective tag policy. Set this to <code>true</code> to determine whether resources are compliant with the tag policy and to get details.',
        }),
    )
    .exactOptional(),
  ExcludeCompliantResources: z
    .intersection(
      ExcludeCompliantResourcesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether to exclude resources that are compliant with the tag policy. Set this to <code>true</code> if you are interested in retrieving information on noncompliant resources only.</p> <p>You can use this parameter only if the <code>IncludeComplianceDetails</code> parameter is also set to <code>true</code>.</p>',
        }),
    )
    .exactOptional(),
  ResourceARNList: z
    .intersection(
      ResourceARNListForGetSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies a list of ARNs of resources for which you want to retrieve tag data. You can't specify both this parameter and any of the pagination parameters (<code>ResourcesPerPage</code>, <code>TagsPerPage</code>, <code>PaginationToken</code>) in the same request. If you specify both, you get an <code>Invalid Parameter</code> exception.</p> <p>If a resource specified by this parameter doesn't exist, it doesn't generate an error; it simply isn't included in the response.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html\">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>",
        }),
    )
    .exactOptional(),
})

export type GetResourcesInput = z.infer<typeof GetResourcesInputSchema>

export const PaginationTokenExpiredExceptionSchema = z.any()

export type PaginationTokenExpiredException = z.infer<typeof PaginationTokenExpiredExceptionSchema>

export const GetTagKeysOutputSchema = z.object({
  PaginationToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
        }),
    )
    .exactOptional(),
  TagKeys: z
    .intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'A list of all tag keys in the Amazon Web Services account.' }),
    )
    .exactOptional(),
})

export type GetTagKeysOutput = z.infer<typeof GetTagKeysOutputSchema>

export const GetTagKeysInputSchema = z.object({
  PaginationToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
        }),
    )
    .exactOptional(),
})

export type GetTagKeysInput = z.infer<typeof GetTagKeysInputSchema>

export const TagValuesOutputListSchema = z.array(TagValueSchema)

export type TagValuesOutputList = z.infer<typeof TagValuesOutputListSchema>

export const GetTagValuesOutputSchema = z.object({
  PaginationToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
        }),
    )
    .exactOptional(),
  TagValues: z
    .intersection(
      TagValuesOutputListSchema,
      z
        .any()
        .meta({
          description:
            'A list of all tag values for the specified key currently used in the specified Amazon Web Services Region for the calling account.',
        }),
    )
    .exactOptional(),
})

export type GetTagValuesOutput = z.infer<typeof GetTagValuesOutputSchema>

export const GetTagValuesInputSchema = z.object({
  PaginationToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
        }),
    )
    .exactOptional(),
  Key: z.intersection(
    TagKeySchema,
    z
      .any()
      .meta({
        description:
          'Specifies the tag key for which you want to list all existing values that are currently used in the specified Amazon Web Services Region for the calling account.',
      }),
  ),
})

export type GetTagValuesInput = z.infer<typeof GetTagValuesInputSchema>

export const StartReportCreationOutputSchema = z.object({})

export type StartReportCreationOutput = z.infer<typeof StartReportCreationOutputSchema>

export const S3BucketSchema = z
  .string()
  .regex(/[a-z0-9.-]*/)
  .min(3)
  .max(63)

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const StartReportCreationInputSchema = z.object({
  S3Bucket: z.intersection(
    S3BucketSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the Amazon S3 bucket where the report will be stored; for example:</p> <p> <code>awsexamplebucket</code> </p> <p>For more information on S3 bucket requirements, including an example bucket policy, see the example S3 bucket policy on this page.</p>',
      }),
  ),
})

export type StartReportCreationInput = z.infer<typeof StartReportCreationInputSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const StatusCodeSchema = z.int()

export type StatusCode = z.infer<typeof StatusCodeSchema>

export const ErrorCodeSchema = z.enum(['InternalServiceException', 'InvalidParameterException'])

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const FailureInfoSchema = z
  .object({
    StatusCode: z
      .intersection(
        StatusCodeSchema,
        z.any().meta({ description: 'The HTTP status code of the common error.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The code of the common error. Valid values include <code>InternalServiceException</code>, <code>InvalidParameterException</code>, and any valid error code returned by the Amazon Web Services service that hosts the resource that you want to tag.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'The message of the common error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about the errors that are returned for each failed resource. This information can include <code>InternalServiceException</code> and <code>InvalidParameterException</code> errors. It can also include any valid error code returned by the Amazon Web Services service that hosts the resource that the ARN key represents.</p> <p>The following are common error codes that you might receive from other Amazon Web Services services:</p> <ul> <li> <p> <b>InternalServiceException</b> – This can mean that the Resource Groups Tagging API didn\'t receive a response from another Amazon Web Services service. It can also mean that the resource type in the request is not supported by the Resource Groups Tagging API. In these cases, it\'s safe to retry the request and then call <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> to verify the changes.</p> </li> <li> <p> <b>AccessDeniedException</b> – This can mean that you need permission to call the tagging operations in the Amazon Web Services service that contains the resource. For example, to use the Resource Groups Tagging API to tag a Amazon CloudWatch alarm resource, you need permission to call both <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_TagResources.html"> <code>TagResources</code> </a> <i>and</i> <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html"> <code>TagResource</code> </a> in the CloudWatch API. </p> </li> </ul> <p>For more information on errors that are generated from other Amazon Web Services services, see the documentation for that service. </p>',
  })

export type FailureInfo = z.infer<typeof FailureInfoSchema>

export const FailedResourcesMapSchema = z.record(z.string(), FailureInfoSchema)

export type FailedResourcesMap = z.infer<typeof FailedResourcesMapSchema>

export const TagResourcesOutputSchema = z.object({
  FailedResourcesMap: z
    .intersection(
      FailedResourcesMapSchema,
      z
        .any()
        .meta({
          description:
            "A map containing a key-value pair for each failed item that couldn't be tagged. The key is the ARN of the failed resource. The value is a <code>FailureInfo</code> object that contains an error code, a status code, and an error message. If there are no errors, the <code>FailedResourcesMap</code> is empty.",
        }),
    )
    .exactOptional(),
})

export type TagResourcesOutput = z.infer<typeof TagResourcesOutputSchema>

export const ResourceARNListForTagUntagSchema = z.array(ResourceARNSchema).min(1).max(20)

export type ResourceARNListForTagUntag = z.infer<typeof ResourceARNListForTagUntagSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const TagResourcesInputSchema = z.object({
  ResourceARNList: z.intersection(
    ResourceARNListForTagUntagSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the list of ARNs of the resources that you want to apply tags to.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  Tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          'Specifies a list of tags that you want to add to the specified resources. A tag consists of a key and a value that you define.',
      }),
  ),
})

export type TagResourcesInput = z.infer<typeof TagResourcesInputSchema>

export const UntagResourcesOutputSchema = z.object({
  FailedResourcesMap: z
    .intersection(
      FailedResourcesMapSchema,
      z
        .any()
        .meta({
          description:
            "A map containing a key-value pair for each failed item that couldn't be untagged. The key is the ARN of the failed resource. The value is a <code>FailureInfo</code> object that contains an error code, a status code, and an error message. If there are no errors, the <code>FailedResourcesMap</code> is empty.",
        }),
    )
    .exactOptional(),
})

export type UntagResourcesOutput = z.infer<typeof UntagResourcesOutputSchema>

export const TagKeyListForUntagSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyListForUntag = z.infer<typeof TagKeyListForUntagSchema>

export const UntagResourcesInputSchema = z.object({
  ResourceARNList: z.intersection(
    ResourceARNListForTagUntagSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies a list of ARNs of the resources that you want to remove tags from.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListForUntagSchema,
    z
      .any()
      .meta({
        description:
          'Specifies a list of tag keys that you want to remove from the specified resources.',
      }),
  ),
})

export type UntagResourcesInput = z.infer<typeof UntagResourcesInputSchema>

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

export const postXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ResourceGroupsTaggingAPI_20170126.DescribeReportCreation'),
    }),
    json: DescribeReportCreationInputSchema,
    response: DescribeReportCreationOutputSchema,
  })

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      PaginationToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ResourceGroupsTaggingAPI_20170126.GetComplianceSummary'),
    }),
    json: GetComplianceSummaryInputSchema,
    response: GetComplianceSummaryOutputSchema,
  })

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesHandler = defineHandler({
  query: z.object({
    ResourcesPerPage: z.string().exactOptional(),
    PaginationToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ResourceGroupsTaggingAPI_20170126.GetResources'),
  }),
  json: GetResourcesInputSchema,
  response: GetResourcesOutputSchema,
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysHandler = defineHandler({
  query: z.object({ PaginationToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ResourceGroupsTaggingAPI_20170126.GetTagKeys'),
  }),
  json: GetTagKeysInputSchema,
  response: GetTagKeysOutputSchema,
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesHandler = defineHandler({
  query: z.object({ PaginationToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ResourceGroupsTaggingAPI_20170126.GetTagValues'),
  }),
  json: GetTagValuesInputSchema,
  response: GetTagValuesOutputSchema,
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ResourceGroupsTaggingAPI_20170126.StartReportCreation'),
    }),
    json: StartReportCreationInputSchema,
    response: StartReportCreationOutputSchema,
  })

export const postXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ResourceGroupsTaggingAPI_20170126.TagResources'),
  }),
  json: TagResourcesInputSchema,
  response: TagResourcesOutputSchema,
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ResourceGroupsTaggingAPI_20170126.UntagResources'),
  }),
  json: UntagResourcesInputSchema,
  response: UntagResourcesOutputSchema,
})
