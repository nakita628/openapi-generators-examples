import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultHandler } from '../routes'

export const xAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult',
  postXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
