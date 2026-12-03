import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListServicePipelineOutputsHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListServicePipelineOutputsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs',
  postXAmzTargetAwsProton20200720ListServicePipelineOutputsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
