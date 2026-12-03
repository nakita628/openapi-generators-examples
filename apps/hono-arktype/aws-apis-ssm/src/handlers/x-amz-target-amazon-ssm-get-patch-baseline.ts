import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetPatchBaselineRequestSchema } from '../components'

export const xAmzTargetAmazonSsmGetPatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetPatchBaseline',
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
      'x-amz-target': "'AmazonSSM.GetPatchBaseline'",
    }),
  ),
  sValidator('json', GetPatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
