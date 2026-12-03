import { Elysia } from 'elysia'
import {
  AppIdSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StartAppReplicationRequestSchema,
  StartAppReplicationResponseSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024StartappreplicationModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Startappreplication = new Elysia()
  .model({
    AppId: AppIdSchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    StartAppReplicationRequest: StartAppReplicationRequestSchema,
    StartAppReplicationResponse: StartAppReplicationResponseSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024StartappreplicationModel.StartAppReplicationHeaders,
      body: 'StartAppReplicationRequest',
      response: {
        200: 'StartAppReplicationResponse',
        480: 'UnauthorizedOperationException',
        481: 'InvalidParameterException',
        482: 'MissingRequiredParameterException',
        483: 'InternalError',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description:
          'Starts replicating the specified application by creating replication jobs for each server in the application.',
        operationId: 'StartAppReplication',
      },
    },
  )
