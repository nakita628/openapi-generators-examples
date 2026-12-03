import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AssociateServiceQuotaTemplateResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateServiceQuotaTemplateResponse' })

export type AssociateServiceQuotaTemplateResponse = z.infer<
  typeof AssociateServiceQuotaTemplateResponseSchema
>

export const AssociateServiceQuotaTemplateRequestSchema = z
  .object({})
  .meta({ ref: 'AssociateServiceQuotaTemplateRequest' })

export type AssociateServiceQuotaTemplateRequest = z.infer<
  typeof AssociateServiceQuotaTemplateRequestSchema
>

export const DependencyAccessDeniedExceptionSchema = z
  .any()
  .meta({ ref: 'DependencyAccessDeniedException' })

export type DependencyAccessDeniedException = z.infer<typeof DependencyAccessDeniedExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ServiceExceptionSchema = z.any().meta({ ref: 'ServiceException' })

export type ServiceException = z.infer<typeof ServiceExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const AWSServiceAccessNotEnabledExceptionSchema = z
  .any()
  .meta({ ref: 'AWSServiceAccessNotEnabledException' })

export type AWSServiceAccessNotEnabledException = z.infer<
  typeof AWSServiceAccessNotEnabledExceptionSchema
>

export const OrganizationNotInAllFeaturesModeExceptionSchema = z
  .any()
  .meta({ ref: 'OrganizationNotInAllFeaturesModeException' })

export type OrganizationNotInAllFeaturesModeException = z.infer<
  typeof OrganizationNotInAllFeaturesModeExceptionSchema
>

export const TemplatesNotAvailableInRegionExceptionSchema = z
  .any()
  .meta({ ref: 'TemplatesNotAvailableInRegionException' })

export type TemplatesNotAvailableInRegionException = z.infer<
  typeof TemplatesNotAvailableInRegionExceptionSchema
>

export const NoAvailableOrganizationExceptionSchema = z
  .any()
  .meta({ ref: 'NoAvailableOrganizationException' })

export type NoAvailableOrganizationException = z.infer<
  typeof NoAvailableOrganizationExceptionSchema
>

export const DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteServiceQuotaIncreaseRequestFromTemplateResponse' })

export type DeleteServiceQuotaIncreaseRequestFromTemplateResponse = z.infer<
  typeof DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema
>

export const ServiceCodeSchema = z
  .string()
  .regex(/[a-zA-Z][a-zA-Z0-9-]{1,63}/)
  .min(1)
  .max(63)
  .meta({ ref: 'ServiceCode' })

export type ServiceCode = z.infer<typeof ServiceCodeSchema>

export const QuotaCodeSchema = z
  .string()
  .regex(/[a-zA-Z][a-zA-Z0-9-]{1,128}/)
  .min(1)
  .max(128)
  .meta({ ref: 'QuotaCode' })

export type QuotaCode = z.infer<typeof QuotaCodeSchema>

export const AwsRegionSchema = z
  .string()
  .regex(/[a-zA-Z][a-zA-Z0-9-]{1,128}/)
  .min(1)
  .max(64)
  .meta({ ref: 'AwsRegion' })

export type AwsRegion = z.infer<typeof AwsRegionSchema>

export const DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema = z
  .object({
    ServiceCode: z.intersection(
      ServiceCodeSchema,
      z.any().meta({ description: 'The service identifier.' }),
    ),
    QuotaCode: z.intersection(
      QuotaCodeSchema,
      z.any().meta({ description: 'The quota identifier.' }),
    ),
    AwsRegion: z.intersection(AwsRegionSchema, z.any().meta({ description: 'The AWS Region.' })),
  })
  .meta({ ref: 'DeleteServiceQuotaIncreaseRequestFromTemplateRequest' })

export type DeleteServiceQuotaIncreaseRequestFromTemplateRequest = z.infer<
  typeof DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema
>

export const NoSuchResourceExceptionSchema = z.any().meta({ ref: 'NoSuchResourceException' })

export type NoSuchResourceException = z.infer<typeof NoSuchResourceExceptionSchema>

export const IllegalArgumentExceptionSchema = z.any().meta({ ref: 'IllegalArgumentException' })

export type IllegalArgumentException = z.infer<typeof IllegalArgumentExceptionSchema>

export const DisassociateServiceQuotaTemplateResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateServiceQuotaTemplateResponse' })

