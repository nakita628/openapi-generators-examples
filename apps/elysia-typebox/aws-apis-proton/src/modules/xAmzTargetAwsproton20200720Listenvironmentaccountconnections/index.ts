import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AwsAccountIdSchema,
  EnvironmentAccountConnectionArnSchema,
  EnvironmentAccountConnectionIdSchema,
  EnvironmentAccountConnectionRequesterAccountTypeSchema,
  EnvironmentAccountConnectionStatusSchema,
  EnvironmentAccountConnectionStatusListSchema,
  EnvironmentAccountConnectionSummarySchema,
  EnvironmentAccountConnectionSummaryListSchema,
  InternalServerExceptionSchema,
  ListEnvironmentAccountConnectionsInputSchema,
  ListEnvironmentAccountConnectionsOutputSchema,
  MaxPageResultsSchema,
  NextTokenSchema,
  ResourceNameSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListenvironmentaccountconnectionsModel } from './model'

export const xAmzTargetAwsproton20200720Listenvironmentaccountconnections = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AwsAccountId: AwsAccountIdSchema,
    EnvironmentAccountConnectionArn: EnvironmentAccountConnectionArnSchema,
    EnvironmentAccountConnectionId: EnvironmentAccountConnectionIdSchema,
    EnvironmentAccountConnectionRequesterAccountType:
      EnvironmentAccountConnectionRequesterAccountTypeSchema,
    EnvironmentAccountConnectionStatus: EnvironmentAccountConnectionStatusSchema,
    EnvironmentAccountConnectionStatusList: EnvironmentAccountConnectionStatusListSchema,
    EnvironmentAccountConnectionSummary: EnvironmentAccountConnectionSummarySchema,
    EnvironmentAccountConnectionSummaryList: EnvironmentAccountConnectionSummaryListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListEnvironmentAccountConnectionsInput: ListEnvironmentAccountConnectionsInputSchema,
    ListEnvironmentAccountConnectionsOutput: ListEnvironmentAccountConnectionsOutputSchema,
    MaxPageResults: MaxPageResultsSchema,
    NextToken: NextTokenSchema,
    ResourceName: ResourceNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsproton20200720ListenvironmentaccountconnectionsModel.ListEnvironmentAccountConnectionsQuery,
      headers:
        XAmzTargetAwsproton20200720ListenvironmentaccountconnectionsModel.ListEnvironmentAccountConnectionsHeaders,
      body: 'ListEnvironmentAccountConnectionsInput',
      response: {
        200: 'ListEnvironmentAccountConnectionsOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>View a list of environment account connections.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
        operationId: 'ListEnvironmentAccountConnections',
      },
    },
  )
