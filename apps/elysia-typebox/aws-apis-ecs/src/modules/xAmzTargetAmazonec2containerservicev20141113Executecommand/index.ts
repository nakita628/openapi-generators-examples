import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BooleanSchema,
  ClientExceptionSchema,
  ClusterNotFoundExceptionSchema,
  ExecuteCommandRequestSchema,
  ExecuteCommandResponseSchema,
  InvalidParameterExceptionSchema,
  SensitiveStringSchema,
  ServerExceptionSchema,
  SessionSchema,
  StringSchema,
  TargetNotConnectedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113ExecutecommandModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Executecommand = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Boolean: BooleanSchema,
    ClientException: ClientExceptionSchema,
    ClusterNotFoundException: ClusterNotFoundExceptionSchema,
    ExecuteCommandRequest: ExecuteCommandRequestSchema,
    ExecuteCommandResponse: ExecuteCommandResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    SensitiveString: SensitiveStringSchema,
    ServerException: ServerExceptionSchema,
    Session: SessionSchema,
    String: StringSchema,
    TargetNotConnectedException: TargetNotConnectedExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ExecuteCommand',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113ExecutecommandModel.ExecuteCommandHeaders,
      body: 'ExecuteCommandRequest',
      response: {
        200: 'ExecuteCommandResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
        483: 'AccessDeniedException',
        484: 'ClusterNotFoundException',
        485: 'TargetNotConnectedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Runs a command remotely on a container within a task.</p> <p>If you use a condition key in your IAM policy to refine the conditions for the policy statement, for example limit the actions to a specific cluster, you receive an <code>AccessDeniedException</code> when there is a mismatch between the condition key value and the corresponding parameter value.</p> <p>For information about required permissions and considerations, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-exec.html">Using Amazon ECS Exec for debugging</a> in the <i>Amazon ECS Developer Guide</i>. </p>',
        operationId: 'ExecuteCommand',
      },
    },
  )
