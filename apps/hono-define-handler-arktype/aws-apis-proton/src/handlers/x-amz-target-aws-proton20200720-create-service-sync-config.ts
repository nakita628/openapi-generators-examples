import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateServiceSyncConfigHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateServiceSyncConfigHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig',
  postXAmzTargetAwsProton20200720CreateServiceSyncConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
