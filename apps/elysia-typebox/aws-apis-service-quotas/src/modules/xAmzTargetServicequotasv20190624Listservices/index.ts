import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  IllegalArgumentExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListServicesRequestSchema,
  ListServicesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ServiceCodeSchema,
  ServiceExceptionSchema,
  ServiceInfoSchema,
  ServiceInfoListDefinitionSchema,
  ServiceNameSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624ListservicesModel } from './model'

export const xAmzTargetServicequotasv20190624Listservices = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    IllegalArgumentException: IllegalArgumentExceptionSchema,
    InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
    ListServicesRequest: ListServicesRequestSchema,
    ListServicesResponse: ListServicesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ServiceCode: ServiceCodeSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceInfo: ServiceInfoSchema,
    ServiceInfoListDefinition: ServiceInfoListDefinitionSchema,
    ServiceName: ServiceNameSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=ServiceQuotasV20190624.ListServices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetServicequotasv20190624ListservicesModel.ListServicesQuery,
    headers: XAmzTargetServicequotasv20190624ListservicesModel.ListServicesHeaders,
    body: 'ListServicesRequest',
    response: {
      200: 'ListServicesResponse',
      480: 'AccessDeniedException',
      481: 'IllegalArgumentException',
      482: 'InvalidPaginationTokenException',
      483: 'ServiceException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Lists the names and codes for the services integrated with Service Quotas.',
      operationId: 'ListServices',
    },
  })
