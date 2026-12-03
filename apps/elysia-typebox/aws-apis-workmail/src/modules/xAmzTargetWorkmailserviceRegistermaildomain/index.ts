import { Elysia } from 'elysia'
import {
  IdempotencyClientTokenSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  MailDomainInUseExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  RegisterMailDomainRequestSchema,
  RegisterMailDomainResponseSchema,
  WorkMailDomainNameSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceRegistermaildomainModel } from './model'

export const xAmzTargetWorkmailserviceRegistermaildomain = new Elysia()
  .model({
    IdempotencyClientToken: IdempotencyClientTokenSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MailDomainInUseException: MailDomainInUseExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    RegisterMailDomainRequest: RegisterMailDomainRequestSchema,
    RegisterMailDomainResponse: RegisterMailDomainResponseSchema,
    WorkMailDomainName: WorkMailDomainNameSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.RegisterMailDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceRegistermaildomainModel.RegisterMailDomainHeaders,
    body: 'RegisterMailDomainRequest',
    response: {
      200: 'RegisterMailDomainResponse',
      480: 'MailDomainInUseException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'LimitExceededException',
      484: 'InvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        "Registers a new domain in WorkMail and SES, and configures it for use by WorkMail. Emails received by SES for this domain are routed to the specified WorkMail organization, and WorkMail has permanent permission to use the specified domain for sending your users' emails.",
      operationId: 'RegisterMailDomain',
    },
  })
