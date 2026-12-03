import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeregisterWebhookWithThirdPartyInputSchema } from '../components'

export const xAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodePipeline_20150709.DeregisterWebhookWithThirdParty'),
    }),
  ),
  sValidator('json', DeregisterWebhookWithThirdPartyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
