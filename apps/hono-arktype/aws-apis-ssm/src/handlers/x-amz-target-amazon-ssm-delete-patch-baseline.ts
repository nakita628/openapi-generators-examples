import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeletePatchBaselineRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDeletePatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeletePatchBaseline',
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
      'x-amz-target': "'AmazonSSM.DeletePatchBaseline'",
    }),
  ),
  sValidator('json', DeletePatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
