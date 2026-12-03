import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StatusSchema = type('string')

export type Status = typeof StatusSchema.infer

export const S3LocationSchema = type('string')

export type S3Location = typeof S3LocationSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const DescribeReportCreationOutputSchema = type({
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>Reports the status of the operation.</p> <p>The operation status can be one of the following:</p> <ul> <li> <p> <code>RUNNING</code> - Report creation is in progress.</p> </li> <li> <p> <code>SUCCEEDED</code> - Report creation is complete. You can open the report from the Amazon S3 bucket that you specified when you ran <code>StartReportCreation</code>.</p> </li> <li> <p> <code>FAILED</code> - Report creation timed out or the Amazon S3 bucket is not accessible. </p> </li> <li> <p> <code>NO REPORT</code> - No report was generated in the last 90 days.</p> </li> </ul>',
    ),
  ),
  'S3Location?': type(S3LocationSchema).and(
    type('unknown').describe(
      'The path to the Amazon S3 bucket where the report was stored on creation.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('Details of the common errors that all operations return.'),
  ),
})

export type DescribeReportCreationOutput = typeof DescribeReportCreationOutputSchema.infer

export const DescribeReportCreationInputSchema = type({})

export type DescribeReportCreationInput = typeof DescribeReportCreationInputSchema.infer

export const ConstraintViolationExceptionSchema = type('unknown')

export type ConstraintViolationException = typeof ConstraintViolationExceptionSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceException = typeof InternalServiceExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const ThrottledExceptionSchema = type('unknown')

export type ThrottledException = typeof ThrottledExceptionSchema.infer

export const LastUpdatedSchema = type('string')

export type LastUpdated = typeof LastUpdatedSchema.infer

export const TargetIdSchema = type('string')
  .and(/[a-zA-Z0-9-]*/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 68 || ctx.mustBe('at most 68 characters'))

export type TargetId = typeof TargetIdSchema.infer

export const TargetIdTypeSchema = type("'ACCOUNT' | 'OU' | 'ROOT'")

export type TargetIdType = typeof TargetIdTypeSchema.infer

export const RegionSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Region = typeof RegionSchema.infer

export const AmazonResourceTypeSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AmazonResourceType = typeof AmazonResourceTypeSchema.infer

export const NonCompliantResourcesSchema = type('number.integer')

export type NonCompliantResources = typeof NonCompliantResourcesSchema.infer

export const SummarySchema = type({
  'LastUpdated?': type(LastUpdatedSchema).and(
    type('unknown').describe(
      'The timestamp that shows when this summary was generated in this Region. ',
    ),
  ),
  'TargetId?': type(TargetIdSchema).and(
    type('unknown').describe(
      'The account identifier or the root identifier of the organization. If you don\'t know the root ID, you can call the Organizations <a href="https://docs.aws.amazon.com/organizations/latest/APIReference/API_ListRoots.html">ListRoots</a> API.',
    ),
  ),
  'TargetIdType?': type(TargetIdTypeSchema).and(
    type('unknown').describe('Whether the target is an account, an OU, or the organization root.'),
  ),
  'Region?': type(RegionSchema).and(
    type('unknown').describe('The Amazon Web Services Region that the summary applies to.'),
  ),
  'ResourceType?': type(AmazonResourceTypeSchema).and(
    type('unknown').describe('The Amazon Web Services resource type.'),
  ),
  'NonCompliantResources?': type(NonCompliantResourcesSchema).and(
    type('unknown').describe('The count of noncompliant resources.'),
  ),
}).describe('A count of noncompliant resources.')

export type Summary = typeof SummarySchema.infer

export const SummaryListSchema = type(SummarySchema).array()

export type SummaryList = typeof SummaryListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const GetComplianceSummaryOutputSchema = type({
  'SummaryList?': type(SummaryListSchema).and(
    type('unknown').describe('A table that shows counts of noncompliant resources.'),
  ),
  'PaginationToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
    ),
  ),
})

export type GetComplianceSummaryOutput = typeof GetComplianceSummaryOutputSchema.infer

