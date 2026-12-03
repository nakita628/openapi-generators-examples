import { Elysia } from 'elysia'
import {
  ListSubscribedWorkteamsRequestSchema,
  ListSubscribedWorkteamsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  StringSchema,
  String200Schema,
  SubscribedWorkteamSchema,
  SubscribedWorkteamsSchema,
  WorkteamArnSchema,
  WorkteamNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListsubscribedworkteamsModel } from './model'

export const xAmzTargetSagemakerListsubscribedworkteams = new Elysia()
  .model({
    ListSubscribedWorkteamsRequest: ListSubscribedWorkteamsRequestSchema,
    ListSubscribedWorkteamsResponse: ListSubscribedWorkteamsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    String: StringSchema,
    String200: String200Schema,
    SubscribedWorkteam: SubscribedWorkteamSchema,
    SubscribedWorkteams: SubscribedWorkteamsSchema,
    WorkteamArn: WorkteamArnSchema,
    WorkteamName: WorkteamNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListSubscribedWorkteams', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListsubscribedworkteamsModel.ListSubscribedWorkteamsQuery,
    headers: XAmzTargetSagemakerListsubscribedworkteamsModel.ListSubscribedWorkteamsHeaders,
    body: 'ListSubscribedWorkteamsRequest',
    response: { 200: 'ListSubscribedWorkteamsResponse' },
    detail: {
      tags: [],
      description:
        'Gets a list of the work teams that you are subscribed to in the Amazon Web Services Marketplace. The list may be empty if no work team satisfies the filter specified in the <code>NameContains</code> parameter.',
      operationId: 'ListSubscribedWorkteams',
    },
  })
