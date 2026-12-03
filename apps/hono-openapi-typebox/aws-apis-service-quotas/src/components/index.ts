import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AssociateServiceQuotaTemplateResponseSchema = Type.Object(
  {},
  { ref: 'AssociateServiceQuotaTemplateResponse' },
)

export type AssociateServiceQuotaTemplateResponse = Static<
  typeof AssociateServiceQuotaTemplateResponseSchema
>

export const AssociateServiceQuotaTemplateRequestSchema = Type.Object(
  {},
  { ref: 'AssociateServiceQuotaTemplateRequest' },
)

export type AssociateServiceQuotaTemplateRequest = Static<
  typeof AssociateServiceQuotaTemplateRequestSchema
>

export const DependencyAccessDeniedExceptionSchema = Type.Any({
  ref: 'DependencyAccessDeniedException',
})

export type DependencyAccessDeniedException = Static<typeof DependencyAccessDeniedExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ServiceExceptionSchema = Type.Any({ ref: 'ServiceException' })

export type ServiceException = Static<typeof ServiceExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const AWSServiceAccessNotEnabledExceptionSchema = Type.Any({
  ref: 'AWSServiceAccessNotEnabledException',
})

export type AWSServiceAccessNotEnabledException = Static<
  typeof AWSServiceAccessNotEnabledExceptionSchema
>

export const OrganizationNotInAllFeaturesModeExceptionSchema = Type.Any({
  ref: 'OrganizationNotInAllFeaturesModeException',
})

export type OrganizationNotInAllFeaturesModeException = Static<
  typeof OrganizationNotInAllFeaturesModeExceptionSchema
>

export const TemplatesNotAvailableInRegionExceptionSchema = Type.Any({
  ref: 'TemplatesNotAvailableInRegionException',
})

export type TemplatesNotAvailableInRegionException = Static<
  typeof TemplatesNotAvailableInRegionExceptionSchema
>

export const NoAvailableOrganizationExceptionSchema = Type.Any({
  ref: 'NoAvailableOrganizationException',
})

export type NoAvailableOrganizationException = Static<typeof NoAvailableOrganizationExceptionSchema>

export const DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema = Type.Object(
  {},
  { ref: 'DeleteServiceQuotaIncreaseRequestFromTemplateResponse' },
)

export type DeleteServiceQuotaIncreaseRequestFromTemplateResponse = Static<
  typeof DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema
>

export const ServiceCodeSchema = Type.String({
  ref: 'ServiceCode',
  pattern: '[a-zA-Z][a-zA-Z0-9-]{1,63}',
  minLength: 1,
  maxLength: 63,
})

export type ServiceCode = Static<typeof ServiceCodeSchema>

export const QuotaCodeSchema = Type.String({
  ref: 'QuotaCode',
  pattern: '[a-zA-Z][a-zA-Z0-9-]{1,128}',
  minLength: 1,
  maxLength: 128,
})

export type QuotaCode = Static<typeof QuotaCodeSchema>

export const AwsRegionSchema = Type.String({
  ref: 'AwsRegion',
  pattern: '[a-zA-Z][a-zA-Z0-9-]{1,128}',
  minLength: 1,
  maxLength: 64,
})

export type AwsRegion = Static<typeof AwsRegionSchema>

export const DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      ServiceCodeSchema,
      Type.Any({ description: 'The service identifier.' }),
    ]),
    QuotaCode: Type.Intersect([
      QuotaCodeSchema,
      Type.Any({ description: 'The quota identifier.' }),
    ]),
    AwsRegion: Type.Intersect([AwsRegionSchema, Type.Any({ description: 'The AWS Region.' })]),
  },
  { ref: 'DeleteServiceQuotaIncreaseRequestFromTemplateRequest' },
)

export type DeleteServiceQuotaIncreaseRequestFromTemplateRequest = Static<
  typeof DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema
>

export const NoSuchResourceExceptionSchema = Type.Any({ ref: 'NoSuchResourceException' })

export type NoSuchResourceException = Static<typeof NoSuchResourceExceptionSchema>

export const IllegalArgumentExceptionSchema = Type.Any({ ref: 'IllegalArgumentException' })

export type IllegalArgumentException = Static<typeof IllegalArgumentExceptionSchema>

export const DisassociateServiceQuotaTemplateResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateServiceQuotaTemplateResponse' },
)

