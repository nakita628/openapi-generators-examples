import { Elysia } from 'elysia'
import {
  BoxedIntegerSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ListServicesByNamespaceRequestSchema,
  ListServicesByNamespaceResponseSchema,
  NamespaceNotFoundExceptionSchema,
  ServerExceptionSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113ListservicesbynamespaceModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Listservicesbynamespace = new Elysia()
  .model({
    BoxedInteger: BoxedIntegerSchema,
    ClientException: ClientExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListServicesByNamespaceRequest: ListServicesByNamespaceRequestSchema,
    ListServicesByNamespaceResponse: ListServicesByNamespaceResponseSchema,
    NamespaceNotFoundException: NamespaceNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListServicesByNamespace',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonec2containerservicev20141113ListservicesbynamespaceModel.ListServicesByNamespaceQuery,
      headers:
        XAmzTargetAmazonec2containerservicev20141113ListservicesbynamespaceModel.ListServicesByNamespaceHeaders,
      body: 'ListServicesByNamespaceRequest',
      response: {
        200: 'ListServicesByNamespaceResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
        483: 'NamespaceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'This operation lists all of the services that are associated with a Cloud Map namespace. This list might include services in different clusters. In contrast, <code>ListServices</code> can only list services in one cluster at a time. If you need to filter the list of services in a single cluster by various parameters, use <code>ListServices</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        operationId: 'ListServicesByNamespace',
      },
    },
  )
