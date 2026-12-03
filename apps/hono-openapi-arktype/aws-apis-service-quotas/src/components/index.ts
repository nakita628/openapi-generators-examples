import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AssociateServiceQuotaTemplateResponseSchema = type({}).configure({
  ref: 'AssociateServiceQuotaTemplateResponse',
})

export type AssociateServiceQuotaTemplateResponse =
  typeof AssociateServiceQuotaTemplateResponseSchema.infer

export const AssociateServiceQuotaTemplateRequestSchema = type({}).configure({
  ref: 'AssociateServiceQuotaTemplateRequest',
})

export type AssociateServiceQuotaTemplateRequest =
  typeof AssociateServiceQuotaTemplateRequestSchema.infer

export const DependencyAccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'DependencyAccessDeniedException',
})

export type DependencyAccessDeniedException = typeof DependencyAccessDeniedExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ServiceExceptionSchema = type('unknown').configure({ ref: 'ServiceException' })

export type ServiceException = typeof ServiceExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown').configure({
  ref: 'TooManyRequestsException',
})

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const AWSServiceAccessNotEnabledExceptionSchema = type('unknown').configure({
  ref: 'AWSServiceAccessNotEnabledException',
})

export type AWSServiceAccessNotEnabledException =
  typeof AWSServiceAccessNotEnabledExceptionSchema.infer

export const OrganizationNotInAllFeaturesModeExceptionSchema = type('unknown').configure({
  ref: 'OrganizationNotInAllFeaturesModeException',
})

export type OrganizationNotInAllFeaturesModeException =
  typeof OrganizationNotInAllFeaturesModeExceptionSchema.infer

export const TemplatesNotAvailableInRegionExceptionSchema = type('unknown').configure({
  ref: 'TemplatesNotAvailableInRegionException',
})

export type TemplatesNotAvailableInRegionException =
  typeof TemplatesNotAvailableInRegionExceptionSchema.infer

export const NoAvailableOrganizationExceptionSchema = type('unknown').configure({
  ref: 'NoAvailableOrganizationException',
})

export type NoAvailableOrganizationException = typeof NoAvailableOrganizationExceptionSchema.infer

export const DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema = type({}).configure({
  ref: 'DeleteServiceQuotaIncreaseRequestFromTemplateResponse',
})

export type DeleteServiceQuotaIncreaseRequestFromTemplateResponse =
  typeof DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema.infer

export const ServiceCodeSchema = type('string')
  .and(/[a-zA-Z][a-zA-Z0-9-]{1,63}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'ServiceCode' })

export type ServiceCode = typeof ServiceCodeSchema.infer

export const QuotaCodeSchema = type('string')
  .and(/[a-zA-Z][a-zA-Z0-9-]{1,128}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'QuotaCode' })

export type QuotaCode = typeof QuotaCodeSchema.infer

export const AwsRegionSchema = type('string')
  .and(/[a-zA-Z][a-zA-Z0-9-]{1,128}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'AwsRegion' })

export type AwsRegion = typeof AwsRegionSchema.infer

export const DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema = type({
  ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  QuotaCode: type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
  AwsRegion: type(AwsRegionSchema).and(type('unknown').describe('The AWS Region.')),
}).configure({ ref: 'DeleteServiceQuotaIncreaseRequestFromTemplateRequest' })

export type DeleteServiceQuotaIncreaseRequestFromTemplateRequest =
  typeof DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema.infer

export const NoSuchResourceExceptionSchema = type('unknown').configure({
  ref: 'NoSuchResourceException',
})

export type NoSuchResourceException = typeof NoSuchResourceExceptionSchema.infer

export const IllegalArgumentExceptionSchema = type('unknown').configure({
  ref: 'IllegalArgumentException',
})

export type IllegalArgumentException = typeof IllegalArgumentExceptionSchema.infer

export const DisassociateServiceQuotaTemplateResponseSchema = type({}).configure({
  ref: 'DisassociateServiceQuotaTemplateResponse',
})

export type DisassociateServiceQuotaTemplateResponse =
  typeof DisassociateServiceQuotaTemplateResponseSchema.infer

export const DisassociateServiceQuotaTemplateRequestSchema = type({}).configure({
  ref: 'DisassociateServiceQuotaTemplateRequest',
})

