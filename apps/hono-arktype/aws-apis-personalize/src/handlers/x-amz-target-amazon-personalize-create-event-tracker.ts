import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateEventTrackerRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeCreateEventTrackerHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateEventTracker',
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
      'x-amz-target': "'AmazonPersonalize.CreateEventTracker'",
    }),
  ),
  sValidator('json', CreateEventTrackerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
