import { Elysia } from 'elysia'
import {
  AWSServiceAccessNotEnabledExceptionSchema,
  AccessDeniedExceptionSchema,
  DependencyAccessDeniedExceptionSchema,
  DisassociateServiceQuotaTemplateRequestSchema,
  DisassociateServiceQuotaTemplateResponseSchema,
  NoAvailableOrganizationExceptionSchema,
  ServiceExceptionSchema,
  ServiceQuotaTemplateNotInUseExceptionSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624DisassociateservicequotatemplateModel } from './model'

export const xAmzTargetServicequotasv20190624Disassociateservicequotatemplate = new Elysia()
  .model({
    AWSServiceAccessNotEnabledException: AWSServiceAccessNotEnabledExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    DependencyAccessDeniedException: DependencyAccessDeniedExceptionSchema,
    DisassociateServiceQuotaTemplateRequest: DisassociateServiceQuotaTemplateRequestSchema,
    DisassociateServiceQuotaTemplateResponse: DisassociateServiceQuotaTemplateResponseSchema,
    NoAvailableOrganizationException: NoAvailableOrganizationExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceQuotaTemplateNotInUseException: ServiceQuotaTemplateNotInUseExceptionSchema,
    TemplatesNotAvailableInRegionException: TemplatesNotAvailableInRegionExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetServicequotasv20190624DisassociateservicequotatemplateModel.DisassociateServiceQuotaTemplateHeaders,
      body: 'DisassociateServiceQuotaTemplateRequest',
      response: {
        200: 'DisassociateServiceQuotaTemplateResponse',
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
        description:
          'Disables your quota request template. After a template is disabled, the quota increase requests in the template are not applied to new accounts in your organization. Disabling a quota request template does not apply its quota increase requests.',
        operationId: 'DisassociateServiceQuotaTemplate',
      },
    },
  )