export type DisassociateServiceQuotaTemplateResponse = Static<
  typeof DisassociateServiceQuotaTemplateResponseSchema
>

export const DisassociateServiceQuotaTemplateRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateServiceQuotaTemplateRequest' },
)

export type DisassociateServiceQuotaTemplateRequest = Static<
  typeof DisassociateServiceQuotaTemplateRequestSchema
>

export const ServiceQuotaTemplateNotInUseExceptionSchema = Type.Any({
  ref: 'ServiceQuotaTemplateNotInUseException',
})

export type ServiceQuotaTemplateNotInUseException = Static<
  typeof ServiceQuotaTemplateNotInUseExceptionSchema
>

export const ServiceNameSchema = Type.String({ ref: 'ServiceName' })

export type ServiceName = Static<typeof ServiceNameSchema>

export const QuotaArnSchema = Type.String({ ref: 'QuotaArn' })

export type QuotaArn = Static<typeof QuotaArnSchema>

export const QuotaNameSchema = Type.String({ ref: 'QuotaName' })

export type QuotaName = Static<typeof QuotaNameSchema>

export const QuotaValueSchema = Type.Number({ ref: 'QuotaValue', minimum: 0, maximum: 10000000000 })

export type QuotaValue = Static<typeof QuotaValueSchema>

export const QuotaUnitSchema = Type.String({ ref: 'QuotaUnit' })

export type QuotaUnit = Static<typeof QuotaUnitSchema>

export const QuotaAdjustableSchema = Type.Boolean({ ref: 'QuotaAdjustable' })

export type QuotaAdjustable = Static<typeof QuotaAdjustableSchema>

export const GlobalQuotaSchema = Type.Boolean({ ref: 'GlobalQuota' })

export type GlobalQuota = Static<typeof GlobalQuotaSchema>

export const QuotaMetricNamespaceSchema = Type.String({ ref: 'QuotaMetricNamespace' })

export type QuotaMetricNamespace = Static<typeof QuotaMetricNamespaceSchema>

export const QuotaMetricNameSchema = Type.String({ ref: 'QuotaMetricName' })

export type QuotaMetricName = Static<typeof QuotaMetricNameSchema>

export const MetricDimensionValueSchema = Type.String({ ref: 'MetricDimensionValue' })

export type MetricDimensionValue = Static<typeof MetricDimensionValueSchema>

export const MetricDimensionsMapDefinitionSchema = Type.Record(
  Type.String(),
  MetricDimensionValueSchema,
  { ref: 'MetricDimensionsMapDefinition', maxProperties: 10 },
)

export type MetricDimensionsMapDefinition = Static<typeof MetricDimensionsMapDefinitionSchema>

export const StatisticSchema = Type.String({
  ref: 'Statistic',
  pattern: '(Sum|Maximum)',
  minLength: 1,
  maxLength: 256,
})

export type Statistic = Static<typeof StatisticSchema>

