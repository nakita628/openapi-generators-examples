import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CancelComponentDeploymentInputSchema } from '../components'

export const xAmzTargetAwsProton20200720CancelComponentDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CancelComponentDeployment',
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
      'x-amz-target': v.literal('AwsProton20200720.CancelComponentDeployment'),
    }),
  ),
  sValidator('json', CancelComponentDeploymentInputSchema),
  (c) => { throw new Error('Not implemented') },
)