export const TargetIdFilterListSchema = type(type(TargetIdSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type TargetIdFilterList = typeof TargetIdFilterListSchema.infer

export const RegionFilterListSchema = type(type(RegionSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type RegionFilterList = typeof RegionFilterListSchema.infer

export const ResourceTypeFilterListSchema = type(AmazonResourceTypeSchema).array()

export type ResourceTypeFilterList = typeof ResourceTypeFilterListSchema.infer

export const TagKeySchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagKeyFilterListSchema = type(type(TagKeySchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type TagKeyFilterList = typeof TagKeyFilterListSchema.infer

export const GroupByAttributeSchema = type("'TARGET_ID' | 'REGION' | 'RESOURCE_TYPE'")

export type GroupByAttribute = typeof GroupByAttributeSchema.infer

export const GroupBySchema = type(GroupByAttributeSchema).array()

export type GroupBy = typeof GroupBySchema.infer

export const MaxResultsGetComplianceSummarySchema = type(
  'number.integer >= 1 & number.integer <= 1000',
)

export type MaxResultsGetComplianceSummary = typeof MaxResultsGetComplianceSummarySchema.infer

export const GetComplianceSummaryInputSchema = type({
  'TargetIdFilters?': type(TargetIdFilterListSchema).and(
    type('unknown').describe(
      'Specifies target identifiers (usually, specific account IDs) to limit the output by. If you use this parameter, the count of returned noncompliant resources includes only resources with the specified target IDs.',
    ),
  ),
  'RegionFilters?': type(RegionFilterListSchema).and(
    type('unknown').describe(
      'Specifies a list of Amazon Web Services Regions to limit the output to. If you use this parameter, the count of returned noncompliant resources includes only resources in the specified Regions.',
    ),
  ),
  'ResourceTypeFilters?': type(ResourceTypeFilterListSchema).and(
    type('unknown').describe(
      '<p>Specifies that you want the response to include information for only resources of the specified types. The format of each resource type is <code>service[:resourceType]</code>. For example, specifying a resource type of <code>ec2</code> returns all Amazon EC2 resources (which includes EC2 instances). Specifying a resource type of <code>ec2:instance</code> returns only EC2 instances.</p> <p>The string for each service name and resource type is the same as that embedded in a resource\'s Amazon Resource Name (ARN). Consult the <i> <a href="https://docs.aws.amazon.com/general/latest/gr/">Amazon Web Services General Reference</a> </i> for the following:</p> <ul> <li> <p>For a list of service name strings, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services Service Namespaces</a>.</p> </li> <li> <p>For resource type strings, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arns-syntax">Example ARNs</a>.</p> </li> <li> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> </li> </ul> <p>You can specify multiple resource types by using a comma separated array. The array can include up to 100 items. Note that the length constraint requirement applies to each resource type filter. </p>',
    ),
  ),
  'TagKeyFilters?': type(TagKeyFilterListSchema).and(
    type('unknown').describe(
      'Specifies that you want the response to include information for only resources that have tags with the specified tag keys. If you use this parameter, the count of returned noncompliant resources includes only resources that have the specified tag keys.',
    ),
  ),
  'GroupBy?': type(GroupBySchema).and(
    type('unknown').describe(
      'Specifies a list of attributes to group the counts of noncompliant resources by. If supplied, the counts are sorted by those attributes.',
    ),
  ),
  'MaxResults?': type(MaxResultsGetComplianceSummarySchema).and(
    type('unknown').describe(
      'Specifies the maximum number of results to be returned in each page. A query can return fewer than this maximum, even if there are more results still to return. You should always check the <code>PaginationToken</code> response value to see if there are more results. You can specify a minimum of 1 and a maximum value of 100.',
    ),
  ),
  'PaginationToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
    ),
  ),
})

export type GetComplianceSummaryInput = typeof GetComplianceSummaryInputSchema.infer

export const ResourceARNSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type ResourceARN = typeof ResourceARNSchema.infer

export const TagValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'One part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). The value can be empty or null.',
    ),
  ),
}).describe(
  'The metadata that you apply to Amazon Web Services resources to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const ComplianceStatusSchema = type('boolean')

export type ComplianceStatus = typeof ComplianceStatusSchema.infer

export const ComplianceDetailsSchema = type({
  'NoncompliantKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'These tag keys on the resource are noncompliant with the effective tag policy.',
    ),
  ),
  'KeysWithNoncompliantValues?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'These are keys defined in the effective policy that are on the resource with either incorrect case treatment or noncompliant values. ',
    ),
  ),
  'ComplianceStatus?': type(ComplianceStatusSchema).and(
    type('unknown').describe('Whether a resource is compliant with the effective tag policy.'),
  ),
}).describe(
  'Information that shows whether a resource is compliant with the effective tag policy, including details on any noncompliant tag keys.',
)

