import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetTemplateSyncStatusHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetTemplateSyncStatusHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus',
  postXAmzTargetAwsProton20200720GetTemplateSyncStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
