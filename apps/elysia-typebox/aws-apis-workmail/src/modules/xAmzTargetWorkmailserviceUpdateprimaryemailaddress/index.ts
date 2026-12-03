import { Elysia } from 'elysia'
import {
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  EmailAddressSchema,
  EmailAddressInUseExceptionSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  UnsupportedOperationExceptionSchema,
  UpdatePrimaryEmailAddressRequestSchema,
  UpdatePrimaryEmailAddressResponseSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceUpdateprimaryemailaddressModel } from './model'

export const xAmzTargetWorkmailserviceUpdateprimaryemailaddress = new Elysia()
  .model({
    DirectoryServiceAuthenticationFailedException:
      DirectoryServiceAuthenticationFailedExceptionSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EmailAddress: EmailAddressSchema,
    EmailAddressInUseException: EmailAddressInUseExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MailDomainNotFoundException: MailDomainNotFoundExceptionSchema,
    MailDomainStateException: MailDomainStateExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    UpdatePrimaryEmailAddressRequest: UpdatePrimaryEmailAddressRequestSchema,
    UpdatePrimaryEmailAddressResponse: UpdatePrimaryEmailAddressResponseSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceUpdateprimaryemailaddressModel.UpdatePrimaryEmailAddressHeaders,
    body: 'UpdatePrimaryEmailAddressRequest',
    response: {
      200: 'UpdatePrimaryEmailAddressResponse',
      480: 'DirectoryServiceAuthenticationFailedException',
      481: 'DirectoryUnavailableException',
      482: 'EmailAddressInUseException',
      483: 'EntityNotFoundException',
      484: 'EntityStateException',
      485: 'InvalidParameterException',
      486: 'MailDomainNotFoundException',
      487: 'MailDomainStateException',
      488: 'InvalidParameterException',
      489: 'OrganizationNotFoundException',
      490: 'OrganizationStateException',
      491: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description:
        'Updates the primary email for a user, group, or resource. The current email is moved into the list of aliases (or swapped between an existing alias and the current primary email), and the email provided in the input is promoted as the primary.',
      operationId: 'UpdatePrimaryEmailAddress',
    },
  })
