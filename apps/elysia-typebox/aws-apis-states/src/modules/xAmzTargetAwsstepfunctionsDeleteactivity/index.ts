import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeleteActivityInputSchema,
  DeleteActivityOutputSchema,
  InvalidArnSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsDeleteactivityModel } from './model'

export const xAmzTargetAwsstepfunctionsDeleteactivity = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteActivityInput: DeleteActivityInputSchema,
    DeleteActivityOutput: DeleteActivityOutputSchema,
    InvalidArn: InvalidArnSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.DeleteActivity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsDeleteactivityModel.DeleteActivityHeaders,
    body: 'DeleteActivityInput',
    response: { 200: 'DeleteActivityOutput', 480: 'InvalidArn' },
    detail: { tags: [], description: 'Deletes an activity.', operationId: 'DeleteActivity' },
  })
