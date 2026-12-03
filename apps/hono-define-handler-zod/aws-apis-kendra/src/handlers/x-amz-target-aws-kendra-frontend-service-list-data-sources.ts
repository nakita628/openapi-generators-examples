import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListDataSourcesHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListDataSourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ListDataSources',
  postXAmzTargetAWSKendraFrontendServiceListDataSourcesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
