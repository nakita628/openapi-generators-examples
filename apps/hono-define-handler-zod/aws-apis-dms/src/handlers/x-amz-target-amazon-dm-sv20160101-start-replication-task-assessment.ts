import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101StartReplicationTaskAssessmentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment',
  postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
