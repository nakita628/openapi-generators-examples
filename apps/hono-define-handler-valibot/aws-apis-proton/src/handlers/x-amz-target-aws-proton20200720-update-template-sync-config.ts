import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateTemplateSyncConfigHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateTemplateSyncConfigHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig',
  postXAmzTargetAwsProton20200720UpdateTemplateSyncConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
