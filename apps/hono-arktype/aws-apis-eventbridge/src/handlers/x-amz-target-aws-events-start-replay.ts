import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartReplayRequestSchema } from '../components'

export const xAmzTargetAwsEventsStartReplayHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.StartReplay',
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
      'x-amz-target': "'AWSEvents.StartReplay'",
    }),
  ),
  sValidator('json', StartReplayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