export type DisassociateServiceQuotaTemplateRequest =
  typeof DisassociateServiceQuotaTemplateRequestSchema.infer

export const ServiceQuotaTemplateNotInUseExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaTemplateNotInUseException',
})

export type ServiceQuotaTemplateNotInUseException =
  typeof ServiceQuotaTemplateNotInUseExceptionSchema.infer

export const ServiceNameSchema = type('string').configure({ ref: 'ServiceName' })

export type ServiceName = typeof ServiceNameSchema.infer

export const QuotaArnSchema = type('string').configure({ ref: 'QuotaArn' })

export type QuotaArn = typeof QuotaArnSchema.infer

export const QuotaNameSchema = type('string').configure({ ref: 'QuotaName' })

export type QuotaName = typeof QuotaNameSchema.infer

export const QuotaValueSchema = type('number >= 0 & number <= 10000000000').configure({
  ref: 'QuotaValue',
})

export type QuotaValue = typeof QuotaValueSchema.infer

export const QuotaUnitSchema = type('string').configure({ ref: 'QuotaUnit' })

export type QuotaUnit = typeof QuotaUnitSchema.infer

export const QuotaAdjustableSchema = type('boolean').configure({ ref: 'QuotaAdjustable' })

export type QuotaAdjustable = typeof QuotaAdjustableSchema.infer

export const GlobalQuotaSchema = type('boolean').configure({ ref: 'GlobalQuota' })

export type GlobalQuota = typeof GlobalQuotaSchema.infer

export const QuotaMetricNamespaceSchema = type('string').configure({ ref: 'QuotaMetricNamespace' })

export type QuotaMetricNamespace = typeof QuotaMetricNamespaceSchema.infer

export const QuotaMetricNameSchema = type('string').configure({ ref: 'QuotaMetricName' })

export type QuotaMetricName = typeof QuotaMetricNameSchema.infer

export const MetricDimensionValueSchema = type('string').configure({ ref: 'MetricDimensionValue' })

export type MetricDimensionValue = typeof MetricDimensionValueSchema.infer

export const MetricDimensionsMapDefinitionSchema = type({
  '[string]': MetricDimensionValueSchema,
}).configure({ ref: 'MetricDimensionsMapDefinition' })

export type MetricDimensionsMapDefinition = typeof MetricDimensionsMapDefinitionSchema.infer

export const StatisticSchema = type('string')
  .and(/(Sum|Maximum)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'Statistic' })

export type Statistic = typeof StatisticSchema.infer

export const MetricInfoSchema = type({
  'MetricNamespace?': type(QuotaMetricNamespaceSchema).and(
    type('unknown').describe('The namespace of the metric.'),
  ),
  'MetricName?': type(QuotaMetricNameSchema).and(
    type('unknown').describe('The name of the metric.'),
  ),
  'MetricDimensions?': type(MetricDimensionsMapDefinitionSchema).and(
    type('unknown').describe(
      'The metric dimension. This is a name/value pair that is part of the identity of a metric.',
    ),
  ),
  'MetricStatisticRecommendation?': type(StatisticSchema).and(
    type('unknown').describe(
      'The metric statistic that we recommend you use when determining quota usage.',
    ),
  ),
})
  .describe('Information about the CloudWatch metric that reflects quota usage.')
  .configure({ ref: 'MetricInfo' })

export type MetricInfo = typeof MetricInfoSchema.infer

export const PeriodValueSchema = type('number.integer').configure({ ref: 'PeriodValue' })

export type PeriodValue = typeof PeriodValueSchema.infer

export const PeriodUnitSchema = type(
  "'MICROSECOND' | 'MILLISECOND' | 'SECOND' | 'MINUTE' | 'HOUR' | 'DAY' | 'WEEK'",
).configure({ ref: 'PeriodUnit' })

export type PeriodUnit = typeof PeriodUnitSchema.infer

export const QuotaPeriodSchema = type({
  'PeriodValue?': type(PeriodValueSchema).and(type('unknown').describe('The value.')),
  'PeriodUnit?': type(PeriodUnitSchema).and(type('unknown').describe('The time unit.')),
})
  .describe('Information about the quota period.')
  .configure({ ref: 'QuotaPeriod' })

