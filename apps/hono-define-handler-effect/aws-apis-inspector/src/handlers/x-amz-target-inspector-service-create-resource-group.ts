import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceCreateResourceGroupHandler } from '../routes'

export const xAmzTargetInspectorServiceCreateResourceGroupHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.CreateResourceGroup',
  postXAmzTargetInspectorServiceCreateResourceGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
