import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateStreamModeInputSchema } from '../components'

export const xAmzTargetKinesis20131202UpdateStreamModeHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.UpdateStreamMode',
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
      'x-amz-target': "'Kinesis_20131202.UpdateStreamMode'",
    }),
  ),
  sValidator('json', UpdateStreamModeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
