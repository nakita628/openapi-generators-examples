import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceCreateExclusionsPreviewHandler } from '../routes'

export const xAmzTargetInspectorServiceCreateExclusionsPreviewHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.CreateExclusionsPreview',
  postXAmzTargetInspectorServiceCreateExclusionsPreviewHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