export type ComplianceDetails = typeof ComplianceDetailsSchema.infer

export const ResourceTagMappingSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(type('unknown').describe('The ARN of the resource.')),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags that have been applied to one or more Amazon Web Services resources.',
    ),
  ),
  'ComplianceDetails?': type(ComplianceDetailsSchema).and(
    type('unknown').describe(
      'Information that shows whether a resource is compliant with the effective tag policy, including details on any noncompliant tag keys.',
    ),
  ),
}).describe('A list of resource ARNs and the tags (keys and values) that are associated with each.')

export type ResourceTagMapping = typeof ResourceTagMappingSchema.infer

export const ResourceTagMappingListSchema = type(ResourceTagMappingSchema).array()

export type ResourceTagMappingList = typeof ResourceTagMappingListSchema.infer

export const GetResourcesOutputSchema = type({
  'PaginationToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
    ),
  ),
  'ResourceTagMappingList?': type(ResourceTagMappingListSchema).and(
    type('unknown').describe(
      'A list of resource ARNs and the tags (keys and values) associated with each.',
    ),
  ),
})

export type GetResourcesOutput = typeof GetResourcesOutputSchema.infer

export const TagValueListSchema = type(type(TagValueSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type TagValueList = typeof TagValueListSchema.infer

export const TagFilterSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
    ),
  ),
  'Values?': type(TagValueListSchema).and(
    type('unknown').describe(
      'One part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). The value can be empty or null.',
    ),
  ),
}).describe('A list of tags (keys and values) that are used to specify the associated resources.')

export type TagFilter = typeof TagFilterSchema.infer

