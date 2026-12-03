import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceListEventSubscriptionsHandler } from '../routes'

export const xAmzTargetInspectorServiceListEventSubscriptionsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListEventSubscriptions',
  postXAmzTargetInspectorServiceListEventSubscriptionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
