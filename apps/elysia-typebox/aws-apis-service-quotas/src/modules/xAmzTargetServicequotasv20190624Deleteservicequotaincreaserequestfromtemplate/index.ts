import { Elysia } from 'elysia'
import {
  AWSServiceAccessNotEnabledExceptionSchema,
  AccessDeniedExceptionSchema,
  AwsRegionSchema,
  DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema,
  DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema,
  DependencyAccessDeniedExceptionSchema,
  IllegalArgumentExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
  NoSuchResourceExceptionSchema,
  QuotaCodeSchema,
  ServiceCodeSchema,
  ServiceExceptionSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624DeleteservicequotaincreaserequestfromtemplateModel } from './model'

export const xAmzTargetServicequotasv20190624Deleteservicequotaincreaserequestfromtemplate =
  new Elysia()
    .model({
      AWSServiceAccessNotEnabledException: AWSServiceAccessNotEnabledExceptionSchema,
      AccessDeniedException: AccessDeniedExceptionSchema,
      AwsRegion: AwsRegionSchema,
      DeleteServiceQuotaIncreaseRequestFromTemplateRequest:
        DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema,
      DeleteServiceQuotaIncreaseRequestFromTemplateResponse:
        DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema,
      DependencyAccessDeniedException: DependencyAccessDeniedExceptionSchema,
      IllegalArgumentException: IllegalArgumentExceptionSchema,
      NoAvailableOrganizationException: NoAvailableOrganizationExceptionSchema,
      NoSuchResourceException: NoSuchResourceExceptionSchema,
      QuotaCode: QuotaCodeSchema,
      ServiceCode: ServiceCodeSchema,
      ServiceException: ServiceExceptionSchema,
      TemplatesNotAvailableInRegionException: TemplatesNotAvailableInRegionExceptionSchema,
      TooManyRequestsException: TooManyRequestsExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetServicequotasv20190624DeleteservicequotaincreaserequestfromtemplateModel.DeleteServiceQuotaIncreaseRequestFromTemplateHeaders,
        body: 'DeleteServiceQuotaIncreaseRequestFromTemplateRequest',
        response: {
          200: 'DeleteServiceQuotaIncreaseRequestFromTemplateResponse',
          480: 'AccessDeniedException',
          481: 'ServiceException',
          482: 'DependencyAccessDeniedException',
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
            'Deletes the quota increase request for the specified quota from your quota request template.',
          operationId: 'DeleteServiceQuotaIncreaseRequestFromTemplate',
        },
      },
    )