export const TagFilterListSchema = type(type(TagFilterSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type TagFilterList = typeof TagFilterListSchema.infer

export const ResourcesPerPageSchema = type('number.integer')

export type ResourcesPerPage = typeof ResourcesPerPageSchema.infer

export const TagsPerPageSchema = type('number.integer')

export type TagsPerPage = typeof TagsPerPageSchema.infer

export const IncludeComplianceDetailsSchema = type('boolean')

export type IncludeComplianceDetails = typeof IncludeComplianceDetailsSchema.infer

export const ExcludeCompliantResourcesSchema = type('boolean')

export type ExcludeCompliantResources = typeof ExcludeCompliantResourcesSchema.infer

export const ResourceARNListForGetSchema = type(type(ResourceARNSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ResourceARNListForGet = typeof ResourceARNListForGetSchema.infer

export const GetResourcesInputSchema = type({
  'PaginationToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
    ),
  ),
  'TagFilters?': type(TagFilterListSchema).and(
    type('unknown').describe(
      "<p>Specifies a list of TagFilters (keys and values) to restrict the output to only those resources that have tags with the specified keys and, if included, the specified values. Each <code>TagFilter</code> must contain a key with values optional. A request can include up to 50 keys, and each key can include up to 20 values. </p> <p>Note the following when deciding how to use TagFilters:</p> <ul> <li> <p>If you <i>don't</i> specify a <code>TagFilter</code>, the response includes all resources that are currently tagged or ever had a tag. Resources that currently don't have tags are shown with an empty tag set, like this: <code>\"Tags\": []</code>.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns only those resources that satisfy all filters.</p> </li> <li> <p>If you specify a filter that contains more than one value for a key, the response returns resources that match <i>any</i> of the specified values for that key.</p> </li> <li> <p>If you don't specify a value for a key, the response returns all resources that are tagged with that key, with any or no value.</p> <p>For example, for the following filters: <code>filter1= {keyA,{value1}}</code>, <code>filter2={keyB,{value2,value3,value4}}</code>, <code>filter3= {keyC}</code>:</p> <ul> <li> <p> <code>GetResources({filter1})</code> returns resources tagged with <code>key1=value1</code> </p> </li> <li> <p> <code>GetResources({filter2})</code> returns resources tagged with <code>key2=value2</code> or <code>key2=value3</code> or <code>key2=value4</code> </p> </li> <li> <p> <code>GetResources({filter3})</code> returns resources tagged with any tag with the key <code>key3</code>, and with any or no value</p> </li> <li> <p> <code>GetResources({filter1,filter2,filter3})</code> returns resources tagged with <code>(key1=value1) and (key2=value2 or key2=value3 or key2=value4) and (key3, any or no value)</code> </p> </li> </ul> </li> </ul>",
    ),
  ),
  'ResourcesPerPage?': type(ResourcesPerPageSchema).and(
    type('unknown').describe(
      'Specifies the maximum number of results to be returned in each page. A query can return fewer than this maximum, even if there are more results still to return. You should always check the <code>PaginationToken</code> response value to see if there are more results. You can specify a minimum of 1 and a maximum value of 100.',
    ),
  ),
  'TagsPerPage?': type(TagsPerPageSchema).and(
    type('unknown').describe(
      '<p>Amazon Web Services recommends using <code>ResourcesPerPage</code> instead of this parameter.</p> <p>A limit that restricts the number of tags (key and value pairs) returned by <code>GetResources</code> in paginated output. A resource with no tags is counted as having one tag (one key and value pair).</p> <p> <code>GetResources</code> does not split a resource and its associated tags across pages. If the specified <code>TagsPerPage</code> would cause such a break, a <code>PaginationToken</code> is returned in place of the affected resource and its tags. Use that token in another request to get the remaining data. For example, if you specify a <code>TagsPerPage</code> of <code>100</code> and the account has 22 resources with 10 tags each (meaning that each resource has 10 key and value pairs), the output will consist of three pages. The first page displays the first 10 resources, each with its 10 tags. The second page displays the next 10 resources, each with its 10 tags. The third page displays the remaining 2 resources, each with its 10 tags.</p> <p>You can set <code>TagsPerPage</code> to a minimum of 100 items up to a maximum of 500 items.</p>',
    ),
  ),
  'ResourceTypeFilters?': type(ResourceTypeFilterListSchema).and(
    type('unknown').describe(
      '<p>Specifies the resource types that you want included in the response. The format of each resource type is <code>service[:resourceType]</code>. For example, specifying a resource type of <code>ec2</code> returns all Amazon EC2 resources (which includes EC2 instances). Specifying a resource type of <code>ec2:instance</code> returns only EC2 instances. </p> <p>The string for each service name and resource type is the same as that embedded in a resource\'s Amazon Resource Name (ARN). For the list of services whose resources you can use in this parameter, see <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/supported-services.html">Services that support the Resource Groups Tagging API</a>.</p> <p>You can specify multiple resource types by using an array. The array can include up to 100 items. Note that the length constraint requirement applies to each resource type filter. For example, the following string would limit the response to only Amazon EC2 instances, Amazon S3 buckets, or any Audit Manager resource:</p> <p> <code>ec2:instance,s3:bucket,auditmanager</code> </p>',
    ),
  ),
  'IncludeComplianceDetails?': type(IncludeComplianceDetailsSchema).and(
    type('unknown').describe(
      'Specifies whether to include details regarding the compliance with the effective tag policy. Set this to <code>true</code> to determine whether resources are compliant with the tag policy and to get details.',
    ),
  ),
  'ExcludeCompliantResources?': type(ExcludeCompliantResourcesSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to exclude resources that are compliant with the tag policy. Set this to <code>true</code> if you are interested in retrieving information on noncompliant resources only.</p> <p>You can use this parameter only if the <code>IncludeComplianceDetails</code> parameter is also set to <code>true</code>.</p>',
    ),
  ),
  'ResourceARNList?': type(ResourceARNListForGetSchema).and(
    type('unknown').describe(
      "<p>Specifies a list of ARNs of resources for which you want to retrieve tag data. You can't specify both this parameter and any of the pagination parameters (<code>ResourcesPerPage</code>, <code>TagsPerPage</code>, <code>PaginationToken</code>) in the same request. If you specify both, you get an <code>Invalid Parameter</code> exception.</p> <p>If a resource specified by this parameter doesn't exist, it doesn't generate an error; it simply isn't included in the response.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html\">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>",
    ),
  ),
})

export type GetResourcesInput = typeof GetResourcesInputSchema.infer

export const PaginationTokenExpiredExceptionSchema = type('unknown')

export type PaginationTokenExpiredException = typeof PaginationTokenExpiredExceptionSchema.infer

export const GetTagKeysOutputSchema = type({
  'PaginationToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe('A list of all tag keys in the Amazon Web Services account.'),
  ),
})

export type GetTagKeysOutput = typeof GetTagKeysOutputSchema.infer

export const GetTagKeysInputSchema = type({
  'PaginationToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
    ),
  ),
})

export type GetTagKeysInput = typeof GetTagKeysInputSchema.infer

export const TagValuesOutputListSchema = type(TagValueSchema).array()

