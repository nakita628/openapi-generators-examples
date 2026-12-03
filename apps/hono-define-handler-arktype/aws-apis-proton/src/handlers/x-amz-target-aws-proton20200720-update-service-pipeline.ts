import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateServicePipelineHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateServicePipelineHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateServicePipeline',
  postXAmzTargetAwsProton20200720UpdateServicePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
