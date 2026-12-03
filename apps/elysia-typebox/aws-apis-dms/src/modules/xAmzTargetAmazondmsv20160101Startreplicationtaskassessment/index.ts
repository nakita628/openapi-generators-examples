import { Elysia } from 'elysia'
import {
  IntegerSchema,
  InvalidResourceStateFaultSchema,
  LongSchema,
  MigrationTypeValueSchema,
  ReplicationTaskSchema,
  ReplicationTaskStatsSchema,
  ResourceNotFoundFaultSchema,
  StartReplicationTaskAssessmentMessageSchema,
  StartReplicationTaskAssessmentResponseSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101StartreplicationtaskassessmentModel } from './model'

export const xAmzTargetAmazondmsv20160101Startreplicationtaskassessment = new Elysia()
  .model({
    Integer: IntegerSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    Long: LongSchema,
    MigrationTypeValue: MigrationTypeValueSchema,
    ReplicationTask: ReplicationTaskSchema,
    ReplicationTaskStats: ReplicationTaskStatsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    StartReplicationTaskAssessmentMessage: StartReplicationTaskAssessmentMessageSchema,
    StartReplicationTaskAssessmentResponse: StartReplicationTaskAssessmentResponseSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101StartreplicationtaskassessmentModel.StartReplicationTaskAssessmentHeaders,
      body: 'StartReplicationTaskAssessmentMessage',
      response: {
        200: 'StartReplicationTaskAssessmentResponse',
        480: 'InvalidResourceStateFault',
        481: 'ResourceNotFoundFault',
      },
      detail: {
        tags: [],
        description:
          '<p> Starts the replication task assessment for unsupported data types in the source database. </p> <p>You can only use this operation for a task if the following conditions are true:</p> <ul> <li> <p>The task must be in the <code>stopped</code> state.</p> </li> <li> <p>The task must have successful connections to the source and target.</p> </li> </ul> <p>If either of these conditions are not met, an <code>InvalidResourceStateFault</code> error will result. </p> <p>For information about DMS task assessments, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html">Creating a task assessment report</a> in the <i>Database Migration Service User Guide</i>.</p>',
        operationId: 'StartReplicationTaskAssessment',
      },
    },
  )
