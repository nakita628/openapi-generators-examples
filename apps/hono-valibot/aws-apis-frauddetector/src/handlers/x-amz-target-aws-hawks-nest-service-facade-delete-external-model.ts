import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeleteExternalModelRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteExternalModelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteExternalModel',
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
      'x-amz-target': v.literal('AWSHawksNestServiceFacade.DeleteExternalModel'),
    }),
  ),
  sValidator('json', DeleteExternalModelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
