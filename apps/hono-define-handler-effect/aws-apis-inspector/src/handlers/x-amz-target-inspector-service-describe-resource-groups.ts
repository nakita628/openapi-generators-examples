import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceDescribeResourceGroupsHandler } from '../routes'

export const xAmzTargetInspectorServiceDescribeResourceGroupsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeResourceGroups',
  postXAmzTargetInspectorServiceDescribeResourceGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
