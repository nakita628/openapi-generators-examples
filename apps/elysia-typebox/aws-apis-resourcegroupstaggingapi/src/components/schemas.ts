import { t } from 'elysia'

export const StatusSchema = t.String()

export const S3LocationSchema = t.String()

export const ErrorMessageSchema = t.String()

export const DescribeReportCreationOutputSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  S3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
})

export const DescribeReportCreationInputSchema = t.Object(
  {},
  { title: 'DescribeReportCreationInput' },
)

export const ConstraintViolationExceptionSchema = t.Unknown()

export const InternalServiceExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const ThrottledExceptionSchema = t.Unknown()

export const LastUpdatedSchema = t.String()

export const TargetIdSchema = t.String({ pattern: '[a-zA-Z0-9-]*', minLength: 6, maxLength: 68 })

export const TargetIdTypeSchema = t.UnionEnum(['ACCOUNT', 'OU', 'ROOT'], { default: undefined })

export const RegionSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 256 })

export const AmazonResourceTypeSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 256,
})

export const NonCompliantResourcesSchema = t.Integer({ maximum: 9007199254740991 })

export const SummarySchema = t.Object(
  {
    LastUpdated: t.Optional(t.Intersect([LastUpdatedSchema, t.Unknown()])),
    TargetId: t.Optional(t.Intersect([TargetIdSchema, t.Unknown()])),
    TargetIdType: t.Optional(t.Intersect([TargetIdTypeSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([AmazonResourceTypeSchema, t.Unknown()])),
    NonCompliantResources: t.Optional(t.Intersect([NonCompliantResourcesSchema, t.Unknown()])),
  },
  { description: 'A count of noncompliant resources.' },
)

export const SummaryListSchema = t.Array(SummarySchema)

export const PaginationTokenSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 2048,
})

export const GetComplianceSummaryOutputSchema = t.Object({
  SummaryList: t.Optional(t.Intersect([SummaryListSchema, t.Unknown()])),
  PaginationToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const TargetIdFilterListSchema = t.Array(TargetIdSchema, { minItems: 1, maxItems: 100 })

export const RegionFilterListSchema = t.Array(RegionSchema, { minItems: 1, maxItems: 100 })

export const ResourceTypeFilterListSchema = t.Array(AmazonResourceTypeSchema)

export const TagKeySchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 128 })

export const TagKeyFilterListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const GroupByAttributeSchema = t.UnionEnum(['TARGET_ID', 'REGION', 'RESOURCE_TYPE'], {
  default: undefined,
})

export const GroupBySchema = t.Array(GroupByAttributeSchema)

export const MaxResultsGetComplianceSummarySchema = t.Integer({ minimum: 1, maximum: 1000 })

export const GetComplianceSummaryInputSchema = t.Object(
  {
    TargetIdFilters: t.Optional(t.Intersect([TargetIdFilterListSchema, t.Unknown()])),
    RegionFilters: t.Optional(t.Intersect([RegionFilterListSchema, t.Unknown()])),
    ResourceTypeFilters: t.Optional(t.Intersect([ResourceTypeFilterListSchema, t.Unknown()])),
    TagKeyFilters: t.Optional(t.Intersect([TagKeyFilterListSchema, t.Unknown()])),
    GroupBy: t.Optional(t.Intersect([GroupBySchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsGetComplianceSummarySchema, t.Unknown()])),
    PaginationToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'GetComplianceSummaryInput' },
)

export const ResourceARNSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 1011 })

export const TagValueSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'The metadata that you apply to Amazon Web Services resources to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const ComplianceStatusSchema = t.Boolean()

