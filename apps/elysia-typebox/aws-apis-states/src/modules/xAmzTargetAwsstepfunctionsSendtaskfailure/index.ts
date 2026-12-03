import { Elysia } from 'elysia'
import {
  InvalidTokenSchema,
  SendTaskFailureInputSchema,
  SendTaskFailureOutputSchema,
  SensitiveCauseSchema,
  SensitiveErrorSchema,
  TaskDoesNotExistSchema,
  TaskTimedOutSchema,
  TaskTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsSendtaskfailureModel } from './model'

export const xAmzTargetAwsstepfunctionsSendtaskfailure = new Elysia()
  .model({
    InvalidToken: InvalidTokenSchema,
    SendTaskFailureInput: SendTaskFailureInputSchema,
    SendTaskFailureOutput: SendTaskFailureOutputSchema,
    SensitiveCause: SensitiveCauseSchema,
    SensitiveError: SensitiveErrorSchema,
    TaskDoesNotExist: TaskDoesNotExistSchema,
    TaskTimedOut: TaskTimedOutSchema,
    TaskToken: TaskTokenSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.SendTaskFailure', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsSendtaskfailureModel.SendTaskFailureHeaders,
    body: 'SendTaskFailureInput',
    response: {
      200: 'SendTaskFailureOutput',
      480: 'TaskDoesNotExist',
      481: 'InvalidToken',
      482: 'TaskTimedOut',
    },
    detail: {
      tags: [],
      description:
        'Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report that the task identified by the <code>taskToken</code> failed.',
      operationId: 'SendTaskFailure',
    },
  })