export const MetricInfoSchema = Type.Object(
  {
    MetricNamespace: Type.Optional(
      Type.Intersect([
        QuotaMetricNamespaceSchema,
        Type.Any({ description: 'The namespace of the metric.' }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([QuotaMetricNameSchema, Type.Any({ description: 'The name of the metric.' })]),
    ),
    MetricDimensions: Type.Optional(
      Type.Intersect([
        MetricDimensionsMapDefinitionSchema,
        Type.Any({
          description:
            'The metric dimension. This is a name/value pair that is part of the identity of a metric.',
        }),
      ]),
    ),
    MetricStatisticRecommendation: Type.Optional(
      Type.Intersect([
        StatisticSchema,
        Type.Any({
          description:
            'The metric statistic that we recommend you use when determining quota usage.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricInfo',
    description: 'Information about the CloudWatch metric that reflects quota usage.',
  },
)

export type MetricInfo = Static<typeof MetricInfoSchema>

export const PeriodValueSchema = Type.Integer({ ref: 'PeriodValue' })

export type PeriodValue = Static<typeof PeriodValueSchema>

export const PeriodUnitSchema = Type.Union(
  [
    Type.Literal('MICROSECOND'),
    Type.Literal('MILLISECOND'),
    Type.Literal('SECOND'),
    Type.Literal('MINUTE'),
    Type.Literal('HOUR'),
    Type.Literal('DAY'),
    Type.Literal('WEEK'),
  ],
  { ref: 'PeriodUnit' },
)

export type PeriodUnit = Static<typeof PeriodUnitSchema>

export const QuotaPeriodSchema = Type.Object(
  {
    PeriodValue: Type.Optional(
      Type.Intersect([PeriodValueSchema, Type.Any({ description: 'The value.' })]),
    ),
    PeriodUnit: Type.Optional(
      Type.Intersect([PeriodUnitSchema, Type.Any({ description: 'The time unit.' })]),
    ),
  },
  { ref: 'QuotaPeriod', description: 'Information about the quota period.' },
)

export type QuotaPeriod = Static<typeof QuotaPeriodSchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('DEPENDENCY_ACCESS_DENIED_ERROR'),
    Type.Literal('DEPENDENCY_THROTTLING_ERROR'),
    Type.Literal('DEPENDENCY_SERVICE_ERROR'),
    Type.Literal('SERVICE_QUOTA_NOT_AVAILABLE_ERROR'),
  ],
  { ref: 'ErrorCode' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const ErrorReasonSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            '<p>Service Quotas returns the following error values:</p> <ul> <li> <p> <code>DEPENDENCY_ACCESS_DENIED_ERROR</code> - The caller does not have the required permissions to complete the action. To resolve the error, you must have permission to access the service or quota.</p> </li> <li> <p> <code>DEPENDENCY_THROTTLING_ERROR</code> - The service is throttling Service Quotas.</p> </li> <li> <p> <code>DEPENDENCY_SERVICE_ERROR</code> - The service is not available.</p> </li> <li> <p> <code>SERVICE_QUOTA_NOT_AVAILABLE_ERROR</code> - There was an error in Service Quotas.</p> </li> </ul>',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([ErrorMessageSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  { ref: 'ErrorReason', description: 'An error that explains why an action did not succeed.' },
)

export type ErrorReason = Static<typeof ErrorReasonSchema>

export const ServiceQuotaSchema = Type.Object(
  {
    ServiceCode: Type.Optional(
      Type.Intersect([ServiceCodeSchema, Type.Any({ description: 'The service identifier.' })]),
    ),
    ServiceName: Type.Optional(
      Type.Intersect([ServiceNameSchema, Type.Any({ description: 'The service name.' })]),
    ),
    QuotaArn: Type.Optional(
      Type.Intersect([
        QuotaArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the quota.' }),
      ]),
    ),
    QuotaCode: Type.Optional(
      Type.Intersect([QuotaCodeSchema, Type.Any({ description: 'The quota identifier.' })]),
    ),
    QuotaName: Type.Optional(
      Type.Intersect([QuotaNameSchema, Type.Any({ description: 'The quota name.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([QuotaValueSchema, Type.Any({ description: 'The quota value.' })]),
    ),
    Unit: Type.Optional(
      Type.Intersect([QuotaUnitSchema, Type.Any({ description: 'The unit of measurement.' })]),
    ),
    Adjustable: Type.Optional(
      Type.Intersect([
        QuotaAdjustableSchema,
        Type.Any({ description: 'Indicates whether the quota value can be increased.' }),
      ]),
    ),
    GlobalQuota: Type.Optional(
      Type.Intersect([
        GlobalQuotaSchema,
        Type.Any({ description: 'Indicates whether the quota is global.' }),
      ]),
    ),
    UsageMetric: Type.Optional(
      Type.Intersect([
        MetricInfoSchema,
        Type.Any({ description: 'Information about the measurement.' }),
      ]),
    ),
    Period: Type.Optional(
      Type.Intersect([QuotaPeriodSchema, Type.Any({ description: 'The period of time.' })]),
    ),
    ErrorReason: Type.Optional(
      Type.Intersect([
        ErrorReasonSchema,
        Type.Any({ description: 'The error code and error reason.' }),
      ]),
    ),
  },
  { ref: 'ServiceQuota', description: 'Information about a quota.' },
)

export type ServiceQuota = Static<typeof ServiceQuotaSchema>

export const GetAWSDefaultServiceQuotaResponseSchema = Type.Object(
  {
    Quota: Type.Optional(
      Type.Intersect([
        ServiceQuotaSchema,
        Type.Any({ description: 'Information about the quota.' }),
      ]),
    ),
  },
  { ref: 'GetAWSDefaultServiceQuotaResponse' },
)

export type GetAWSDefaultServiceQuotaResponse = Static<
  typeof GetAWSDefaultServiceQuotaResponseSchema
>

export const GetAWSDefaultServiceQuotaRequestSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      ServiceCodeSchema,
      Type.Any({ description: 'The service identifier.' }),
    ]),
    QuotaCode: Type.Intersect([
      QuotaCodeSchema,
      Type.Any({ description: 'The quota identifier.' }),
    ]),
  },
  { ref: 'GetAWSDefaultServiceQuotaRequest' },
)

export type GetAWSDefaultServiceQuotaRequest = Static<typeof GetAWSDefaultServiceQuotaRequestSchema>

export const ServiceQuotaTemplateAssociationStatusSchema = Type.Union(
  [Type.Literal('ASSOCIATED'), Type.Literal('DISASSOCIATED')],
  { ref: 'ServiceQuotaTemplateAssociationStatus' },
)

export type ServiceQuotaTemplateAssociationStatus = Static<
  typeof ServiceQuotaTemplateAssociationStatusSchema
>

export const GetAssociationForServiceQuotaTemplateResponseSchema = Type.Object(
  {
    ServiceQuotaTemplateAssociationStatus: Type.Optional(
      Type.Intersect([
        ServiceQuotaTemplateAssociationStatusSchema,
        Type.Any({
          description:
            'The association status. If the status is <code>ASSOCIATED</code>, the quota increase requests in the template are automatically applied to new accounts in your organization.',
        }),
      ]),
    ),
  },
  { ref: 'GetAssociationForServiceQuotaTemplateResponse' },
)

export type GetAssociationForServiceQuotaTemplateResponse = Static<
  typeof GetAssociationForServiceQuotaTemplateResponseSchema
>

export const GetAssociationForServiceQuotaTemplateRequestSchema = Type.Object(
  {},
  { ref: 'GetAssociationForServiceQuotaTemplateRequest' },
)

export type GetAssociationForServiceQuotaTemplateRequest = Static<
  typeof GetAssociationForServiceQuotaTemplateRequestSchema
>

export const RequestIdSchema = Type.String({
  ref: 'RequestId',
  pattern: '[0-9a-zA-Z][a-zA-Z0-9-]{1,128}',
  minLength: 1,
  maxLength: 128,
})

export type RequestId = Static<typeof RequestIdSchema>

export const CustomerServiceEngagementIdSchema = Type.String({ ref: 'CustomerServiceEngagementId' })

export type CustomerServiceEngagementId = Static<typeof CustomerServiceEngagementIdSchema>

export const RequestStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('CASE_OPENED'),
    Type.Literal('APPROVED'),
    Type.Literal('DENIED'),
    Type.Literal('CASE_CLOSED'),
  ],
  { ref: 'RequestStatus' },
)

export type RequestStatus = Static<typeof RequestStatusSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const RequesterSchema = Type.String({ ref: 'Requester' })

export type Requester = Static<typeof RequesterSchema>

export const RequestedServiceQuotaChangeSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([RequestIdSchema, Type.Any({ description: 'The unique identifier.' })]),
    ),
    CaseId: Type.Optional(
      Type.Intersect([
        CustomerServiceEngagementIdSchema,
        Type.Any({ description: 'The case ID.' }),
      ]),
    ),
    ServiceCode: Type.Optional(
      Type.Intersect([ServiceCodeSchema, Type.Any({ description: 'The service identifier.' })]),
    ),
    ServiceName: Type.Optional(
      Type.Intersect([ServiceNameSchema, Type.Any({ description: 'The service name.' })]),
    ),
    QuotaCode: Type.Optional(
      Type.Intersect([QuotaCodeSchema, Type.Any({ description: 'The quota identifier.' })]),
    ),
    QuotaName: Type.Optional(
      Type.Intersect([QuotaNameSchema, Type.Any({ description: 'The quota name.' })]),
    ),
    DesiredValue: Type.Optional(
      Type.Intersect([
        QuotaValueSchema,
        Type.Any({ description: 'The new, increased value for the quota.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RequestStatusSchema,
        Type.Any({ description: 'The state of the quota increase request.' }),
      ]),
    ),
    Created: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time when the quota increase request was received and the case ID was created.',
        }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time of the most recent change.' }),
      ]),
    ),
    Requester: Type.Optional(
      Type.Intersect([
        RequesterSchema,
        Type.Any({ description: 'The IAM identity of the requester.' }),
      ]),
    ),
    QuotaArn: Type.Optional(
      Type.Intersect([
        QuotaArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the quota.' }),
      ]),
    ),
    GlobalQuota: Type.Optional(
      Type.Intersect([
        GlobalQuotaSchema,
        Type.Any({ description: 'Indicates whether the quota is global.' }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([QuotaUnitSchema, Type.Any({ description: 'The unit of measurement.' })]),
    ),
  },
  {
    ref: 'RequestedServiceQuotaChange',
    description: 'Information about a quota increase request.',
  },
)

export type RequestedServiceQuotaChange = Static<typeof RequestedServiceQuotaChangeSchema>

export const GetRequestedServiceQuotaChangeResponseSchema = Type.Object(
  {
    RequestedQuota: Type.Optional(
      Type.Intersect([
        RequestedServiceQuotaChangeSchema,
        Type.Any({ description: 'Information about the quota increase request.' }),
      ]),
    ),
  },
  { ref: 'GetRequestedServiceQuotaChangeResponse' },
)

export type GetRequestedServiceQuotaChangeResponse = Static<
  typeof GetRequestedServiceQuotaChangeResponseSchema
>

export const GetRequestedServiceQuotaChangeRequestSchema = Type.Object(
  {
    RequestId: Type.Intersect([
      RequestIdSchema,
      Type.Any({ description: 'The ID of the quota increase request.' }),
    ]),
  },
  { ref: 'GetRequestedServiceQuotaChangeRequest' },
)

export type GetRequestedServiceQuotaChangeRequest = Static<
  typeof GetRequestedServiceQuotaChangeRequestSchema
>

export const GetServiceQuotaResponseSchema = Type.Object(
  {
    Quota: Type.Optional(
      Type.Intersect([
        ServiceQuotaSchema,
        Type.Any({ description: 'Information about the quota.' }),
      ]),
    ),
  },
  { ref: 'GetServiceQuotaResponse' },
)

export type GetServiceQuotaResponse = Static<typeof GetServiceQuotaResponseSchema>

export const GetServiceQuotaRequestSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      ServiceCodeSchema,
      Type.Any({ description: 'The service identifier.' }),
    ]),
    QuotaCode: Type.Intersect([
      QuotaCodeSchema,
      Type.Any({ description: 'The quota identifier.' }),
    ]),
  },
  { ref: 'GetServiceQuotaRequest' },
)

export type GetServiceQuotaRequest = Static<typeof GetServiceQuotaRequestSchema>

export const ServiceQuotaIncreaseRequestInTemplateSchema = Type.Object(
  {
    ServiceCode: Type.Optional(
      Type.Intersect([ServiceCodeSchema, Type.Any({ description: 'The service identifier.' })]),
    ),
    ServiceName: Type.Optional(
      Type.Intersect([ServiceNameSchema, Type.Any({ description: 'The service name.' })]),
    ),
    QuotaCode: Type.Optional(
      Type.Intersect([QuotaCodeSchema, Type.Any({ description: 'The quota identifier.' })]),
    ),
    QuotaName: Type.Optional(
      Type.Intersect([QuotaNameSchema, Type.Any({ description: 'The quota name.' })]),
    ),
    DesiredValue: Type.Optional(
      Type.Intersect([
        QuotaValueSchema,
        Type.Any({ description: 'The new, increased value of the quota.' }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([AwsRegionSchema, Type.Any({ description: 'The AWS Region.' })]),
    ),
    Unit: Type.Optional(
      Type.Intersect([QuotaUnitSchema, Type.Any({ description: 'The unit of measurement.' })]),
    ),
    GlobalQuota: Type.Optional(
      Type.Intersect([
        GlobalQuotaSchema,
        Type.Any({ description: 'Indicates whether the quota is global.' }),
      ]),
    ),
  },
  {
    ref: 'ServiceQuotaIncreaseRequestInTemplate',
    description: 'Information about a quota increase request.',
  },
)

export type ServiceQuotaIncreaseRequestInTemplate = Static<
  typeof ServiceQuotaIncreaseRequestInTemplateSchema
>

export const GetServiceQuotaIncreaseRequestFromTemplateResponseSchema = Type.Object(
  {
    ServiceQuotaIncreaseRequestInTemplate: Type.Optional(
      Type.Intersect([
        ServiceQuotaIncreaseRequestInTemplateSchema,
        Type.Any({ description: 'Information about the quota increase request.' }),
      ]),
    ),
  },
  { ref: 'GetServiceQuotaIncreaseRequestFromTemplateResponse' },
)

export type GetServiceQuotaIncreaseRequestFromTemplateResponse = Static<
  typeof GetServiceQuotaIncreaseRequestFromTemplateResponseSchema
>

export const GetServiceQuotaIncreaseRequestFromTemplateRequestSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      ServiceCodeSchema,
      Type.Any({ description: 'The service identifier.' }),
    ]),
    QuotaCode: Type.Intersect([
      QuotaCodeSchema,
      Type.Any({ description: 'The quota identifier.' }),
    ]),
    AwsRegion: Type.Intersect([AwsRegionSchema, Type.Any({ description: 'The AWS Region.' })]),
  },
  { ref: 'GetServiceQuotaIncreaseRequestFromTemplateRequest' },
)

