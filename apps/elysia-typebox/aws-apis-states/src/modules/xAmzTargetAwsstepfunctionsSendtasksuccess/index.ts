import { Elysia } from 'elysia'
import {
  InvalidOutputSchema,
  InvalidTokenSchema,
  SendTaskSuccessInputSchema,
  SendTaskSuccessOutputSchema,
  SensitiveDataSchema,
  TaskDoesNotExistSchema,
  TaskTimedOutSchema,
  TaskTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsSendtasksuccessModel } from './model'

export const xAmzTargetAwsstepfunctionsSendtasksuccess = new Elysia()
  .model({
    InvalidOutput: InvalidOutputSchema,
    InvalidToken: InvalidTokenSchema,
    SendTaskSuccessInput: SendTaskSuccessInputSchema,
    SendTaskSuccessOutput: SendTaskSuccessOutputSchema,
    SensitiveData: SensitiveDataSchema,
    TaskDoesNotExist: TaskDoesNotExistSchema,
    TaskTimedOut: TaskTimedOutSchema,
    TaskToken: TaskTokenSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.SendTaskSuccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsSendtasksuccessModel.SendTaskSuccessHeaders,
    body: 'SendTaskSuccessInput',
    response: {
      200: 'SendTaskSuccessOutput',
      480: 'TaskDoesNotExist',
      481: 'InvalidOutput',
      482: 'InvalidToken',
      483: 'TaskTimedOut',
    },
    detail: {
      tags: [],
      description:
        'Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report that the task identified by the <code>taskToken</code> completed successfully.',
      operationId: 'SendTaskSuccess',
    },
  })
