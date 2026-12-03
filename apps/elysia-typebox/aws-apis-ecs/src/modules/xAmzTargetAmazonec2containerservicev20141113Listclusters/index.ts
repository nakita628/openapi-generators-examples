import { Elysia } from 'elysia'
import {
  BoxedIntegerSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ListClustersRequestSchema,
  ListClustersResponseSchema,
  ServerExceptionSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113ListclustersModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Listclusters = new Elysia()
  .model({
    BoxedInteger: BoxedIntegerSchema,
    ClientException: ClientExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListClustersRequest: ListClustersRequestSchema,
    ListClustersResponse: ListClustersResponseSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListClusters',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonec2containerservicev20141113ListclustersModel.ListClustersQuery,
      headers: XAmzTargetAmazonec2containerservicev20141113ListclustersModel.ListClustersHeaders,
      body: 'ListClustersRequest',
      response: {
        200: 'ListClustersResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description: 'Returns a list of existing clusters.',
        operationId: 'ListClusters',
      },
    },
  )
