import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StatusSchema = v.string()

export type Status = v.InferOutput<typeof StatusSchema>

export const S3LocationSchema = v.string()

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const DescribeReportCreationOutputSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Reports the status of the operation.</p> <p>The operation status can be one of the following:</p> <ul> <li> <p> <code>RUNNING</code> - Report creation is in progress.</p> </li> <li> <p> <code>SUCCEEDED</code> - Report creation is complete. You can open the report from the Amazon S3 bucket that you specified when you ran <code>StartReportCreation</code>.</p> </li> <li> <p> <code>FAILED</code> - Report creation timed out or the Amazon S3 bucket is not accessible. </p> </li> <li> <p> <code>NO REPORT</code> - No report was generated in the last 90 days.</p> </li> </ul>',
        ),
      ),
    ]),
    S3Location: v.intersect([
      S3LocationSchema,
      v.pipe(
        v.any(),
        v.description('The path to the Amazon S3 bucket where the report was stored on creation.'),
      ),
    ]),
    ErrorMessage: v.intersect([
      ErrorMessageSchema,
      v.pipe(v.any(), v.description('Details of the common errors that all operations return.')),
    ]),
  }),
)

export type DescribeReportCreationOutput = v.InferOutput<typeof DescribeReportCreationOutputSchema>

export const DescribeReportCreationInputSchema = v.partial(v.object({}))

export type DescribeReportCreationInput = v.InferOutput<typeof DescribeReportCreationInputSchema>

export const ConstraintViolationExceptionSchema = v.any()

export type ConstraintViolationException = v.InferOutput<typeof ConstraintViolationExceptionSchema>

export const InternalServiceExceptionSchema = v.any()

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ThrottledExceptionSchema = v.any()

export type ThrottledException = v.InferOutput<typeof ThrottledExceptionSchema>

export const LastUpdatedSchema = v.string()

export type LastUpdated = v.InferOutput<typeof LastUpdatedSchema>

export const TargetIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-]*/),
  v.minCodePoints(6),
  v.maxCodePoints(68),
)

export type TargetId = v.InferOutput<typeof TargetIdSchema>

export const TargetIdTypeSchema = v.picklist(['ACCOUNT', 'OU', 'ROOT'])

export type TargetIdType = v.InferOutput<typeof TargetIdTypeSchema>

export const RegionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const AmazonResourceTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type AmazonResourceType = v.InferOutput<typeof AmazonResourceTypeSchema>

export const NonCompliantResourcesSchema = v.pipe(v.number(), v.integer())

export type NonCompliantResources = v.InferOutput<typeof NonCompliantResourcesSchema>

export const SummarySchema = v.pipe(
  v.partial(
    v.object({
      LastUpdated: v.intersect([
        LastUpdatedSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp that shows when this summary was generated in this Region. ',
          ),
        ),
      ]),
      TargetId: v.intersect([
        TargetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The account identifier or the root identifier of the organization. If you don\'t know the root ID, you can call the Organizations <a href="https://docs.aws.amazon.com/organizations/latest/APIReference/API_ListRoots.html">ListRoots</a> API.',
          ),
        ),
      ]),
      TargetIdType: v.intersect([
        TargetIdTypeSchema,
        v.pipe(
          v.any(),
          v.description('Whether the target is an account, an OU, or the organization root.'),
        ),
      ]),
      Region: v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region that the summary applies to.'),
        ),
      ]),
      ResourceType: v.intersect([
        AmazonResourceTypeSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services resource type.')),
      ]),
      NonCompliantResources: v.intersect([
        NonCompliantResourcesSchema,
        v.pipe(v.any(), v.description('The count of noncompliant resources.')),
      ]),
    }),
  ),
  v.description('A count of noncompliant resources.'),
)

export type Summary = v.InferOutput<typeof SummarySchema>

export const SummaryListSchema = v.array(SummarySchema)

export type SummaryList = v.InferOutput<typeof SummaryListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(2048),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const GetComplianceSummaryOutputSchema = v.partial(
  v.object({
    SummaryList: v.intersect([
      SummaryListSchema,
      v.pipe(v.any(), v.description('A table that shows counts of noncompliant resources.')),
    ]),
    PaginationToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
        ),
      ),
    ]),
  }),
)

export type GetComplianceSummaryOutput = v.InferOutput<typeof GetComplianceSummaryOutputSchema>

