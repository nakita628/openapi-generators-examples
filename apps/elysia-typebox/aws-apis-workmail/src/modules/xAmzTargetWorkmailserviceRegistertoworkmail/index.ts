import { Elysia } from 'elysia'
import {
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  EmailAddressSchema,
  EmailAddressInUseExceptionSchema,
  EntityAlreadyRegisteredExceptionSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  RegisterToWorkMailRequestSchema,
  RegisterToWorkMailResponseSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceRegistertoworkmailModel } from './model'

export const xAmzTargetWorkmailserviceRegistertoworkmail = new Elysia()
  .model({
    DirectoryServiceAuthenticationFailedException:
      DirectoryServiceAuthenticationFailedExceptionSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EmailAddress: EmailAddressSchema,
    EmailAddressInUseException: EmailAddressInUseExceptionSchema,
    EntityAlreadyRegisteredException: EntityAlreadyRegisteredExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MailDomainNotFoundException: MailDomainNotFoundExceptionSchema,
    MailDomainStateException: MailDomainStateExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    RegisterToWorkMailRequest: RegisterToWorkMailRequestSchema,
    RegisterToWorkMailResponse: RegisterToWorkMailResponseSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.RegisterToWorkMail', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceRegistertoworkmailModel.RegisterToWorkMailHeaders,
    body: 'RegisterToWorkMailRequest',
    response: {
      200: 'RegisterToWorkMailResponse',
      480: 'DirectoryServiceAuthenticationFailedException',
      481: 'DirectoryUnavailableException',
      482: 'EmailAddressInUseException',
      483: 'EntityNotFoundException',
      484: 'EntityStateException',
      485: 'EntityAlreadyRegisteredException',
      486: 'InvalidParameterException',
      487: 'MailDomainNotFoundException',
      488: 'MailDomainStateException',
      489: 'OrganizationNotFoundException',
      490: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Registers an existing and disabled user, group, or resource for WorkMail use by associating a mailbox and calendaring capabilities. It performs no change if the user, group, or resource is enabled and fails if the user, group, or resource is deleted. This operation results in the accumulation of costs. For more information, see <a href="https://aws.amazon.com/workmail/pricing">Pricing</a>. The equivalent console functionality for this operation is <i>Enable</i>.</p> <p>Users can either be created by calling the <a>CreateUser</a> API operation or they can be synchronized from your directory. For more information, see <a>DeregisterFromWorkMail</a>.</p>',
      operationId: 'RegisterToWorkMail',
    },
  })
