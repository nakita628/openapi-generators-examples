import { Elysia } from 'elysia'
import {
  BoxedIntegerSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ListTaskDefinitionFamiliesRequestSchema,
  ListTaskDefinitionFamiliesResponseSchema,
  ServerExceptionSchema,
  StringSchema,
  StringListSchema,
  TaskDefinitionFamilyStatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113ListtaskdefinitionfamiliesModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Listtaskdefinitionfamilies = new Elysia()
  .model({
    BoxedInteger: BoxedIntegerSchema,
    ClientException: ClientExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListTaskDefinitionFamiliesRequest: ListTaskDefinitionFamiliesRequestSchema,
    ListTaskDefinitionFamiliesResponse: ListTaskDefinitionFamiliesResponseSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
    TaskDefinitionFamilyStatus: TaskDefinitionFamilyStatusSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTaskDefinitionFamilies',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonec2containerservicev20141113ListtaskdefinitionfamiliesModel.ListTaskDefinitionFamiliesQuery,
      headers:
        XAmzTargetAmazonec2containerservicev20141113ListtaskdefinitionfamiliesModel.ListTaskDefinitionFamiliesHeaders,
      body: 'ListTaskDefinitionFamiliesRequest',
      response: {
        200: 'ListTaskDefinitionFamiliesResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          "<p>Returns a list of task definition families that are registered to your account. This list includes task definition families that no longer have any <code>ACTIVE</code> task definition revisions.</p> <p>You can filter out task definition families that don't contain any <code>ACTIVE</code> task definition revisions by setting the <code>status</code> parameter to <code>ACTIVE</code>. You can also filter the results with the <code>familyPrefix</code> parameter.</p>",
        operationId: 'ListTaskDefinitionFamilies',
      },
    },
  )
