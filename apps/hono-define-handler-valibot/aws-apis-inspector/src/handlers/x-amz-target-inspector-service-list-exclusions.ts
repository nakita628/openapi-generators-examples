import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceListExclusionsHandler } from '../routes'

export const xAmzTargetInspectorServiceListExclusionsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListExclusions',
  postXAmzTargetInspectorServiceListExclusionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
