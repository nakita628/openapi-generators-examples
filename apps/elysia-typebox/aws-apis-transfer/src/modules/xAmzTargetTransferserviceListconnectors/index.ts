import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConnectorIdSchema,
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListConnectorsRequestSchema,
  ListConnectorsResponseSchema,
  ListedConnectorSchema,
  ListedConnectorsSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceListconnectorsModel } from './model'

export const xAmzTargetTransferserviceListconnectors = new Elysia()
  .model({
    Arn: ArnSchema,
    ConnectorId: ConnectorIdSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListConnectorsRequest: ListConnectorsRequestSchema,
    ListConnectorsResponse: ListConnectorsResponseSchema,
    ListedConnector: ListedConnectorSchema,
    ListedConnectors: ListedConnectorsSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Url: UrlSchema,
  })
  .post('/#X-Amz-Target=TransferService.ListConnectors', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTransferserviceListconnectorsModel.ListConnectorsQuery,
    headers: XAmzTargetTransferserviceListconnectorsModel.ListConnectorsHeaders,
    body: 'ListConnectorsRequest',
    response: {
      200: 'ListConnectorsResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Lists the connectors for the specified Region.',
      operationId: 'ListConnectors',
    },
  })
