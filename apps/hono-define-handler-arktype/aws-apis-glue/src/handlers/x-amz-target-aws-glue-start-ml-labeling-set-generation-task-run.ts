import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunHandler } from '../routes'

export const xAmzTargetAwsGlueStartMlLabelingSetGenerationTaskRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun',
  postXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