export type QuotaPeriod = typeof QuotaPeriodSchema.infer

export const ErrorCodeSchema = type(
  "'DEPENDENCY_ACCESS_DENIED_ERROR' | 'DEPENDENCY_THROTTLING_ERROR' | 'DEPENDENCY_SERVICE_ERROR' | 'SERVICE_QUOTA_NOT_AVAILABLE_ERROR'",
).configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string').configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const ErrorReasonSchema = type({
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      '<p>Service Quotas returns the following error values:</p> <ul> <li> <p> <code>DEPENDENCY_ACCESS_DENIED_ERROR</code> - The caller does not have the required permissions to complete the action. To resolve the error, you must have permission to access the service or quota.</p> </li> <li> <p> <code>DEPENDENCY_THROTTLING_ERROR</code> - The service is throttling Service Quotas.</p> </li> <li> <p> <code>DEPENDENCY_SERVICE_ERROR</code> - The service is not available.</p> </li> <li> <p> <code>SERVICE_QUOTA_NOT_AVAILABLE_ERROR</code> - There was an error in Service Quotas.</p> </li> </ul>',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(type('unknown').describe('The error message.')),
})
  .describe('An error that explains why an action did not succeed.')
  .configure({ ref: 'ErrorReason' })

export type ErrorReason = typeof ErrorReasonSchema.infer

export const ServiceQuotaSchema = type({
  'ServiceCode?': type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  'ServiceName?': type(ServiceNameSchema).and(type('unknown').describe('The service name.')),
  'QuotaArn?': type(QuotaArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the quota.'),
  ),
  'QuotaCode?': type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
  'QuotaName?': type(QuotaNameSchema).and(type('unknown').describe('The quota name.')),
  'Value?': type(QuotaValueSchema).and(type('unknown').describe('The quota value.')),
  'Unit?': type(QuotaUnitSchema).and(type('unknown').describe('The unit of measurement.')),
  'Adjustable?': type(QuotaAdjustableSchema).and(
    type('unknown').describe('Indicates whether the quota value can be increased.'),
  ),
  'GlobalQuota?': type(GlobalQuotaSchema).and(
    type('unknown').describe('Indicates whether the quota is global.'),
  ),
  'UsageMetric?': type(MetricInfoSchema).and(
    type('unknown').describe('Information about the measurement.'),
  ),
  'Period?': type(QuotaPeriodSchema).and(type('unknown').describe('The period of time.')),
  'ErrorReason?': type(ErrorReasonSchema).and(
    type('unknown').describe('The error code and error reason.'),
  ),
})
  .describe('Information about a quota.')
  .configure({ ref: 'ServiceQuota' })

export type ServiceQuota = typeof ServiceQuotaSchema.infer

export const GetAWSDefaultServiceQuotaResponseSchema = type({
  'Quota?': type(ServiceQuotaSchema).and(type('unknown').describe('Information about the quota.')),
}).configure({ ref: 'GetAWSDefaultServiceQuotaResponse' })

export type GetAWSDefaultServiceQuotaResponse = typeof GetAWSDefaultServiceQuotaResponseSchema.infer

export const GetAWSDefaultServiceQuotaRequestSchema = type({
  ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  QuotaCode: type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
}).configure({ ref: 'GetAWSDefaultServiceQuotaRequest' })

export type GetAWSDefaultServiceQuotaRequest = typeof GetAWSDefaultServiceQuotaRequestSchema.infer

export const ServiceQuotaTemplateAssociationStatusSchema = type(
  "'ASSOCIATED' | 'DISASSOCIATED'",
).configure({ ref: 'ServiceQuotaTemplateAssociationStatus' })

export type ServiceQuotaTemplateAssociationStatus =
  typeof ServiceQuotaTemplateAssociationStatusSchema.infer

export const GetAssociationForServiceQuotaTemplateResponseSchema = type({
  'ServiceQuotaTemplateAssociationStatus?': type(ServiceQuotaTemplateAssociationStatusSchema).and(
    type('unknown').describe(
      'The association status. If the status is <code>ASSOCIATED</code>, the quota increase requests in the template are automatically applied to new accounts in your organization.',
    ),
  ),
}).configure({ ref: 'GetAssociationForServiceQuotaTemplateResponse' })

