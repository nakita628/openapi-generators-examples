import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LabelParameterVersionRequestSchema } from '../components'

export const xAmzTargetAmazonSsmLabelParameterVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.LabelParameterVersion',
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
      'x-amz-target': z.literal('AmazonSSM.LabelParameterVersion'),
    }),
  ),
  sValidator('json', LabelParameterVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
