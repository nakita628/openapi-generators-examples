import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateDomainRequestSchema } from '../components'

export const xAmzTargetSageMakerUpdateDomainHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateDomain',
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
      'x-amz-target': v.literal('SageMaker.UpdateDomain'),
    }),
  ),
  sValidator('json', UpdateDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
