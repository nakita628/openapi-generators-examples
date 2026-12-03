import { Elysia } from 'elysia'
import {
  AWSServiceAccessNotEnabledExceptionSchema,
  AccessDeniedExceptionSchema,
  AwsRegionSchema,
  DependencyAccessDeniedExceptionSchema,
  GlobalQuotaSchema,
  IllegalArgumentExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
  NoSuchResourceExceptionSchema,
  PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema,
  PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema,
  QuotaCodeSchema,
  QuotaExceededExceptionSchema,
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
import { XAmzTargetServicequotasv20190624PutservicequotaincreaserequestintotemplateModel } from './model'

export const xAmzTargetServicequotasv20190624Putservicequotaincreaserequestintotemplate =
  new Elysia()
    .model({
      AWSServiceAccessNotEnabledException: AWSServiceAccessNotEnabledExceptionSchema,
      AccessDeniedException: AccessDeniedExceptionSchema,
      AwsRegion: AwsRegionSchema,
      DependencyAccessDeniedException: DependencyAccessDeniedExceptionSchema,
      GlobalQuota: GlobalQuotaSchema,
      IllegalArgumentException: IllegalArgumentExceptionSchema,
      NoAvailableOrganizationException: NoAvailableOrganizationExceptionSchema,
      NoSuchResourceException: NoSuchResourceExceptionSchema,
      PutServiceQuotaIncreaseRequestIntoTemplateRequest:
        PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema,
      PutServiceQuotaIncreaseRequestIntoTemplateResponse:
        PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema,
      QuotaCode: QuotaCodeSchema,
      QuotaExceededException: QuotaExceededExceptionSchema,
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
      '/#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetServicequotasv20190624PutservicequotaincreaserequestintotemplateModel.PutServiceQuotaIncreaseRequestIntoTemplateHeaders,
        body: 'PutServiceQuotaIncreaseRequestIntoTemplateRequest',
        response: {
          200: 'PutServiceQuotaIncreaseRequestIntoTemplateResponse',
          480: 'AccessDeniedException',
          481: 'DependencyAccessDeniedException',
          482: 'ServiceException',
          483: 'TooManyRequestsException',
          484: 'IllegalArgumentException',
          485: 'QuotaExceededException',
          486: 'NoSuchResourceException',
          487: 'AWSServiceAccessNotEnabledException',
          488: 'TemplatesNotAvailableInRegionException',
          489: 'NoAvailableOrganizationException',
        },
        detail: {
          tags: [],
          description: 'Adds a quota increase request to your quota request template.',
          operationId: 'PutServiceQuotaIncreaseRequestIntoTemplate',
        },
      },
    )
