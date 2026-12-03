import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  DryRunOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ReplicationJobIdSchema,
  ReplicationRunIdSchema,
  ReplicationRunLimitExceededExceptionSchema,
  StartOnDemandReplicationRunRequestSchema,
  StartOnDemandReplicationRunResponseSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024StartondemandreplicationrunModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Startondemandreplicationrun = new Elysia()
  .model({
    Description: DescriptionSchema,
    DryRunOperationException: DryRunOperationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ReplicationJobId: ReplicationJobIdSchema,
    ReplicationRunId: ReplicationRunIdSchema,
    ReplicationRunLimitExceededException: ReplicationRunLimitExceededExceptionSchema,
    StartOnDemandReplicationRunRequest: StartOnDemandReplicationRunRequestSchema,
    StartOnDemandReplicationRunResponse: StartOnDemandReplicationRunResponseSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024StartondemandreplicationrunModel.StartOnDemandReplicationRunHeaders,
      body: 'StartOnDemandReplicationRunRequest',
      response: {
        200: 'StartOnDemandReplicationRunResponse',
        480: 'InvalidParameterException',
        481: 'MissingRequiredParameterException',
        482: 'UnauthorizedOperationException',
        483: 'OperationNotPermittedException',
        484: 'ReplicationRunLimitExceededException',
        485: 'DryRunOperationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Starts an on-demand replication run for the specified replication job. This replication run starts immediately. This replication run is in addition to the ones already scheduled.</p> <p>There is a limit on the number of on-demand replications runs that you can request in a 24-hour period.</p>',
        operationId: 'StartOnDemandReplicationRun',
      },
    },
  )