export type GetAssociationForServiceQuotaTemplateResponse =
  typeof GetAssociationForServiceQuotaTemplateResponseSchema.infer

export const GetAssociationForServiceQuotaTemplateRequestSchema = type({}).configure({
  ref: 'GetAssociationForServiceQuotaTemplateRequest',
})

export type GetAssociationForServiceQuotaTemplateRequest =
  typeof GetAssociationForServiceQuotaTemplateRequestSchema.infer

export const RequestIdSchema = type('string')
  .and(/[0-9a-zA-Z][a-zA-Z0-9-]{1,128}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'RequestId' })

export type RequestId = typeof RequestIdSchema.infer

export const CustomerServiceEngagementIdSchema = type('string').configure({
  ref: 'CustomerServiceEngagementId',
})

export type CustomerServiceEngagementId = typeof CustomerServiceEngagementIdSchema.infer

export const RequestStatusSchema = type(
  "'PENDING' | 'CASE_OPENED' | 'APPROVED' | 'DENIED' | 'CASE_CLOSED'",
).configure({ ref: 'RequestStatus' })

export type RequestStatus = typeof RequestStatusSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'DateTime' })

export type DateTime = typeof DateTimeSchema.infer

export const RequesterSchema = type('string').configure({ ref: 'Requester' })

export type Requester = typeof RequesterSchema.infer

export const RequestedServiceQuotaChangeSchema = type({
  'Id?': type(RequestIdSchema).and(type('unknown').describe('The unique identifier.')),
  'CaseId?': type(CustomerServiceEngagementIdSchema).and(type('unknown').describe('The case ID.')),
  'ServiceCode?': type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  'ServiceName?': type(ServiceNameSchema).and(type('unknown').describe('The service name.')),
  'QuotaCode?': type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
  'QuotaName?': type(QuotaNameSchema).and(type('unknown').describe('The quota name.')),
  'DesiredValue?': type(QuotaValueSchema).and(
    type('unknown').describe('The new, increased value for the quota.'),
  ),
  'Status?': type(RequestStatusSchema).and(
    type('unknown').describe('The state of the quota increase request.'),
  ),
  'Created?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the quota increase request was received and the case ID was created.',
    ),
  ),
  'LastUpdated?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time of the most recent change.'),
  ),
  'Requester?': type(RequesterSchema).and(
    type('unknown').describe('The IAM identity of the requester.'),
  ),
  'QuotaArn?': type(QuotaArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the quota.'),
  ),
  'GlobalQuota?': type(GlobalQuotaSchema).and(
    type('unknown').describe('Indicates whether the quota is global.'),
  ),
  'Unit?': type(QuotaUnitSchema).and(type('unknown').describe('The unit of measurement.')),
})
  .describe('Information about a quota increase request.')
  .configure({ ref: 'RequestedServiceQuotaChange' })

export type RequestedServiceQuotaChange = typeof RequestedServiceQuotaChangeSchema.infer

export const GetRequestedServiceQuotaChangeResponseSchema = type({
  'RequestedQuota?': type(RequestedServiceQuotaChangeSchema).and(
    type('unknown').describe('Information about the quota increase request.'),
  ),
}).configure({ ref: 'GetRequestedServiceQuotaChangeResponse' })

export type GetRequestedServiceQuotaChangeResponse =
  typeof GetRequestedServiceQuotaChangeResponseSchema.infer

export const GetRequestedServiceQuotaChangeRequestSchema = type({
  RequestId: type(RequestIdSchema).and(
    type('unknown').describe('The ID of the quota increase request.'),
  ),
}).configure({ ref: 'GetRequestedServiceQuotaChangeRequest' })

export type GetRequestedServiceQuotaChangeRequest =
  typeof GetRequestedServiceQuotaChangeRequestSchema.infer

export const GetServiceQuotaResponseSchema = type({
  'Quota?': type(ServiceQuotaSchema).and(type('unknown').describe('Information about the quota.')),
}).configure({ ref: 'GetServiceQuotaResponse' })

export type GetServiceQuotaResponse = typeof GetServiceQuotaResponseSchema.infer

export const GetServiceQuotaRequestSchema = type({
  ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  QuotaCode: type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
}).configure({ ref: 'GetServiceQuotaRequest' })

export type GetServiceQuotaRequest = typeof GetServiceQuotaRequestSchema.infer

