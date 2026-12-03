import { Elysia } from 'elysia'
import {
  ActivityDoesNotExistSchema,
  ActivityWorkerLimitExceededSchema,
  ArnSchema,
  GetActivityTaskInputSchema,
  GetActivityTaskOutputSchema,
  InvalidArnSchema,
  NameSchema,
  SensitiveDataJobInputSchema,
  TaskTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsGetactivitytaskModel } from './model'

export const xAmzTargetAwsstepfunctionsGetactivitytask = new Elysia()
  .model({
    ActivityDoesNotExist: ActivityDoesNotExistSchema,
    ActivityWorkerLimitExceeded: ActivityWorkerLimitExceededSchema,
    Arn: ArnSchema,
    GetActivityTaskInput: GetActivityTaskInputSchema,
    GetActivityTaskOutput: GetActivityTaskOutputSchema,
    InvalidArn: InvalidArnSchema,
    Name: NameSchema,
    SensitiveDataJobInput: SensitiveDataJobInputSchema,
    TaskToken: TaskTokenSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.GetActivityTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsGetactivitytaskModel.GetActivityTaskHeaders,
    body: 'GetActivityTaskInput',
    response: {
      200: 'GetActivityTaskOutput',
      480: 'ActivityDoesNotExist',
      481: 'ActivityWorkerLimitExceeded',
      482: 'InvalidArn',
    },
    detail: {
      tags: [],
      description:
        '<p>Used by workers to retrieve a task (with the specified activity ARN) which has been scheduled for execution by a running state machine. This initiates a long poll, where the service holds the HTTP connection open and responds as soon as a task becomes available (i.e. an execution of a task of this type is needed.) The maximum time the service holds on to the request before responding is 60 seconds. If no task is available within 60 seconds, the poll returns a <code>taskToken</code> with a null string.</p> <note> <p>This API action isn\'t logged in CloudTrail.</p> </note> <important> <p>Workers should set their client side socket timeout to at least 65 seconds (5 seconds higher than the maximum time the service may hold the poll request).</p> <p>Polling with <code>GetActivityTask</code> can cause latency in some implementations. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/bp-activity-pollers.html">Avoid Latency When Polling for Activity Tasks</a> in the Step Functions Developer Guide.</p> </important>',
      operationId: 'GetActivityTask',
    },
  })
