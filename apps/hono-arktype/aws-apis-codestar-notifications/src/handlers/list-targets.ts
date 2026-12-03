import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTargetsFilterSchema } from '../components'

export const listTargetsHandler = new Hono().post(
  '/listTargets',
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
      'Filters?': type(ListTargetsFilterSchema)
        .array()
        .describe(
          '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        ),
      'NextToken?': type('string')
        .and(/^[\w\/+=]+$/)
        .describe(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
