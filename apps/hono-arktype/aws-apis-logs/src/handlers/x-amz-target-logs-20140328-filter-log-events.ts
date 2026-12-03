import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FilterLogEventsRequestSchema } from '../components'

export const xAmzTargetLogs20140328FilterLogEventsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.FilterLogEvents',
  sValidator('query', type({ 'limit?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'Logs_20140328.FilterLogEvents'",
    }),
  ),
  sValidator('json', FilterLogEventsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
