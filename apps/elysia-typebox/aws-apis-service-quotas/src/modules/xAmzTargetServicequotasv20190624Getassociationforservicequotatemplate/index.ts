import { Elysia } from 'elysia'
import {
  AWSServiceAccessNotEnabledExceptionSchema,
  AccessDeniedExceptionSchema,
  DependencyAccessDeniedExceptionSchema,
  GetAssociationForServiceQuotaTemplateRequestSchema,
  GetAssociationForServiceQuotaTemplateResponseSchema,
  NoAvailableOrganizationExceptionSchema,
  ServiceExceptionSchema,
  ServiceQuotaTemplateAssociationStatusSchema,
  ServiceQuotaTemplateNotInUseExceptionSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624GetassociationforservicequotatemplateModel } from './model'

export const xAmzTargetServicequotasv20190624Getassociationforservicequotatemplate = new Elysia()
  .model({
    AWSServiceAccessNotEnabledException: AWSServiceAccessNotEnabledExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    DependencyAccessDeniedException: DependencyAccessDeniedExceptionSchema,
    GetAssociationForServiceQuotaTemplateRequest:
      GetAssociationForServiceQuotaTemplateRequestSchema,
    GetAssociationForServiceQuotaTemplateResponse:
      GetAssociationForServiceQuotaTemplateResponseSchema,
    NoAvailableOrganizationException: NoAvailableOrganizationExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceQuotaTemplateAssociationStatus: ServiceQuotaTemplateAssociationStatusSchema,
    ServiceQuotaTemplateNotInUseException: ServiceQuotaTemplateNotInUseExceptionSchema,
    TemplatesNotAvailableInRegionException: TemplatesNotAvailableInRegionExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetServicequotasv20190624GetassociationforservicequotatemplateModel.GetAssociationForServiceQuotaTemplateHeaders,
      body: 'GetAssociationForServiceQuotaTemplateRequest',
      response: {
        200: 'GetAssociationForServiceQuotaTemplateResponse',
        480: 'DependencyAccessDeniedException',
        481: 'ServiceQuotaTemplateNotInUseException',
        482: 'AccessDeniedException',
        483: 'ServiceException',
        484: 'TooManyRequestsException',
        485: 'AWSServiceAccessNotEnabledException',
        486: 'TemplatesNotAvailableInRegionException',
        487: 'NoAvailableOrganizationException',
      },
      detail: {
        tags: [],
        description: 'Retrieves the status of the association for the quota request template.',
        operationId: 'GetAssociationForServiceQuotaTemplate',
      },
    },
  )
