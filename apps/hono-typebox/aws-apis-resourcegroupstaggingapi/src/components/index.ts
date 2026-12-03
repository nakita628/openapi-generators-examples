import { Type, type Static } from 'typebox'

export const StatusSchema = Type.String()

export type Status = Static<typeof StatusSchema>

export const S3LocationSchema = Type.String()

export type S3Location = Static<typeof S3LocationSchema>

export const ErrorMessageSchema = Type.String()

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const DescribeReportCreationOutputSchema = Type.Object({
  Status: Type.Optional(
    Type.Intersect([
      StatusSchema,
      Type.Any({
        description:
          '<p>Reports the status of the operation.</p> <p>The operation status can be one of the following:</p> <ul> <li> <p> <code>RUNNING</code> - Report creation is in progress.</p> </li> <li> <p> <code>SUCCEEDED</code> - Report creation is complete. You can open the report from the Amazon S3 bucket that you specified when you ran <code>StartReportCreation</code>.</p> </li> <li> <p> <code>FAILED</code> - Report creation timed out or the Amazon S3 bucket is not accessible. </p> </li> <li> <p> <code>NO REPORT</code> - No report was generated in the last 90 days.</p> </li> </ul>',
      }),
    ]),
  ),
  S3Location: Type.Optional(
    Type.Intersect([
      S3LocationSchema,
      Type.Any({
        description: 'The path to the Amazon S3 bucket where the report was stored on creation.',
      }),
    ]),
  ),
  ErrorMessage: Type.Optional(
    Type.Intersect([
      ErrorMessageSchema,
      Type.Any({ description: 'Details of the common errors that all operations return.' }),
    ]),
  ),
})

export type DescribeReportCreationOutput = Static<typeof DescribeReportCreationOutputSchema>

export const DescribeReportCreationInputSchema = Type.Object({})

export type DescribeReportCreationInput = Static<typeof DescribeReportCreationInputSchema>

export const ConstraintViolationExceptionSchema = Type.Any()

export type ConstraintViolationException = Static<typeof ConstraintViolationExceptionSchema>

export const InternalServiceExceptionSchema = Type.Any()

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any()

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const ThrottledExceptionSchema = Type.Any()

export type ThrottledException = Static<typeof ThrottledExceptionSchema>

export const LastUpdatedSchema = Type.String()

export type LastUpdated = Static<typeof LastUpdatedSchema>

export const TargetIdSchema = Type.String({ pattern: '[a-zA-Z0-9-]*', minLength: 6, maxLength: 68 })

export type TargetId = Static<typeof TargetIdSchema>

export const TargetIdTypeSchema = Type.Union([
  Type.Literal('ACCOUNT'),
  Type.Literal('OU'),
  Type.Literal('ROOT'),
])

export type TargetIdType = Static<typeof TargetIdTypeSchema>

export const RegionSchema = Type.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 256 })

export type Region = Static<typeof RegionSchema>

export const AmazonResourceTypeSchema = Type.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 256,
})

export type AmazonResourceType = Static<typeof AmazonResourceTypeSchema>

export const NonCompliantResourcesSchema = Type.Integer()

export type NonCompliantResources = Static<typeof NonCompliantResourcesSchema>

export const SummarySchema = Type.Object(
  {
    LastUpdated: Type.Optional(
      Type.Intersect([
        LastUpdatedSchema,
        Type.Any({
          description: 'The timestamp that shows when this summary was generated in this Region. ',
        }),
      ]),
    ),
    TargetId: Type.Optional(
      Type.Intersect([
        TargetIdSchema,
        Type.Any({
          description:
            'The account identifier or the root identifier of the organization. If you don\'t know the root ID, you can call the Organizations <a href="https://docs.aws.amazon.com/organizations/latest/APIReference/API_ListRoots.html">ListRoots</a> API.',
        }),
      ]),
    ),
    TargetIdType: Type.Optional(
      Type.Intersect([
        TargetIdTypeSchema,
        Type.Any({
          description: 'Whether the target is an account, an OU, or the organization root.',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({ description: 'The Amazon Web Services Region that the summary applies to.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        AmazonResourceTypeSchema,
        Type.Any({ description: 'The Amazon Web Services resource type.' }),
      ]),
    ),
    NonCompliantResources: Type.Optional(
      Type.Intersect([
        NonCompliantResourcesSchema,
        Type.Any({ description: 'The count of noncompliant resources.' }),
      ]),
    ),
  },
  { description: 'A count of noncompliant resources.' },
)

export type Summary = Static<typeof SummarySchema>

export const SummaryListSchema = Type.Array(SummarySchema)

export type SummaryList = Static<typeof SummaryListSchema>

export const PaginationTokenSchema = Type.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 2048,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const GetComplianceSummaryOutputSchema = Type.Object({
  SummaryList: Type.Optional(
    Type.Intersect([
      SummaryListSchema,
      Type.Any({ description: 'A table that shows counts of noncompliant resources.' }),
    ]),
  ),
  PaginationToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
      }),
    ]),
  ),
})

