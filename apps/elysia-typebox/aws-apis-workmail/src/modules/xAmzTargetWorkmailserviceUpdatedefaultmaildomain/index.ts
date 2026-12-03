import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  UpdateDefaultMailDomainRequestSchema,
  UpdateDefaultMailDomainResponseSchema,
  WorkMailDomainNameSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceUpdatedefaultmaildomainModel } from './model'

export const xAmzTargetWorkmailserviceUpdatedefaultmaildomain = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    MailDomainNotFoundException: MailDomainNotFoundExceptionSchema,
    MailDomainStateException: MailDomainStateExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    UpdateDefaultMailDomainRequest: UpdateDefaultMailDomainRequestSchema,
    UpdateDefaultMailDomainResponse: UpdateDefaultMailDomainResponseSchema,
    WorkMailDomainName: WorkMailDomainNameSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceUpdatedefaultmaildomainModel.UpdateDefaultMailDomainHeaders,
    body: 'UpdateDefaultMailDomainRequest',
    response: {
      200: 'UpdateDefaultMailDomainResponse',
      480: 'MailDomainNotFoundException',
      481: 'MailDomainStateException',
      482: 'OrganizationNotFoundException',
      483: 'OrganizationStateException',
      484: 'InvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        'Updates the default mail domain for an organization. The default mail domain is used by the WorkMail AWS Console to suggest an email address when enabling a mail user. You can only have one default domain.',
      operationId: 'UpdateDefaultMailDomain',
    },
  })
