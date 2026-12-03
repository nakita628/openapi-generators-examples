import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709GetThirdPartyJobDetailsHandler } from '../routes'

export const xAmzTargetCodePipeline20150709GetThirdPartyJobDetailsHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails',
  postXAmzTargetCodePipeline20150709GetThirdPartyJobDetailsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
