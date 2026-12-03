import { Hono } from 'hono'
import { postXAmzTargetInspectorServicePreviewAgentsHandler } from '../routes'

export const xAmzTargetInspectorServicePreviewAgentsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.PreviewAgents',
  postXAmzTargetInspectorServicePreviewAgentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
