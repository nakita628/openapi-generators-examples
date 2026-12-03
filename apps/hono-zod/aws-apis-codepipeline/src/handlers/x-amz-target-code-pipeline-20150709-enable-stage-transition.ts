import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EnableStageTransitionInputSchema } from '../components'

export const xAmzTargetCodePipeline20150709EnableStageTransitionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.EnableStageTransition',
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
      'x-amz-target': z.literal('CodePipeline_20150709.EnableStageTransition'),
    }),
  ),
  sValidator('json', EnableStageTransitionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
