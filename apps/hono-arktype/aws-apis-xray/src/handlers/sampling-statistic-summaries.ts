import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const samplingStatisticSummariesHandler = new Hono().post(
  '/SamplingStatisticSummaries',
  sValidator('query', type({ 'NextToken?': 'string' })),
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
  sValidator('json', type({ 'NextToken?': type('string').describe('Pagination token.') })),
  (c) => { throw new Error('Not implemented') },
)
