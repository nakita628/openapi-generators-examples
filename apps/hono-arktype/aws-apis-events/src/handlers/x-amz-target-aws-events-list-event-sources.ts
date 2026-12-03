import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListEventSourcesRequestSchema } from '../components'

export const xAmzTargetAwsEventsListEventSourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListEventSources',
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
      'x-amz-target': "'AWSEvents.ListEventSources'",
    }),
  ),
  sValidator('json', ListEventSourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
