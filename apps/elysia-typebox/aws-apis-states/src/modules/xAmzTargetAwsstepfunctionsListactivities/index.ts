import { Elysia } from 'elysia'
import {
  ActivityListSchema,
  ActivityListItemSchema,
  ArnSchema,
  InvalidTokenSchema,
  ListActivitiesInputSchema,
  ListActivitiesOutputSchema,
  NameSchema,
  PageSizeSchema,
  PageTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsListactivitiesModel } from './model'

export const xAmzTargetAwsstepfunctionsListactivities = new Elysia()
  .model({
    ActivityList: ActivityListSchema,
    ActivityListItem: ActivityListItemSchema,
    Arn: ArnSchema,
    InvalidToken: InvalidTokenSchema,
    ListActivitiesInput: ListActivitiesInputSchema,
    ListActivitiesOutput: ListActivitiesOutputSchema,
    Name: NameSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.ListActivities', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsstepfunctionsListactivitiesModel.ListActivitiesQuery,
    headers: XAmzTargetAwsstepfunctionsListactivitiesModel.ListActivitiesHeaders,
    body: 'ListActivitiesInput',
    response: { 200: 'ListActivitiesOutput', 480: 'InvalidToken' },
    detail: {
      tags: [],
      description:
        '<p>Lists the existing activities.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
      operationId: 'ListActivities',
    },
  })
