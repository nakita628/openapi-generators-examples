import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RenderUiTemplateRequestSchema } from '../components'

export const xAmzTargetSageMakerRenderUiTemplateHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.RenderUiTemplate',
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
      'x-amz-target': z.literal('SageMaker.RenderUiTemplate'),
    }),
  ),
  sValidator('json', RenderUiTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
