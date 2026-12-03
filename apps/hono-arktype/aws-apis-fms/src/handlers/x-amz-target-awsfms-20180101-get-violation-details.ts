import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetViolationDetailsRequestSchema } from '../components'

export const xAmzTargetAwsfms20180101GetViolationDetailsHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetViolationDetails',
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
      'x-amz-target': "'AWSFMS_20180101.GetViolationDetails'",
    }),
  ),
  sValidator('json', GetViolationDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