export type GetServiceQuotaIncreaseRequestFromTemplateRequest = Static<
  typeof GetServiceQuotaIncreaseRequestFromTemplateRequestSchema
>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '^[a-zA-Z0-9/+]*={0,2}$',
  maxLength: 2048,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ServiceQuotaListDefinitionSchema = Type.Array(ServiceQuotaSchema, {
  ref: 'ServiceQuotaListDefinition',
})

export type ServiceQuotaListDefinition = Static<typeof ServiceQuotaListDefinitionSchema>

export const ListAWSDefaultServiceQuotasResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
    Quotas: Type.Optional(
      Type.Intersect([
        ServiceQuotaListDefinitionSchema,
        Type.Any({ description: 'Information about the quotas.' }),
      ]),
    ),
  },
  { ref: 'ListAWSDefaultServiceQuotasResponse' },
)

export type ListAWSDefaultServiceQuotasResponse = Static<
  typeof ListAWSDefaultServiceQuotasResponseSchema
>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAWSDefaultServiceQuotasRequestSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      ServiceCodeSchema,
      Type.Any({ description: 'The service identifier.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        }),
      ]),
    ),
  },
  { ref: 'ListAWSDefaultServiceQuotasRequest' },
)

export type ListAWSDefaultServiceQuotasRequest = Static<
  typeof ListAWSDefaultServiceQuotasRequestSchema
