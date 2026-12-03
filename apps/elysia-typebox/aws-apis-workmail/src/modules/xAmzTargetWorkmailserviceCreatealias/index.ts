import { Elysia } from 'elysia'
import {
  CreateAliasRequestSchema,
  CreateAliasResponseSchema,
  EmailAddressSchema,
  EmailAddressInUseExceptionSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceCreatealiasModel } from './model'

export const xAmzTargetWorkmailserviceCreatealias = new Elysia()
  .model({
    CreateAliasRequest: CreateAliasRequestSchema,
    CreateAliasResponse: CreateAliasResponseSchema,
    EmailAddress: EmailAddressSchema,
    EmailAddressInUseException: EmailAddressInUseExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MailDomainNotFoundException: MailDomainNotFoundExceptionSchema,
    MailDomainStateException: MailDomainStateExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.CreateAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceCreatealiasModel.CreateAliasHeaders,
    body: 'CreateAliasRequest',
    response: {
      200: 'CreateAliasResponse',
      480: 'EmailAddressInUseException',
      481: 'EntityNotFoundException',
      482: 'EntityStateException',
      483: 'InvalidParameterException',
      484: 'MailDomainNotFoundException',
      485: 'MailDomainStateException',
      486: 'OrganizationNotFoundException',
      487: 'OrganizationStateException',
      488: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Adds an alias to the set of a given member (user or group) of WorkMail.',
      operationId: 'CreateAlias',
    },
  })
