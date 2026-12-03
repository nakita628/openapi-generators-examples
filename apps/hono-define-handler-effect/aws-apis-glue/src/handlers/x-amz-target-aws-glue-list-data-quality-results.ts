import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListDataQualityResultsHandler } from '../routes'

export const xAmzTargetAwsGlueListDataQualityResultsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListDataQualityResults',
  postXAmzTargetAWSGlueListDataQualityResultsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
