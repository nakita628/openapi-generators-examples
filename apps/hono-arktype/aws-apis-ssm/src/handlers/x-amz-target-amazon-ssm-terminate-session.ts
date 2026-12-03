import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TerminateSessionRequestSchema } from '../components'

export const xAmzTargetAmazonSsmTerminateSessionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.TerminateSession',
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
      'x-amz-target': "'AmazonSSM.TerminateSession'",
    }),
  ),
  sValidator('json', TerminateSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
