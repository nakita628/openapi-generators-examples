import { Elysia } from 'elysia'
import {
  BoxedIntegerSchema,
  ClientExceptionSchema,
  ClusterNotFoundExceptionSchema,
  ContainerInstanceStatusSchema,
  InvalidParameterExceptionSchema,
  ListContainerInstancesRequestSchema,
  ListContainerInstancesResponseSchema,
  ServerExceptionSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113ListcontainerinstancesModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Listcontainerinstances = new Elysia()
  .model({
    BoxedInteger: BoxedIntegerSchema,
    ClientException: ClientExceptionSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    ContainerInstanceStatus: ContainerInstanceStatusSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListContainerInstancesRequest: ListContainerInstancesRequestSchema,
    ListContainerInstancesResponse: ListContainerInstancesResponseSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListContainerInstances',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonec2containerservicev20141113ListcontainerinstancesModel.ListContainerInstancesQuery,
      headers:
        XAmzTargetAmazonec2containerservicev20141113ListcontainerinstancesModel.ListContainerInstancesHeaders,
      body: 'ListContainerInstancesRequest',
      response: {
        200: 'ListContainerInstancesResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
        483: 'ClusterNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of container instances in a specified cluster. You can filter the results of a <code>ListContainerInstances</code> operation with cluster query language statements inside the <code>filter</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        operationId: 'ListContainerInstances',
      },
    },
  )
