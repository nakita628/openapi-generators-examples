import { Elysia } from 'elysia'
import {
  AcceptEnvironmentAccountConnectionInputSchema,
  AcceptEnvironmentAccountConnectionOutputSchema,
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
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720AcceptenvironmentaccountconnectionModel } from './model'

export const xAmzTargetAwsproton20200720Acceptenvironmentaccountconnection = new Elysia()
  .model({
    AcceptEnvironmentAccountConnectionInput: AcceptEnvironmentAccountConnectionInputSchema,
    AcceptEnvironmentAccountConnectionOutput: AcceptEnvironmentAccountConnectionOutputSchema,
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
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720AcceptenvironmentaccountconnectionModel.AcceptEnvironmentAccountConnectionHeaders,
      body: 'AcceptEnvironmentAccountConnectionInput',
      response: {
        200: 'AcceptEnvironmentAccountConnectionOutput',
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
          '<p>In a management account, an environment account connection request is accepted. When the environment account connection request is accepted, Proton can use the associated IAM role to provision environment infrastructure resources in the associated environment account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
        operationId: 'AcceptEnvironmentAccountConnection',
      },
    },
  )
