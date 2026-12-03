import { Elysia } from 'elysia'
import {
  AppIdSchema,
  DeleteAppRequestSchema,
  DeleteAppResponseSchema,
  ForceStopAppReplicationSchema,
  ForceTerminateAppSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024DeleteappModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Deleteapp = new Elysia()
  .model({
    AppId: AppIdSchema,
    DeleteAppRequest: DeleteAppRequestSchema,
    DeleteAppResponse: DeleteAppResponseSchema,
    ForceStopAppReplication: ForceStopAppReplicationSchema,
    ForceTerminateApp: ForceTerminateAppSchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwsservermigrationserviceV20161024DeleteappModel.DeleteAppHeaders,
      body: 'DeleteAppRequest',
      response: {
        200: 'DeleteAppResponse',
        480: 'UnauthorizedOperationException',
        481: 'InvalidParameterException',
        482: 'MissingRequiredParameterException',
        483: 'InternalError',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description:
          'Deletes the specified application. Optionally deletes the launched stack associated with the application and all Server Migration Service replication jobs for servers in the application.',
        operationId: 'DeleteApp',
      },
    },
  )
