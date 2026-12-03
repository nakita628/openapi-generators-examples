import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateContextRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateContextHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateContext',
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
      'x-amz-target': v.literal('SageMaker.CreateContext'),
    }),
  ),
  sValidator('json', CreateContextRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
