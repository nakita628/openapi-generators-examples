import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523RollbackApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523RollbackApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication',
  postXAmzTargetKinesisAnalytics20180523RollbackApplicationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
