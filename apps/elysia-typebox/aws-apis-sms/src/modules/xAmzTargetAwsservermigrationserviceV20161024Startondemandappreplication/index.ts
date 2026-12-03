import { Elysia } from 'elysia'
import {
  AppIdSchema,
  DescriptionSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StartOnDemandAppReplicationRequestSchema,
  StartOnDemandAppReplicationResponseSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024StartondemandappreplicationModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Startondemandappreplication = new Elysia()
  .model({
    AppId: AppIdSchema,
    Description: DescriptionSchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    StartOnDemandAppReplicationRequest: StartOnDemandAppReplicationRequestSchema,
    StartOnDemandAppReplicationResponse: StartOnDemandAppReplicationResponseSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024StartondemandappreplicationModel.StartOnDemandAppReplicationHeaders,
      body: 'StartOnDemandAppReplicationRequest',
      response: {
        200: 'StartOnDemandAppReplicationResponse',
        480: 'UnauthorizedOperationException',
        481: 'InvalidParameterException',
        482: 'MissingRequiredParameterException',
        483: 'InternalError',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description: 'Starts an on-demand replication run for the specified application.',
        operationId: 'StartOnDemandAppReplication',
      },
    },
  )