export type GetComplianceSummaryOutput = Static<typeof GetComplianceSummaryOutputSchema>

export const TargetIdFilterListSchema = Type.Array(TargetIdSchema, { minItems: 1, maxItems: 100 })

export type TargetIdFilterList = Static<typeof TargetIdFilterListSchema>

export const RegionFilterListSchema = Type.Array(RegionSchema, { minItems: 1, maxItems: 100 })

export type RegionFilterList = Static<typeof RegionFilterListSchema>

export const ResourceTypeFilterListSchema = Type.Array(AmazonResourceTypeSchema)

export type ResourceTypeFilterList = Static<typeof ResourceTypeFilterListSchema>

export const TagKeySchema = Type.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagKeyFilterListSchema = Type.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export type TagKeyFilterList = Static<typeof TagKeyFilterListSchema>

export const GroupByAttributeSchema = Type.Union([
  Type.Literal('TARGET_ID'),
  Type.Literal('REGION'),
  Type.Literal('RESOURCE_TYPE'),
])

export type GroupByAttribute = Static<typeof GroupByAttributeSchema>

export const GroupBySchema = Type.Array(GroupByAttributeSchema)

export type GroupBy = Static<typeof GroupBySchema>

export const MaxResultsGetComplianceSummarySchema = Type.Integer({ minimum: 1, maximum: 1000 })

export type MaxResultsGetComplianceSummary = Static<typeof MaxResultsGetComplianceSummarySchema>

export const GetComplianceSummaryInputSchema = Type.Object({
  TargetIdFilters: Type.Optional(
    Type.Intersect([
      TargetIdFilterListSchema,
      Type.Any({
        description:
          'Specifies target identifiers (usually, specific account IDs) to limit the output by. If you use this parameter, the count of returned noncompliant resources includes only resources with the specified target IDs.',
      }),
    ]),
  ),
  RegionFilters: Type.Optional(
    Type.Intersect([
      RegionFilterListSchema,
      Type.Any({
        description:
          'Specifies a list of Amazon Web Services Regions to limit the output to. If you use this parameter, the count of returned noncompliant resources includes only resources in the specified Regions.',
      }),
    ]),
  ),
  ResourceTypeFilters: Type.Optional(
    Type.Intersect([
      ResourceTypeFilterListSchema,
      Type.Any({
        description:
          '<p>Specifies that you want the response to include information for only resources of the specified types. The format of each resource type is <code>service[:resourceType]</code>. For example, specifying a resource type of <code>ec2</code> returns all Amazon EC2 resources (which includes EC2 instances). Specifying a resource type of <code>ec2:instance</code> returns only EC2 instances.</p> <p>The string for each service name and resource type is the same as that embedded in a resource\'s Amazon Resource Name (ARN). Consult the <i> <a href="https://docs.aws.amazon.com/general/latest/gr/">Amazon Web Services General Reference</a> </i> for the following:</p> <ul> <li> <p>For a list of service name strings, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services Service Namespaces</a>.</p> </li> <li> <p>For resource type strings, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arns-syntax">Example ARNs</a>.</p> </li> <li> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> </li> </ul> <p>You can specify multiple resource types by using a comma separated array. The array can include up to 100 items. Note that the length constraint requirement applies to each resource type filter. </p>',
      }),
    ]),
  ),
  TagKeyFilters: Type.Optional(
    Type.Intersect([
      TagKeyFilterListSchema,
      Type.Any({
        description:
          'Specifies that you want the response to include information for only resources that have tags with the specified tag keys. If you use this parameter, the count of returned noncompliant resources includes only resources that have the specified tag keys.',
      }),
    ]),
  ),
  GroupBy: Type.Optional(
    Type.Intersect([
      GroupBySchema,
      Type.Any({
        description:
          'Specifies a list of attributes to group the counts of noncompliant resources by. If supplied, the counts are sorted by those attributes.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsGetComplianceSummarySchema,
      Type.Any({
        description:
          'Specifies the maximum number of results to be returned in each page. A query can return fewer than this maximum, even if there are more results still to return. You should always check the <code>PaginationToken</code> response value to see if there are more results. You can specify a minimum of 1 and a maximum value of 100.',
      }),
    ]),
  ),
  PaginationToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
      }),
    ]),
  ),
})

