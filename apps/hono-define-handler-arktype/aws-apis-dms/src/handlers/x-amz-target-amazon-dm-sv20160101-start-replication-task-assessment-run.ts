import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101StartReplicationTaskAssessmentRunHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun',
  postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
