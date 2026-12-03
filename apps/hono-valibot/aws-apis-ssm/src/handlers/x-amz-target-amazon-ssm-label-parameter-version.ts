import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LabelParameterVersionRequestSchema } from '../components'

export const xAmzTargetAmazonSsmLabelParameterVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.LabelParameterVersion',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.LabelParameterVersion'),
    }),
  ),
  sValidator('json', LabelParameterVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