>

export const InvalidPaginationTokenExceptionSchema = Type.Any({
  ref: 'InvalidPaginationTokenException',
})

export type InvalidPaginationTokenException = Static<typeof InvalidPaginationTokenExceptionSchema>

export const RequestedServiceQuotaChangeHistoryListDefinitionSchema = Type.Array(
  RequestedServiceQuotaChangeSchema,
  { ref: 'RequestedServiceQuotaChangeHistoryListDefinition' },
)

export type RequestedServiceQuotaChangeHistoryListDefinition = Static<
  typeof RequestedServiceQuotaChangeHistoryListDefinitionSchema
>

export const ListRequestedServiceQuotaChangeHistoryResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
    RequestedQuotas: Type.Optional(
      Type.Intersect([
        RequestedServiceQuotaChangeHistoryListDefinitionSchema,
        Type.Any({ description: 'Information about the quota increase requests.' }),
      ]),
    ),
  },
  { ref: 'ListRequestedServiceQuotaChangeHistoryResponse' },
)

export type ListRequestedServiceQuotaChangeHistoryResponse = Static<
  typeof ListRequestedServiceQuotaChangeHistoryResponseSchema
>

export const ListRequestedServiceQuotaChangeHistoryRequestSchema = Type.Object(
  {
    ServiceCode: Type.Optional(
      Type.Intersect([ServiceCodeSchema, Type.Any({ description: 'The service identifier.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RequestStatusSchema,
        Type.Any({ description: 'The status of the quota increase request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        }),
      ]),
    ),
  },
  { ref: 'ListRequestedServiceQuotaChangeHistoryRequest' },
)

export type ListRequestedServiceQuotaChangeHistoryRequest = Static<
  typeof ListRequestedServiceQuotaChangeHistoryRequestSchema
>

export const ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
    RequestedQuotas: Type.Optional(
      Type.Intersect([
        RequestedServiceQuotaChangeHistoryListDefinitionSchema,
        Type.Any({ description: 'Information about the quota increase requests.' }),
      ]),
    ),
  },
  { ref: 'ListRequestedServiceQuotaChangeHistoryByQuotaResponse' },
)

export type ListRequestedServiceQuotaChangeHistoryByQuotaResponse = Static<
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema
>

export const ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      ServiceCodeSchema,
      Type.Any({ description: 'The service identifier.' }),
    ]),
    QuotaCode: Type.Intersect([
      QuotaCodeSchema,
      Type.Any({ description: 'The quota identifier.' }),
    ]),
    Status: Type.Optional(
      Type.Intersect([
        RequestStatusSchema,
        Type.Any({ description: 'The status value of the quota increase request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        }),
      ]),
    ),
  },
  { ref: 'ListRequestedServiceQuotaChangeHistoryByQuotaRequest' },
)

