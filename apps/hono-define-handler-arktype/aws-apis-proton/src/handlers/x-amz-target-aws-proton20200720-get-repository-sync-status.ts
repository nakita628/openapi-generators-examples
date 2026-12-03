import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetRepositorySyncStatusHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetRepositorySyncStatusHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus',
  postXAmzTargetAwsProton20200720GetRepositorySyncStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
