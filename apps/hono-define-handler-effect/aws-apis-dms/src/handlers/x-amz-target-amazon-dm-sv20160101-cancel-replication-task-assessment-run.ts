import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101CancelReplicationTaskAssessmentRunHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun',
    postXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
