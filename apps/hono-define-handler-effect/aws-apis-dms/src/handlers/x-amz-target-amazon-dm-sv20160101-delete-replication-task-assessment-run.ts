import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DeleteReplicationTaskAssessmentRunHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun',
    postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
