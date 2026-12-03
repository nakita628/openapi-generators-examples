import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceDescribeFindingsHandler } from '../routes'

export const xAmzTargetInspectorServiceDescribeFindingsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeFindings',
  postXAmzTargetInspectorServiceDescribeFindingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