export type ListRequestedServiceQuotaChangeHistoryByQuotaRequest = Static<
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema
>

export const ServiceQuotaIncreaseRequestInTemplateListSchema = Type.Array(
  ServiceQuotaIncreaseRequestInTemplateSchema,
  { ref: 'ServiceQuotaIncreaseRequestInTemplateList' },
)

export type ServiceQuotaIncreaseRequestInTemplateList = Static<
  typeof ServiceQuotaIncreaseRequestInTemplateListSchema
>

export const ListServiceQuotaIncreaseRequestsInTemplateResponseSchema = Type.Object(
  {
    ServiceQuotaIncreaseRequestInTemplateList: Type.Optional(
      Type.Intersect([
        ServiceQuotaIncreaseRequestInTemplateListSchema,
        Type.Any({ description: 'Information about the quota increase requests.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceQuotaIncreaseRequestsInTemplateResponse' },
)

export type ListServiceQuotaIncreaseRequestsInTemplateResponse = Static<
  typeof ListServiceQuotaIncreaseRequestsInTemplateResponseSchema
>

export const ListServiceQuotaIncreaseRequestsInTemplateRequestSchema = Type.Object(
  {
    ServiceCode: Type.Optional(
      Type.Intersect([ServiceCodeSchema, Type.Any({ description: 'The service identifier.' })]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([AwsRegionSchema, Type.Any({ description: 'The AWS Region.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceQuotaIncreaseRequestsInTemplateRequest' },
)

export type ListServiceQuotaIncreaseRequestsInTemplateRequest = Static<
  typeof ListServiceQuotaIncreaseRequestsInTemplateRequestSchema
>

export const ListServiceQuotasResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
    Quotas: Type.Optional(
      Type.Intersect([
        ServiceQuotaListDefinitionSchema,
        Type.Any({ description: 'Information about the quotas.' }),
      ]),
    ),
  },
  { ref: 'ListServiceQuotasResponse' },
)

export type ListServiceQuotasResponse = Static<typeof ListServiceQuotasResponseSchema>

export const ListServiceQuotasRequestSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      ServiceCodeSchema,
      Type.Any({ description: 'The service identifier.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceQuotasRequest' },
)

export type ListServiceQuotasRequest = Static<typeof ListServiceQuotasRequestSchema>

export const ServiceInfoSchema = Type.Object(
  {
    ServiceCode: Type.Optional(
      Type.Intersect([ServiceCodeSchema, Type.Any({ description: 'The service identifier.' })]),
    ),
    ServiceName: Type.Optional(
      Type.Intersect([ServiceNameSchema, Type.Any({ description: 'The service name.' })]),
    ),
  },
  { ref: 'ServiceInfo', description: 'Information about a service.' },
)

export type ServiceInfo = Static<typeof ServiceInfoSchema>

export const ServiceInfoListDefinitionSchema = Type.Array(ServiceInfoSchema, {
  ref: 'ServiceInfoListDefinition',
})

export type ServiceInfoListDefinition = Static<typeof ServiceInfoListDefinitionSchema>

export const ListServicesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
    Services: Type.Optional(
      Type.Intersect([
        ServiceInfoListDefinitionSchema,
        Type.Any({ description: 'Information about the services.' }),
      ]),
    ),
  },
  { ref: 'ListServicesResponse' },
)

export type ListServicesResponse = Static<typeof ListServicesResponseSchema>

export const ListServicesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        }),
      ]),
    ),
  },
  { ref: 'ListServicesRequest' },
)

