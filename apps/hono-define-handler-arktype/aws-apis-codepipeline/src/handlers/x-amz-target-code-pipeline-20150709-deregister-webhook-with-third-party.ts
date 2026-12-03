import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyHandler } from '../routes'

export const xAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty',
  postXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
