import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeIndexResponseSchema,
  GetBucketsAggregationResponseSchema,
  GetCardinalityResponseSchema,
  GetPercentilesResponseSchema,
  GetStatisticsResponseSchema,
  ListIndicesResponseSchema,
  PercentSchema,
  SearchIndexResponseSchema,
  TermsAggregationSchema,
} from '../components'

const t = initTRPC.create()

export const indicesRouter = t.router({
  getIndicesIndexName: t.procedure
    .input(
      type({
        indexName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesBuckets: t.procedure
    .input(
      type({
        'indexName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the index to search.'),
        queryString: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The search query string.'),
        aggregationField: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The aggregation field.'),
        'queryVersion?': type('string').describe('The version of the query.'),
        bucketsAggregationType: type({
          'termsAggregation?': type(TermsAggregationSchema).and(
            type('unknown').describe(
              'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
            ),
          ),
        }).describe('The type of bucketed aggregation performed.'),
      }),
    )
    .output(GetBucketsAggregationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesCardinality: t.procedure
    .input(
      type({
        'indexName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the index to search.'),
        queryString: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The search query string.'),
        'aggregationField?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The field to aggregate.'),
        'queryVersion?': type('string').describe('The query version.'),
      }),
    )
    .output(GetCardinalityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesPercentiles: t.procedure
    .input(
      type({
        'indexName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the index to search.'),
        queryString: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The search query string.'),
        'aggregationField?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The field to aggregate.'),
        'queryVersion?': type('string').describe('The query version.'),
        'percents?': type(PercentSchema).array().describe('The percentile groups returned.'),
      }),
    )
    .output(GetPercentilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesStatistics: t.procedure
    .input(
      type({
        'indexName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The name of the index to search. The default value is <code>AWS_Things</code>.',
          ),
        queryString: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
          ),
        'aggregationField?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The aggregation field name.'),
        'queryVersion?': type('string').describe('The version of the query used to search.'),
      }),
    )
    .output(GetStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndices: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
      }),
    )
    .output(ListIndicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesSearch: t.procedure
    .input(
      type({
        'indexName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The search index name.'),
        queryString: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
          ),
        'nextToken?': type('string').describe(
          'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
        ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
          'The maximum number of results to return at one time.',
        ),
        'queryVersion?': type('string').describe('The query version.'),
      }),
    )
    .output(SearchIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
