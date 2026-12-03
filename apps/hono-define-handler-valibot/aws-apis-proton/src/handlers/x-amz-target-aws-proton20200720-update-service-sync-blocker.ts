import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateServiceSyncBlockerHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateServiceSyncBlockerHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker',
  postXAmzTargetAwsProton20200720UpdateServiceSyncBlockerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
