import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartImportLabelsTaskRunHandler } from '../routes'

export const xAmzTargetAwsGlueStartImportLabelsTaskRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun',
  postXAmzTargetAWSGlueStartImportLabelsTaskRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
