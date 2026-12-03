import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreatePipelineInputSchema } from '../components'

export const xAmzTargetDataPipelineCreatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.CreatePipeline',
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
      'x-amz-target': v.literal('DataPipeline.CreatePipeline'),
    }),
  ),
  sValidator('json', CreatePipelineInputSchema),
  (c) => { throw new Error('Not implemented') },
)