export const ComplianceDetailsSchema = t.Object(
  {
    NoncompliantKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    KeysWithNoncompliantValues: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    ComplianceStatus: t.Optional(t.Intersect([ComplianceStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Information that shows whether a resource is compliant with the effective tag policy, including details on any noncompliant tag keys.',
  },
)

export const ResourceTagMappingSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ComplianceDetails: t.Optional(t.Intersect([ComplianceDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'A list of resource ARNs and the tags (keys and values) that are associated with each.',
  },
)

export const ResourceTagMappingListSchema = t.Array(ResourceTagMappingSchema)

export const GetResourcesOutputSchema = t.Object({
  PaginationToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  ResourceTagMappingList: t.Optional(t.Intersect([ResourceTagMappingListSchema, t.Unknown()])),
})

export const TagValueListSchema = t.Array(TagValueSchema, { minItems: 0, maxItems: 20 })

export const TagFilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of tags (keys and values) that are used to specify the associated resources.',
  },
)

export const TagFilterListSchema = t.Array(TagFilterSchema, { minItems: 0, maxItems: 50 })

export const ResourcesPerPageSchema = t.Integer({ maximum: 9007199254740991 })

export const TagsPerPageSchema = t.Integer({ maximum: 9007199254740991 })

export const IncludeComplianceDetailsSchema = t.Boolean()

export const ExcludeCompliantResourcesSchema = t.Boolean()

export const ResourceARNListForGetSchema = t.Array(ResourceARNSchema, {
  minItems: 1,
  maxItems: 100,
})

export const GetResourcesInputSchema = t.Object(
  {
    PaginationToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    TagFilters: t.Optional(t.Intersect([TagFilterListSchema, t.Unknown()])),
    ResourcesPerPage: t.Optional(t.Intersect([ResourcesPerPageSchema, t.Unknown()])),
    TagsPerPage: t.Optional(t.Intersect([TagsPerPageSchema, t.Unknown()])),
    ResourceTypeFilters: t.Optional(t.Intersect([ResourceTypeFilterListSchema, t.Unknown()])),
    IncludeComplianceDetails: t.Optional(
      t.Intersect([IncludeComplianceDetailsSchema, t.Unknown()]),
    ),
    ExcludeCompliantResources: t.Optional(
      t.Intersect([ExcludeCompliantResourcesSchema, t.Unknown()]),
    ),
    ResourceARNList: t.Optional(t.Intersect([ResourceARNListForGetSchema, t.Unknown()])),
  },
  { title: 'GetResourcesInput' },
)

export const PaginationTokenExpiredExceptionSchema = t.Unknown()

export const GetTagKeysOutputSchema = t.Object({
  PaginationToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
})

export const GetTagKeysInputSchema = t.Object(
  { PaginationToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])) },
  { title: 'GetTagKeysInput' },
)

export const TagValuesOutputListSchema = t.Array(TagValueSchema)

export const GetTagValuesOutputSchema = t.Object({
  PaginationToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  TagValues: t.Optional(t.Intersect([TagValuesOutputListSchema, t.Unknown()])),
})

export const GetTagValuesInputSchema = t.Object(
  {
    PaginationToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
  },
  { title: 'GetTagValuesInput' },
)

export const StartReportCreationOutputSchema = t.Object({})

export const S3BucketSchema = t.String({ pattern: '[a-z0-9.-]*', minLength: 3, maxLength: 63 })

export const StartReportCreationInputSchema = t.Object(
  { S3Bucket: t.Intersect([S3BucketSchema, t.Unknown()]) },
  { title: 'StartReportCreationInput' },
)

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const StatusCodeSchema = t.Integer({ maximum: 9007199254740991 })

export const ErrorCodeSchema = t.UnionEnum(
  ['InternalServiceException', 'InvalidParameterException'],
  { default: undefined },
)

export const FailureInfoSchema = t.Object(
  {
    StatusCode: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about the errors that are returned for each failed resource. This information can include <code>InternalServiceException</code> and <code>InvalidParameterException</code> errors. It can also include any valid error code returned by the Amazon Web Services service that hosts the resource that the ARN key represents.</p> <p>The following are common error codes that you might receive from other Amazon Web Services services:</p> <ul> <li> <p> <b>InternalServiceException</b> – This can mean that the Resource Groups Tagging API didn\'t receive a response from another Amazon Web Services service. It can also mean that the resource type in the request is not supported by the Resource Groups Tagging API. In these cases, it\'s safe to retry the request and then call <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> to verify the changes.</p> </li> <li> <p> <b>AccessDeniedException</b> – This can mean that you need permission to call the tagging operations in the Amazon Web Services service that contains the resource. For example, to use the Resource Groups Tagging API to tag a Amazon CloudWatch alarm resource, you need permission to call both <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_TagResources.html"> <code>TagResources</code> </a> <i>and</i> <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html"> <code>TagResource</code> </a> in the CloudWatch API. </p> </li> </ul> <p>For more information on errors that are generated from other Amazon Web Services services, see the documentation for that service. </p>',
  },
)

export const FailedResourcesMapSchema = t.Record(t.String(), FailureInfoSchema)

export const TagResourcesOutputSchema = t.Object({
  FailedResourcesMap: t.Optional(t.Intersect([FailedResourcesMapSchema, t.Unknown()])),
})

export const ResourceARNListForTagUntagSchema = t.Array(ResourceARNSchema, {
  minItems: 1,
  maxItems: 20,
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const TagResourcesInputSchema = t.Object(
  {
    ResourceARNList: t.Intersect([ResourceARNListForTagUntagSchema, t.Unknown()]),
    Tags: t.Intersect([TagMapSchema, t.Unknown()]),
  },
  { title: 'TagResourcesInput' },
)

export const UntagResourcesOutputSchema = t.Object({
  FailedResourcesMap: t.Optional(t.Intersect([FailedResourcesMapSchema, t.Unknown()])),
})

export const TagKeyListForUntagSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const UntagResourcesInputSchema = t.Object(
  {
    ResourceARNList: t.Intersect([ResourceARNListForTagUntagSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListForUntagSchema, t.Unknown()]),
  },
  { title: 'UntagResourcesInput' },
)
