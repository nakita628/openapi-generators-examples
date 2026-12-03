import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceListFindingsHandler } from '../routes'

export const xAmzTargetInspectorServiceListFindingsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListFindings',
  postXAmzTargetInspectorServiceListFindingsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
