import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AwsAccountIdSchema,
  ClientTokenSchema,
  ConflictExceptionSchema,
  CreateEnvironmentAccountConnectionInputSchema,
  CreateEnvironmentAccountConnectionOutputSchema,
  EnvironmentAccountConnectionSchema,
  EnvironmentAccountConnectionArnSchema,
  EnvironmentAccountConnectionIdSchema,
  EnvironmentAccountConnectionStatusSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  RoleArnSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720CreateenvironmentaccountconnectionModel } from './model'

export const xAmzTargetAwsproton20200720Createenvironmentaccountconnection = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AwsAccountId: AwsAccountIdSchema,
    ClientToken: ClientTokenSchema,
    ConflictException: ConflictExceptionSchema,
    CreateEnvironmentAccountConnectionInput: CreateEnvironmentAccountConnectionInputSchema,
    CreateEnvironmentAccountConnectionOutput: CreateEnvironmentAccountConnectionOutputSchema,
    EnvironmentAccountConnection: EnvironmentAccountConnectionSchema,
    EnvironmentAccountConnectionArn: EnvironmentAccountConnectionArnSchema,
    EnvironmentAccountConnectionId: EnvironmentAccountConnectionIdSchema,
    EnvironmentAccountConnectionStatus: EnvironmentAccountConnectionStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    RoleArn: RoleArnSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720CreateenvironmentaccountconnectionModel.CreateEnvironmentAccountConnectionHeaders,
      body: 'CreateEnvironmentAccountConnectionInput',
      response: {
        200: 'CreateEnvironmentAccountConnectionOutput',
        480: 'ServiceQuotaExceededException',
        481: 'ValidationException',
        482: 'AccessDeniedException',
        483: 'ThrottlingException',
        484: 'ConflictException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Create an environment account connection in an environment account so that environment infrastructure resources can be provisioned in the environment account from a management account.</p> <p>An environment account connection is a secure bi-directional connection between a <i>management account</i> and an <i>environment account</i> that maintains authorization and permissions. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
        operationId: 'CreateEnvironmentAccountConnection',
      },
    },
  )