export const ServiceQuotaIncreaseRequestInTemplateSchema = type({
  'ServiceCode?': type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  'ServiceName?': type(ServiceNameSchema).and(type('unknown').describe('The service name.')),
  'QuotaCode?': type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
  'QuotaName?': type(QuotaNameSchema).and(type('unknown').describe('The quota name.')),
  'DesiredValue?': type(QuotaValueSchema).and(
    type('unknown').describe('The new, increased value of the quota.'),
  ),
  'AwsRegion?': type(AwsRegionSchema).and(type('unknown').describe('The AWS Region.')),
  'Unit?': type(QuotaUnitSchema).and(type('unknown').describe('The unit of measurement.')),
  'GlobalQuota?': type(GlobalQuotaSchema).and(
    type('unknown').describe('Indicates whether the quota is global.'),
  ),
})
  .describe('Information about a quota increase request.')
  .configure({ ref: 'ServiceQuotaIncreaseRequestInTemplate' })

export type ServiceQuotaIncreaseRequestInTemplate =
  typeof ServiceQuotaIncreaseRequestInTemplateSchema.infer

export const GetServiceQuotaIncreaseRequestFromTemplateResponseSchema = type({
  'ServiceQuotaIncreaseRequestInTemplate?': type(ServiceQuotaIncreaseRequestInTemplateSchema).and(
    type('unknown').describe('Information about the quota increase request.'),
  ),
}).configure({ ref: 'GetServiceQuotaIncreaseRequestFromTemplateResponse' })

export type GetServiceQuotaIncreaseRequestFromTemplateResponse =
  typeof GetServiceQuotaIncreaseRequestFromTemplateResponseSchema.infer

export const GetServiceQuotaIncreaseRequestFromTemplateRequestSchema = type({
  ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  QuotaCode: type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
  AwsRegion: type(AwsRegionSchema).and(type('unknown').describe('The AWS Region.')),
}).configure({ ref: 'GetServiceQuotaIncreaseRequestFromTemplateRequest' })

export type GetServiceQuotaIncreaseRequestFromTemplateRequest =
  typeof GetServiceQuotaIncreaseRequestFromTemplateRequestSchema.infer

export const NextTokenSchema = type('string')
  .and(/^[a-zA-Z0-9\/+]*={0,2}$/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ServiceQuotaListDefinitionSchema = type(ServiceQuotaSchema)
  .array()
  .configure({ ref: 'ServiceQuotaListDefinition' })

export type ServiceQuotaListDefinition = typeof ServiceQuotaListDefinitionSchema.infer

export const ListAWSDefaultServiceQuotasResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
  'Quotas?': type(ServiceQuotaListDefinitionSchema).and(
    type('unknown').describe('Information about the quotas.'),
  ),
}).configure({ ref: 'ListAWSDefaultServiceQuotasResponse' })

export type ListAWSDefaultServiceQuotasResponse =
  typeof ListAWSDefaultServiceQuotasResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAWSDefaultServiceQuotasRequestSchema = type({
  ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
    ),
  ),
}).configure({ ref: 'ListAWSDefaultServiceQuotasRequest' })

export type ListAWSDefaultServiceQuotasRequest =
  typeof ListAWSDefaultServiceQuotasRequestSchema.infer

export const InvalidPaginationTokenExceptionSchema = type('unknown').configure({
  ref: 'InvalidPaginationTokenException',
})

export type InvalidPaginationTokenException = typeof InvalidPaginationTokenExceptionSchema.infer

export const RequestedServiceQuotaChangeHistoryListDefinitionSchema = type(
  RequestedServiceQuotaChangeSchema,
)
  .array()
  .configure({ ref: 'RequestedServiceQuotaChangeHistoryListDefinition' })

export type RequestedServiceQuotaChangeHistoryListDefinition =
  typeof RequestedServiceQuotaChangeHistoryListDefinitionSchema.infer

export const ListRequestedServiceQuotaChangeHistoryResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
  'RequestedQuotas?': type(RequestedServiceQuotaChangeHistoryListDefinitionSchema).and(
    type('unknown').describe('Information about the quota increase requests.'),
  ),
}).configure({ ref: 'ListRequestedServiceQuotaChangeHistoryResponse' })

