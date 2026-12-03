import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709StartPipelineExecutionHandler } from '../routes'

export const xAmzTargetCodePipeline20150709StartPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution',
  postXAmzTargetCodePipeline20150709StartPipelineExecutionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