export type TagValuesOutputList = typeof TagValuesOutputListSchema.infer

export const GetTagValuesOutputSchema = type({
  'PaginationToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A string that indicates that there is more data available than this response contains. To receive the next part of the response, specify this response value as the <code>PaginationToken</code> value in the request for the next page.',
    ),
  ),
  'TagValues?': type(TagValuesOutputListSchema).and(
    type('unknown').describe(
      'A list of all tag values for the specified key currently used in the specified Amazon Web Services Region for the calling account.',
    ),
  ),
})

export type GetTagValuesOutput = typeof GetTagValuesOutputSchema.infer

export const GetTagValuesInputSchema = type({
  'PaginationToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Specifies a <code>PaginationToken</code> response value from a previous request to indicate that you want the next page of results. Leave this parameter empty in your initial request.',
    ),
  ),
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'Specifies the tag key for which you want to list all existing values that are currently used in the specified Amazon Web Services Region for the calling account.',
    ),
  ),
})

export type GetTagValuesInput = typeof GetTagValuesInputSchema.infer

export const StartReportCreationOutputSchema = type({})

export type StartReportCreationOutput = typeof StartReportCreationOutputSchema.infer

export const S3BucketSchema = type('string')
  .and(/[a-z0-9.-]*/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const StartReportCreationInputSchema = type({
  S3Bucket: type(S3BucketSchema).and(
    type('unknown').describe(
      '<p>The name of the Amazon S3 bucket where the report will be stored; for example:</p> <p> <code>awsexamplebucket</code> </p> <p>For more information on S3 bucket requirements, including an example bucket policy, see the example S3 bucket policy on this page.</p>',
    ),
  ),
})

export type StartReportCreationInput = typeof StartReportCreationInputSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const StatusCodeSchema = type('number.integer')

export type StatusCode = typeof StatusCodeSchema.infer

export const ErrorCodeSchema = type("'InternalServiceException' | 'InvalidParameterException'")

export type ErrorCode = typeof ErrorCodeSchema.infer

export const FailureInfoSchema = type({
  'StatusCode?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status code of the common error.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'The code of the common error. Valid values include <code>InternalServiceException</code>, <code>InvalidParameterException</code>, and any valid error code returned by the Amazon Web Services service that hosts the resource that you want to tag.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The message of the common error.'),
  ),
}).describe(
  '<p>Information about the errors that are returned for each failed resource. This information can include <code>InternalServiceException</code> and <code>InvalidParameterException</code> errors. It can also include any valid error code returned by the Amazon Web Services service that hosts the resource that the ARN key represents.</p> <p>The following are common error codes that you might receive from other Amazon Web Services services:</p> <ul> <li> <p> <b>InternalServiceException</b> – This can mean that the Resource Groups Tagging API didn\'t receive a response from another Amazon Web Services service. It can also mean that the resource type in the request is not supported by the Resource Groups Tagging API. In these cases, it\'s safe to retry the request and then call <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> to verify the changes.</p> </li> <li> <p> <b>AccessDeniedException</b> – This can mean that you need permission to call the tagging operations in the Amazon Web Services service that contains the resource. For example, to use the Resource Groups Tagging API to tag a Amazon CloudWatch alarm resource, you need permission to call both <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_TagResources.html"> <code>TagResources</code> </a> <i>and</i> <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html"> <code>TagResource</code> </a> in the CloudWatch API. </p> </li> </ul> <p>For more information on errors that are generated from other Amazon Web Services services, see the documentation for that service. </p>',
)

export type FailureInfo = typeof FailureInfoSchema.infer

export const FailedResourcesMapSchema = type({ '[string]': FailureInfoSchema })

export type FailedResourcesMap = typeof FailedResourcesMapSchema.infer

export const TagResourcesOutputSchema = type({
  'FailedResourcesMap?': type(FailedResourcesMapSchema).and(
    type('unknown').describe(
      "A map containing a key-value pair for each failed item that couldn't be tagged. The key is the ARN of the failed resource. The value is a <code>FailureInfo</code> object that contains an error code, a status code, and an error message. If there are no errors, the <code>FailedResourcesMap</code> is empty.",
    ),
  ),
})

export type TagResourcesOutput = typeof TagResourcesOutputSchema.infer