export const TargetIdFilterListSchema = v.pipe(
  v.array(TargetIdSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type TargetIdFilterList = v.InferOutput<typeof TargetIdFilterListSchema>

export const RegionFilterListSchema = v.pipe(
  v.array(RegionSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type RegionFilterList = v.InferOutput<typeof RegionFilterListSchema>

export const ResourceTypeFilterListSchema = v.array(AmazonResourceTypeSchema)

export type ResourceTypeFilterList = v.InferOutput<typeof ResourceTypeFilterListSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagKeyFilterListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyFilterList = v.InferOutput<typeof TagKeyFilterListSchema>

export const GroupByAttributeSchema = v.picklist(['TARGET_ID', 'REGION', 'RESOURCE_TYPE'])

export type GroupByAttribute = v.InferOutput<typeof GroupByAttributeSchema>

export const GroupBySchema = v.array(GroupByAttributeSchema)

export type GroupBy = v.InferOutput<typeof GroupBySchema>

export const MaxResultsGetComplianceSummarySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type MaxResultsGetComplianceSummary = v.InferOutput<
  typeof MaxResultsGetComplianceSummarySchema
>

export const GetComplianceSummaryInputSchema = v.partial(
  v.object({
    TargetIdFilters: v.intersect([
      TargetIdFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies target identifiers (usually, specific account IDs) to limit the output by. If you use this parameter, the count of returned noncompliant resources includes only resources with the specified target IDs.',
        ),
      ),
    ]),
    RegionFilters: v.intersect([
      RegionFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a list of Amazon Web Services Regions to limit the output to. If you use this parameter, the count of returned noncompliant resources includes only resources in the specified Regions.',
        ),
      ),
    ]),
    ResourceTypeFilters: v.intersect([
      ResourceTypeFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies that you want the response to include information for only resources of the specified types. The format of each resource type is <code>service[:resourceType]</code>. For example, specifying a resource type of <code>ec2</code> returns all Amazon EC2 resources (which includes EC2 instances). Specifying a resource type of <code>ec2:instance</code> returns only EC2 instances.</p> <p>The string for each service name and resource type is the same as that embedded in a resource\'s Amazon Resource Name (ARN). Consult the <i> <a href="https://docs.aws.amazon.com/general/latest/gr/">Amazon Web Services General Reference</a> </i> for the following:</p> <ul> <li> <p>For a list of service name strings, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services Service Namespaces</a>.</p> </li> <li> <p>For resource type strings, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arns-syntax">Example ARNs</a>.</p> </li> <li> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> </li> </ul> <p>You can specify multiple resource types by using a comma separated array. The array can include up to 100 items. Note that the length constraint requirement applies to each resource type filter. </p>',
        ),
      ),
    ]),
    TagKeyFilters: v.intersect([
      TagKeyFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want the response to include information for only resources that have tags with the specified tag keys. If you use this parameter, the count of returned noncompliant resources includes only resources that have the specified tag keys.',
        ),
      ),
    ]),
    GroupBy: v.intersect([
      GroupBySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a list of attributes to group the counts of noncompliant resources by. If supplied, the counts are sorted by those attributes.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsGetComplianceSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the maximum number of results to be returned in each page. A query can return fewer than this maximum, even if there are more results still to return. You should always check the <code>PaginationToken</code> response value to see if there are more results. You can specify a minimum of 1 and a maximum value of 100.',
        ),
      ),
    ]),
    PaginationToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
        ),
      ),
    ]),
  }),
)

export type GetComplianceSummaryInput = v.InferOutput<typeof GetComplianceSummaryInputSchema>

