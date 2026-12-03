import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationTaskAssessmentRunsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns',
    postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
