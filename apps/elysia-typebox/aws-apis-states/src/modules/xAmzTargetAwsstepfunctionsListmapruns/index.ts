import { Elysia } from 'elysia'
import {
  ArnSchema,
  ExecutionDoesNotExistSchema,
  InvalidArnSchema,
  InvalidTokenSchema,
  ListMapRunsInputSchema,
  ListMapRunsOutputSchema,
  LongArnSchema,
  MapRunListSchema,
  MapRunListItemSchema,
  PageSizeSchema,
  PageTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsListmaprunsModel } from './model'

export const xAmzTargetAwsstepfunctionsListmapruns = new Elysia()
  .model({
    Arn: ArnSchema,
    ExecutionDoesNotExist: ExecutionDoesNotExistSchema,
    InvalidArn: InvalidArnSchema,
    InvalidToken: InvalidTokenSchema,
    ListMapRunsInput: ListMapRunsInputSchema,
    ListMapRunsOutput: ListMapRunsOutputSchema,
    LongArn: LongArnSchema,
    MapRunList: MapRunListSchema,
    MapRunListItem: MapRunListItemSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.ListMapRuns', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsstepfunctionsListmaprunsModel.ListMapRunsQuery,
    headers: XAmzTargetAwsstepfunctionsListmaprunsModel.ListMapRunsHeaders,
    body: 'ListMapRunsInput',
    response: {
      200: 'ListMapRunsOutput',
      480: 'ExecutionDoesNotExist',
      481: 'InvalidArn',
      482: 'InvalidToken',
    },
    detail: {
      tags: [],
      description:
        'Lists all Map Runs that were started by a given state machine execution. Use this API action to obtain Map Run ARNs, and then call <code>DescribeMapRun</code> to obtain more information, if needed.',
      operationId: 'ListMapRuns',
    },
  })