export type DisassociateServiceQuotaTemplateResponse = z.infer<
  typeof DisassociateServiceQuotaTemplateResponseSchema
>

export const DisassociateServiceQuotaTemplateRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateServiceQuotaTemplateRequest' })

export type DisassociateServiceQuotaTemplateRequest = z.infer<
  typeof DisassociateServiceQuotaTemplateRequestSchema
>

export const ServiceQuotaTemplateNotInUseExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaTemplateNotInUseException' })

export type ServiceQuotaTemplateNotInUseException = z.infer<
  typeof ServiceQuotaTemplateNotInUseExceptionSchema
>

export const ServiceNameSchema = z.string().meta({ ref: 'ServiceName' })

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const QuotaArnSchema = z.string().meta({ ref: 'QuotaArn' })

export type QuotaArn = z.infer<typeof QuotaArnSchema>

export const QuotaNameSchema = z.string().meta({ ref: 'QuotaName' })

export type QuotaName = z.infer<typeof QuotaNameSchema>

export const QuotaValueSchema = z.number().min(0).max(10000000000).meta({ ref: 'QuotaValue' })

export type QuotaValue = z.infer<typeof QuotaValueSchema>

export const QuotaUnitSchema = z.string().meta({ ref: 'QuotaUnit' })

export type QuotaUnit = z.infer<typeof QuotaUnitSchema>

export const QuotaAdjustableSchema = z.boolean().meta({ ref: 'QuotaAdjustable' })

export type QuotaAdjustable = z.infer<typeof QuotaAdjustableSchema>

export const GlobalQuotaSchema = z.boolean().meta({ ref: 'GlobalQuota' })

export type GlobalQuota = z.infer<typeof GlobalQuotaSchema>

export const QuotaMetricNamespaceSchema = z.string().meta({ ref: 'QuotaMetricNamespace' })

export type QuotaMetricNamespace = z.infer<typeof QuotaMetricNamespaceSchema>

export const QuotaMetricNameSchema = z.string().meta({ ref: 'QuotaMetricName' })

export type QuotaMetricName = z.infer<typeof QuotaMetricNameSchema>

export const MetricDimensionValueSchema = z.string().meta({ ref: 'MetricDimensionValue' })

export type MetricDimensionValue = z.infer<typeof MetricDimensionValueSchema>

export const MetricDimensionsMapDefinitionSchema = z
  .record(z.string(), MetricDimensionValueSchema)
  .meta({ ref: 'MetricDimensionsMapDefinition' })

export type MetricDimensionsMapDefinition = z.infer<typeof MetricDimensionsMapDefinitionSchema>

export const StatisticSchema = z
  .string()
  .regex(/(Sum|Maximum)/)
  .min(1)
  .max(256)
  .meta({ ref: 'Statistic' })

export type Statistic = z.infer<typeof StatisticSchema>

