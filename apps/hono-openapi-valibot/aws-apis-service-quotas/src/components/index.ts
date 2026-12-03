import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AssociateServiceQuotaTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateServiceQuotaTemplateResponse' }),
)

export type AssociateServiceQuotaTemplateResponse = v.InferOutput<
  typeof AssociateServiceQuotaTemplateResponseSchema
>

export const AssociateServiceQuotaTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateServiceQuotaTemplateRequest' }),
)

export type AssociateServiceQuotaTemplateRequest = v.InferOutput<
  typeof AssociateServiceQuotaTemplateRequestSchema
>

export const DependencyAccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DependencyAccessDeniedException' }),
)

export type DependencyAccessDeniedException = v.InferOutput<
  typeof DependencyAccessDeniedExceptionSchema
>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ServiceExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ServiceException' }))

export type ServiceException = v.InferOutput<typeof ServiceExceptionSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const AWSServiceAccessNotEnabledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AWSServiceAccessNotEnabledException' }),
)

export type AWSServiceAccessNotEnabledException = v.InferOutput<
  typeof AWSServiceAccessNotEnabledExceptionSchema
>

export const OrganizationNotInAllFeaturesModeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OrganizationNotInAllFeaturesModeException' }),
)

export type OrganizationNotInAllFeaturesModeException = v.InferOutput<
  typeof OrganizationNotInAllFeaturesModeExceptionSchema
>

export const TemplatesNotAvailableInRegionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TemplatesNotAvailableInRegionException' }),
)

export type TemplatesNotAvailableInRegionException = v.InferOutput<
  typeof TemplatesNotAvailableInRegionExceptionSchema
>

export const NoAvailableOrganizationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoAvailableOrganizationException' }),
)

export type NoAvailableOrganizationException = v.InferOutput<
  typeof NoAvailableOrganizationExceptionSchema
>

export const DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteServiceQuotaIncreaseRequestFromTemplateResponse' }),
)

export type DeleteServiceQuotaIncreaseRequestFromTemplateResponse = v.InferOutput<
  typeof DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema
>

export const ServiceCodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z][a-zA-Z0-9-]{1,63}/),
    v.minCodePoints(1),
    v.maxCodePoints(63),
  ),
  v.metadata({ ref: 'ServiceCode' }),
)

export type ServiceCode = v.InferOutput<typeof ServiceCodeSchema>

export const QuotaCodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z][a-zA-Z0-9-]{1,128}/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'QuotaCode' }),
)

export type QuotaCode = v.InferOutput<typeof QuotaCodeSchema>

export const AwsRegionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z][a-zA-Z0-9-]{1,128}/),
    v.minCodePoints(1),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'AwsRegion' }),
)

export type AwsRegion = v.InferOutput<typeof AwsRegionSchema>

export const DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema = v.pipe(
  v.object({
    ServiceCode: v.intersect([
      ServiceCodeSchema,
      v.pipe(v.any(), v.description('The service identifier.')),
    ]),
    QuotaCode: v.intersect([
      QuotaCodeSchema,
      v.pipe(v.any(), v.description('The quota identifier.')),
    ]),
    AwsRegion: v.intersect([AwsRegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
  }),
  v.metadata({ ref: 'DeleteServiceQuotaIncreaseRequestFromTemplateRequest' }),
)

export type DeleteServiceQuotaIncreaseRequestFromTemplateRequest = v.InferOutput<
  typeof DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema
>

export const NoSuchResourceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchResourceException' }),
)

export type NoSuchResourceException = v.InferOutput<typeof NoSuchResourceExceptionSchema>

export const IllegalArgumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IllegalArgumentException' }),
)

export type IllegalArgumentException = v.InferOutput<typeof IllegalArgumentExceptionSchema>

export const DisassociateServiceQuotaTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateServiceQuotaTemplateResponse' }),
)

export type DisassociateServiceQuotaTemplateResponse = v.InferOutput<
  typeof DisassociateServiceQuotaTemplateResponseSchema
>

export const DisassociateServiceQuotaTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateServiceQuotaTemplateRequest' }),
)

export type DisassociateServiceQuotaTemplateRequest = v.InferOutput<
  typeof DisassociateServiceQuotaTemplateRequestSchema
>

export const ServiceQuotaTemplateNotInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaTemplateNotInUseException' }),
)

