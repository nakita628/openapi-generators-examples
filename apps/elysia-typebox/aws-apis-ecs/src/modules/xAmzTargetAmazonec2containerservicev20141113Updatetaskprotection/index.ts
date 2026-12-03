import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BooleanSchema,
  BoxedIntegerSchema,
  ClientExceptionSchema,
  ClusterNotFoundExceptionSchema,
  FailureSchema,
  FailuresSchema,
  InvalidParameterExceptionSchema,
  ProtectedTaskSchema,
  ProtectedTasksSchema,
  ResourceNotFoundExceptionSchema,
  ServerExceptionSchema,
  StringSchema,
  StringListSchema,
  TimestampSchema,
  UnsupportedFeatureExceptionSchema,
  UpdateTaskProtectionRequestSchema,
  UpdateTaskProtectionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113UpdatetaskprotectionModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Updatetaskprotection = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Boolean: BooleanSchema,
    BoxedInteger: BoxedIntegerSchema,
    ClientException: ClientExceptionSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    Failure: FailureSchema,
    Failures: FailuresSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProtectedTask: ProtectedTaskSchema,
    ProtectedTasks: ProtectedTasksSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Timestamp: TimestampSchema,
    UnsupportedFeatureException: UnsupportedFeatureExceptionSchema,
    UpdateTaskProtectionRequest: UpdateTaskProtectionRequestSchema,
    UpdateTaskProtectionResponse: UpdateTaskProtectionResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateTaskProtection',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113UpdatetaskprotectionModel.UpdateTaskProtectionHeaders,
      body: 'UpdateTaskProtectionRequest',
      response: {
        200: 'UpdateTaskProtectionResponse',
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
        description:
          '<p>Updates the protection status of a task. You can set <code>protectionEnabled</code> to <code>true</code> to protect your task from termination during scale-in events from <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html">Service Autoscaling</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">deployments</a>.</p> <p>Task-protection, by default, expires after 2 hours at which point Amazon ECS clears the <code>protectionEnabled</code> property making the task eligible for termination by a subsequent scale-in event.</p> <p>You can specify a custom expiration period for task protection from 1 minute to up to 2,880 minutes (48 hours). To specify the custom expiration period, set the <code>expiresInMinutes</code> property. The <code>expiresInMinutes</code> property is always reset when you invoke this operation for a task that already has <code>protectionEnabled</code> set to <code>true</code>. You can keep extending the protection expiration period of a task by invoking this operation repeatedly.</p> <p>To learn more about Amazon ECS task protection, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-scale-in-protection.html">Task scale-in protection</a> in the <i> <i>Amazon Elastic Container Service Developer Guide</i> </i>.</p> <note> <p>This operation is only supported for tasks belonging to an Amazon ECS service. Invoking this operation for a standalone task will result in an <code>TASK_NOT_VALID</code> failure. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/api_failures_messages.html">API failure reasons</a>.</p> </note> <important> <p>If you prefer to set task protection from within the container, we recommend using the <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-scale-in-protection-endpoint.html">Task scale-in protection endpoint</a>.</p> </important>',
        operationId: 'UpdateTaskProtection',
      },
    },
  )
