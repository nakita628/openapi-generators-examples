import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UnsubscribeFromEventRequestSchema } from '../components'

export const xAmzTargetInspectorServiceUnsubscribeFromEventHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.UnsubscribeFromEvent',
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
      'x-amz-target': "'InspectorService.UnsubscribeFromEvent'",
    }),
  ),
  sValidator('json', UnsubscribeFromEventRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
