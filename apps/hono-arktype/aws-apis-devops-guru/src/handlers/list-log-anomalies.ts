import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listLogAnomaliesHandler = new Hono().post(
  '/list-log-anomalies',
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
      InsightId: type('string')
        .and(/^[\w-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(' The ID of the insight containing the log groups. '),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 200').describe(
        'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      ),
      'NextToken?': type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
