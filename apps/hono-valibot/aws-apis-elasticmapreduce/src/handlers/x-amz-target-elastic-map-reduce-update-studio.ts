import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateStudioInputSchema } from '../components'

export const xAmzTargetElasticMapReduceUpdateStudioHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.UpdateStudio',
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
      'x-amz-target': v.literal('ElasticMapReduce.UpdateStudio'),
    }),
  ),
  sValidator('json', UpdateStudioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
