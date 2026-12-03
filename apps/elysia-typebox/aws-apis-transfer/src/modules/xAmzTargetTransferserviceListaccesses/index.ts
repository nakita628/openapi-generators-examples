import { Elysia } from 'elysia'
import {
  ExternalIdSchema,
  HomeDirectorySchema,
  HomeDirectoryTypeSchema,
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListAccessesRequestSchema,
  ListAccessesResponseSchema,
  ListedAccessSchema,
  ListedAccessesSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  RoleSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceListaccessesModel } from './model'

export const xAmzTargetTransferserviceListaccesses = new Elysia()
  .model({
    ExternalId: ExternalIdSchema,
    HomeDirectory: HomeDirectorySchema,
    HomeDirectoryType: HomeDirectoryTypeSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListAccessesRequest: ListAccessesRequestSchema,
    ListAccessesResponse: ListAccessesResponseSchema,
    ListedAccess: ListedAccessSchema,
    ListedAccesses: ListedAccessesSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Role: RoleSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.ListAccesses', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTransferserviceListaccessesModel.ListAccessesQuery,
    headers: XAmzTargetTransferserviceListaccessesModel.ListAccessesHeaders,
    body: 'ListAccessesRequest',
    response: {
      200: 'ListAccessesResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Lists the details for all the accesses you have on your server.',
      operationId: 'ListAccesses',
    },
  })
