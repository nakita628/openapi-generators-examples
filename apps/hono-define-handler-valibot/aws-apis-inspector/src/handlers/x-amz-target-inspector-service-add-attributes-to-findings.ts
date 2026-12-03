import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceAddAttributesToFindingsHandler } from '../routes'

export const xAmzTargetInspectorServiceAddAttributesToFindingsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.AddAttributesToFindings',
  postXAmzTargetInspectorServiceAddAttributesToFindingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