export type ServiceQuotaTemplateNotInUseException = v.InferOutput<
  typeof ServiceQuotaTemplateNotInUseExceptionSchema
>

export const ServiceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ServiceName' }))

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const QuotaArnSchema = v.pipe(v.string(), v.metadata({ ref: 'QuotaArn' }))

export type QuotaArn = v.InferOutput<typeof QuotaArnSchema>

export const QuotaNameSchema = v.pipe(v.string(), v.metadata({ ref: 'QuotaName' }))

export type QuotaName = v.InferOutput<typeof QuotaNameSchema>

export const QuotaValueSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(10000000000)),
  v.metadata({ ref: 'QuotaValue' }),
)

export type QuotaValue = v.InferOutput<typeof QuotaValueSchema>

export const QuotaUnitSchema = v.pipe(v.string(), v.metadata({ ref: 'QuotaUnit' }))

export type QuotaUnit = v.InferOutput<typeof QuotaUnitSchema>

export const QuotaAdjustableSchema = v.pipe(v.boolean(), v.metadata({ ref: 'QuotaAdjustable' }))

export type QuotaAdjustable = v.InferOutput<typeof QuotaAdjustableSchema>

export const GlobalQuotaSchema = v.pipe(v.boolean(), v.metadata({ ref: 'GlobalQuota' }))

export type GlobalQuota = v.InferOutput<typeof GlobalQuotaSchema>

export const QuotaMetricNamespaceSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'QuotaMetricNamespace' }),
)

export type QuotaMetricNamespace = v.InferOutput<typeof QuotaMetricNamespaceSchema>

export const QuotaMetricNameSchema = v.pipe(v.string(), v.metadata({ ref: 'QuotaMetricName' }))

export type QuotaMetricName = v.InferOutput<typeof QuotaMetricNameSchema>

export const MetricDimensionValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'MetricDimensionValue' }),
)

export type MetricDimensionValue = v.InferOutput<typeof MetricDimensionValueSchema>

export const MetricDimensionsMapDefinitionSchema = v.pipe(
  v.record(v.string(), MetricDimensionValueSchema),
  v.metadata({ ref: 'MetricDimensionsMapDefinition' }),
)

export type MetricDimensionsMapDefinition = v.InferOutput<
  typeof MetricDimensionsMapDefinitionSchema
>

export const StatisticSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(Sum|Maximum)/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'Statistic' }),
)

export type Statistic = v.InferOutput<typeof StatisticSchema>

export const MetricInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MetricNamespace: v.intersect([
          QuotaMetricNamespaceSchema,
          v.pipe(v.any(), v.description('The namespace of the metric.')),
        ]),
        MetricName: v.intersect([
          QuotaMetricNameSchema,
          v.pipe(v.any(), v.description('The name of the metric.')),
        ]),
        MetricDimensions: v.intersect([
          MetricDimensionsMapDefinitionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The metric dimension. This is a name/value pair that is part of the identity of a metric.',
            ),
          ),
        ]),
        MetricStatisticRecommendation: v.intersect([
          StatisticSchema,
          v.pipe(
            v.any(),
            v.description(
              'The metric statistic that we recommend you use when determining quota usage.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the CloudWatch metric that reflects quota usage.'),
  ),
  v.metadata({ ref: 'MetricInfo' }),
)

export type MetricInfo = v.InferOutput<typeof MetricInfoSchema>

export const PeriodValueSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PeriodValue' }),
)

export type PeriodValue = v.InferOutput<typeof PeriodValueSchema>

export const PeriodUnitSchema = v.pipe(
  v.picklist(['MICROSECOND', 'MILLISECOND', 'SECOND', 'MINUTE', 'HOUR', 'DAY', 'WEEK']),
  v.metadata({ ref: 'PeriodUnit' }),
)

export type PeriodUnit = v.InferOutput<typeof PeriodUnitSchema>

export const QuotaPeriodSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PeriodValue: v.intersect([PeriodValueSchema, v.pipe(v.any(), v.description('The value.'))]),
        PeriodUnit: v.intersect([
          PeriodUnitSchema,
          v.pipe(v.any(), v.description('The time unit.')),
        ]),
      }),
    ),
    v.description('Information about the quota period.'),
  ),
  v.metadata({ ref: 'QuotaPeriod' }),
)