export type GetComplianceSummaryInput = Static<typeof GetComplianceSummaryInputSchema>

export const ResourceARNSchema = Type.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 1011,
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const TagValueSchema = Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'One part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). The value can be empty or null.',
      }),
    ]),
  },
  {
    description:
      'The metadata that you apply to Amazon Web Services resources to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema)

export type TagList = Static<typeof TagListSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema)

export type TagKeyList = Static<typeof TagKeyListSchema>

export const ComplianceStatusSchema = Type.Boolean()

export type ComplianceStatus = Static<typeof ComplianceStatusSchema>

export const ComplianceDetailsSchema = Type.Object(
  {
    NoncompliantKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'These tag keys on the resource are noncompliant with the effective tag policy.',
        }),
      ]),
    ),
    KeysWithNoncompliantValues: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'These are keys defined in the effective policy that are on the resource with either incorrect case treatment or noncompliant values. ',
        }),
      ]),
    ),
    ComplianceStatus: Type.Optional(
      Type.Intersect([
        ComplianceStatusSchema,
        Type.Any({ description: 'Whether a resource is compliant with the effective tag policy.' }),
      ]),
    ),
  },
  {
    description:
      'Information that shows whether a resource is compliant with the effective tag policy, including details on any noncompliant tag keys.',
  },
)

export type ComplianceDetails = Static<typeof ComplianceDetailsSchema>

export const ResourceTagMappingSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([ResourceARNSchema, Type.Any({ description: 'The ARN of the resource.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags that have been applied to one or more Amazon Web Services resources.',
        }),
      ]),
    ),
    ComplianceDetails: Type.Optional(
      Type.Intersect([
        ComplianceDetailsSchema,
        Type.Any({
          description:
            'Information that shows whether a resource is compliant with the effective tag policy, including details on any noncompliant tag keys.',
        }),
      ]),
    ),
  },
  {
    description:
      'A list of resource ARNs and the tags (keys and values) that are associated with each.',
  },
)

export type ResourceTagMapping = Static<typeof ResourceTagMappingSchema>

export const ResourceTagMappingListSchema = Type.Array(ResourceTagMappingSchema)

export type ResourceTagMappingList = Static<typeof ResourceTagMappingListSchema>

export const GetResourcesOutputSchema = Type.Object({
  PaginationToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
      }),
    ]),
  ),
  ResourceTagMappingList: Type.Optional(
    Type.Intersect([
      ResourceTagMappingListSchema,
      Type.Any({
        description: 'A list of resource ARNs and the tags (keys and values) associated with each.',
      }),
    ]),
  ),
})

export type GetResourcesOutput = Static<typeof GetResourcesOutputSchema>

export const TagValueListSchema = Type.Array(TagValueSchema, { minItems: 0, maxItems: 20 })

export type TagValueList = Static<typeof TagValueListSchema>

export const TagFilterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'One part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). The value can be empty or null.',
        }),
      ]),
    ),
  },
  {
    description:
      'A list of tags (keys and values) that are used to specify the associated resources.',
  },
)

export type TagFilter = Static<typeof TagFilterSchema>

export const TagFilterListSchema = Type.Array(TagFilterSchema, { minItems: 0, maxItems: 50 })

export type TagFilterList = Static<typeof TagFilterListSchema>

export const ResourcesPerPageSchema = Type.Integer()

export type ResourcesPerPage = Static<typeof ResourcesPerPageSchema>

export const TagsPerPageSchema = Type.Integer()

export type TagsPerPage = Static<typeof TagsPerPageSchema>

export const IncludeComplianceDetailsSchema = Type.Boolean()

export type IncludeComplianceDetails = Static<typeof IncludeComplianceDetailsSchema>

export const ExcludeCompliantResourcesSchema = Type.Boolean()

export type ExcludeCompliantResources = Static<typeof ExcludeCompliantResourcesSchema>

export const ResourceARNListForGetSchema = Type.Array(ResourceARNSchema, {
  minItems: 1,
  maxItems: 100,
})

export type ResourceARNListForGet = Static<typeof ResourceARNListForGetSchema>

