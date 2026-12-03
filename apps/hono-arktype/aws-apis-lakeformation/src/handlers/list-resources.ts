import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FilterConditionSchema } from '../components'

export const listResourcesHandler = new Hono().post(
  '/ListResources',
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
      'FilterConditionList?': type(type(FilterConditionSchema).array())
        .and(type('1 <= unknown[] <= 20'))
        .describe(
          'Any applicable row-level and/or column-level filtering conditions for the resources.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of resource results.',
      ),
      'NextToken?': type('string').describe(
        'A continuation token, if this is not the first call to retrieve these resources.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
