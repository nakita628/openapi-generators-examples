import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AwsAccountIdSchema,
  EnvironmentAccountConnectionSchema,
  EnvironmentAccountConnectionArnSchema,
  EnvironmentAccountConnectionIdSchema,
  EnvironmentAccountConnectionStatusSchema,
  GetEnvironmentAccountConnectionInputSchema,
  GetEnvironmentAccountConnectionOutputSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetenvironmentaccountconnectionModel } from './model'

export const xAmzTargetAwsproton20200720Getenvironmentaccountconnection = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AwsAccountId: AwsAccountIdSchema,
    EnvironmentAccountConnection: EnvironmentAccountConnectionSchema,
    EnvironmentAccountConnectionArn: EnvironmentAccountConnectionArnSchema,
    EnvironmentAccountConnectionId: EnvironmentAccountConnectionIdSchema,
    EnvironmentAccountConnectionStatus: EnvironmentAccountConnectionStatusSchema,
    GetEnvironmentAccountConnectionInput: GetEnvironmentAccountConnectionInputSchema,
    GetEnvironmentAccountConnectionOutput: GetEnvironmentAccountConnectionOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720GetenvironmentaccountconnectionModel.GetEnvironmentAccountConnectionHeaders,
      body: 'GetEnvironmentAccountConnectionInput',
      response: {
        200: 'GetEnvironmentAccountConnectionOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>In an environment account, get the detailed data for an environment account connection.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
        operationId: 'GetEnvironmentAccountConnection',
      },
    },
  )
