import { Elysia } from 'elysia'
import {
  BoxedIntegerSchema,
  ClientExceptionSchema,
  ClusterNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  LaunchTypeSchema,
  ListServicesRequestSchema,
  ListServicesResponseSchema,
  SchedulingStrategySchema,
  ServerExceptionSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113ListservicesModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Listservices = new Elysia()
  .model({
    BoxedInteger: BoxedIntegerSchema,
    ClientException: ClientExceptionSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LaunchType: LaunchTypeSchema,
    ListServicesRequest: ListServicesRequestSchema,
    ListServicesResponse: ListServicesResponseSchema,
    SchedulingStrategy: SchedulingStrategySchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListServices',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonec2containerservicev20141113ListservicesModel.ListServicesQuery,
      headers: XAmzTargetAmazonec2containerservicev20141113ListservicesModel.ListServicesHeaders,
      body: 'ListServicesRequest',
      response: {
        200: 'ListServicesResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
        483: 'ClusterNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of services. You can filter the results by cluster, launch type, and scheduling strategy.',
        operationId: 'ListServices',
      },
    },
  )