export type ListServicesRequest = Static<typeof ListServicesRequestSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'A string that contains a tag key. The string length should be between 1 and 128 characters. Valid characters include a-z, A-Z, 0-9, space, and the special characters _ - . : / = + @.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'A string that contains an optional tag value. The string length should be between 0 and 256 characters. Valid characters include a-z, A-Z, 0-9, space, and the special characters _ - . : / = + @.',
      }),
    ]),
  },
  { ref: 'Tag', description: 'A complex data type that contains a tag key and tag value.' },
)

export type Tag = Static<typeof TagSchema>

export const OutputTagsSchema = Type.Array(TagSchema, { ref: 'OutputTags', maxItems: 200 })

export type OutputTags = Static<typeof OutputTagsSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        OutputTagsSchema,
        Type.Any({ description: 'A complex data type that contains zero or more tag elements.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  pattern: 'arn:aws(-[\\w]+)*:*:.+:[0-9]{12}:.+',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the applied quota for which you want to list tags. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema = Type.Object(
  {
    ServiceQuotaIncreaseRequestInTemplate: Type.Optional(
      Type.Intersect([
        ServiceQuotaIncreaseRequestInTemplateSchema,
        Type.Any({ description: 'Information about the quota increase request.' }),
      ]),
    ),
  },
  { ref: 'PutServiceQuotaIncreaseRequestIntoTemplateResponse' },
)

export type PutServiceQuotaIncreaseRequestIntoTemplateResponse = Static<
  typeof PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema
>

export const PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema = Type.Object(
  {
    QuotaCode: Type.Intersect([
      QuotaCodeSchema,
      Type.Any({ description: 'The quota identifier.' }),
    ]),
    ServiceCode: Type.Intersect([
      ServiceCodeSchema,
      Type.Any({ description: 'The service identifier.' }),
    ]),
    AwsRegion: Type.Intersect([AwsRegionSchema, Type.Any({ description: 'The AWS Region.' })]),
    DesiredValue: Type.Intersect([
      QuotaValueSchema,
      Type.Any({ description: 'The new, increased value for the quota.' }),
    ]),
  },
  { ref: 'PutServiceQuotaIncreaseRequestIntoTemplateRequest' },
)

export type PutServiceQuotaIncreaseRequestIntoTemplateRequest = Static<
  typeof PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema
>

export const QuotaExceededExceptionSchema = Type.Any({ ref: 'QuotaExceededException' })

export type QuotaExceededException = Static<typeof QuotaExceededExceptionSchema>

export const RequestServiceQuotaIncreaseResponseSchema = Type.Object(
  {
    RequestedQuota: Type.Optional(
      Type.Intersect([
        RequestedServiceQuotaChangeSchema,
        Type.Any({ description: 'Information about the quota increase request.' }),
      ]),
    ),
  },
  { ref: 'RequestServiceQuotaIncreaseResponse' },
)

export type RequestServiceQuotaIncreaseResponse = Static<
  typeof RequestServiceQuotaIncreaseResponseSchema
>

export const RequestServiceQuotaIncreaseRequestSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      ServiceCodeSchema,
      Type.Any({ description: 'The service identifier.' }),
    ]),
    QuotaCode: Type.Intersect([
      QuotaCodeSchema,
      Type.Any({ description: 'The quota identifier.' }),
    ]),
    DesiredValue: Type.Intersect([
      QuotaValueSchema,
      Type.Any({ description: 'The new, increased value for the quota.' }),
    ]),
  },
  { ref: 'RequestServiceQuotaIncreaseRequest' },
)