export type QuotaPeriod = v.InferOutput<typeof QuotaPeriodSchema>

export const ErrorCodeSchema = v.pipe(
  v.picklist([
    'DEPENDENCY_ACCESS_DENIED_ERROR',
    'DEPENDENCY_THROTTLING_ERROR',
    'DEPENDENCY_SERVICE_ERROR',
    'SERVICE_QUOTA_NOT_AVAILABLE_ERROR',
  ]),
  v.metadata({ ref: 'ErrorCode' }),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const ErrorReasonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Service Quotas returns the following error values:</p> <ul> <li> <p> <code>DEPENDENCY_ACCESS_DENIED_ERROR</code> - The caller does not have the required permissions to complete the action. To resolve the error, you must have permission to access the service or quota.</p> </li> <li> <p> <code>DEPENDENCY_THROTTLING_ERROR</code> - The service is throttling Service Quotas.</p> </li> <li> <p> <code>DEPENDENCY_SERVICE_ERROR</code> - The service is not available.</p> </li> <li> <p> <code>SERVICE_QUOTA_NOT_AVAILABLE_ERROR</code> - There was an error in Service Quotas.</p> </li> </ul>',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(v.any(), v.description('The error message.')),
        ]),
      }),
    ),
    v.description('An error that explains why an action did not succeed.'),
  ),
  v.metadata({ ref: 'ErrorReason' }),
)

export type ErrorReason = v.InferOutput<typeof ErrorReasonSchema>

export const ServiceQuotaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServiceCode: v.intersect([
          ServiceCodeSchema,
          v.pipe(v.any(), v.description('The service identifier.')),
        ]),
        ServiceName: v.intersect([
          ServiceNameSchema,
          v.pipe(v.any(), v.description('The service name.')),
        ]),
        QuotaArn: v.intersect([
          QuotaArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the quota.')),
        ]),
        QuotaCode: v.intersect([
          QuotaCodeSchema,
          v.pipe(v.any(), v.description('The quota identifier.')),
        ]),
        QuotaName: v.intersect([
          QuotaNameSchema,
          v.pipe(v.any(), v.description('The quota name.')),
        ]),
        Value: v.intersect([QuotaValueSchema, v.pipe(v.any(), v.description('The quota value.'))]),
        Unit: v.intersect([
          QuotaUnitSchema,
          v.pipe(v.any(), v.description('The unit of measurement.')),
        ]),
        Adjustable: v.intersect([
          QuotaAdjustableSchema,
          v.pipe(v.any(), v.description('Indicates whether the quota value can be increased.')),
        ]),
        GlobalQuota: v.intersect([
          GlobalQuotaSchema,
          v.pipe(v.any(), v.description('Indicates whether the quota is global.')),
        ]),
        UsageMetric: v.intersect([
          MetricInfoSchema,
          v.pipe(v.any(), v.description('Information about the measurement.')),
        ]),
        Period: v.intersect([
          QuotaPeriodSchema,
          v.pipe(v.any(), v.description('The period of time.')),
        ]),
        ErrorReason: v.intersect([
          ErrorReasonSchema,
          v.pipe(v.any(), v.description('The error code and error reason.')),
        ]),
      }),
    ),
    v.description('Information about a quota.'),
  ),
  v.metadata({ ref: 'ServiceQuota' }),
)

export type ServiceQuota = v.InferOutput<typeof ServiceQuotaSchema>

