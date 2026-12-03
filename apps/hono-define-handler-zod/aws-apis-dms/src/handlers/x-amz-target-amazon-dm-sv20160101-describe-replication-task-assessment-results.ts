import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationTaskAssessmentResultsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults',
    postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
