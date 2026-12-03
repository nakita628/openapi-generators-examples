import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TermsAggregationSchema, PercentSchema } from '../components'

export const indicesHandler = new Hono()
  .get(
    '/indices/:indexName',
    sValidator(
      'param',
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/buckets',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the index to search.' })
          .exactOptional(),
        queryString: z.string().min(1).meta({ description: 'The search query string.' }),
        aggregationField: z.string().min(1).meta({ description: 'The aggregation field.' }),
        queryVersion: z.string().meta({ description: 'The version of the query.' }).exactOptional(),
        bucketsAggregationType: z
          .object({
            termsAggregation: z
              .intersection(
                TermsAggregationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The type of bucketed aggregation performed.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/cardinality',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the index to search.' })
          .exactOptional(),
        queryString: z.string().min(1).meta({ description: 'The search query string.' }),
        aggregationField: z
          .string()
          .min(1)
          .meta({ description: 'The field to aggregate.' })
          .exactOptional(),
        queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/percentiles',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the index to search.' })
          .exactOptional(),
        queryString: z.string().min(1).meta({ description: 'The search query string.' }),
        aggregationField: z
          .string()
          .min(1)
          .meta({ description: 'The field to aggregate.' })
          .exactOptional(),
        queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
        percents: z
          .array(PercentSchema)
          .meta({ description: 'The percentile groups returned.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/statistics',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({
            description:
              'The name of the index to search. The default value is <code>AWS_Things</code>.',
          })
          .exactOptional(),
        queryString: z
          .string()
          .min(1)
          .meta({
            description:
              'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
          }),
        aggregationField: z
          .string()
          .min(1)
          .meta({ description: 'The aggregation field name.' })
          .exactOptional(),
        queryVersion: z
          .string()
          .meta({ description: 'The version of the query used to search.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indices',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indices/search',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The search index name.' })
          .exactOptional(),
        queryString: z
          .string()
          .min(1)
          .meta({
            description:
              'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
          }),
        nextToken: z
          .string()
          .meta({
            description:
              'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(500)
          .meta({ description: 'The maximum number of results to return at one time.' })
          .exactOptional(),
        queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