export const GetAWSDefaultServiceQuotaResponseSchema = v.pipe(
  v.partial(
    v.object({
      Quota: v.intersect([
        ServiceQuotaSchema,
        v.pipe(v.any(), v.description('Information about the quota.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAWSDefaultServiceQuotaResponse' }),
)

export type GetAWSDefaultServiceQuotaResponse = v.InferOutput<
  typeof GetAWSDefaultServiceQuotaResponseSchema
>

export const GetAWSDefaultServiceQuotaRequestSchema = v.pipe(
  v.object({
    ServiceCode: v.intersect([
      ServiceCodeSchema,
      v.pipe(v.any(), v.description('The service identifier.')),
    ]),
    QuotaCode: v.intersect([
      QuotaCodeSchema,
      v.pipe(v.any(), v.description('The quota identifier.')),
    ]),
  }),
  v.metadata({ ref: 'GetAWSDefaultServiceQuotaRequest' }),
)

export type GetAWSDefaultServiceQuotaRequest = v.InferOutput<
  typeof GetAWSDefaultServiceQuotaRequestSchema
>

export const ServiceQuotaTemplateAssociationStatusSchema = v.pipe(
  v.picklist(['ASSOCIATED', 'DISASSOCIATED']),
  v.metadata({ ref: 'ServiceQuotaTemplateAssociationStatus' }),
)

export type ServiceQuotaTemplateAssociationStatus = v.InferOutput<
  typeof ServiceQuotaTemplateAssociationStatusSchema
>

export const GetAssociationForServiceQuotaTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      ServiceQuotaTemplateAssociationStatus: v.intersect([
        ServiceQuotaTemplateAssociationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The association status. If the status is <code>ASSOCIATED</code>, the quota increase requests in the template are automatically applied to new accounts in your organization.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAssociationForServiceQuotaTemplateResponse' }),
)

export type GetAssociationForServiceQuotaTemplateResponse = v.InferOutput<
  typeof GetAssociationForServiceQuotaTemplateResponseSchema
>

export const GetAssociationForServiceQuotaTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAssociationForServiceQuotaTemplateRequest' }),
)

export type GetAssociationForServiceQuotaTemplateRequest = v.InferOutput<
  typeof GetAssociationForServiceQuotaTemplateRequestSchema
>

export const RequestIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[0-9a-zA-Z][a-zA-Z0-9-]{1,128}/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'RequestId' }),
)

export type RequestId = v.InferOutput<typeof RequestIdSchema>

export const CustomerServiceEngagementIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CustomerServiceEngagementId' }),
)

export type CustomerServiceEngagementId = v.InferOutput<typeof CustomerServiceEngagementIdSchema>

export const RequestStatusSchema = v.pipe(
  v.picklist(['PENDING', 'CASE_OPENED', 'APPROVED', 'DENIED', 'CASE_CLOSED']),
  v.metadata({ ref: 'RequestStatus' }),
)

export type RequestStatus = v.InferOutput<typeof RequestStatusSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const RequesterSchema = v.pipe(v.string(), v.metadata({ ref: 'Requester' }))

export type Requester = v.InferOutput<typeof RequesterSchema>

export const RequestedServiceQuotaChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          RequestIdSchema,
          v.pipe(v.any(), v.description('The unique identifier.')),
        ]),
        CaseId: v.intersect([
          CustomerServiceEngagementIdSchema,
          v.pipe(v.any(), v.description('The case ID.')),
        ]),
        ServiceCode: v.intersect([
          ServiceCodeSchema,
          v.pipe(v.any(), v.description('The service identifier.')),
        ]),
        ServiceName: v.intersect([
          ServiceNameSchema,
          v.pipe(v.any(), v.description('The service name.')),
        ]),
        QuotaCode: v.intersect([
          QuotaCodeSchema,
          v.pipe(v.any(), v.description('The quota identifier.')),
        ]),
        QuotaName: v.intersect([
          QuotaNameSchema,
          v.pipe(v.any(), v.description('The quota name.')),
        ]),
        DesiredValue: v.intersect([
          QuotaValueSchema,
          v.pipe(v.any(), v.description('The new, increased value for the quota.')),
        ]),
        Status: v.intersect([
          RequestStatusSchema,
          v.pipe(v.any(), v.description('The state of the quota increase request.')),
        ]),
        Created: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when the quota increase request was received and the case ID was created.',
            ),
          ),
        ]),
        LastUpdated: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The date and time of the most recent change.')),
        ]),
        Requester: v.intersect([
          RequesterSchema,
          v.pipe(v.any(), v.description('The IAM identity of the requester.')),
        ]),
        QuotaArn: v.intersect([
          QuotaArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the quota.')),
        ]),
        GlobalQuota: v.intersect([
          GlobalQuotaSchema,
          v.pipe(v.any(), v.description('Indicates whether the quota is global.')),
        ]),
        Unit: v.intersect([
          QuotaUnitSchema,
          v.pipe(v.any(), v.description('The unit of measurement.')),
        ]),
      }),
    ),
    v.description('Information about a quota increase request.'),
  ),
  v.metadata({ ref: 'RequestedServiceQuotaChange' }),
)