export const MetricInfoSchema = z
  .object({
    MetricNamespace: z
      .intersection(
        QuotaMetricNamespaceSchema,
        z.any().meta({ description: 'The namespace of the metric.' }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(QuotaMetricNameSchema, z.any().meta({ description: 'The name of the metric.' }))
      .exactOptional(),
    MetricDimensions: z
      .intersection(
        MetricDimensionsMapDefinitionSchema,
        z
          .any()
          .meta({
            description:
              'The metric dimension. This is a name/value pair that is part of the identity of a metric.',
          }),
      )
      .exactOptional(),
    MetricStatisticRecommendation: z
      .intersection(
        StatisticSchema,
        z
          .any()
          .meta({
            description:
              'The metric statistic that we recommend you use when determining quota usage.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the CloudWatch metric that reflects quota usage.' })
  .meta({ ref: 'MetricInfo' })

export type MetricInfo = z.infer<typeof MetricInfoSchema>

export const PeriodValueSchema = z.int().meta({ ref: 'PeriodValue' })

export type PeriodValue = z.infer<typeof PeriodValueSchema>

export const PeriodUnitSchema = z
  .enum(['MICROSECOND', 'MILLISECOND', 'SECOND', 'MINUTE', 'HOUR', 'DAY', 'WEEK'])
  .meta({ ref: 'PeriodUnit' })

export type PeriodUnit = z.infer<typeof PeriodUnitSchema>

export const QuotaPeriodSchema = z
  .object({
    PeriodValue: z
      .intersection(PeriodValueSchema, z.any().meta({ description: 'The value.' }))
      .exactOptional(),
    PeriodUnit: z
      .intersection(PeriodUnitSchema, z.any().meta({ description: 'The time unit.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the quota period.' })
  .meta({ ref: 'QuotaPeriod' })

export type QuotaPeriod = z.infer<typeof QuotaPeriodSchema>

export const ErrorCodeSchema = z
  .enum([
    'DEPENDENCY_ACCESS_DENIED_ERROR',
    'DEPENDENCY_THROTTLING_ERROR',
    'DEPENDENCY_SERVICE_ERROR',
    'SERVICE_QUOTA_NOT_AVAILABLE_ERROR',
  ])
  .meta({ ref: 'ErrorCode' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string().meta({ ref: 'ErrorMessage' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const ErrorReasonSchema = z
  .object({
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Service Quotas returns the following error values:</p> <ul> <li> <p> <code>DEPENDENCY_ACCESS_DENIED_ERROR</code> - The caller does not have the required permissions to complete the action. To resolve the error, you must have permission to access the service or quota.</p> </li> <li> <p> <code>DEPENDENCY_THROTTLING_ERROR</code> - The service is throttling Service Quotas.</p> </li> <li> <p> <code>DEPENDENCY_SERVICE_ERROR</code> - The service is not available.</p> </li> <li> <p> <code>SERVICE_QUOTA_NOT_AVAILABLE_ERROR</code> - There was an error in Service Quotas.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(ErrorMessageSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'An error that explains why an action did not succeed.' })
  .meta({ ref: 'ErrorReason' })

export type ErrorReason = z.infer<typeof ErrorReasonSchema>

export const ServiceQuotaSchema = z
  .object({
    ServiceCode: z
      .intersection(ServiceCodeSchema, z.any().meta({ description: 'The service identifier.' }))
      .exactOptional(),
    ServiceName: z
      .intersection(ServiceNameSchema, z.any().meta({ description: 'The service name.' }))
      .exactOptional(),
    QuotaArn: z
      .intersection(
        QuotaArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the quota.' }),
      )
      .exactOptional(),
    QuotaCode: z
      .intersection(QuotaCodeSchema, z.any().meta({ description: 'The quota identifier.' }))
      .exactOptional(),
    QuotaName: z
      .intersection(QuotaNameSchema, z.any().meta({ description: 'The quota name.' }))
      .exactOptional(),
    Value: z
      .intersection(QuotaValueSchema, z.any().meta({ description: 'The quota value.' }))
      .exactOptional(),
    Unit: z
      .intersection(QuotaUnitSchema, z.any().meta({ description: 'The unit of measurement.' }))
      .exactOptional(),
    Adjustable: z
      .intersection(
        QuotaAdjustableSchema,
        z.any().meta({ description: 'Indicates whether the quota value can be increased.' }),
      )
      .exactOptional(),
    GlobalQuota: z
      .intersection(
        GlobalQuotaSchema,
        z.any().meta({ description: 'Indicates whether the quota is global.' }),
      )
      .exactOptional(),
    UsageMetric: z
      .intersection(
        MetricInfoSchema,
        z.any().meta({ description: 'Information about the measurement.' }),
      )
      .exactOptional(),
    Period: z
      .intersection(QuotaPeriodSchema, z.any().meta({ description: 'The period of time.' }))
      .exactOptional(),
    ErrorReason: z
      .intersection(
        ErrorReasonSchema,
        z.any().meta({ description: 'The error code and error reason.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a quota.' })
  .meta({ ref: 'ServiceQuota' })

export type ServiceQuota = z.infer<typeof ServiceQuotaSchema>

export const GetAWSDefaultServiceQuotaResponseSchema = z
  .object({
    Quota: z
      .intersection(
        ServiceQuotaSchema,
        z.any().meta({ description: 'Information about the quota.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetAWSDefaultServiceQuotaResponse' })

export type GetAWSDefaultServiceQuotaResponse = z.infer<
  typeof GetAWSDefaultServiceQuotaResponseSchema
>

export const GetAWSDefaultServiceQuotaRequestSchema = z
  .object({
    ServiceCode: z.intersection(
      ServiceCodeSchema,
      z.any().meta({ description: 'The service identifier.' }),
    ),
    QuotaCode: z.intersection(
      QuotaCodeSchema,
      z.any().meta({ description: 'The quota identifier.' }),
    ),
  })
  .meta({ ref: 'GetAWSDefaultServiceQuotaRequest' })

export type GetAWSDefaultServiceQuotaRequest = z.infer<
  typeof GetAWSDefaultServiceQuotaRequestSchema
>

export const ServiceQuotaTemplateAssociationStatusSchema = z
  .enum(['ASSOCIATED', 'DISASSOCIATED'])
  .meta({ ref: 'ServiceQuotaTemplateAssociationStatus' })

export type ServiceQuotaTemplateAssociationStatus = z.infer<
  typeof ServiceQuotaTemplateAssociationStatusSchema
>

export const GetAssociationForServiceQuotaTemplateResponseSchema = z
  .object({
    ServiceQuotaTemplateAssociationStatus: z
      .intersection(
        ServiceQuotaTemplateAssociationStatusSchema,
        z
          .any()
          .meta({
            description:
              'The association status. If the status is <code>ASSOCIATED</code>, the quota increase requests in the template are automatically applied to new accounts in your organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetAssociationForServiceQuotaTemplateResponse' })

export type GetAssociationForServiceQuotaTemplateResponse = z.infer<
  typeof GetAssociationForServiceQuotaTemplateResponseSchema
>

export const GetAssociationForServiceQuotaTemplateRequestSchema = z
  .object({})
  .meta({ ref: 'GetAssociationForServiceQuotaTemplateRequest' })

export type GetAssociationForServiceQuotaTemplateRequest = z.infer<
  typeof GetAssociationForServiceQuotaTemplateRequestSchema
>

export const RequestIdSchema = z
  .string()
  .regex(/[0-9a-zA-Z][a-zA-Z0-9-]{1,128}/)
  .min(1)
  .max(128)
  .meta({ ref: 'RequestId' })

export type RequestId = z.infer<typeof RequestIdSchema>

export const CustomerServiceEngagementIdSchema = z
  .string()
  .meta({ ref: 'CustomerServiceEngagementId' })

export type CustomerServiceEngagementId = z.infer<typeof CustomerServiceEngagementIdSchema>

export const RequestStatusSchema = z
  .enum(['PENDING', 'CASE_OPENED', 'APPROVED', 'DENIED', 'CASE_CLOSED'])
  .meta({ ref: 'RequestStatus' })

export type RequestStatus = z.infer<typeof RequestStatusSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'DateTime' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const RequesterSchema = z.string().meta({ ref: 'Requester' })

export type Requester = z.infer<typeof RequesterSchema>

export const RequestedServiceQuotaChangeSchema = z
  .object({
    Id: z
      .intersection(RequestIdSchema, z.any().meta({ description: 'The unique identifier.' }))
      .exactOptional(),
    CaseId: z
      .intersection(
        CustomerServiceEngagementIdSchema,
        z.any().meta({ description: 'The case ID.' }),
      )
      .exactOptional(),
    ServiceCode: z
      .intersection(ServiceCodeSchema, z.any().meta({ description: 'The service identifier.' }))
      .exactOptional(),
    ServiceName: z
      .intersection(ServiceNameSchema, z.any().meta({ description: 'The service name.' }))
      .exactOptional(),
    QuotaCode: z
      .intersection(QuotaCodeSchema, z.any().meta({ description: 'The quota identifier.' }))
      .exactOptional(),
    QuotaName: z
      .intersection(QuotaNameSchema, z.any().meta({ description: 'The quota name.' }))
      .exactOptional(),
    DesiredValue: z
      .intersection(
        QuotaValueSchema,
        z.any().meta({ description: 'The new, increased value for the quota.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        RequestStatusSchema,
        z.any().meta({ description: 'The state of the quota increase request.' }),
      )
      .exactOptional(),
    Created: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the quota increase request was received and the case ID was created.',
          }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time of the most recent change.' }),
      )
      .exactOptional(),
    Requester: z
      .intersection(
        RequesterSchema,
        z.any().meta({ description: 'The IAM identity of the requester.' }),
      )
      .exactOptional(),
    QuotaArn: z
      .intersection(
        QuotaArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the quota.' }),
      )
      .exactOptional(),
    GlobalQuota: z
      .intersection(
        GlobalQuotaSchema,
        z.any().meta({ description: 'Indicates whether the quota is global.' }),
      )
      .exactOptional(),
    Unit: z
      .intersection(QuotaUnitSchema, z.any().meta({ description: 'The unit of measurement.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a quota increase request.' })
  .meta({ ref: 'RequestedServiceQuotaChange' })

export type RequestedServiceQuotaChange = z.infer<typeof RequestedServiceQuotaChangeSchema>

export const GetRequestedServiceQuotaChangeResponseSchema = z
  .object({
    RequestedQuota: z
      .intersection(
        RequestedServiceQuotaChangeSchema,
        z.any().meta({ description: 'Information about the quota increase request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetRequestedServiceQuotaChangeResponse' })

export type GetRequestedServiceQuotaChangeResponse = z.infer<
  typeof GetRequestedServiceQuotaChangeResponseSchema
>

export const GetRequestedServiceQuotaChangeRequestSchema = z
  .object({
    RequestId: z.intersection(
      RequestIdSchema,
      z.any().meta({ description: 'The ID of the quota increase request.' }),
    ),
  })
  .meta({ ref: 'GetRequestedServiceQuotaChangeRequest' })

export type GetRequestedServiceQuotaChangeRequest = z.infer<
  typeof GetRequestedServiceQuotaChangeRequestSchema
>

export const GetServiceQuotaResponseSchema = z
  .object({
    Quota: z
      .intersection(
        ServiceQuotaSchema,
        z.any().meta({ description: 'Information about the quota.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetServiceQuotaResponse' })

export type GetServiceQuotaResponse = z.infer<typeof GetServiceQuotaResponseSchema>

export const GetServiceQuotaRequestSchema = z
  .object({
    ServiceCode: z.intersection(
      ServiceCodeSchema,
      z.any().meta({ description: 'The service identifier.' }),
    ),
    QuotaCode: z.intersection(
      QuotaCodeSchema,
      z.any().meta({ description: 'The quota identifier.' }),
    ),
  })
  .meta({ ref: 'GetServiceQuotaRequest' })

export type GetServiceQuotaRequest = z.infer<typeof GetServiceQuotaRequestSchema>

export const ServiceQuotaIncreaseRequestInTemplateSchema = z
  .object({
    ServiceCode: z
      .intersection(ServiceCodeSchema, z.any().meta({ description: 'The service identifier.' }))
      .exactOptional(),
    ServiceName: z
      .intersection(ServiceNameSchema, z.any().meta({ description: 'The service name.' }))
      .exactOptional(),
    QuotaCode: z
      .intersection(QuotaCodeSchema, z.any().meta({ description: 'The quota identifier.' }))
      .exactOptional(),
    QuotaName: z
      .intersection(QuotaNameSchema, z.any().meta({ description: 'The quota name.' }))
      .exactOptional(),
    DesiredValue: z
      .intersection(
        QuotaValueSchema,
        z.any().meta({ description: 'The new, increased value of the quota.' }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(AwsRegionSchema, z.any().meta({ description: 'The AWS Region.' }))
      .exactOptional(),
    Unit: z
      .intersection(QuotaUnitSchema, z.any().meta({ description: 'The unit of measurement.' }))
      .exactOptional(),
    GlobalQuota: z
      .intersection(
        GlobalQuotaSchema,
        z.any().meta({ description: 'Indicates whether the quota is global.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a quota increase request.' })
  .meta({ ref: 'ServiceQuotaIncreaseRequestInTemplate' })

export type ServiceQuotaIncreaseRequestInTemplate = z.infer<
  typeof ServiceQuotaIncreaseRequestInTemplateSchema
>

export const GetServiceQuotaIncreaseRequestFromTemplateResponseSchema = z
  .object({
    ServiceQuotaIncreaseRequestInTemplate: z
      .intersection(
        ServiceQuotaIncreaseRequestInTemplateSchema,
        z.any().meta({ description: 'Information about the quota increase request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetServiceQuotaIncreaseRequestFromTemplateResponse' })

export type GetServiceQuotaIncreaseRequestFromTemplateResponse = z.infer<
  typeof GetServiceQuotaIncreaseRequestFromTemplateResponseSchema
>

export const GetServiceQuotaIncreaseRequestFromTemplateRequestSchema = z
  .object({
    ServiceCode: z.intersection(
      ServiceCodeSchema,
      z.any().meta({ description: 'The service identifier.' }),
    ),
    QuotaCode: z.intersection(
      QuotaCodeSchema,
      z.any().meta({ description: 'The quota identifier.' }),
    ),
    AwsRegion: z.intersection(AwsRegionSchema, z.any().meta({ description: 'The AWS Region.' })),
  })
  .meta({ ref: 'GetServiceQuotaIncreaseRequestFromTemplateRequest' })

export type GetServiceQuotaIncreaseRequestFromTemplateRequest = z.infer<
  typeof GetServiceQuotaIncreaseRequestFromTemplateRequestSchema
>

export const NextTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/+]*={0,2}$/)
  .max(2048)
  .meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ServiceQuotaListDefinitionSchema = z
  .array(ServiceQuotaSchema)
  .meta({ ref: 'ServiceQuotaListDefinition' })

export type ServiceQuotaListDefinition = z.infer<typeof ServiceQuotaListDefinitionSchema>

export const ListAWSDefaultServiceQuotasResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          }),
      )
      .exactOptional(),
    Quotas: z
      .intersection(
        ServiceQuotaListDefinitionSchema,
        z.any().meta({ description: 'Information about the quotas.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAWSDefaultServiceQuotasResponse' })

export type ListAWSDefaultServiceQuotasResponse = z.infer<
  typeof ListAWSDefaultServiceQuotasResponseSchema
>

export const MaxResultsSchema = z.int().min(1).max(100).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAWSDefaultServiceQuotasRequestSchema = z
  .object({
    ServiceCode: z.intersection(
      ServiceCodeSchema,
      z.any().meta({ description: 'The service identifier.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token for the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAWSDefaultServiceQuotasRequest' })

export type ListAWSDefaultServiceQuotasRequest = z.infer<
  typeof ListAWSDefaultServiceQuotasRequestSchema
>

export const InvalidPaginationTokenExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidPaginationTokenException' })

export type InvalidPaginationTokenException = z.infer<typeof InvalidPaginationTokenExceptionSchema>

export const RequestedServiceQuotaChangeHistoryListDefinitionSchema = z
  .array(RequestedServiceQuotaChangeSchema)
  .meta({ ref: 'RequestedServiceQuotaChangeHistoryListDefinition' })

export type RequestedServiceQuotaChangeHistoryListDefinition = z.infer<
  typeof RequestedServiceQuotaChangeHistoryListDefinitionSchema
>

export const ListRequestedServiceQuotaChangeHistoryResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          }),
      )
      .exactOptional(),
    RequestedQuotas: z
      .intersection(
        RequestedServiceQuotaChangeHistoryListDefinitionSchema,
        z.any().meta({ description: 'Information about the quota increase requests.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRequestedServiceQuotaChangeHistoryResponse' })

export type ListRequestedServiceQuotaChangeHistoryResponse = z.infer<
  typeof ListRequestedServiceQuotaChangeHistoryResponseSchema
>

export const ListRequestedServiceQuotaChangeHistoryRequestSchema = z
  .object({
    ServiceCode: z
      .intersection(ServiceCodeSchema, z.any().meta({ description: 'The service identifier.' }))
      .exactOptional(),
    Status: z
      .intersection(
        RequestStatusSchema,
        z.any().meta({ description: 'The status of the quota increase request.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token for the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRequestedServiceQuotaChangeHistoryRequest' })

export type ListRequestedServiceQuotaChangeHistoryRequest = z.infer<
  typeof ListRequestedServiceQuotaChangeHistoryRequestSchema
>

export const ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          }),
      )
      .exactOptional(),
    RequestedQuotas: z
      .intersection(
        RequestedServiceQuotaChangeHistoryListDefinitionSchema,
        z.any().meta({ description: 'Information about the quota increase requests.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRequestedServiceQuotaChangeHistoryByQuotaResponse' })

export type ListRequestedServiceQuotaChangeHistoryByQuotaResponse = z.infer<
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema
>

export const ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema = z
  .object({
    ServiceCode: z.intersection(
      ServiceCodeSchema,
      z.any().meta({ description: 'The service identifier.' }),
    ),
    QuotaCode: z.intersection(
      QuotaCodeSchema,
      z.any().meta({ description: 'The quota identifier.' }),
    ),
    Status: z
      .intersection(
        RequestStatusSchema,
        z.any().meta({ description: 'The status value of the quota increase request.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token for the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRequestedServiceQuotaChangeHistoryByQuotaRequest' })

export type ListRequestedServiceQuotaChangeHistoryByQuotaRequest = z.infer<
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema
>

export const ServiceQuotaIncreaseRequestInTemplateListSchema = z
  .array(ServiceQuotaIncreaseRequestInTemplateSchema)
  .meta({ ref: 'ServiceQuotaIncreaseRequestInTemplateList' })

export type ServiceQuotaIncreaseRequestInTemplateList = z.infer<
  typeof ServiceQuotaIncreaseRequestInTemplateListSchema
>

export const ListServiceQuotaIncreaseRequestsInTemplateResponseSchema = z
  .object({
    ServiceQuotaIncreaseRequestInTemplateList: z
      .intersection(
        ServiceQuotaIncreaseRequestInTemplateListSchema,
        z.any().meta({ description: 'Information about the quota increase requests.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListServiceQuotaIncreaseRequestsInTemplateResponse' })

export type ListServiceQuotaIncreaseRequestsInTemplateResponse = z.infer<
  typeof ListServiceQuotaIncreaseRequestsInTemplateResponseSchema
>

export const ListServiceQuotaIncreaseRequestsInTemplateRequestSchema = z
  .object({
    ServiceCode: z
      .intersection(ServiceCodeSchema, z.any().meta({ description: 'The service identifier.' }))
      .exactOptional(),
    AwsRegion: z
      .intersection(AwsRegionSchema, z.any().meta({ description: 'The AWS Region.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token for the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListServiceQuotaIncreaseRequestsInTemplateRequest' })

export type ListServiceQuotaIncreaseRequestsInTemplateRequest = z.infer<
  typeof ListServiceQuotaIncreaseRequestsInTemplateRequestSchema
>

export const ListServiceQuotasResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          }),
      )
      .exactOptional(),
    Quotas: z
      .intersection(
        ServiceQuotaListDefinitionSchema,
        z.any().meta({ description: 'Information about the quotas.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListServiceQuotasResponse' })

export type ListServiceQuotasResponse = z.infer<typeof ListServiceQuotasResponseSchema>

export const ListServiceQuotasRequestSchema = z
  .object({
    ServiceCode: z.intersection(
      ServiceCodeSchema,
      z.any().meta({ description: 'The service identifier.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token for the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListServiceQuotasRequest' })

export type ListServiceQuotasRequest = z.infer<typeof ListServiceQuotasRequestSchema>

export const ServiceInfoSchema = z
  .object({
    ServiceCode: z
      .intersection(ServiceCodeSchema, z.any().meta({ description: 'The service identifier.' }))
      .exactOptional(),
    ServiceName: z
      .intersection(ServiceNameSchema, z.any().meta({ description: 'The service name.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a service.' })
  .meta({ ref: 'ServiceInfo' })

export type ServiceInfo = z.infer<typeof ServiceInfoSchema>

export const ServiceInfoListDefinitionSchema = z
  .array(ServiceInfoSchema)
  .meta({ ref: 'ServiceInfoListDefinition' })

export type ServiceInfoListDefinition = z.infer<typeof ServiceInfoListDefinitionSchema>

export const ListServicesResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          }),
      )
      .exactOptional(),
    Services: z
      .intersection(
        ServiceInfoListDefinitionSchema,
        z.any().meta({ description: 'Information about the services.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListServicesResponse' })

export type ListServicesResponse = z.infer<typeof ListServicesResponseSchema>

export const ListServicesRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token for the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListServicesRequest' })

export type ListServicesRequest = z.infer<typeof ListServicesRequestSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'A string that contains a tag key. The string length should be between 1 and 128 characters. Valid characters include a-z, A-Z, 0-9, space, and the special characters _ - . : / = + @.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'A string that contains an optional tag value. The string length should be between 0 and 256 characters. Valid characters include a-z, A-Z, 0-9, space, and the special characters _ - . : / = + @.',
        }),
    ),
  })
  .meta({ description: 'A complex data type that contains a tag key and tag value.' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const OutputTagsSchema = z.array(TagSchema).max(200).meta({ ref: 'OutputTags' })

export type OutputTags = z.infer<typeof OutputTagsSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        OutputTagsSchema,
        z
          .any()
          .meta({ description: 'A complex data type that contains zero or more tag elements.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = z
  .string()
  .regex(/arn:aws(-[\w]+)*:*:.+:[0-9]{12}:.+/)
  .min(1)
  .max(1011)
  .meta({ ref: 'AmazonResourceName' })

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the applied quota for which you want to list tags. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
        }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema = z
  .object({
    ServiceQuotaIncreaseRequestInTemplate: z
      .intersection(
        ServiceQuotaIncreaseRequestInTemplateSchema,
        z.any().meta({ description: 'Information about the quota increase request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutServiceQuotaIncreaseRequestIntoTemplateResponse' })

export type PutServiceQuotaIncreaseRequestIntoTemplateResponse = z.infer<
  typeof PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema
>

export const PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema = z
  .object({
    QuotaCode: z.intersection(
      QuotaCodeSchema,
      z.any().meta({ description: 'The quota identifier.' }),
    ),
    ServiceCode: z.intersection(
      ServiceCodeSchema,
      z.any().meta({ description: 'The service identifier.' }),
    ),
    AwsRegion: z.intersection(AwsRegionSchema, z.any().meta({ description: 'The AWS Region.' })),
    DesiredValue: z.intersection(
      QuotaValueSchema,
      z.any().meta({ description: 'The new, increased value for the quota.' }),
    ),
  })
  .meta({ ref: 'PutServiceQuotaIncreaseRequestIntoTemplateRequest' })

export type PutServiceQuotaIncreaseRequestIntoTemplateRequest = z.infer<
  typeof PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema
>

export const QuotaExceededExceptionSchema = z.any().meta({ ref: 'QuotaExceededException' })

export type QuotaExceededException = z.infer<typeof QuotaExceededExceptionSchema>

export const RequestServiceQuotaIncreaseResponseSchema = z
  .object({
    RequestedQuota: z
      .intersection(
        RequestedServiceQuotaChangeSchema,
        z.any().meta({ description: 'Information about the quota increase request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RequestServiceQuotaIncreaseResponse' })

export type RequestServiceQuotaIncreaseResponse = z.infer<
  typeof RequestServiceQuotaIncreaseResponseSchema
>

export const RequestServiceQuotaIncreaseRequestSchema = z
  .object({
    ServiceCode: z.intersection(
      ServiceCodeSchema,
      z.any().meta({ description: 'The service identifier.' }),
    ),
    QuotaCode: z.intersection(
      QuotaCodeSchema,
      z.any().meta({ description: 'The quota identifier.' }),
    ),
    DesiredValue: z.intersection(
      QuotaValueSchema,
      z.any().meta({ description: 'The new, increased value for the quota.' }),
    ),
  })
  .meta({ ref: 'RequestServiceQuotaIncreaseRequest' })

export type RequestServiceQuotaIncreaseRequest = z.infer<
  typeof RequestServiceQuotaIncreaseRequestSchema
>

export const ResourceAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceAlreadyExistsException' })

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const InvalidResourceStateExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidResourceStateException' })

export type InvalidResourceStateException = z.infer<typeof InvalidResourceStateExceptionSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const InputTagsSchema = z.array(TagSchema).min(1).meta({ ref: 'InputTags' })

export type InputTags = z.infer<typeof InputTagsSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the applied quota. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
        }),
    ),
    Tags: z.intersection(
      InputTagsSchema,
      z.any().meta({ description: 'The tags that you want to add to the resource.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = z.any().meta({ ref: 'TooManyTagsException' })

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const TagPolicyViolationExceptionSchema = z
  .any()
  .meta({ ref: 'TagPolicyViolationException' })

export type TagPolicyViolationException = z.infer<typeof TagPolicyViolationExceptionSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const InputTagKeysSchema = z.array(TagKeySchema).meta({ ref: 'InputTagKeys' })

export type InputTagKeys = z.infer<typeof InputTagKeysSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the applied quota that you want to untag. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
        }),
    ),
    TagKeys: z.intersection(
      InputTagKeysSchema,
      z
        .any()
        .meta({ description: 'The keys of the tags that you want to remove from the resource.' }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const MetricDimensionNameSchema = z.string().meta({ ref: 'MetricDimensionName' })

export type MetricDimensionName = z.infer<typeof MetricDimensionNameSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
