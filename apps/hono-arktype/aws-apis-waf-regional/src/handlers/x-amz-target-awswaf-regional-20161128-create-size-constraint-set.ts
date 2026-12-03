import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateSizeConstraintSetRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128CreateSizeConstraintSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateSizeConstraintSet',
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
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateSizeConstraintSet'",
    }),
  ),
  sValidator('json', CreateSizeConstraintSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
