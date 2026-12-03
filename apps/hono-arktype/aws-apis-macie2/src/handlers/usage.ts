import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  OrderBySchema,
  UsageStatisticsFilterSchema,
  UsageStatisticsSortKeySchema,
} from '../components'

export const usageHandler = new Hono()
  .post(
    '/usage/statistics',
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        'filterBy?': type(UsageStatisticsFilterSchema)
          .array()
          .describe(
            'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
          ),
        'maxResults?': type('number.integer').describe(
          'The maximum number of items to include in each page of the response.',
        ),
        'nextToken?': type('string').describe(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
        'sortBy?': type({
          'key?': type(UsageStatisticsSortKeySchema).and(
            type('unknown').describe('The field to sort the results by.'),
          ),
          'orderBy?': type(OrderBySchema).and(
            type('unknown').describe(
              'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
            ),
          ),
        }).describe(
          'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
        ),
        'timeRange?': type("'MONTH_TO_DATE' | 'PAST_30_DAYS'").describe(
          'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usage',
    sValidator('query', type({ 'timeRange?': 'string' })),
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
    (c) => { throw new Error('Not implemented') },
  )
