import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetServiceSyncConfigHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetServiceSyncConfigHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig',
  postXAmzTargetAwsProton20200720GetServiceSyncConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