export const ResourceARNSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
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
          'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'One part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). The value can be empty or null.',
        ),
      ),
    ]),
  }),
  v.description(
    'The metadata that you apply to Amazon Web Services resources to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const ComplianceStatusSchema = v.boolean()

export type ComplianceStatus = v.InferOutput<typeof ComplianceStatusSchema>

export const ComplianceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      NoncompliantKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'These tag keys on the resource are noncompliant with the effective tag policy.',
          ),
        ),
      ]),
      KeysWithNoncompliantValues: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'These are keys defined in the effective policy that are on the resource with either incorrect case treatment or noncompliant values. ',
          ),
        ),
      ]),
      ComplianceStatus: v.intersect([
        ComplianceStatusSchema,
        v.pipe(
          v.any(),
          v.description('Whether a resource is compliant with the effective tag policy.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Information that shows whether a resource is compliant with the effective tag policy, including details on any noncompliant tag keys.',
  ),
)

export type ComplianceDetails = v.InferOutput<typeof ComplianceDetailsSchema>

export const ResourceTagMappingSchema = v.pipe(
  v.partial(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The ARN of the resource.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags that have been applied to one or more Amazon Web Services resources.',
          ),
        ),
      ]),
      ComplianceDetails: v.intersect([
        ComplianceDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information that shows whether a resource is compliant with the effective tag policy, including details on any noncompliant tag keys.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of resource ARNs and the tags (keys and values) that are associated with each.',
  ),
)

export type ResourceTagMapping = v.InferOutput<typeof ResourceTagMappingSchema>

export const ResourceTagMappingListSchema = v.array(ResourceTagMappingSchema)

export type ResourceTagMappingList = v.InferOutput<typeof ResourceTagMappingListSchema>

export const GetResourcesOutputSchema = v.partial(
  v.object({
    PaginationToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
        ),
      ),
    ]),
    ResourceTagMappingList: v.intersect([
      ResourceTagMappingListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of resource ARNs and the tags (keys and values) associated with each.',
        ),
      ),
    ]),
  }),
)

export type GetResourcesOutput = v.InferOutput<typeof GetResourcesOutputSchema>

export const TagValueListSchema = v.pipe(v.array(TagValueSchema), v.minLength(0), v.maxLength(20))

export type TagValueList = v.InferOutput<typeof TagValueListSchema>

export const TagFilterSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
          ),
        ),
      ]),
      Values: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). The value can be empty or null.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of tags (keys and values) that are used to specify the associated resources.',
  ),
)

export type TagFilter = v.InferOutput<typeof TagFilterSchema>

export const TagFilterListSchema = v.pipe(v.array(TagFilterSchema), v.minLength(0), v.maxLength(50))

export type TagFilterList = v.InferOutput<typeof TagFilterListSchema>

export const ResourcesPerPageSchema = v.pipe(v.number(), v.integer())

export type ResourcesPerPage = v.InferOutput<typeof ResourcesPerPageSchema>

export const TagsPerPageSchema = v.pipe(v.number(), v.integer())

export type TagsPerPage = v.InferOutput<typeof TagsPerPageSchema>

export const IncludeComplianceDetailsSchema = v.boolean()

export type IncludeComplianceDetails = v.InferOutput<typeof IncludeComplianceDetailsSchema>

export const ExcludeCompliantResourcesSchema = v.boolean()

export type ExcludeCompliantResources = v.InferOutput<typeof ExcludeCompliantResourcesSchema>

