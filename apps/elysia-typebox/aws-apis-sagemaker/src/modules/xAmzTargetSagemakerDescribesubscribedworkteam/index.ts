import { Elysia } from 'elysia'
import {
  DescribeSubscribedWorkteamRequestSchema,
  DescribeSubscribedWorkteamResponseSchema,
  StringSchema,
  String200Schema,
  SubscribedWorkteamSchema,
  WorkteamArnSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribesubscribedworkteamModel } from './model'

export const xAmzTargetSagemakerDescribesubscribedworkteam = new Elysia()
  .model({
    DescribeSubscribedWorkteamRequest: DescribeSubscribedWorkteamRequestSchema,
    DescribeSubscribedWorkteamResponse: DescribeSubscribedWorkteamResponseSchema,
    String: StringSchema,
    String200: String200Schema,
    SubscribedWorkteam: SubscribedWorkteamSchema,
    WorkteamArn: WorkteamArnSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribesubscribedworkteamModel.DescribeSubscribedWorkteamHeaders,
    body: 'DescribeSubscribedWorkteamRequest',
    response: { 200: 'DescribeSubscribedWorkteamResponse' },
    detail: {
      tags: [],
      description:
        'Gets information about a work team provided by a vendor. It returns details about the subscription with a vendor in the Amazon Web Services Marketplace.',
      operationId: 'DescribeSubscribedWorkteam',
    },
  })
