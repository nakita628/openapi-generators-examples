import { Elysia } from 'elysia'
import {
  DeregisterMailDomainRequestSchema,
  DeregisterMailDomainResponseSchema,
  InvalidCustomSesConfigurationExceptionSchema,
  InvalidParameterExceptionSchema,
  MailDomainInUseExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  WorkMailDomainNameSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeregistermaildomainModel } from './model'

export const xAmzTargetWorkmailserviceDeregistermaildomain = new Elysia()
  .model({
    DeregisterMailDomainRequest: DeregisterMailDomainRequestSchema,
    DeregisterMailDomainResponse: DeregisterMailDomainResponseSchema,
    InvalidCustomSesConfigurationException: InvalidCustomSesConfigurationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MailDomainInUseException: MailDomainInUseExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    WorkMailDomainName: WorkMailDomainNameSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DeregisterMailDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDeregistermaildomainModel.DeregisterMailDomainHeaders,
    body: 'DeregisterMailDomainRequest',
    response: {
      200: 'DeregisterMailDomainResponse',
      480: 'MailDomainInUseException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'InvalidParameterException',
      484: 'InvalidCustomSesConfigurationException',
    },
    detail: {
      tags: [],
      description:
        'Removes a domain from WorkMail, stops email routing to WorkMail, and removes the authorization allowing WorkMail use. SES keeps the domain because other applications may use it. You must first remove any email address used by WorkMail entities before you remove the domain.',
      operationId: 'DeregisterMailDomain',
    },
  })
