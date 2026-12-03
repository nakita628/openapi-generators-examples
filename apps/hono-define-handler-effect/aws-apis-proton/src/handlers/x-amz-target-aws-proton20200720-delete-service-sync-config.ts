import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720DeleteServiceSyncConfigHandler } from '../routes'

export const xAmzTargetAwsProton20200720DeleteServiceSyncConfigHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig',
  postXAmzTargetAwsProton20200720DeleteServiceSyncConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