export const GetResourcesInputSchema = Type.Object({
  PaginationToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
      }),
    ]),
  ),
  TagFilters: Type.Optional(
    Type.Intersect([
      TagFilterListSchema,
      Type.Any({
        description:
          "<p>Specifies a list of TagFilters (keys and values) to restrict the output to only those resources that have tags with the specified keys and, if included, the specified values. Each <code>TagFilter</code> must contain a key with values optional. A request can include up to 50 keys, and each key can include up to 20 values. </p> <p>Note the following when deciding how to use TagFilters:</p> <ul> <li> <p>If you <i>don't</i> specify a <code>TagFilter</code>, the response includes all resources that are currently tagged or ever had a tag. Resources that currently don't have tags are shown with an empty tag set, like this: <code>\"Tags\": []</code>.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns only those resources that satisfy all filters.</p> </li> <li> <p>If you specify a filter that contains more than one value for a key, the response returns resources that match <i>any</i> of the specified values for that key.</p> </li> <li> <p>If you don't specify a value for a key, the response returns all resources that are tagged with that key, with any or no value.</p> <p>For example, for the following filters: <code>filter1= {keyA,{value1}}</code>, <code>filter2={keyB,{value2,value3,value4}}</code>, <code>filter3= {keyC}</code>:</p> <ul> <li> <p> <code>GetResources({filter1})</code> returns resources tagged with <code>key1=value1</code> </p> </li> <li> <p> <code>GetResources({filter2})</code> returns resources tagged with <code>key2=value2</code> or <code>key2=value3</code> or <code>key2=value4</code> </p> </li> <li> <p> <code>GetResources({filter3})</code> returns resources tagged with any tag with the key <code>key3</code>, and with any or no value</p> </li> <li> <p> <code>GetResources({filter1,filter2,filter3})</code> returns resources tagged with <code>(key1=value1) and (key2=value2 or key2=value3 or key2=value4) and (key3, any or no value)</code> </p> </li> </ul> </li> </ul>",
      }),
    ]),
  ),
  ResourcesPerPage: Type.Optional(
    Type.Intersect([
      ResourcesPerPageSchema,
      Type.Any({
        description:
          'Specifies the maximum number of results to be returned in each page. A query can return fewer than this maximum, even if there are more results still to return. You should always check the <code>PaginationToken</code> response value to see if there are more results. You can specify a minimum of 1 and a maximum value of 100.',
      }),
    ]),
  ),
  TagsPerPage: Type.Optional(
    Type.Intersect([
      TagsPerPageSchema,
      Type.Any({
        description:
          '<p>Amazon Web Services recommends using <code>ResourcesPerPage</code> instead of this parameter.</p> <p>A limit that restricts the number of tags (key and value pairs) returned by <code>GetResources</code> in paginated output. A resource with no tags is counted as having one tag (one key and value pair).</p> <p> <code>GetResources</code> does not split a resource and its associated tags across pages. If the specified <code>TagsPerPage</code> would cause such a break, a <code>PaginationToken</code> is returned in place of the affected resource and its tags. Use that token in another request to get the remaining data. For example, if you specify a <code>TagsPerPage</code> of <code>100</code> and the account has 22 resources with 10 tags each (meaning that each resource has 10 key and value pairs), the output will consist of three pages. The first page displays the first 10 resources, each with its 10 tags. The second page displays the next 10 resources, each with its 10 tags. The third page displays the remaining 2 resources, each with its 10 tags.</p> <p>You can set <code>TagsPerPage</code> to a minimum of 100 items up to a maximum of 500 items.</p>',
      }),
    ]),
  ),
  ResourceTypeFilters: Type.Optional(
    Type.Intersect([
      ResourceTypeFilterListSchema,
      Type.Any({
        description:
          '<p>Specifies the resource types that you want included in the response. The format of each resource type is <code>service[:resourceType]</code>. For example, specifying a resource type of <code>ec2</code> returns all Amazon EC2 resources (which includes EC2 instances). Specifying a resource type of <code>ec2:instance</code> returns only EC2 instances. </p> <p>The string for each service name and resource type is the same as that embedded in a resource\'s Amazon Resource Name (ARN). For the list of services whose resources you can use in this parameter, see <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/supported-services.html">Services that support the Resource Groups Tagging API</a>.</p> <p>You can specify multiple resource types by using an array. The array can include up to 100 items. Note that the length constraint requirement applies to each resource type filter. For example, the following string would limit the response to only Amazon EC2 instances, Amazon S3 buckets, or any Audit Manager resource:</p> <p> <code>ec2:instance,s3:bucket,auditmanager</code> </p>',
      }),
    ]),
  ),
  IncludeComplianceDetails: Type.Optional(
    Type.Intersect([
      IncludeComplianceDetailsSchema,
      Type.Any({
        description:
          'Specifies whether to include details regarding the compliance with the effective tag policy. Set this to <code>true</code> to determine whether resources are compliant with the tag policy and to get details.',
      }),
    ]),
  ),
  ExcludeCompliantResources: Type.Optional(
    Type.Intersect([
      ExcludeCompliantResourcesSchema,
      Type.Any({
        description:
          '<p>Specifies whether to exclude resources that are compliant with the tag policy. Set this to <code>true</code> if you are interested in retrieving information on noncompliant resources only.</p> <p>You can use this parameter only if the <code>IncludeComplianceDetails</code> parameter is also set to <code>true</code>.</p>',
      }),
    ]),
  ),
  ResourceARNList: Type.Optional(
    Type.Intersect([
      ResourceARNListForGetSchema,
      Type.Any({
        description:
          "<p>Specifies a list of ARNs of resources for which you want to retrieve tag data. You can't specify both this parameter and any of the pagination parameters (<code>ResourcesPerPage</code>, <code>TagsPerPage</code>, <code>PaginationToken</code>) in the same request. If you specify both, you get an <code>Invalid Parameter</code> exception.</p> <p>If a resource specified by this parameter doesn't exist, it doesn't generate an error; it simply isn't included in the response.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html\">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>",
      }),
    ]),
  ),
})

