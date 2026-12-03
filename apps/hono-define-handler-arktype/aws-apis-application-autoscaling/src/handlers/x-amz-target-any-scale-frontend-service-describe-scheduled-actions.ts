import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions',
  postXAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
