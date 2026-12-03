import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  CancelReplicationTaskAssessmentRunMessageSchema,
  CancelReplicationTaskAssessmentRunResponseSchema,
  IntegerSchema,
  InvalidResourceStateFaultSchema,
  ReplicationTaskAssessmentRunSchema,
  ReplicationTaskAssessmentRunProgressSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101CancelreplicationtaskassessmentrunModel } from './model'

export const xAmzTargetAmazondmsv20160101Cancelreplicationtaskassessmentrun = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    CancelReplicationTaskAssessmentRunMessage: CancelReplicationTaskAssessmentRunMessageSchema,
    CancelReplicationTaskAssessmentRunResponse: CancelReplicationTaskAssessmentRunResponseSchema,
    Integer: IntegerSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    ReplicationTaskAssessmentRun: ReplicationTaskAssessmentRunSchema,
    ReplicationTaskAssessmentRunProgress: ReplicationTaskAssessmentRunProgressSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101CancelreplicationtaskassessmentrunModel.CancelReplicationTaskAssessmentRunHeaders,
      body: 'CancelReplicationTaskAssessmentRunMessage',
      response: {
        200: 'CancelReplicationTaskAssessmentRunResponse',
        480: 'AccessDeniedFault',
        481: 'ResourceNotFoundFault',
        482: 'InvalidResourceStateFault',
      },
      detail: {
        tags: [],
        description:
          "<p>Cancels a single premigration assessment run.</p> <p>This operation prevents any individual assessments from running if they haven't started running. It also attempts to cancel any individual assessments that are currently running.</p>",
        operationId: 'CancelReplicationTaskAssessmentRun',
      },
    },
  )