export type ListRequestedServiceQuotaChangeHistoryResponse =
  typeof ListRequestedServiceQuotaChangeHistoryResponseSchema.infer

export const ListRequestedServiceQuotaChangeHistoryRequestSchema = type({
  'ServiceCode?': type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  'Status?': type(RequestStatusSchema).and(
    type('unknown').describe('The status of the quota increase request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
    ),
  ),
}).configure({ ref: 'ListRequestedServiceQuotaChangeHistoryRequest' })

export type ListRequestedServiceQuotaChangeHistoryRequest =
  typeof ListRequestedServiceQuotaChangeHistoryRequestSchema.infer

export const ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
  'RequestedQuotas?': type(RequestedServiceQuotaChangeHistoryListDefinitionSchema).and(
    type('unknown').describe('Information about the quota increase requests.'),
  ),
}).configure({ ref: 'ListRequestedServiceQuotaChangeHistoryByQuotaResponse' })

export type ListRequestedServiceQuotaChangeHistoryByQuotaResponse =
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema.infer

export const ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema = type({
  ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  QuotaCode: type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
  'Status?': type(RequestStatusSchema).and(
    type('unknown').describe('The status value of the quota increase request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
    ),
  ),
}).configure({ ref: 'ListRequestedServiceQuotaChangeHistoryByQuotaRequest' })

export type ListRequestedServiceQuotaChangeHistoryByQuotaRequest =
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema.infer

export const ServiceQuotaIncreaseRequestInTemplateListSchema = type(
  ServiceQuotaIncreaseRequestInTemplateSchema,
)
  .array()
  .configure({ ref: 'ServiceQuotaIncreaseRequestInTemplateList' })

export type ServiceQuotaIncreaseRequestInTemplateList =
  typeof ServiceQuotaIncreaseRequestInTemplateListSchema.infer

export const ListServiceQuotaIncreaseRequestsInTemplateResponseSchema = type({
  'ServiceQuotaIncreaseRequestInTemplateList?': type(
    ServiceQuotaIncreaseRequestInTemplateListSchema,
  ).and(type('unknown').describe('Information about the quota increase requests.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'ListServiceQuotaIncreaseRequestsInTemplateResponse' })

export type ListServiceQuotaIncreaseRequestsInTemplateResponse =
  typeof ListServiceQuotaIncreaseRequestsInTemplateResponseSchema.infer

export const ListServiceQuotaIncreaseRequestsInTemplateRequestSchema = type({
  'ServiceCode?': type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  'AwsRegion?': type(AwsRegionSchema).and(type('unknown').describe('The AWS Region.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
    ),
  ),
}).configure({ ref: 'ListServiceQuotaIncreaseRequestsInTemplateRequest' })

export type ListServiceQuotaIncreaseRequestsInTemplateRequest =
  typeof ListServiceQuotaIncreaseRequestsInTemplateRequestSchema.infer

export const ListServiceQuotasResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
  'Quotas?': type(ServiceQuotaListDefinitionSchema).and(
    type('unknown').describe('Information about the quotas.'),
  ),
}).configure({ ref: 'ListServiceQuotasResponse' })

export type ListServiceQuotasResponse = typeof ListServiceQuotasResponseSchema.infer

export const ListServiceQuotasRequestSchema = type({
  ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
    ),
  ),
}).configure({ ref: 'ListServiceQuotasRequest' })

export type ListServiceQuotasRequest = typeof ListServiceQuotasRequestSchema.infer

export const ServiceInfoSchema = type({
  'ServiceCode?': type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  'ServiceName?': type(ServiceNameSchema).and(type('unknown').describe('The service name.')),
})
  .describe('Information about a service.')
  .configure({ ref: 'ServiceInfo' })

export type ServiceInfo = typeof ServiceInfoSchema.infer

export const ServiceInfoListDefinitionSchema = type(ServiceInfoSchema)
  .array()
  .configure({ ref: 'ServiceInfoListDefinition' })

export type ServiceInfoListDefinition = typeof ServiceInfoListDefinitionSchema.infer

export const ListServicesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
  'Services?': type(ServiceInfoListDefinitionSchema).and(
    type('unknown').describe('Information about the services.'),
  ),
}).configure({ ref: 'ListServicesResponse' })

