import { Elysia } from 'elysia'
import {
  InvalidTokenSchema,
  SendTaskHeartbeatInputSchema,
  SendTaskHeartbeatOutputSchema,
  TaskDoesNotExistSchema,
  TaskTimedOutSchema,
  TaskTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsSendtaskheartbeatModel } from './model'

export const xAmzTargetAwsstepfunctionsSendtaskheartbeat = new Elysia()
  .model({
    InvalidToken: InvalidTokenSchema,
    SendTaskHeartbeatInput: SendTaskHeartbeatInputSchema,
    SendTaskHeartbeatOutput: SendTaskHeartbeatOutputSchema,
    TaskDoesNotExist: TaskDoesNotExistSchema,
    TaskTimedOut: TaskTimedOutSchema,
    TaskToken: TaskTokenSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsSendtaskheartbeatModel.SendTaskHeartbeatHeaders,
    body: 'SendTaskHeartbeatInput',
    response: {
      200: 'SendTaskHeartbeatOutput',
      480: 'TaskDoesNotExist',
      481: 'InvalidToken',
      482: 'TaskTimedOut',
    },
    detail: {
      tags: [],
      description:
        '<p>Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report to Step Functions that the task represented by the specified <code>taskToken</code> is still making progress. This action resets the <code>Heartbeat</code> clock. The <code>Heartbeat</code> threshold is specified in the state machine\'s Amazon States Language definition (<code>HeartbeatSeconds</code>). This action does not in itself create an event in the execution history. However, if the task times out, the execution history contains an <code>ActivityTimedOut</code> entry for activities, or a <code>TaskTimedOut</code> entry for for tasks using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-sync">job run</a> or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern.</p> <note> <p>The <code>Timeout</code> of a task, defined in the state machine\'s Amazon States Language definition, is its maximum allowed duration, regardless of the number of <a>SendTaskHeartbeat</a> requests received. Use <code>HeartbeatSeconds</code> to configure the timeout interval for heartbeats.</p> </note>',
      operationId: 'SendTaskHeartbeat',
    },
  })