export type GetResourcesInput = Static<typeof GetResourcesInputSchema>

export const PaginationTokenExpiredExceptionSchema = Type.Any()

export type PaginationTokenExpiredException = Static<typeof PaginationTokenExpiredExceptionSchema>

export const GetTagKeysOutputSchema = Type.Object({
  PaginationToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
      }),
    ]),
  ),
  TagKeys: Type.Optional(
    Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'A list of all tag keys in the Amazon Web Services account.' }),
    ]),
  ),
})

export type GetTagKeysOutput = Static<typeof GetTagKeysOutputSchema>

export const GetTagKeysInputSchema = Type.Object({
  PaginationToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
      }),
    ]),
  ),
})

export type GetTagKeysInput = Static<typeof GetTagKeysInputSchema>

export const TagValuesOutputListSchema = Type.Array(TagValueSchema)

export type TagValuesOutputList = Static<typeof TagValuesOutputListSchema>

export const GetTagValuesOutputSchema = Type.Object({
  PaginationToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
      }),
    ]),
  ),
  TagValues: Type.Optional(
    Type.Intersect([
      TagValuesOutputListSchema,
      Type.Any({
        description:
          'A list of all tag values for the specified key currently used in the specified Amazon Web Services Region for the calling account.',
      }),
    ]),
  ),
})

export type GetTagValuesOutput = Static<typeof GetTagValuesOutputSchema>

export const GetTagValuesInputSchema = Type.Object({
  PaginationToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
      }),
    ]),
  ),
  Key: Type.Intersect([
    TagKeySchema,
    Type.Any({
      description:
        'Specifies the tag key for which you want to list all existing values that are currently used in the specified Amazon Web Services Region for the calling account.',
    }),
  ]),
})

export type GetTagValuesInput = Static<typeof GetTagValuesInputSchema>

export const StartReportCreationOutputSchema = Type.Object({})

export type StartReportCreationOutput = Static<typeof StartReportCreationOutputSchema>

export const S3BucketSchema = Type.String({ pattern: '[a-z0-9.-]*', minLength: 3, maxLength: 63 })

export type S3Bucket = Static<typeof S3BucketSchema>

export const StartReportCreationInputSchema = Type.Object({
  S3Bucket: Type.Intersect([
    S3BucketSchema,
    Type.Any({
      description:
        '<p>The name of the Amazon S3 bucket where the report will be stored; for example:</p> <p> <code>awsexamplebucket</code> </p> <p>For more information on S3 bucket requirements, including an example bucket policy, see the example S3 bucket policy on this page.</p>',
    }),
  ]),
})

export type StartReportCreationInput = Static<typeof StartReportCreationInputSchema>

export const ConcurrentModificationExceptionSchema = Type.Any()

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const StatusCodeSchema = Type.Integer()

export type StatusCode = Static<typeof StatusCodeSchema>

