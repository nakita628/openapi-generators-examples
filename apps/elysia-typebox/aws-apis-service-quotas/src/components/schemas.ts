import { t } from 'elysia'

export const AssociateServiceQuotaTemplateResponseSchema = t.Object({})

export const AssociateServiceQuotaTemplateRequestSchema = t.Object(
  {},
  { title: 'AssociateServiceQuotaTemplateRequest' },
)

export const DependencyAccessDeniedExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ServiceExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const AWSServiceAccessNotEnabledExceptionSchema = t.Unknown()

export const OrganizationNotInAllFeaturesModeExceptionSchema = t.Unknown()

export const TemplatesNotAvailableInRegionExceptionSchema = t.Unknown()

export const NoAvailableOrganizationExceptionSchema = t.Unknown()

export const DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema = t.Object({})

export const ServiceCodeSchema = t.String({
  pattern: '[a-zA-Z][a-zA-Z0-9-]{1,63}',
  minLength: 1,
  maxLength: 63,
})

export const QuotaCodeSchema = t.String({
  pattern: '[a-zA-Z][a-zA-Z0-9-]{1,128}',
  minLength: 1,
  maxLength: 128,
})

export const AwsRegionSchema = t.String({
  pattern: '[a-zA-Z][a-zA-Z0-9-]{1,128}',
  minLength: 1,
  maxLength: 64,
})

export const DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema = t.Object(
  {
    ServiceCode: t.Intersect([ServiceCodeSchema, t.Unknown()]),
    QuotaCode: t.Intersect([QuotaCodeSchema, t.Unknown()]),
    AwsRegion: t.Intersect([AwsRegionSchema, t.Unknown()]),
  },
  { title: 'DeleteServiceQuotaIncreaseRequestFromTemplateRequest' },
)

export const NoSuchResourceExceptionSchema = t.Unknown()

export const IllegalArgumentExceptionSchema = t.Unknown()

export const DisassociateServiceQuotaTemplateResponseSchema = t.Object({})

export const DisassociateServiceQuotaTemplateRequestSchema = t.Object(
  {},
  { title: 'DisassociateServiceQuotaTemplateRequest' },
)

export const ServiceQuotaTemplateNotInUseExceptionSchema = t.Unknown()

export const ServiceNameSchema = t.String()

export const QuotaArnSchema = t.String()

export const QuotaNameSchema = t.String()

export const QuotaValueSchema = t.Number({ format: 'double', minimum: 0, maximum: 10000000000 })

export const QuotaUnitSchema = t.String()

export const QuotaAdjustableSchema = t.Boolean()

export const GlobalQuotaSchema = t.Boolean()

export const QuotaMetricNamespaceSchema = t.String()

export const QuotaMetricNameSchema = t.String()

export const MetricDimensionValueSchema = t.String()

export const MetricDimensionsMapDefinitionSchema = t.Record(
  t.String(),
  MetricDimensionValueSchema,
  { maxProperties: 10 },
)

export const StatisticSchema = t.String({ pattern: '(Sum|Maximum)', minLength: 1, maxLength: 256 })

export const MetricInfoSchema = t.Object(
  {
    MetricNamespace: t.Optional(t.Intersect([QuotaMetricNamespaceSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([QuotaMetricNameSchema, t.Unknown()])),
    MetricDimensions: t.Optional(t.Intersect([MetricDimensionsMapDefinitionSchema, t.Unknown()])),
    MetricStatisticRecommendation: t.Optional(t.Intersect([StatisticSchema, t.Unknown()])),
  },
  { description: 'Information about the CloudWatch metric that reflects quota usage.' },
)

export const PeriodValueSchema = t.Integer({ maximum: 9007199254740991 })

export const PeriodUnitSchema = t.UnionEnum(
  ['MICROSECOND', 'MILLISECOND', 'SECOND', 'MINUTE', 'HOUR', 'DAY', 'WEEK'],
  { default: undefined },
)

export const QuotaPeriodSchema = t.Object(
  {
    PeriodValue: t.Optional(t.Intersect([PeriodValueSchema, t.Unknown()])),
    PeriodUnit: t.Optional(t.Intersect([PeriodUnitSchema, t.Unknown()])),
  },
  { description: 'Information about the quota period.' },
)

export const ErrorCodeSchema = t.UnionEnum(
  [
    'DEPENDENCY_ACCESS_DENIED_ERROR',
    'DEPENDENCY_THROTTLING_ERROR',
    'DEPENDENCY_SERVICE_ERROR',
    'SERVICE_QUOTA_NOT_AVAILABLE_ERROR',
  ],
  { default: undefined },
)

export const ErrorMessageSchema = t.String()

export const ErrorReasonSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'An error that explains why an action did not succeed.' },
)

