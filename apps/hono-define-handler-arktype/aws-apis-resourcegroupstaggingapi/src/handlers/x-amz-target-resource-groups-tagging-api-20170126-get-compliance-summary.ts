import { Hono } from 'hono'
import { postXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryHandler } from '../routes'

export const xAmzTargetResourceGroupsTaggingApi20170126GetComplianceSummaryHandler =
  new Hono().post(
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary',
    postXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
