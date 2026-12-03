import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceGetExclusionsPreviewHandler } from '../routes'

export const xAmzTargetInspectorServiceGetExclusionsPreviewHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.GetExclusionsPreview',
  postXAmzTargetInspectorServiceGetExclusionsPreviewHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
