import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const workloadsSummariesHandler = new Hono().post(
  '/workloadsSummaries',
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
      'WorkloadNamePrefix?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'An optional string added to the beginning of each workload name returned in the results.',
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