export const ResourceARNListForGetSchema = v.pipe(
  v.array(ResourceARNSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ResourceARNListForGet = v.InferOutput<typeof ResourceARNListForGetSchema>

export const GetResourcesInputSchema = v.partial(
  v.object({
    PaginationToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
        ),
      ),
    ]),
    TagFilters: v.intersect([
      TagFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies a list of TagFilters (keys and values) to restrict the output to only those resources that have tags with the specified keys and, if included, the specified values. Each <code>TagFilter</code> must contain a key with values optional. A request can include up to 50 keys, and each key can include up to 20 values. </p> <p>Note the following when deciding how to use TagFilters:</p> <ul> <li> <p>If you <i>don't</i> specify a <code>TagFilter</code>, the response includes all resources that are currently tagged or ever had a tag. Resources that currently don't have tags are shown with an empty tag set, like this: <code>\"Tags\": []</code>.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns only those resources that satisfy all filters.</p> </li> <li> <p>If you specify a filter that contains more than one value for a key, the response returns resources that match <i>any</i> of the specified values for that key.</p> </li> <li> <p>If you don't specify a value for a key, the response returns all resources that are tagged with that key, with any or no value.</p> <p>For example, for the following filters: <code>filter1= {keyA,{value1}}</code>, <code>filter2={keyB,{value2,value3,value4}}</code>, <code>filter3= {keyC}</code>:</p> <ul> <li> <p> <code>GetResources({filter1})</code> returns resources tagged with <code>key1=value1</code> </p> </li> <li> <p> <code>GetResources({filter2})</code> returns resources tagged with <code>key2=value2</code> or <code>key2=value3</code> or <code>key2=value4</code> </p> </li> <li> <p> <code>GetResources({filter3})</code> returns resources tagged with any tag with the key <code>key3</code>, and with any or no value</p> </li> <li> <p> <code>GetResources({filter1,filter2,filter3})</code> returns resources tagged with <code>(key1=value1) and (key2=value2 or key2=value3 or key2=value4) and (key3, any or no value)</code> </p> </li> </ul> </li> </ul>",
        ),
      ),
    ]),
    ResourcesPerPage: v.intersect([
      ResourcesPerPageSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the maximum number of results to be returned in each page. A query can return fewer than this maximum, even if there are more results still to return. You should always check the <code>PaginationToken</code> response value to see if there are more results. You can specify a minimum of 1 and a maximum value of 100.',
        ),
      ),
    ]),
    TagsPerPage: v.intersect([
      TagsPerPageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Amazon Web Services recommends using <code>ResourcesPerPage</code> instead of this parameter.</p> <p>A limit that restricts the number of tags (key and value pairs) returned by <code>GetResources</code> in paginated output. A resource with no tags is counted as having one tag (one key and value pair).</p> <p> <code>GetResources</code> does not split a resource and its associated tags across pages. If the specified <code>TagsPerPage</code> would cause such a break, a <code>PaginationToken</code> is returned in place of the affected resource and its tags. Use that token in another request to get the remaining data. For example, if you specify a <code>TagsPerPage</code> of <code>100</code> and the account has 22 resources with 10 tags each (meaning that each resource has 10 key and value pairs), the output will consist of three pages. The first page displays the first 10 resources, each with its 10 tags. The second page displays the next 10 resources, each with its 10 tags. The third page displays the remaining 2 resources, each with its 10 tags.</p> <p>You can set <code>TagsPerPage</code> to a minimum of 100 items up to a maximum of 500 items.</p>',
        ),
      ),
    ]),
    ResourceTypeFilters: v.intersect([
      ResourceTypeFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the resource types that you want included in the response. The format of each resource type is <code>service[:resourceType]</code>. For example, specifying a resource type of <code>ec2</code> returns all Amazon EC2 resources (which includes EC2 instances). Specifying a resource type of <code>ec2:instance</code> returns only EC2 instances. </p> <p>The string for each service name and resource type is the same as that embedded in a resource\'s Amazon Resource Name (ARN). For the list of services whose resources you can use in this parameter, see <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/supported-services.html">Services that support the Resource Groups Tagging API</a>.</p> <p>You can specify multiple resource types by using an array. The array can include up to 100 items. Note that the length constraint requirement applies to each resource type filter. For example, the following string would limit the response to only Amazon EC2 instances, Amazon S3 buckets, or any Audit Manager resource:</p> <p> <code>ec2:instance,s3:bucket,auditmanager</code> </p>',
        ),
      ),
    ]),
    IncludeComplianceDetails: v.intersect([
      IncludeComplianceDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether to include details regarding the compliance with the effective tag policy. Set this to <code>true</code> to determine whether resources are compliant with the tag policy and to get details.',
        ),
      ),
    ]),
    ExcludeCompliantResources: v.intersect([
      ExcludeCompliantResourcesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether to exclude resources that are compliant with the tag policy. Set this to <code>true</code> if you are interested in retrieving information on noncompliant resources only.</p> <p>You can use this parameter only if the <code>IncludeComplianceDetails</code> parameter is also set to <code>true</code>.</p>',
        ),
      ),
    ]),
    ResourceARNList: v.intersect([
      ResourceARNListForGetSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies a list of ARNs of resources for which you want to retrieve tag data. You can't specify both this parameter and any of the pagination parameters (<code>ResourcesPerPage</code>, <code>TagsPerPage</code>, <code>PaginationToken</code>) in the same request. If you specify both, you get an <code>Invalid Parameter</code> exception.</p> <p>If a resource specified by this parameter doesn't exist, it doesn't generate an error; it simply isn't included in the response.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html\">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>",
        ),
      ),
    ]),
  }),
)

export type GetResourcesInput = v.InferOutput<typeof GetResourcesInputSchema>

export const PaginationTokenExpiredExceptionSchema = v.any()

export type PaginationTokenExpiredException = v.InferOutput<
  typeof PaginationTokenExpiredExceptionSchema
