import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceSubscribeToEventHandler } from '../routes'

export const xAmzTargetInspectorServiceSubscribeToEventHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.SubscribeToEvent',
  postXAmzTargetInspectorServiceSubscribeToEventHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
