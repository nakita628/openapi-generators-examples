import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720DeleteTemplateSyncConfigHandler } from '../routes'

export const xAmzTargetAwsProton20200720DeleteTemplateSyncConfigHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig',
  postXAmzTargetAwsProton20200720DeleteTemplateSyncConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
