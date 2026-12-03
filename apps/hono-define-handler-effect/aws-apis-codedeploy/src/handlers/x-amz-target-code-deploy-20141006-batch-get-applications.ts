import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006BatchGetApplicationsHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006BatchGetApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetApplications',
  postXAmzTargetCodeDeploy20141006BatchGetApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