>

export const GetTagKeysOutputSchema = v.partial(
  v.object({
    PaginationToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('A list of all tag keys in the Amazon Web Services account.')),
    ]),
  }),
)

export type GetTagKeysOutput = v.InferOutput<typeof GetTagKeysOutputSchema>

export const GetTagKeysInputSchema = v.partial(
  v.object({
    PaginationToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
        ),
      ),
    ]),
  }),
)

export type GetTagKeysInput = v.InferOutput<typeof GetTagKeysInputSchema>

export const TagValuesOutputListSchema = v.array(TagValueSchema)

export type TagValuesOutputList = v.InferOutput<typeof TagValuesOutputListSchema>

export const GetTagValuesOutputSchema = v.partial(
  v.object({
    PaginationToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
        ),
      ),
    ]),
    TagValues: v.intersect([
      TagValuesOutputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of all tag values for the specified key currently used in the specified Amazon Web Services Region for the calling account.',
        ),
      ),
    ]),
  }),
)

export type GetTagValuesOutput = v.InferOutput<typeof GetTagValuesOutputSchema>

export const GetTagValuesInputSchema = v.object({
  PaginationToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
        ),
      ),
    ]),
  ),
  Key: v.intersect([
    TagKeySchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the tag key for which you want to list all existing values that are currently used in the specified Amazon Web Services Region for the calling account.',
      ),
    ),
  ]),
})

export type GetTagValuesInput = v.InferOutput<typeof GetTagValuesInputSchema>

export const StartReportCreationOutputSchema = v.partial(v.object({}))

export type StartReportCreationOutput = v.InferOutput<typeof StartReportCreationOutputSchema>

export const S3BucketSchema = v.pipe(
  v.string(),
  v.regex(/[a-z0-9.-]*/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const StartReportCreationInputSchema = v.object({
  S3Bucket: v.intersect([
    S3BucketSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the Amazon S3 bucket where the report will be stored; for example:</p> <p> <code>awsexamplebucket</code> </p> <p>For more information on S3 bucket requirements, including an example bucket policy, see the example S3 bucket policy on this page.</p>',
      ),
    ),
  ]),
})

export type StartReportCreationInput = v.InferOutput<typeof StartReportCreationInputSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const StatusCodeSchema = v.pipe(v.number(), v.integer())

export type StatusCode = v.InferOutput<typeof StatusCodeSchema>

export const ErrorCodeSchema = v.picklist(['InternalServiceException', 'InvalidParameterException'])

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const FailureInfoSchema = v.pipe(
  v.partial(
    v.object({
      StatusCode: v.intersect([
        StatusCodeSchema,
        v.pipe(v.any(), v.description('The HTTP status code of the common error.')),
      ]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code of the common error. Valid values include <code>InternalServiceException</code>, <code>InvalidParameterException</code>, and any valid error code returned by the Amazon Web Services service that hosts the resource that you want to tag.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('The message of the common error.')),
      ]),
    }),
  ),
  v.description(
    '<p>Information about the errors that are returned for each failed resource. This information can include <code>InternalServiceException</code> and <code>InvalidParameterException</code> errors. It can also include any valid error code returned by the Amazon Web Services service that hosts the resource that the ARN key represents.</p> <p>The following are common error codes that you might receive from other Amazon Web Services services:</p> <ul> <li> <p> <b>InternalServiceException</b> – This can mean that the Resource Groups Tagging API didn\'t receive a response from another Amazon Web Services service. It can also mean that the resource type in the request is not supported by the Resource Groups Tagging API. In these cases, it\'s safe to retry the request and then call <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> to verify the changes.</p> </li> <li> <p> <b>AccessDeniedException</b> – This can mean that you need permission to call the tagging operations in the Amazon Web Services service that contains the resource. For example, to use the Resource Groups Tagging API to tag a Amazon CloudWatch alarm resource, you need permission to call both <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_TagResources.html"> <code>TagResources</code> </a> <i>and</i> <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html"> <code>TagResource</code> </a> in the CloudWatch API. </p> </li> </ul> <p>For more information on errors that are generated from other Amazon Web Services services, see the documentation for that service. </p>',
  ),
)

export type FailureInfo = v.InferOutput<typeof FailureInfoSchema>

export const FailedResourcesMapSchema = v.record(v.string(), FailureInfoSchema)

