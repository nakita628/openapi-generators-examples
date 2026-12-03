import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetTemplateSyncConfigHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetTemplateSyncConfigHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig',
  postXAmzTargetAwsProton20200720GetTemplateSyncConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
