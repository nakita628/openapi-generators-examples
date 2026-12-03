import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006ListApplicationsHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006ListApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListApplications',
  postXAmzTargetCodeDeploy20141006ListApplicationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
