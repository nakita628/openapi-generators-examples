import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidTokenSchema,
  ListStateMachinesInputSchema,
  ListStateMachinesOutputSchema,
  NameSchema,
  PageSizeSchema,
  PageTokenSchema,
  StateMachineListSchema,
  StateMachineListItemSchema,
  StateMachineTypeSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsListstatemachinesModel } from './model'

export const xAmzTargetAwsstepfunctionsListstatemachines = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidToken: InvalidTokenSchema,
    ListStateMachinesInput: ListStateMachinesInputSchema,
    ListStateMachinesOutput: ListStateMachinesOutputSchema,
    Name: NameSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    StateMachineList: StateMachineListSchema,
    StateMachineListItem: StateMachineListItemSchema,
    StateMachineType: StateMachineTypeSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.ListStateMachines', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsstepfunctionsListstatemachinesModel.ListStateMachinesQuery,
    headers: XAmzTargetAwsstepfunctionsListstatemachinesModel.ListStateMachinesHeaders,
    body: 'ListStateMachinesInput',
    response: { 200: 'ListStateMachinesOutput', 480: 'InvalidToken' },
    detail: {
      tags: [],
      description:
        '<p>Lists the existing state machines.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
      operationId: 'ListStateMachines',
    },
  })
