import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateTemplateSyncConfigHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateTemplateSyncConfigHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig',
  postXAmzTargetAwsProton20200720CreateTemplateSyncConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