export const ResourceARNListForTagUntagSchema = type(type(ResourceARNSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type ResourceARNListForTagUntag = typeof ResourceARNListForTagUntagSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const TagResourcesInputSchema = type({
  ResourceARNList: type(ResourceARNListForTagUntagSchema).and(
    type('unknown').describe(
      '<p>Specifies the list of ARNs of the resources that you want to apply tags to.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  Tags: type(TagMapSchema).and(
    type('unknown').describe(
      'Specifies a list of tags that you want to add to the specified resources. A tag consists of a key and a value that you define.',
    ),
  ),
})

export type TagResourcesInput = typeof TagResourcesInputSchema.infer

export const UntagResourcesOutputSchema = type({
  'FailedResourcesMap?': type(FailedResourcesMapSchema).and(
    type('unknown').describe(
      "A map containing a key-value pair for each failed item that couldn't be untagged. The key is the ARN of the failed resource. The value is a <code>FailureInfo</code> object that contains an error code, a status code, and an error message. If there are no errors, the <code>FailedResourcesMap</code> is empty.",
    ),
  ),
})

export type UntagResourcesOutput = typeof UntagResourcesOutputSchema.infer

export const TagKeyListForUntagSchema = type(type(TagKeySchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type TagKeyListForUntag = typeof TagKeyListForUntagSchema.infer

export const UntagResourcesInputSchema = type({
  ResourceARNList: type(ResourceARNListForTagUntagSchema).and(
    type('unknown').describe(
      '<p>Specifies a list of ARNs of the resources that you want to remove tags from.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  TagKeys: type(TagKeyListForUntagSchema).and(
    type('unknown').describe(
      'Specifies a list of tag keys that you want to remove from the specified resources.',
    ),
  ),
})

export type UntagResourcesInput = typeof UntagResourcesInputSchema.infer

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

export const postXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationHandler =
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
        'x-amz-target': "'ResourceGroupsTaggingAPI_20170126.DescribeReportCreation'",
      })['~standard'],
    },
    json: { '~standard': DescribeReportCreationInputSchema['~standard'] },
    response: { '~standard': DescribeReportCreationOutputSchema['~standard'] },
  })

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryHandler =
  defineHandler({
    query: {
      '~standard': type({ 'MaxResults?': 'string', 'PaginationToken?': 'string' })['~standard'],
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
        'x-amz-target': "'ResourceGroupsTaggingAPI_20170126.GetComplianceSummary'",
      })['~standard'],
    },
    json: { '~standard': GetComplianceSummaryInputSchema['~standard'] },
    response: { '~standard': GetComplianceSummaryOutputSchema['~standard'] },
  })

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesHandler = defineHandler({
  query: {
    '~standard': type({ 'ResourcesPerPage?': 'string', 'PaginationToken?': 'string' })['~standard'],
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
      'x-amz-target': "'ResourceGroupsTaggingAPI_20170126.GetResources'",
    })['~standard'],
  },
  json: { '~standard': GetResourcesInputSchema['~standard'] },
  response: { '~standard': GetResourcesOutputSchema['~standard'] },
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysHandler = defineHandler({
  query: { '~standard': type({ 'PaginationToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ResourceGroupsTaggingAPI_20170126.GetTagKeys'",
    })['~standard'],
  },
  json: { '~standard': GetTagKeysInputSchema['~standard'] },
  response: { '~standard': GetTagKeysOutputSchema['~standard'] },
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesHandler = defineHandler({
  query: { '~standard': type({ 'PaginationToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ResourceGroupsTaggingAPI_20170126.GetTagValues'",
    })['~standard'],
  },
  json: { '~standard': GetTagValuesInputSchema['~standard'] },
  response: { '~standard': GetTagValuesOutputSchema['~standard'] },
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationHandler =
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
        'x-amz-target': "'ResourceGroupsTaggingAPI_20170126.StartReportCreation'",
      })['~standard'],
    },
    json: { '~standard': StartReportCreationInputSchema['~standard'] },
    response: { '~standard': StartReportCreationOutputSchema['~standard'] },
  })

export const postXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ResourceGroupsTaggingAPI_20170126.TagResources'",
    })['~standard'],
  },
  json: { '~standard': TagResourcesInputSchema['~standard'] },
  response: { '~standard': TagResourcesOutputSchema['~standard'] },
})

export const postXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ResourceGroupsTaggingAPI_20170126.UntagResources'",
    })['~standard'],
  },
  json: { '~standard': UntagResourcesInputSchema['~standard'] },
  response: { '~standard': UntagResourcesOutputSchema['~standard'] },
})
