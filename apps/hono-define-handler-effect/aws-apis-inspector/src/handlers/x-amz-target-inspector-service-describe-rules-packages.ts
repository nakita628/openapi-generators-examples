import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceDescribeRulesPackagesHandler } from '../routes'

export const xAmzTargetInspectorServiceDescribeRulesPackagesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeRulesPackages',
  postXAmzTargetInspectorServiceDescribeRulesPackagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
