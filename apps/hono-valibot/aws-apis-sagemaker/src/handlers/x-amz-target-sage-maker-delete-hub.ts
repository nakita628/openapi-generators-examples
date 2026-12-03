import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeleteHubRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteHubHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteHub',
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
      'x-amz-target': v.literal('SageMaker.DeleteHub'),
    }),
  ),
  sValidator('json', DeleteHubRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
