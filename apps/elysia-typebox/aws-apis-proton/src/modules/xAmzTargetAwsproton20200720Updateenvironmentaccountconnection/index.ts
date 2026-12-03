import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AwsAccountIdSchema,
  ConflictExceptionSchema,
  EnvironmentAccountConnectionSchema,
  EnvironmentAccountConnectionArnSchema,
  EnvironmentAccountConnectionIdSchema,
  EnvironmentAccountConnectionStatusSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateEnvironmentAccountConnectionInputSchema,
  UpdateEnvironmentAccountConnectionOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720UpdateenvironmentaccountconnectionModel } from './model'

export const xAmzTargetAwsproton20200720Updateenvironmentaccountconnection = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AwsAccountId: AwsAccountIdSchema,
    ConflictException: ConflictExceptionSchema,
    EnvironmentAccountConnection: EnvironmentAccountConnectionSchema,
    EnvironmentAccountConnectionArn: EnvironmentAccountConnectionArnSchema,
    EnvironmentAccountConnectionId: EnvironmentAccountConnectionIdSchema,
    EnvironmentAccountConnectionStatus: EnvironmentAccountConnectionStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateEnvironmentAccountConnectionInput: UpdateEnvironmentAccountConnectionInputSchema,
    UpdateEnvironmentAccountConnectionOutput: UpdateEnvironmentAccountConnectionOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720UpdateenvironmentaccountconnectionModel.UpdateEnvironmentAccountConnectionHeaders,
      body: 'UpdateEnvironmentAccountConnectionInput',
      response: {
        200: 'UpdateEnvironmentAccountConnectionOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ConflictException',
        484: 'ResourceNotFoundException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>In an environment account, update an environment account connection to use a new IAM role.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
        operationId: 'UpdateEnvironmentAccountConnection',
      },
    },
  )
