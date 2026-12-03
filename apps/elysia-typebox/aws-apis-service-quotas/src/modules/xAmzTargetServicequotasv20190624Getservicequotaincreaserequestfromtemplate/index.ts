import { Elysia } from 'elysia'
import {
  AWSServiceAccessNotEnabledExceptionSchema,
  AccessDeniedExceptionSchema,
  AwsRegionSchema,
  DependencyAccessDeniedExceptionSchema,
  GetServiceQuotaIncreaseRequestFromTemplateRequestSchema,
  GetServiceQuotaIncreaseRequestFromTemplateResponseSchema,
  GlobalQuotaSchema,
  IllegalArgumentExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
  NoSuchResourceExceptionSchema,
  QuotaCodeSchema,
  QuotaNameSchema,
  QuotaUnitSchema,
  QuotaValueSchema,
  ServiceCodeSchema,
  ServiceExceptionSchema,
  ServiceNameSchema,
  ServiceQuotaIncreaseRequestInTemplateSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624GetservicequotaincreaserequestfromtemplateModel } from './model'

export const xAmzTargetServicequotasv20190624Getservicequotaincreaserequestfromtemplate =
  new Elysia()
    .model({
      AWSServiceAccessNotEnabledException: AWSServiceAccessNotEnabledExceptionSchema,
      AccessDeniedException: AccessDeniedExceptionSchema,
      AwsRegion: AwsRegionSchema,
      DependencyAccessDeniedException: DependencyAccessDeniedExceptionSchema,
      GetServiceQuotaIncreaseRequestFromTemplateRequest:
        GetServiceQuotaIncreaseRequestFromTemplateRequestSchema,
      GetServiceQuotaIncreaseRequestFromTemplateResponse:
        GetServiceQuotaIncreaseRequestFromTemplateResponseSchema,
      GlobalQuota: GlobalQuotaSchema,
      IllegalArgumentException: IllegalArgumentExceptionSchema,
      NoAvailableOrganizationException: NoAvailableOrganizationExceptionSchema,
      NoSuchResourceException: NoSuchResourceExceptionSchema,
      QuotaCode: QuotaCodeSchema,
      QuotaName: QuotaNameSchema,
      QuotaUnit: QuotaUnitSchema,
      QuotaValue: QuotaValueSchema,
      ServiceCode: ServiceCodeSchema,
      ServiceException: ServiceExceptionSchema,
      ServiceName: ServiceNameSchema,
      ServiceQuotaIncreaseRequestInTemplate: ServiceQuotaIncreaseRequestInTemplateSchema,
      TemplatesNotAvailableInRegionException: TemplatesNotAvailableInRegionExceptionSchema,
      TooManyRequestsException: TooManyRequestsExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetServicequotasv20190624GetservicequotaincreaserequestfromtemplateModel.GetServiceQuotaIncreaseRequestFromTemplateHeaders,
        body: 'GetServiceQuotaIncreaseRequestFromTemplateRequest',
        response: {
          200: 'GetServiceQuotaIncreaseRequestFromTemplateResponse',
          480: 'AccessDeniedException',
          481: 'DependencyAccessDeniedException',
          482: 'ServiceException',
          483: 'TooManyRequestsException',
          484: 'NoSuchResourceException',
          485: 'IllegalArgumentException',
          486: 'AWSServiceAccessNotEnabledException',
          487: 'TemplatesNotAvailableInRegionException',
          488: 'NoAvailableOrganizationException',
        },
        detail: {
          tags: [],
          description:
            'Retrieves information about the specified quota increase request in your quota request template.',
          operationId: 'GetServiceQuotaIncreaseRequestFromTemplate',
        },
      },
    )
