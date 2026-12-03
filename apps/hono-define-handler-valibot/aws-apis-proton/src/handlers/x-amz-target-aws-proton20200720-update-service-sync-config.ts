import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateServiceSyncConfigHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateServiceSyncConfigHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig',
  postXAmzTargetAwsProton20200720UpdateServiceSyncConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
