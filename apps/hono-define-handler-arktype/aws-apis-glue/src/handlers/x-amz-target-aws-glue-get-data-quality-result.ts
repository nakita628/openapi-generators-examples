import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetDataQualityResultHandler } from '../routes'

export const xAmzTargetAwsGlueGetDataQualityResultHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDataQualityResult',
  postXAmzTargetAWSGlueGetDataQualityResultHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
