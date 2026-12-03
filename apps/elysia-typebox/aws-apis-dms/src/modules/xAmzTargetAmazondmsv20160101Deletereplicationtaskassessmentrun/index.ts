import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  DeleteReplicationTaskAssessmentRunMessageSchema,
  DeleteReplicationTaskAssessmentRunResponseSchema,
  IntegerSchema,
  InvalidResourceStateFaultSchema,
  ReplicationTaskAssessmentRunSchema,
  ReplicationTaskAssessmentRunProgressSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DeletereplicationtaskassessmentrunModel } from './model'

export const xAmzTargetAmazondmsv20160101Deletereplicationtaskassessmentrun = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    DeleteReplicationTaskAssessmentRunMessage: DeleteReplicationTaskAssessmentRunMessageSchema,
    DeleteReplicationTaskAssessmentRunResponse: DeleteReplicationTaskAssessmentRunResponseSchema,
    Integer: IntegerSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    ReplicationTaskAssessmentRun: ReplicationTaskAssessmentRunSchema,
    ReplicationTaskAssessmentRunProgress: ReplicationTaskAssessmentRunProgressSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101DeletereplicationtaskassessmentrunModel.DeleteReplicationTaskAssessmentRunHeaders,
      body: 'DeleteReplicationTaskAssessmentRunMessage',
      response: {
        200: 'DeleteReplicationTaskAssessmentRunResponse',
        480: 'AccessDeniedFault',
        481: 'ResourceNotFoundFault',
        482: 'InvalidResourceStateFault',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the record of a single premigration assessment run.</p> <p>This operation removes all metadata that DMS maintains about this assessment run. However, the operation leaves untouched all information about this assessment run that is stored in your Amazon S3 bucket.</p>',
        operationId: 'DeleteReplicationTaskAssessmentRun',
      },
    },
  )
