import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814DeleteApplicationOutputHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814DeleteApplicationOutputHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput',
  postXAmzTargetKinesisAnalytics20150814DeleteApplicationOutputHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
