import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FilterNameSchema, FilterValuesSchema } from '../components'

export const listImageScanFindingAggregationsHandler = new Hono().post(
  '/ListImageScanFindingAggregations',
  sValidator('query', type({ 'nextToken?': 'string' })),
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
      'filter?': type({
        'name?': type(FilterNameSchema).and(
          type('unknown').describe('The name of the filter. Filter names are case-sensitive.'),
        ),
        'values?': type(FilterValuesSchema).and(
          type('unknown').describe('The filter values. Filter values are case-sensitive.'),
        ),
      }).describe(
        'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