export type ListServicesResponse = typeof ListServicesResponseSchema.infer

export const ListServicesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
    ),
  ),
}).configure({ ref: 'ListServicesRequest' })

export type ListServicesRequest = typeof ListServicesRequestSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'A string that contains a tag key. The string length should be between 1 and 128 characters. Valid characters include a-z, A-Z, 0-9, space, and the special characters _ - . : / = + @.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'A string that contains an optional tag value. The string length should be between 0 and 256 characters. Valid characters include a-z, A-Z, 0-9, space, and the special characters _ - . : / = + @.',
    ),
  ),
})
  .describe('A complex data type that contains a tag key and tag value.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const OutputTagsSchema = type(type(TagSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'OutputTags' })

export type OutputTags = typeof OutputTagsSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(OutputTagsSchema).and(
    type('unknown').describe('A complex data type that contains zero or more tag elements.'),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .and(/arn:aws(-[\w]+)*:*:.+:[0-9]{12}:.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
  .configure({ ref: 'AmazonResourceName' })

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the applied quota for which you want to list tags. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema = type({
  'ServiceQuotaIncreaseRequestInTemplate?': type(ServiceQuotaIncreaseRequestInTemplateSchema).and(
    type('unknown').describe('Information about the quota increase request.'),
  ),
}).configure({ ref: 'PutServiceQuotaIncreaseRequestIntoTemplateResponse' })

export type PutServiceQuotaIncreaseRequestIntoTemplateResponse =
  typeof PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema.infer

export const PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema = type({
  QuotaCode: type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
  ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  AwsRegion: type(AwsRegionSchema).and(type('unknown').describe('The AWS Region.')),
  DesiredValue: type(QuotaValueSchema).and(
    type('unknown').describe('The new, increased value for the quota.'),
  ),
}).configure({ ref: 'PutServiceQuotaIncreaseRequestIntoTemplateRequest' })

export type PutServiceQuotaIncreaseRequestIntoTemplateRequest =
  typeof PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema.infer

export const QuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'QuotaExceededException',
})

export type QuotaExceededException = typeof QuotaExceededExceptionSchema.infer

export const RequestServiceQuotaIncreaseResponseSchema = type({
  'RequestedQuota?': type(RequestedServiceQuotaChangeSchema).and(
    type('unknown').describe('Information about the quota increase request.'),
  ),
}).configure({ ref: 'RequestServiceQuotaIncreaseResponse' })

export type RequestServiceQuotaIncreaseResponse =
  typeof RequestServiceQuotaIncreaseResponseSchema.infer

export const RequestServiceQuotaIncreaseRequestSchema = type({
  ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
  QuotaCode: type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
  DesiredValue: type(QuotaValueSchema).and(
    type('unknown').describe('The new, increased value for the quota.'),
  ),
}).configure({ ref: 'RequestServiceQuotaIncreaseRequest' })

export type RequestServiceQuotaIncreaseRequest =
  typeof RequestServiceQuotaIncreaseRequestSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const InvalidResourceStateExceptionSchema = type('unknown').configure({
  ref: 'InvalidResourceStateException',
})

export type InvalidResourceStateException = typeof InvalidResourceStateExceptionSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const InputTagsSchema = type(type(TagSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'InputTags' })

export type InputTags = typeof InputTagsSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the applied quota. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
    ),
  ),
  Tags: type(InputTagsSchema).and(
    type('unknown').describe('The tags that you want to add to the resource.'),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TooManyTagsExceptionSchema = type('unknown').configure({ ref: 'TooManyTagsException' })

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const TagPolicyViolationExceptionSchema = type('unknown').configure({
  ref: 'TagPolicyViolationException',
})

export type TagPolicyViolationException = typeof TagPolicyViolationExceptionSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const InputTagKeysSchema = type(TagKeySchema).array().configure({ ref: 'InputTagKeys' })

export type InputTagKeys = typeof InputTagKeysSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the applied quota that you want to untag. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
    ),
  ),
  TagKeys: type(InputTagKeysSchema).and(
    type('unknown').describe('The keys of the tags that you want to remove from the resource.'),
  ),
}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const MetricDimensionNameSchema = type('string').configure({ ref: 'MetricDimensionName' })

export type MetricDimensionName = typeof MetricDimensionNameSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
