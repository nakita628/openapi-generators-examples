import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AwsAccountIdSchema,
  ConflictExceptionSchema,
  DeleteEnvironmentAccountConnectionInputSchema,
  DeleteEnvironmentAccountConnectionOutputSchema,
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
import { XAmzTargetAwsproton20200720DeleteenvironmentaccountconnectionModel } from './model'

export const xAmzTargetAwsproton20200720Deleteenvironmentaccountconnection = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AwsAccountId: AwsAccountIdSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteEnvironmentAccountConnectionInput: DeleteEnvironmentAccountConnectionInputSchema,
    DeleteEnvironmentAccountConnectionOutput: DeleteEnvironmentAccountConnectionOutputSchema,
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
    '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720DeleteenvironmentaccountconnectionModel.DeleteEnvironmentAccountConnectionHeaders,
      body: 'DeleteEnvironmentAccountConnectionInput',
      response: {
        200: 'DeleteEnvironmentAccountConnectionOutput',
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
          '<p>In an environment account, delete an environment account connection.</p> <p>After you delete an environment account connection that’s in use by an Proton environment, Proton <i>can’t</i> manage the environment infrastructure resources until a new environment account connection is accepted for the environment account and associated environment. You\'re responsible for cleaning up provisioned resources that remain without an environment connection.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
        operationId: 'DeleteEnvironmentAccountConnection',
      },
    },
  )
