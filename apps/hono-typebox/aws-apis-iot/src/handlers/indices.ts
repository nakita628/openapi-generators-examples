import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TermsAggregationSchema, PercentSchema } from '../components'

export const indicesHandler = new Hono()
  .get(
    '/indices/:indexName',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/buckets',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        indexName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The name of the index to search.',
          }),
        ),
        queryString: Type.String({ minLength: 1, description: 'The search query string.' }),
        aggregationField: Type.String({ minLength: 1, description: 'The aggregation field.' }),
        queryVersion: Type.Optional(Type.String({ description: 'The version of the query.' })),
        bucketsAggregationType: Type.Object(
          {
            termsAggregation: Type.Optional(
              Type.Intersect([
                TermsAggregationSchema,
                Type.Any({
                  description:
                    'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
                }),
              ]),
            ),
          },
          { description: 'The type of bucketed aggregation performed.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/cardinality',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        indexName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The name of the index to search.',
          }),
        ),
        queryString: Type.String({ minLength: 1, description: 'The search query string.' }),
        aggregationField: Type.Optional(
          Type.String({ minLength: 1, description: 'The field to aggregate.' }),
        ),
        queryVersion: Type.Optional(Type.String({ description: 'The query version.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/percentiles',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        indexName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The name of the index to search.',
          }),
        ),
        queryString: Type.String({ minLength: 1, description: 'The search query string.' }),
        aggregationField: Type.Optional(
          Type.String({ minLength: 1, description: 'The field to aggregate.' }),
        ),
        queryVersion: Type.Optional(Type.String({ description: 'The query version.' })),
        percents: Type.Optional(
          Type.Array(PercentSchema, { description: 'The percentile groups returned.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/statistics',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        indexName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description:
              'The name of the index to search. The default value is <code>AWS_Things</code>.',
          }),
        ),
        queryString: Type.String({
          minLength: 1,
          description:
            'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
        }),
        aggregationField: Type.Optional(
          Type.String({ minLength: 1, description: 'The aggregation field name.' }),
        ),
        queryVersion: Type.Optional(
          Type.String({ description: 'The version of the query used to search.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indices',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/search',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        indexName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The search index name.',
          }),
        ),
        queryString: Type.String({
          minLength: 1,
          description:
            'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
        }),
        nextToken: Type.Optional(
          Type.String({
            description:
              'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 500,
            description: 'The maximum number of results to return at one time.',
          }),
        ),
        queryVersion: Type.Optional(Type.String({ description: 'The query version.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
