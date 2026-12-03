import { Elysia } from 'elysia'
import {
  AWSServiceAccessNotEnabledExceptionSchema,
  AccessDeniedExceptionSchema,
  AssociateServiceQuotaTemplateRequestSchema,
  AssociateServiceQuotaTemplateResponseSchema,
  DependencyAccessDeniedExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  ServiceExceptionSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624AssociateservicequotatemplateModel } from './model'

export const xAmzTargetServicequotasv20190624Associateservicequotatemplate = new Elysia()
  .model({
    AWSServiceAccessNotEnabledException: AWSServiceAccessNotEnabledExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssociateServiceQuotaTemplateRequest: AssociateServiceQuotaTemplateRequestSchema,
    AssociateServiceQuotaTemplateResponse: AssociateServiceQuotaTemplateResponseSchema,
    DependencyAccessDeniedException: DependencyAccessDeniedExceptionSchema,
    NoAvailableOrganizationException: NoAvailableOrganizationExceptionSchema,
    OrganizationNotInAllFeaturesModeException: OrganizationNotInAllFeaturesModeExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TemplatesNotAvailableInRegionException: TemplatesNotAvailableInRegionExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetServicequotasv20190624AssociateservicequotatemplateModel.AssociateServiceQuotaTemplateHeaders,
      body: 'AssociateServiceQuotaTemplateRequest',
      response: {
        200: 'AssociateServiceQuotaTemplateResponse',
        480: 'DependencyAccessDeniedException',
        481: 'AccessDeniedException',
        482: 'ServiceException',
        483: 'TooManyRequestsException',
        484: 'AWSServiceAccessNotEnabledException',
        485: 'OrganizationNotInAllFeaturesModeException',
        486: 'TemplatesNotAvailableInRegionException',
        487: 'NoAvailableOrganizationException',
      },
      detail: {
        tags: [],
        description:
          'Associates your quota request template with your organization. When a new account is created in your organization, the quota increase requests in the template are automatically applied to the account. You can add a quota increase request for any adjustable quota to your template.',
        operationId: 'AssociateServiceQuotaTemplate',
      },
    },
  )
