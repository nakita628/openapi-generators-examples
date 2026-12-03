import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceUnsubscribeFromEventHandler } from '../routes'

export const xAmzTargetInspectorServiceUnsubscribeFromEventHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.UnsubscribeFromEvent',
  postXAmzTargetInspectorServiceUnsubscribeFromEventHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
