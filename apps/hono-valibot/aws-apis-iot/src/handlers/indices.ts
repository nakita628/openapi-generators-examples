import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TermsAggregationSchema, PercentSchema } from '../components'

export const indicesHandler = new Hono()
  .get(
    '/indices/:indexName',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/buckets',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the index to search.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The search query string.'),
        ),
        aggregationField: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The aggregation field.'),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The version of the query.'))),
        bucketsAggregationType: v.pipe(
          v.partial(
            v.object({
              termsAggregation: v.intersect([
                TermsAggregationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The type of bucketed aggregation performed.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/cardinality',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the index to search.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The search query string.'),
        ),
        aggregationField: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The field to aggregate.')),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The query version.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/percentiles',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the index to search.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The search query string.'),
        ),
        aggregationField: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The field to aggregate.')),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The query version.'))),
        percents: v.optional(
          v.pipe(v.array(PercentSchema), v.description('The percentile groups returned.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/statistics',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              'The name of the index to search. The default value is <code>AWS_Things</code>.',
            ),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
          ),
        ),
        aggregationField: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The aggregation field name.'),
          ),
        ),
        queryVersion: v.optional(
          v.pipe(v.string(), v.description('The version of the query used to search.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indices',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/search',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The search index name.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
            ),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
            v.description('The maximum number of results to return at one time.'),
          ),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The query version.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
