import { Elysia } from 'elysia'
import {
  BoxedIntegerSchema,
  ClientExceptionSchema,
  ClusterNotFoundExceptionSchema,
  DesiredStatusSchema,
  InvalidParameterExceptionSchema,
  LaunchTypeSchema,
  ListTasksRequestSchema,
  ListTasksResponseSchema,
  ServerExceptionSchema,
  ServiceNotFoundExceptionSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113ListtasksModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Listtasks = new Elysia()
  .model({
    BoxedInteger: BoxedIntegerSchema,
    ClientException: ClientExceptionSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    DesiredStatus: DesiredStatusSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LaunchType: LaunchTypeSchema,
    ListTasksRequest: ListTasksRequestSchema,
    ListTasksResponse: ListTasksResponseSchema,
    ServerException: ServerExceptionSchema,
    ServiceNotFoundException: ServiceNotFoundExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTasks',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonec2containerservicev20141113ListtasksModel.ListTasksQuery,
      headers: XAmzTargetAmazonec2containerservicev20141113ListtasksModel.ListTasksHeaders,
      body: 'ListTasksRequest',
      response: {
        200: 'ListTasksResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
        483: 'ClusterNotFoundException',
        484: 'ServiceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of tasks. You can filter the results by cluster, task definition family, container instance, launch type, what IAM principal started the task, or by the desired status of the task.</p> <p>Recently stopped tasks might appear in the returned results. </p>',
        operationId: 'ListTasks',
      },
    },
  )
