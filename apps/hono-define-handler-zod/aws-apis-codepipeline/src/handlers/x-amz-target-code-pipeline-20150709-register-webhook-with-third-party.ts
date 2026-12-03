import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyHandler } from '../routes'

export const xAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty',
  postXAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
