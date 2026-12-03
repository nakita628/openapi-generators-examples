import { t, type UnwrapSchema } from 'elysia'
import { PercentSchema, TermsAggregationSchema } from '../../components/schemas'

export const IndicesModel = {
  DescribeIndexParams: t.Object({
    indexName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeIndexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBucketsAggregationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBucketsAggregationBody: t.Object({
    indexName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the index to search.',
      }),
    ),
    queryString: t.String({ minLength: 1, description: 'The search query string.' }),
    aggregationField: t.String({ minLength: 1, description: 'The aggregation field.' }),
    queryVersion: t.Optional(t.String({ description: 'The version of the query.' })),
    bucketsAggregationType: t.Object(
      { termsAggregation: t.Optional(t.Intersect([TermsAggregationSchema, t.Unknown()])) },
      { description: 'The type of bucketed aggregation performed.' },
    ),
  }),
  GetCardinalityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetCardinalityBody: t.Object({
    indexName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the index to search.',
      }),
    ),
    queryString: t.String({ minLength: 1, description: 'The search query string.' }),
    aggregationField: t.Optional(
      t.String({ minLength: 1, description: 'The field to aggregate.' }),
    ),
    queryVersion: t.Optional(t.String({ description: 'The query version.' })),
  }),
  GetPercentilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetPercentilesBody: t.Object({
    indexName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the index to search.',
      }),
    ),
    queryString: t.String({ minLength: 1, description: 'The search query string.' }),
    aggregationField: t.Optional(
      t.String({ minLength: 1, description: 'The field to aggregate.' }),
    ),
    queryVersion: t.Optional(t.String({ description: 'The query version.' })),
    percents: t.Optional(
      t.Array(PercentSchema, { description: 'The percentile groups returned.' }),
    ),
  }),
  GetStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetStatisticsBody: t.Object({
    indexName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description:
          'The name of the index to search. The default value is <code>AWS_Things</code>.',
      }),
    ),
    queryString: t.String({
      minLength: 1,
      description:
        'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
    }),
    aggregationField: t.Optional(
      t.String({ minLength: 1, description: 'The aggregation field name.' }),
    ),
    queryVersion: t.Optional(t.String({ description: 'The version of the query used to search.' })),
  }),
  ListIndicesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
  }),
  ListIndicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchIndexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchIndexBody: t.Object({
    indexName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The search index name.',
      }),
    ),
    queryString: t.String({
      minLength: 1,
      description:
        'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
    }),
    nextToken: t.Optional(
      t.String({
        description:
          'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        description: 'The maximum number of results to return at one time.',
      }),
    ),
    queryVersion: t.Optional(t.String({ description: 'The query version.' })),
  }),
} as const

export type IndicesModel = {
  [k in keyof typeof IndicesModel]: UnwrapSchema<(typeof IndicesModel)[k]>
}
