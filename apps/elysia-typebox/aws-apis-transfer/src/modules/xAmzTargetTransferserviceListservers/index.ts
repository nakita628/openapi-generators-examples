import { Elysia } from 'elysia'
import {
  ArnSchema,
  DomainSchema,
  EndpointTypeSchema,
  IdentityProviderTypeSchema,
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListServersRequestSchema,
  ListServersResponseSchema,
  ListedServerSchema,
  ListedServersSchema,
  MaxResultsSchema,
  NextTokenSchema,
  RoleSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  StateSchema,
  UserCountSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceListserversModel } from './model'

export const xAmzTargetTransferserviceListservers = new Elysia()
  .model({
    Arn: ArnSchema,
    Domain: DomainSchema,
    EndpointType: EndpointTypeSchema,
    IdentityProviderType: IdentityProviderTypeSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListServersRequest: ListServersRequestSchema,
    ListServersResponse: ListServersResponseSchema,
    ListedServer: ListedServerSchema,
    ListedServers: ListedServersSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Role: RoleSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    State: StateSchema,
    UserCount: UserCountSchema,
  })
  .post('/#X-Amz-Target=TransferService.ListServers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTransferserviceListserversModel.ListServersQuery,
    headers: XAmzTargetTransferserviceListserversModel.ListServersHeaders,
    body: 'ListServersRequest',
    response: {
      200: 'ListServersResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Lists the file transfer protocol-enabled servers that are associated with your Amazon Web Services account.',
      operationId: 'ListServers',
    },
  })
