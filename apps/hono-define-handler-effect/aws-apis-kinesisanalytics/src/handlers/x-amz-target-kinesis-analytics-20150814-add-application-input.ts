import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814AddApplicationInputHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814AddApplicationInputHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput',
  postXAmzTargetKinesisAnalytics20150814AddApplicationInputHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