export type RequestServiceQuotaIncreaseRequest = Static<
  typeof RequestServiceQuotaIncreaseRequestSchema
>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const InvalidResourceStateExceptionSchema = Type.Any({
  ref: 'InvalidResourceStateException',
})

export type InvalidResourceStateException = Static<typeof InvalidResourceStateExceptionSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const InputTagsSchema = Type.Array(TagSchema, { ref: 'InputTags', minItems: 1 })

export type InputTags = Static<typeof InputTagsSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the applied quota. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
      }),
    ]),
    Tags: Type.Intersect([
      InputTagsSchema,
      Type.Any({ description: 'The tags that you want to add to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const TagPolicyViolationExceptionSchema = Type.Any({ ref: 'TagPolicyViolationException' })

export type TagPolicyViolationException = Static<typeof TagPolicyViolationExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const InputTagKeysSchema = Type.Array(TagKeySchema, { ref: 'InputTagKeys' })

export type InputTagKeys = Static<typeof InputTagKeysSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the applied quota that you want to untag. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
      }),
    ]),
    TagKeys: Type.Intersect([
      InputTagKeysSchema,
      Type.Any({ description: 'The keys of the tags that you want to remove from the resource.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const MetricDimensionNameSchema = Type.String({ ref: 'MetricDimensionName' })

export type MetricDimensionName = Static<typeof MetricDimensionNameSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