export const ErrorCodeSchema = Type.Union([
  Type.Literal('InternalServiceException'),
  Type.Literal('InvalidParameterException'),
])

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const FailureInfoSchema = Type.Object(
  {
    StatusCode: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status code of the common error.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'The code of the common error. Valid values include <code>InternalServiceException</code>, <code>InvalidParameterException</code>, and any valid error code returned by the Amazon Web Services service that hosts the resource that you want to tag.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The message of the common error.' }),
      ]),
    ),
  },
  {
    description:
      '<p>Information about the errors that are returned for each failed resource. This information can include <code>InternalServiceException</code> and <code>InvalidParameterException</code> errors. It can also include any valid error code returned by the Amazon Web Services service that hosts the resource that the ARN key represents.</p> <p>The following are common error codes that you might receive from other Amazon Web Services services:</p> <ul> <li> <p> <b>InternalServiceException</b> – This can mean that the Resource Groups Tagging API didn\'t receive a response from another Amazon Web Services service. It can also mean that the resource type in the request is not supported by the Resource Groups Tagging API. In these cases, it\'s safe to retry the request and then call <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> to verify the changes.</p> </li> <li> <p> <b>AccessDeniedException</b> – This can mean that you need permission to call the tagging operations in the Amazon Web Services service that contains the resource. For example, to use the Resource Groups Tagging API to tag a Amazon CloudWatch alarm resource, you need permission to call both <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_TagResources.html"> <code>TagResources</code> </a> <i>and</i> <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html"> <code>TagResource</code> </a> in the CloudWatch API. </p> </li> </ul> <p>For more information on errors that are generated from other Amazon Web Services services, see the documentation for that service. </p>',
  },
)

export type FailureInfo = Static<typeof FailureInfoSchema>

export const FailedResourcesMapSchema = Type.Record(Type.String(), FailureInfoSchema)

export type FailedResourcesMap = Static<typeof FailedResourcesMapSchema>

export const TagResourcesOutputSchema = Type.Object({
  FailedResourcesMap: Type.Optional(
    Type.Intersect([
      FailedResourcesMapSchema,
      Type.Any({
        description:
          "A map containing a key-value pair for each failed item that couldn't be tagged. The key is the ARN of the failed resource. The value is a <code>FailureInfo</code> object that contains an error code, a status code, and an error message. If there are no errors, the <code>FailedResourcesMap</code> is empty.",
      }),
    ]),
  ),
})

export type TagResourcesOutput = Static<typeof TagResourcesOutputSchema>

export const ResourceARNListForTagUntagSchema = Type.Array(ResourceARNSchema, {
  minItems: 1,
  maxItems: 20,
})

export type ResourceARNListForTagUntag = Static<typeof ResourceARNListForTagUntagSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const TagResourcesInputSchema = Type.Object({
  ResourceARNList: Type.Intersect([
    ResourceARNListForTagUntagSchema,
    Type.Any({
      description:
        '<p>Specifies the list of ARNs of the resources that you want to apply tags to.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    }),
  ]),
  Tags: Type.Intersect([
    TagMapSchema,
    Type.Any({
      description:
        'Specifies a list of tags that you want to add to the specified resources. A tag consists of a key and a value that you define.',
    }),
  ]),
})

export type TagResourcesInput = Static<typeof TagResourcesInputSchema>

export const UntagResourcesOutputSchema = Type.Object({
  FailedResourcesMap: Type.Optional(
    Type.Intersect([
      FailedResourcesMapSchema,
      Type.Any({
        description:
          "A map containing a key-value pair for each failed item that couldn't be untagged. The key is the ARN of the failed resource. The value is a <code>FailureInfo</code> object that contains an error code, a status code, and an error message. If there are no errors, the <code>FailedResourcesMap</code> is empty.",
      }),
    ]),
  ),
})

export type UntagResourcesOutput = Static<typeof UntagResourcesOutputSchema>

export const TagKeyListForUntagSchema = Type.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export type TagKeyListForUntag = Static<typeof TagKeyListForUntagSchema>

export const UntagResourcesInputSchema = Type.Object({
  ResourceARNList: Type.Intersect([
    ResourceARNListForTagUntagSchema,
    Type.Any({
      description:
        '<p>Specifies a list of ARNs of the resources that you want to remove tags from.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    }),
  ]),
  TagKeys: Type.Intersect([
    TagKeyListForUntagSchema,
    Type.Any({
      description:
        'Specifies a list of tag keys that you want to remove from the specified resources.',
    }),
  ]),
})

export type UntagResourcesInput = Static<typeof UntagResourcesInputSchema>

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
