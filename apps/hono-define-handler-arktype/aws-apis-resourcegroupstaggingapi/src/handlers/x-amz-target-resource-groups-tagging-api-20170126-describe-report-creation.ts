import { Hono } from 'hono'
import { postXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationHandler } from '../routes'

export const xAmzTargetResourceGroupsTaggingApi20170126DescribeReportCreationHandler =
  new Hono().post(
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation',
    postXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