export type RequestedServiceQuotaChange = v.InferOutput<typeof RequestedServiceQuotaChangeSchema>

export const GetRequestedServiceQuotaChangeResponseSchema = v.pipe(
  v.partial(
    v.object({
      RequestedQuota: v.intersect([
        RequestedServiceQuotaChangeSchema,
        v.pipe(v.any(), v.description('Information about the quota increase request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRequestedServiceQuotaChangeResponse' }),
)

export type GetRequestedServiceQuotaChangeResponse = v.InferOutput<
  typeof GetRequestedServiceQuotaChangeResponseSchema
>

export const GetRequestedServiceQuotaChangeRequestSchema = v.pipe(
  v.object({
    RequestId: v.intersect([
      RequestIdSchema,
      v.pipe(v.any(), v.description('The ID of the quota increase request.')),
    ]),
  }),
  v.metadata({ ref: 'GetRequestedServiceQuotaChangeRequest' }),
)

export type GetRequestedServiceQuotaChangeRequest = v.InferOutput<
  typeof GetRequestedServiceQuotaChangeRequestSchema
>

export const GetServiceQuotaResponseSchema = v.pipe(
  v.partial(
    v.object({
      Quota: v.intersect([
        ServiceQuotaSchema,
        v.pipe(v.any(), v.description('Information about the quota.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServiceQuotaResponse' }),
)

export type GetServiceQuotaResponse = v.InferOutput<typeof GetServiceQuotaResponseSchema>

export const GetServiceQuotaRequestSchema = v.pipe(
  v.object({
    ServiceCode: v.intersect([
      ServiceCodeSchema,
      v.pipe(v.any(), v.description('The service identifier.')),
    ]),
    QuotaCode: v.intersect([
      QuotaCodeSchema,
      v.pipe(v.any(), v.description('The quota identifier.')),
    ]),
  }),
  v.metadata({ ref: 'GetServiceQuotaRequest' }),
)

export type GetServiceQuotaRequest = v.InferOutput<typeof GetServiceQuotaRequestSchema>

export const ServiceQuotaIncreaseRequestInTemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServiceCode: v.intersect([
          ServiceCodeSchema,
          v.pipe(v.any(), v.description('The service identifier.')),
        ]),
        ServiceName: v.intersect([
          ServiceNameSchema,
          v.pipe(v.any(), v.description('The service name.')),
        ]),
        QuotaCode: v.intersect([
          QuotaCodeSchema,
          v.pipe(v.any(), v.description('The quota identifier.')),
        ]),
        QuotaName: v.intersect([
          QuotaNameSchema,
          v.pipe(v.any(), v.description('The quota name.')),
        ]),
        DesiredValue: v.intersect([
          QuotaValueSchema,
          v.pipe(v.any(), v.description('The new, increased value of the quota.')),
        ]),
        AwsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The AWS Region.')),
        ]),
        Unit: v.intersect([
          QuotaUnitSchema,
          v.pipe(v.any(), v.description('The unit of measurement.')),
        ]),
        GlobalQuota: v.intersect([
          GlobalQuotaSchema,
          v.pipe(v.any(), v.description('Indicates whether the quota is global.')),
        ]),
      }),
    ),
    v.description('Information about a quota increase request.'),
  ),
  v.metadata({ ref: 'ServiceQuotaIncreaseRequestInTemplate' }),
)

export type ServiceQuotaIncreaseRequestInTemplate = v.InferOutput<
  typeof ServiceQuotaIncreaseRequestInTemplateSchema
>

export const GetServiceQuotaIncreaseRequestFromTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      ServiceQuotaIncreaseRequestInTemplate: v.intersect([
        ServiceQuotaIncreaseRequestInTemplateSchema,
        v.pipe(v.any(), v.description('Information about the quota increase request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServiceQuotaIncreaseRequestFromTemplateResponse' }),
)

export type GetServiceQuotaIncreaseRequestFromTemplateResponse = v.InferOutput<
  typeof GetServiceQuotaIncreaseRequestFromTemplateResponseSchema
>

export const GetServiceQuotaIncreaseRequestFromTemplateRequestSchema = v.pipe(
  v.object({
    ServiceCode: v.intersect([
      ServiceCodeSchema,
      v.pipe(v.any(), v.description('The service identifier.')),
    ]),
    QuotaCode: v.intersect([
      QuotaCodeSchema,
      v.pipe(v.any(), v.description('The quota identifier.')),
    ]),
    AwsRegion: v.intersect([AwsRegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
  }),
  v.metadata({ ref: 'GetServiceQuotaIncreaseRequestFromTemplateRequest' }),
)

export type GetServiceQuotaIncreaseRequestFromTemplateRequest = v.InferOutput<
  typeof GetServiceQuotaIncreaseRequestFromTemplateRequestSchema
>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\/+]*={0,2}$/), v.maxCodePoints(2048)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ServiceQuotaListDefinitionSchema = v.pipe(
  v.array(ServiceQuotaSchema),
  v.metadata({ ref: 'ServiceQuotaListDefinition' }),
)

export type ServiceQuotaListDefinition = v.InferOutput<typeof ServiceQuotaListDefinitionSchema>

export const ListAWSDefaultServiceQuotasResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          ),
        ),
      ]),
      Quotas: v.intersect([
        ServiceQuotaListDefinitionSchema,
        v.pipe(v.any(), v.description('Information about the quotas.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAWSDefaultServiceQuotasResponse' }),
)

export type ListAWSDefaultServiceQuotasResponse = v.InferOutput<
  typeof ListAWSDefaultServiceQuotasResponseSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAWSDefaultServiceQuotasRequestSchema = v.pipe(
  v.object({
    ServiceCode: v.intersect([
      ServiceCodeSchema,
      v.pipe(v.any(), v.description('The service identifier.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAWSDefaultServiceQuotasRequest' }),
)

export type ListAWSDefaultServiceQuotasRequest = v.InferOutput<
  typeof ListAWSDefaultServiceQuotasRequestSchema
>

export const InvalidPaginationTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPaginationTokenException' }),
)

export type InvalidPaginationTokenException = v.InferOutput<
  typeof InvalidPaginationTokenExceptionSchema
>

export const RequestedServiceQuotaChangeHistoryListDefinitionSchema = v.pipe(
  v.array(RequestedServiceQuotaChangeSchema),
  v.metadata({ ref: 'RequestedServiceQuotaChangeHistoryListDefinition' }),
)

export type RequestedServiceQuotaChangeHistoryListDefinition = v.InferOutput<
  typeof RequestedServiceQuotaChangeHistoryListDefinitionSchema
>

export const ListRequestedServiceQuotaChangeHistoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          ),
        ),
      ]),
      RequestedQuotas: v.intersect([
        RequestedServiceQuotaChangeHistoryListDefinitionSchema,
        v.pipe(v.any(), v.description('Information about the quota increase requests.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRequestedServiceQuotaChangeHistoryResponse' }),
)

export type ListRequestedServiceQuotaChangeHistoryResponse = v.InferOutput<
  typeof ListRequestedServiceQuotaChangeHistoryResponseSchema
>

export const ListRequestedServiceQuotaChangeHistoryRequestSchema = v.pipe(
  v.partial(
    v.object({
      ServiceCode: v.intersect([
        ServiceCodeSchema,
        v.pipe(v.any(), v.description('The service identifier.')),
      ]),
      Status: v.intersect([
        RequestStatusSchema,
        v.pipe(v.any(), v.description('The status of the quota increase request.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRequestedServiceQuotaChangeHistoryRequest' }),
)

export type ListRequestedServiceQuotaChangeHistoryRequest = v.InferOutput<
  typeof ListRequestedServiceQuotaChangeHistoryRequestSchema
>

export const ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          ),
        ),
      ]),
      RequestedQuotas: v.intersect([
        RequestedServiceQuotaChangeHistoryListDefinitionSchema,
        v.pipe(v.any(), v.description('Information about the quota increase requests.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRequestedServiceQuotaChangeHistoryByQuotaResponse' }),
)

export type ListRequestedServiceQuotaChangeHistoryByQuotaResponse = v.InferOutput<
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema
>

export const ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema = v.pipe(
  v.object({
    ServiceCode: v.intersect([
      ServiceCodeSchema,
      v.pipe(v.any(), v.description('The service identifier.')),
    ]),
    QuotaCode: v.intersect([
      QuotaCodeSchema,
      v.pipe(v.any(), v.description('The quota identifier.')),
    ]),
    Status: v.optional(
      v.intersect([
        RequestStatusSchema,
        v.pipe(v.any(), v.description('The status value of the quota increase request.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListRequestedServiceQuotaChangeHistoryByQuotaRequest' }),
)

export type ListRequestedServiceQuotaChangeHistoryByQuotaRequest = v.InferOutput<
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema
>

export const ServiceQuotaIncreaseRequestInTemplateListSchema = v.pipe(
  v.array(ServiceQuotaIncreaseRequestInTemplateSchema),
  v.metadata({ ref: 'ServiceQuotaIncreaseRequestInTemplateList' }),
)

export type ServiceQuotaIncreaseRequestInTemplateList = v.InferOutput<
  typeof ServiceQuotaIncreaseRequestInTemplateListSchema
>

export const ListServiceQuotaIncreaseRequestsInTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      ServiceQuotaIncreaseRequestInTemplateList: v.intersect([
        ServiceQuotaIncreaseRequestInTemplateListSchema,
        v.pipe(v.any(), v.description('Information about the quota increase requests.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServiceQuotaIncreaseRequestsInTemplateResponse' }),
)

export type ListServiceQuotaIncreaseRequestsInTemplateResponse = v.InferOutput<
  typeof ListServiceQuotaIncreaseRequestsInTemplateResponseSchema
>

export const ListServiceQuotaIncreaseRequestsInTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      ServiceCode: v.intersect([
        ServiceCodeSchema,
        v.pipe(v.any(), v.description('The service identifier.')),
      ]),
      AwsRegion: v.intersect([AwsRegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServiceQuotaIncreaseRequestsInTemplateRequest' }),
)

export type ListServiceQuotaIncreaseRequestsInTemplateRequest = v.InferOutput<
  typeof ListServiceQuotaIncreaseRequestsInTemplateRequestSchema
>

export const ListServiceQuotasResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          ),
        ),
      ]),
      Quotas: v.intersect([
        ServiceQuotaListDefinitionSchema,
        v.pipe(v.any(), v.description('Information about the quotas.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServiceQuotasResponse' }),
)

export type ListServiceQuotasResponse = v.InferOutput<typeof ListServiceQuotasResponseSchema>

export const ListServiceQuotasRequestSchema = v.pipe(
  v.object({
    ServiceCode: v.intersect([
      ServiceCodeSchema,
      v.pipe(v.any(), v.description('The service identifier.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListServiceQuotasRequest' }),
)

export type ListServiceQuotasRequest = v.InferOutput<typeof ListServiceQuotasRequestSchema>

export const ServiceInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServiceCode: v.intersect([
          ServiceCodeSchema,
          v.pipe(v.any(), v.description('The service identifier.')),
        ]),
        ServiceName: v.intersect([
          ServiceNameSchema,
          v.pipe(v.any(), v.description('The service name.')),
        ]),
      }),
    ),
    v.description('Information about a service.'),
  ),
  v.metadata({ ref: 'ServiceInfo' }),
)

export type ServiceInfo = v.InferOutput<typeof ServiceInfoSchema>

export const ServiceInfoListDefinitionSchema = v.pipe(
  v.array(ServiceInfoSchema),
  v.metadata({ ref: 'ServiceInfoListDefinition' }),
)

export type ServiceInfoListDefinition = v.InferOutput<typeof ServiceInfoListDefinitionSchema>

export const ListServicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
          ),
        ),
      ]),
      Services: v.intersect([
        ServiceInfoListDefinitionSchema,
        v.pipe(v.any(), v.description('Information about the services.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServicesResponse' }),
)

export type ListServicesResponse = v.InferOutput<typeof ListServicesResponseSchema>

export const ListServicesRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServicesRequest' }),
)

export type ListServicesRequest = v.InferOutput<typeof ListServicesRequestSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that contains a tag key. The string length should be between 1 and 128 characters. Valid characters include a-z, A-Z, 0-9, space, and the special characters _ - . : / = + @.',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that contains an optional tag value. The string length should be between 0 and 256 characters. Valid characters include a-z, A-Z, 0-9, space, and the special characters _ - . : / = + @.',
          ),
        ),
      ]),
    }),
    v.description('A complex data type that contains a tag key and tag value.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const OutputTagsSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.maxLength(200)),
  v.metadata({ ref: 'OutputTags' }),
)

