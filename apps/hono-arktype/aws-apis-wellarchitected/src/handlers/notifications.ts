import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const notificationsHandler = new Hono().post(
  '/notifications',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
    }),
  ),
  sValidator(
    'json',
    type({
      'WorkloadId?': type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The maximum number of results to return for this request.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
