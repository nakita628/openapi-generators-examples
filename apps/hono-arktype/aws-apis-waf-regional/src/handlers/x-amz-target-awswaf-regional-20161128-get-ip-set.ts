import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetIPSetRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128GetIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetIPSet',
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
      'x-amz-target': "'AWSWAF_Regional_20161128.GetIPSet'",
    }),
  ),
  sValidator('json', GetIPSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