export type OutputTags = v.InferOutput<typeof OutputTagsSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        OutputTagsSchema,
        v.pipe(
          v.any(),
          v.description('A complex data type that contains zero or more tag elements.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws(-[\w]+)*:*:.+:[0-9]{12}:.+/),
    v.minCodePoints(1),
    v.maxCodePoints(1011),
  ),
  v.metadata({ ref: 'AmazonResourceName' }),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for the applied quota for which you want to list tags. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      ServiceQuotaIncreaseRequestInTemplate: v.intersect([
        ServiceQuotaIncreaseRequestInTemplateSchema,
        v.pipe(v.any(), v.description('Information about the quota increase request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutServiceQuotaIncreaseRequestIntoTemplateResponse' }),
)

export type PutServiceQuotaIncreaseRequestIntoTemplateResponse = v.InferOutput<
  typeof PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema
>

export const PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema = v.pipe(
  v.object({
    QuotaCode: v.intersect([
      QuotaCodeSchema,
      v.pipe(v.any(), v.description('The quota identifier.')),
    ]),
    ServiceCode: v.intersect([
      ServiceCodeSchema,
      v.pipe(v.any(), v.description('The service identifier.')),
    ]),
    AwsRegion: v.intersect([AwsRegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
    DesiredValue: v.intersect([
      QuotaValueSchema,
      v.pipe(v.any(), v.description('The new, increased value for the quota.')),
    ]),
  }),
  v.metadata({ ref: 'PutServiceQuotaIncreaseRequestIntoTemplateRequest' }),
)

export type PutServiceQuotaIncreaseRequestIntoTemplateRequest = v.InferOutput<
  typeof PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema
>

export const QuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'QuotaExceededException' }),
)

export type QuotaExceededException = v.InferOutput<typeof QuotaExceededExceptionSchema>

export const RequestServiceQuotaIncreaseResponseSchema = v.pipe(
  v.partial(
    v.object({
      RequestedQuota: v.intersect([
        RequestedServiceQuotaChangeSchema,
        v.pipe(v.any(), v.description('Information about the quota increase request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RequestServiceQuotaIncreaseResponse' }),
)

export type RequestServiceQuotaIncreaseResponse = v.InferOutput<
  typeof RequestServiceQuotaIncreaseResponseSchema
>

export const RequestServiceQuotaIncreaseRequestSchema = v.pipe(
  v.object({
    ServiceCode: v.intersect([
      ServiceCodeSchema,
      v.pipe(v.any(), v.description('The service identifier.')),
    ]),
    QuotaCode: v.intersect([
      QuotaCodeSchema,
      v.pipe(v.any(), v.description('The quota identifier.')),
    ]),
    DesiredValue: v.intersect([
      QuotaValueSchema,
      v.pipe(v.any(), v.description('The new, increased value for the quota.')),
    ]),
  }),
  v.metadata({ ref: 'RequestServiceQuotaIncreaseRequest' }),
)

export type RequestServiceQuotaIncreaseRequest = v.InferOutput<
  typeof RequestServiceQuotaIncreaseRequestSchema
>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const InvalidResourceStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidResourceStateException' }),
)

export type InvalidResourceStateException = v.InferOutput<
  typeof InvalidResourceStateExceptionSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const InputTagsSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1)),
  v.metadata({ ref: 'InputTags' }),
)

export type InputTags = v.InferOutput<typeof InputTagsSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for the applied quota. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
        ),
      ),
    ]),
    Tags: v.intersect([
      InputTagsSchema,
      v.pipe(v.any(), v.description('The tags that you want to add to the resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagsException' }),
)

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const TagPolicyViolationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TagPolicyViolationException' }),
)

export type TagPolicyViolationException = v.InferOutput<typeof TagPolicyViolationExceptionSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const InputTagKeysSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'InputTagKeys' }))

export type InputTagKeys = v.InferOutput<typeof InputTagKeysSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for the applied quota that you want to untag. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      InputTagKeysSchema,
      v.pipe(
        v.any(),
        v.description('The keys of the tags that you want to remove from the resource.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const MetricDimensionNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'MetricDimensionName' }),
)

export type MetricDimensionName = v.InferOutput<typeof MetricDimensionNameSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
