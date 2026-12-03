import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartExportLabelsTaskRunHandler } from '../routes'

export const xAmzTargetAwsGlueStartExportLabelsTaskRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun',
  postXAmzTargetAWSGlueStartExportLabelsTaskRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
