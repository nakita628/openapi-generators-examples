import { Elysia } from 'elysia'
import {
  BoxedIntegerSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ListTaskDefinitionsRequestSchema,
  ListTaskDefinitionsResponseSchema,
  ServerExceptionSchema,
  SortOrderSchema,
  StringSchema,
  StringListSchema,
  TaskDefinitionStatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113ListtaskdefinitionsModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Listtaskdefinitions = new Elysia()
  .model({
    BoxedInteger: BoxedIntegerSchema,
    ClientException: ClientExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListTaskDefinitionsRequest: ListTaskDefinitionsRequestSchema,
    ListTaskDefinitionsResponse: ListTaskDefinitionsResponseSchema,
    ServerException: ServerExceptionSchema,
    SortOrder: SortOrderSchema,
    String: StringSchema,
    StringList: StringListSchema,
    TaskDefinitionStatus: TaskDefinitionStatusSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTaskDefinitions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonec2containerservicev20141113ListtaskdefinitionsModel.ListTaskDefinitionsQuery,
      headers:
        XAmzTargetAmazonec2containerservicev20141113ListtaskdefinitionsModel.ListTaskDefinitionsHeaders,
      body: 'ListTaskDefinitionsRequest',
      response: {
        200: 'ListTaskDefinitionsResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of task definitions that are registered to your account. You can filter the results by family name with the <code>familyPrefix</code> parameter or by status with the <code>status</code> parameter.',
        operationId: 'ListTaskDefinitions',
      },
    },
  )
