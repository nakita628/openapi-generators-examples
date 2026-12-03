import { Elysia } from 'elysia'
import {
  ArnSchema,
  BilledDurationSchema,
  BilledMemoryUsedSchema,
  BillingDetailsSchema,
  CloudWatchEventsExecutionDataDetailsSchema,
  InvalidArnSchema,
  InvalidExecutionInputSchema,
  InvalidNameSchema,
  NameSchema,
  SensitiveCauseSchema,
  SensitiveDataSchema,
  SensitiveErrorSchema,
  StartSyncExecutionInputSchema,
  StartSyncExecutionOutputSchema,
  StateMachineDeletingSchema,
  StateMachineDoesNotExistSchema,
  StateMachineTypeNotSupportedSchema,
  SyncExecutionStatusSchema,
  TimestampSchema,
  TraceHeaderSchema,
  IncludedDetailsSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsStartsyncexecutionModel } from './model'

export const xAmzTargetAwsstepfunctionsStartsyncexecution = new Elysia()
  .model({
    Arn: ArnSchema,
    BilledDuration: BilledDurationSchema,
    BilledMemoryUsed: BilledMemoryUsedSchema,
    BillingDetails: BillingDetailsSchema,
    CloudWatchEventsExecutionDataDetails: CloudWatchEventsExecutionDataDetailsSchema,
    InvalidArn: InvalidArnSchema,
    InvalidExecutionInput: InvalidExecutionInputSchema,
    InvalidName: InvalidNameSchema,
    Name: NameSchema,
    SensitiveCause: SensitiveCauseSchema,
    SensitiveData: SensitiveDataSchema,
    SensitiveError: SensitiveErrorSchema,
    StartSyncExecutionInput: StartSyncExecutionInputSchema,
    StartSyncExecutionOutput: StartSyncExecutionOutputSchema,
    StateMachineDeleting: StateMachineDeletingSchema,
    StateMachineDoesNotExist: StateMachineDoesNotExistSchema,
    StateMachineTypeNotSupported: StateMachineTypeNotSupportedSchema,
    SyncExecutionStatus: SyncExecutionStatusSchema,
    Timestamp: TimestampSchema,
    TraceHeader: TraceHeaderSchema,
    IncludedDetails: IncludedDetailsSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.StartSyncExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsStartsyncexecutionModel.StartSyncExecutionHeaders,
    body: 'StartSyncExecutionInput',
    response: {
      200: 'StartSyncExecutionOutput',
      480: 'InvalidArn',
      481: 'InvalidExecutionInput',
      482: 'InvalidName',
      483: 'StateMachineDoesNotExist',
      484: 'StateMachineDeleting',
      485: 'StateMachineTypeNotSupported',
    },
    detail: {
      tags: [],
      description:
        "<p>Starts a Synchronous Express state machine execution. <code>StartSyncExecution</code> is not available for <code>STANDARD</code> workflows.</p> <note> <p> <code>StartSyncExecution</code> will return a <code>200 OK</code> response, even if your execution fails, because the status code in the API response doesn't reflect function errors. Error codes are reserved for errors that prevent your execution from running, such as permissions errors, limit errors, or issues with your state machine code and configuration. </p> </note> <note> <p>This API action isn't logged in CloudTrail.</p> </note>",
      operationId: 'StartSyncExecution',
    },
  })
