import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceDescribeCrossAccountAccessRoleHandler } from '../routes'

export const xAmzTargetInspectorServiceDescribeCrossAccountAccessRoleHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole',
  postXAmzTargetInspectorServiceDescribeCrossAccountAccessRoleHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
