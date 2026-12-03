import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TraceIdSchema } from '../components'

export const traceGraphHandler = new Hono().post(
  '/TraceGraph',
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
  sValidator(
    'json',
    type({
      TraceIds: type(TraceIdSchema)
        .array()
        .describe('Trace IDs of requests for which to generate a service graph.'),
      'NextToken?': type('string').describe('Pagination token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