export type FailedResourcesMap = v.InferOutput<typeof FailedResourcesMapSchema>

export const TagResourcesOutputSchema = v.partial(
  v.object({
    FailedResourcesMap: v.intersect([
      FailedResourcesMapSchema,
      v.pipe(
        v.any(),
        v.description(
          "A map containing a key-value pair for each failed item that couldn't be tagged. The key is the ARN of the failed resource. The value is a <code>FailureInfo</code> object that contains an error code, a status code, and an error message. If there are no errors, the <code>FailedResourcesMap</code> is empty.",
        ),
      ),
    ]),
  }),
)

export type TagResourcesOutput = v.InferOutput<typeof TagResourcesOutputSchema>

export const ResourceARNListForTagUntagSchema = v.pipe(
  v.array(ResourceARNSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type ResourceARNListForTagUntag = v.InferOutput<typeof ResourceARNListForTagUntagSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const TagResourcesInputSchema = v.object({
  ResourceARNList: v.intersect([
    ResourceARNListForTagUntagSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the list of ARNs of the resources that you want to apply tags to.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies a list of tags that you want to add to the specified resources. A tag consists of a key and a value that you define.',
      ),
    ),
  ]),
})

export type TagResourcesInput = v.InferOutput<typeof TagResourcesInputSchema>

export const UntagResourcesOutputSchema = v.partial(
  v.object({
    FailedResourcesMap: v.intersect([
      FailedResourcesMapSchema,
      v.pipe(
        v.any(),
        v.description(
          "A map containing a key-value pair for each failed item that couldn't be untagged. The key is the ARN of the failed resource. The value is a <code>FailureInfo</code> object that contains an error code, a status code, and an error message. If there are no errors, the <code>FailedResourcesMap</code> is empty.",
        ),
      ),
    ]),
  }),
)

export type UntagResourcesOutput = v.InferOutput<typeof UntagResourcesOutputSchema>

export const TagKeyListForUntagSchema = v.pipe(
  v.array(TagKeySchema),
  v.minLength(1),
  v.maxLength(50),
)

export type TagKeyListForUntag = v.InferOutput<typeof TagKeyListForUntagSchema>

export const UntagResourcesInputSchema = v.object({
  ResourceARNList: v.intersect([
    ResourceARNListForTagUntagSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies a list of ARNs of the resources that you want to remove tags from.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListForUntagSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies a list of tag keys that you want to remove from the specified resources.',
      ),
    ),
  ]),
})

export type UntagResourcesInput = v.InferOutput<typeof UntagResourcesInputSchema>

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

export const postXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ResourceGroupsTaggingAPI_20170126.DescribeReportCreation'),
    }),
    json: DescribeReportCreationInputSchema,
    response: DescribeReportCreationOutputSchema,
  })

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), PaginationToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ResourceGroupsTaggingAPI_20170126.GetComplianceSummary'),
    }),
    json: GetComplianceSummaryInputSchema,
    response: GetComplianceSummaryOutputSchema,
  })

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesHandler = defineHandler({
  query: v.partial(v.object({ ResourcesPerPage: v.string(), PaginationToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ResourceGroupsTaggingAPI_20170126.GetResources'),
  }),
  json: GetResourcesInputSchema,
  response: GetResourcesOutputSchema,
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysHandler = defineHandler({
  query: v.partial(v.object({ PaginationToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ResourceGroupsTaggingAPI_20170126.GetTagKeys'),
  }),
  json: GetTagKeysInputSchema,
  response: GetTagKeysOutputSchema,
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesHandler = defineHandler({
  query: v.partial(v.object({ PaginationToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ResourceGroupsTaggingAPI_20170126.GetTagValues'),
  }),
  json: GetTagValuesInputSchema,
  response: GetTagValuesOutputSchema,
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ResourceGroupsTaggingAPI_20170126.StartReportCreation'),
    }),
    json: StartReportCreationInputSchema,
    response: StartReportCreationOutputSchema,
  })

export const postXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ResourceGroupsTaggingAPI_20170126.TagResources'),
  }),
  json: TagResourcesInputSchema,
  response: TagResourcesOutputSchema,
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ResourceGroupsTaggingAPI_20170126.UntagResources'),
  }),
  json: UntagResourcesInputSchema,
  response: UntagResourcesOutputSchema,
})
