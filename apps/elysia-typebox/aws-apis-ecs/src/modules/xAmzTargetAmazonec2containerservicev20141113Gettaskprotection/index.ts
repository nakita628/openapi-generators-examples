import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BooleanSchema,
  ClientExceptionSchema,
  ClusterNotFoundExceptionSchema,
  FailureSchema,
  FailuresSchema,
  GetTaskProtectionRequestSchema,
  GetTaskProtectionResponseSchema,
  InvalidParameterExceptionSchema,
  ProtectedTaskSchema,
  ProtectedTasksSchema,
  ResourceNotFoundExceptionSchema,
  ServerExceptionSchema,
  StringSchema,
  StringListSchema,
  TimestampSchema,
  UnsupportedFeatureExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113GettaskprotectionModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Gettaskprotection = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Boolean: BooleanSchema,
    ClientException: ClientExceptionSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    Failure: FailureSchema,
    Failures: FailuresSchema,
    GetTaskProtectionRequest: GetTaskProtectionRequestSchema,
    GetTaskProtectionResponse: GetTaskProtectionResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProtectedTask: ProtectedTaskSchema,
    ProtectedTasks: ProtectedTasksSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Timestamp: TimestampSchema,
    UnsupportedFeatureException: UnsupportedFeatureExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.GetTaskProtection',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113GettaskprotectionModel.GetTaskProtectionHeaders,
      body: 'GetTaskProtectionRequest',
      response: {
        200: 'GetTaskProtectionResponse',
        480: 'AccessDeniedException',
        481: 'ClientException',
        482: 'ClusterNotFoundException',
        483: 'InvalidParameterException',
        484: 'ResourceNotFoundException',
        485: 'ServerException',
        486: 'UnsupportedFeatureException',
      },
      detail: {
        tags: [],
        description: 'Retrieves the protection status of tasks in an Amazon ECS service.',
        operationId: 'GetTaskProtection',
      },
    },
  )
