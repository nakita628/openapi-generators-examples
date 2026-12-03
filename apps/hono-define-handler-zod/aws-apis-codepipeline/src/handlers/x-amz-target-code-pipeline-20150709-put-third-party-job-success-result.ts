import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultHandler } from '../routes'

export const xAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult',
  postXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
