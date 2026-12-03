import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  StringSchema,
  BucketCriteriaAdditionalPropertiesSchema,
  OrderBySchema,
  SearchResourcesCriteriaBlockSchema,
  SearchResourcesSortAttributeNameSchema,
} from '../components'

export const datasourcesHandler = new Hono()
  .post(
    '/datasources/s3',
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
    sValidator(
      'json',
      z.object({
        criteria: z
          .record(z.string(), BucketCriteriaAdditionalPropertiesSchema)
          .meta({
            description:
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .meta({
            description:
              'The maximum number of items to include in each page of the response. The default value is 50.',
          })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'The nextToken string that specifies which page of results to return in a paginated response.',
          })
          .exactOptional(),
        sortCriteria: z
          .object({
            attributeName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
                  }),
              )
              .exactOptional(),
            orderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies criteria for sorting the results of a query for information about S3 buckets.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/s3/statistics',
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
        accountId: z
          .string()
          .meta({ description: 'The unique identifier for the Amazon Web Services account.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/search-resources',
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
    sValidator(
      'json',
      z.object({
        bucketCriteria: z
          .object({
            excludes: z
              .intersection(
                SearchResourcesCriteriaBlockSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The property- and tag-based conditions that determine which buckets to exclude from the results.',
                  }),
              )
              .exactOptional(),
            includes: z
              .intersection(
                SearchResourcesCriteriaBlockSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The property- and tag-based conditions that determine which buckets to include in the results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .meta({
            description:
              'The maximum number of items to include in each page of the response. The default value is 50.',
          })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'The nextToken string that specifies which page of results to return in a paginated response.',
          })
          .exactOptional(),
        sortCriteria: z
          .object({
            attributeName: z
              .intersection(
                SearchResourcesSortAttributeNameSchema,
                z.any().meta({ description: 'The property to sort the results by.' }),
              )
              .exactOptional(),
            orderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
