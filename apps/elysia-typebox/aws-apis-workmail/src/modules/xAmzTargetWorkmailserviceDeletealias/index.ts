import { Elysia } from 'elysia'
import {
  DeleteAliasRequestSchema,
  DeleteAliasResponseSchema,
  EmailAddressSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeletealiasModel } from './model'

export const xAmzTargetWorkmailserviceDeletealias = new Elysia()
  .model({
    DeleteAliasRequest: DeleteAliasRequestSchema,
    DeleteAliasResponse: DeleteAliasResponseSchema,
    EmailAddress: EmailAddressSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DeleteAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDeletealiasModel.DeleteAliasHeaders,
    body: 'DeleteAliasRequest',
    response: {
      200: 'DeleteAliasResponse',
      480: 'EntityNotFoundException',
      481: 'EntityStateException',
      482: 'InvalidParameterException',
      483: 'OrganizationNotFoundException',
      484: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Remove one or more specified aliases from a set of aliases for a given user.',
      operationId: 'DeleteAlias',
    },
  })
