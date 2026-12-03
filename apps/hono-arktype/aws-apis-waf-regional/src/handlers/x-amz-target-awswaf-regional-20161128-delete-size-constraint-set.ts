import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteSizeConstraintSetRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128DeleteSizeConstraintSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteSizeConstraintSet',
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
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteSizeConstraintSet'",
    }),
  ),
  sValidator('json', DeleteSizeConstraintSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
