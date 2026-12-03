import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PutEvaluationsRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServicePutEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutEvaluations',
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
      'x-amz-target': v.literal('StarlingDoveService.PutEvaluations'),
    }),
  ),
  sValidator('json', PutEvaluationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
