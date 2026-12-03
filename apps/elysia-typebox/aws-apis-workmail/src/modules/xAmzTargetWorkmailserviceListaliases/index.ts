import { Elysia } from 'elysia'
import {
  AliasesSchema,
  EmailAddressSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  ListAliasesRequestSchema,
  ListAliasesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListaliasesModel } from './model'

export const xAmzTargetWorkmailserviceListaliases = new Elysia()
  .model({
    Aliases: AliasesSchema,
    EmailAddress: EmailAddressSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListAliasesRequest: ListAliasesRequestSchema,
    ListAliasesResponse: ListAliasesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListAliases', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetWorkmailserviceListaliasesModel.ListAliasesQuery,
    headers: XAmzTargetWorkmailserviceListaliasesModel.ListAliasesHeaders,
    body: 'ListAliasesRequest',
    response: {
      200: 'ListAliasesResponse',
      480: 'EntityNotFoundException',
      481: 'EntityStateException',
      482: 'InvalidParameterException',
      483: 'OrganizationNotFoundException',
      484: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Creates a paginated call to list the aliases associated with a given entity.',
      operationId: 'ListAliases',
    },
  })
