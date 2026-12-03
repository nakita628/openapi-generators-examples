import { Elysia } from 'elysia'
import {
  AppIdSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StopAppReplicationRequestSchema,
  StopAppReplicationResponseSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024StopappreplicationModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Stopappreplication = new Elysia()
  .model({
    AppId: AppIdSchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    StopAppReplicationRequest: StopAppReplicationRequestSchema,
    StopAppReplicationResponse: StopAppReplicationResponseSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024StopappreplicationModel.StopAppReplicationHeaders,
      body: 'StopAppReplicationRequest',
      response: {
        200: 'StopAppReplicationResponse',
        480: 'UnauthorizedOperationException',
        481: 'InvalidParameterException',
        482: 'MissingRequiredParameterException',
        483: 'InternalError',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description:
          'Stops replicating the specified application by deleting the replication job for each server in the application.',
        operationId: 'StopAppReplication',
      },
    },
  )
