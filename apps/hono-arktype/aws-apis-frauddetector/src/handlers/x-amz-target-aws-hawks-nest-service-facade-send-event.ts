import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SendEventRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeSendEventHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.SendEvent',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.SendEvent'",
    }),
  ),
  sValidator('json', SendEventRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
