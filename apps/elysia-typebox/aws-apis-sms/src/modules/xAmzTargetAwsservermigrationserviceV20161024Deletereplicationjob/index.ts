import { Elysia } from 'elysia'
import {
  DeleteReplicationJobRequestSchema,
  DeleteReplicationJobResponseSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ReplicationJobIdSchema,
  ReplicationJobNotFoundExceptionSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024DeletereplicationjobModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Deletereplicationjob = new Elysia()
  .model({
    DeleteReplicationJobRequest: DeleteReplicationJobRequestSchema,
    DeleteReplicationJobResponse: DeleteReplicationJobResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ReplicationJobId: ReplicationJobIdSchema,
    ReplicationJobNotFoundException: ReplicationJobNotFoundExceptionSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024DeletereplicationjobModel.DeleteReplicationJobHeaders,
      body: 'DeleteReplicationJobRequest',
      response: {
        200: 'DeleteReplicationJobResponse',
        480: 'InvalidParameterException',
        481: 'MissingRequiredParameterException',
        482: 'UnauthorizedOperationException',
        483: 'OperationNotPermittedException',
        484: 'ReplicationJobNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the specified replication job.</p> <p>After you delete a replication job, there are no further replication runs. Amazon Web Services deletes the contents of the Amazon S3 bucket used to store Server Migration Service artifacts. The AMIs created by the replication runs are not deleted.</p>',
        operationId: 'DeleteReplicationJob',
      },
    },
  )