export const ServiceQuotaSchema = t.Object(
  {
    ServiceCode: t.Optional(t.Intersect([ServiceCodeSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    QuotaArn: t.Optional(t.Intersect([QuotaArnSchema, t.Unknown()])),
    QuotaCode: t.Optional(t.Intersect([QuotaCodeSchema, t.Unknown()])),
    QuotaName: t.Optional(t.Intersect([QuotaNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([QuotaValueSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([QuotaUnitSchema, t.Unknown()])),
    Adjustable: t.Optional(t.Intersect([QuotaAdjustableSchema, t.Unknown()])),
    GlobalQuota: t.Optional(t.Intersect([GlobalQuotaSchema, t.Unknown()])),
    UsageMetric: t.Optional(t.Intersect([MetricInfoSchema, t.Unknown()])),
    Period: t.Optional(t.Intersect([QuotaPeriodSchema, t.Unknown()])),
    ErrorReason: t.Optional(t.Intersect([ErrorReasonSchema, t.Unknown()])),
  },
  { description: 'Information about a quota.' },
)

export const GetAWSDefaultServiceQuotaResponseSchema = t.Object({
  Quota: t.Optional(t.Intersect([ServiceQuotaSchema, t.Unknown()])),
})

export const GetAWSDefaultServiceQuotaRequestSchema = t.Object(
  {
    ServiceCode: t.Intersect([ServiceCodeSchema, t.Unknown()]),
    QuotaCode: t.Intersect([QuotaCodeSchema, t.Unknown()]),
  },
  { title: 'GetAWSDefaultServiceQuotaRequest' },
)

export const ServiceQuotaTemplateAssociationStatusSchema = t.UnionEnum(
  ['ASSOCIATED', 'DISASSOCIATED'],
  { default: undefined },
)

export const GetAssociationForServiceQuotaTemplateResponseSchema = t.Object({
  ServiceQuotaTemplateAssociationStatus: t.Optional(
    t.Intersect([ServiceQuotaTemplateAssociationStatusSchema, t.Unknown()]),
  ),
})

export const GetAssociationForServiceQuotaTemplateRequestSchema = t.Object(
  {},
  { title: 'GetAssociationForServiceQuotaTemplateRequest' },
)

export const RequestIdSchema = t.String({
  pattern: '[0-9a-zA-Z][a-zA-Z0-9-]{1,128}',
  minLength: 1,
  maxLength: 128,
})

export const CustomerServiceEngagementIdSchema = t.String()

export const RequestStatusSchema = t.UnionEnum(
  ['PENDING', 'CASE_OPENED', 'APPROVED', 'DENIED', 'CASE_CLOSED'],
  { default: undefined },
)

export const DateTimeSchema = t.Date()

export const RequesterSchema = t.String()

export const RequestedServiceQuotaChangeSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([RequestIdSchema, t.Unknown()])),
    CaseId: t.Optional(t.Intersect([CustomerServiceEngagementIdSchema, t.Unknown()])),
    ServiceCode: t.Optional(t.Intersect([ServiceCodeSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    QuotaCode: t.Optional(t.Intersect([QuotaCodeSchema, t.Unknown()])),
    QuotaName: t.Optional(t.Intersect([QuotaNameSchema, t.Unknown()])),
    DesiredValue: t.Optional(t.Intersect([QuotaValueSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([RequestStatusSchema, t.Unknown()])),
    Created: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Requester: t.Optional(t.Intersect([RequesterSchema, t.Unknown()])),
    QuotaArn: t.Optional(t.Intersect([QuotaArnSchema, t.Unknown()])),
    GlobalQuota: t.Optional(t.Intersect([GlobalQuotaSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([QuotaUnitSchema, t.Unknown()])),
  },
  { description: 'Information about a quota increase request.' },
)

export const GetRequestedServiceQuotaChangeResponseSchema = t.Object({
  RequestedQuota: t.Optional(t.Intersect([RequestedServiceQuotaChangeSchema, t.Unknown()])),
})

export const GetRequestedServiceQuotaChangeRequestSchema = t.Object(
  { RequestId: t.Intersect([RequestIdSchema, t.Unknown()]) },
  { title: 'GetRequestedServiceQuotaChangeRequest' },
)

export const GetServiceQuotaResponseSchema = t.Object({
  Quota: t.Optional(t.Intersect([ServiceQuotaSchema, t.Unknown()])),
})

export const GetServiceQuotaRequestSchema = t.Object(
  {
    ServiceCode: t.Intersect([ServiceCodeSchema, t.Unknown()]),
    QuotaCode: t.Intersect([QuotaCodeSchema, t.Unknown()]),
  },
  { title: 'GetServiceQuotaRequest' },
)

export const ServiceQuotaIncreaseRequestInTemplateSchema = t.Object(
  {
    ServiceCode: t.Optional(t.Intersect([ServiceCodeSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    QuotaCode: t.Optional(t.Intersect([QuotaCodeSchema, t.Unknown()])),
    QuotaName: t.Optional(t.Intersect([QuotaNameSchema, t.Unknown()])),
    DesiredValue: t.Optional(t.Intersect([QuotaValueSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([QuotaUnitSchema, t.Unknown()])),
    GlobalQuota: t.Optional(t.Intersect([GlobalQuotaSchema, t.Unknown()])),
  },
  { description: 'Information about a quota increase request.' },
)

export const GetServiceQuotaIncreaseRequestFromTemplateResponseSchema = t.Object({
  ServiceQuotaIncreaseRequestInTemplate: t.Optional(
    t.Intersect([ServiceQuotaIncreaseRequestInTemplateSchema, t.Unknown()]),
  ),
})

export const GetServiceQuotaIncreaseRequestFromTemplateRequestSchema = t.Object(
  {
    ServiceCode: t.Intersect([ServiceCodeSchema, t.Unknown()]),
    QuotaCode: t.Intersect([QuotaCodeSchema, t.Unknown()]),
    AwsRegion: t.Intersect([AwsRegionSchema, t.Unknown()]),
  },
  { title: 'GetServiceQuotaIncreaseRequestFromTemplateRequest' },
)

export const NextTokenSchema = t.String({ pattern: '^[a-zA-Z0-9/+]*={0,2}$', maxLength: 2048 })

export const ServiceQuotaListDefinitionSchema = t.Array(ServiceQuotaSchema)

export const ListAWSDefaultServiceQuotasResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Quotas: t.Optional(t.Intersect([ServiceQuotaListDefinitionSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListAWSDefaultServiceQuotasRequestSchema = t.Object(
  {
    ServiceCode: t.Intersect([ServiceCodeSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAWSDefaultServiceQuotasRequest' },
)

export const InvalidPaginationTokenExceptionSchema = t.Unknown()

export const RequestedServiceQuotaChangeHistoryListDefinitionSchema = t.Array(
  RequestedServiceQuotaChangeSchema,
)

export const ListRequestedServiceQuotaChangeHistoryResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  RequestedQuotas: t.Optional(
    t.Intersect([RequestedServiceQuotaChangeHistoryListDefinitionSchema, t.Unknown()]),
  ),
})

export const ListRequestedServiceQuotaChangeHistoryRequestSchema = t.Object(
  {
    ServiceCode: t.Optional(t.Intersect([ServiceCodeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([RequestStatusSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListRequestedServiceQuotaChangeHistoryRequest' },
)

export const ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  RequestedQuotas: t.Optional(
    t.Intersect([RequestedServiceQuotaChangeHistoryListDefinitionSchema, t.Unknown()]),
  ),
})

export const ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema = t.Object(
  {
    ServiceCode: t.Intersect([ServiceCodeSchema, t.Unknown()]),
    QuotaCode: t.Intersect([QuotaCodeSchema, t.Unknown()]),
    Status: t.Optional(t.Intersect([RequestStatusSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListRequestedServiceQuotaChangeHistoryByQuotaRequest' },
)

export const ServiceQuotaIncreaseRequestInTemplateListSchema = t.Array(
  ServiceQuotaIncreaseRequestInTemplateSchema,
)

export const ListServiceQuotaIncreaseRequestsInTemplateResponseSchema = t.Object({
  ServiceQuotaIncreaseRequestInTemplateList: t.Optional(
    t.Intersect([ServiceQuotaIncreaseRequestInTemplateListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListServiceQuotaIncreaseRequestsInTemplateRequestSchema = t.Object(
  {
    ServiceCode: t.Optional(t.Intersect([ServiceCodeSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListServiceQuotaIncreaseRequestsInTemplateRequest' },
)

export const ListServiceQuotasResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Quotas: t.Optional(t.Intersect([ServiceQuotaListDefinitionSchema, t.Unknown()])),
})

export const ListServiceQuotasRequestSchema = t.Object(
  {
    ServiceCode: t.Intersect([ServiceCodeSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListServiceQuotasRequest' },
)

export const ServiceInfoSchema = t.Object(
  {
    ServiceCode: t.Optional(t.Intersect([ServiceCodeSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
  },
  { description: 'Information about a service.' },
)

export const ServiceInfoListDefinitionSchema = t.Array(ServiceInfoSchema)

export const ListServicesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Services: t.Optional(t.Intersect([ServiceInfoListDefinitionSchema, t.Unknown()])),
})

export const ListServicesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListServicesRequest' },
)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'A complex data type that contains a tag key and tag value.' },
)

export const OutputTagsSchema = t.Array(TagSchema, { maxItems: 200 })

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([OutputTagsSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({
  pattern: 'arn:aws(-[\\w]+)*:*:.+:[0-9]{12}:.+',
  minLength: 1,
  maxLength: 1011,
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema = t.Object({
  ServiceQuotaIncreaseRequestInTemplate: t.Optional(
    t.Intersect([ServiceQuotaIncreaseRequestInTemplateSchema, t.Unknown()]),
  ),
})

export const PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema = t.Object(
  {
    QuotaCode: t.Intersect([QuotaCodeSchema, t.Unknown()]),
    ServiceCode: t.Intersect([ServiceCodeSchema, t.Unknown()]),
    AwsRegion: t.Intersect([AwsRegionSchema, t.Unknown()]),
    DesiredValue: t.Intersect([QuotaValueSchema, t.Unknown()]),
  },
  { title: 'PutServiceQuotaIncreaseRequestIntoTemplateRequest' },
)

export const QuotaExceededExceptionSchema = t.Unknown()

export const RequestServiceQuotaIncreaseResponseSchema = t.Object({
  RequestedQuota: t.Optional(t.Intersect([RequestedServiceQuotaChangeSchema, t.Unknown()])),
})

export const RequestServiceQuotaIncreaseRequestSchema = t.Object(
  {
    ServiceCode: t.Intersect([ServiceCodeSchema, t.Unknown()]),
    QuotaCode: t.Intersect([QuotaCodeSchema, t.Unknown()]),
    DesiredValue: t.Intersect([QuotaValueSchema, t.Unknown()]),
  },
  { title: 'RequestServiceQuotaIncreaseRequest' },
)

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const InvalidResourceStateExceptionSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const InputTagsSchema = t.Array(TagSchema, { minItems: 1 })

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([InputTagsSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TooManyTagsExceptionSchema = t.Unknown()

export const TagPolicyViolationExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const InputTagKeysSchema = t.Array(TagKeySchema)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([InputTagKeysSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const MetricDimensionNameSchema = t.String()
