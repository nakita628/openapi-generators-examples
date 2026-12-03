import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceListRulesPackagesHandler } from '../routes'

export const xAmzTargetInspectorServiceListRulesPackagesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListRulesPackages',
  postXAmzTargetInspectorServiceListRulesPackagesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
