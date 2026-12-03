import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeregisterPatchBaselineForPatchGroupRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDeregisterPatchBaselineForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeregisterPatchBaselineForPatchGroup'",
    }),
  ),
  sValidator('json', DeregisterPatchBaselineForPatchGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
