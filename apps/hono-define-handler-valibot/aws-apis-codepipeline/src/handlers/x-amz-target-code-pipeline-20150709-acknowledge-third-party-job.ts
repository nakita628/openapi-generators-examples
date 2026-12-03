import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobHandler } from '../routes'

export const xAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob',
  postXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
