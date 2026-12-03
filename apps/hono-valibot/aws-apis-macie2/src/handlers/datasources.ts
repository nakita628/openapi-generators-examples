import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      v.partial(
        v.object({
          criteria: v.pipe(
            v.record(v.string(), BucketCriteriaAdditionalPropertiesSchema),
            v.description(
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
            ),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of items to include in each page of the response. The default value is 50.',
            ),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              'The nextToken string that specifies which page of results to return in a paginated response.',
            ),
          ),
          sortCriteria: v.pipe(
            v.partial(
              v.object({
                attributeName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
                    ),
                  ),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies criteria for sorting the results of a query for information about S3 buckets.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/s3/statistics',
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
      v.partial(
        v.object({
          accountId: v.pipe(
            v.string(),
            v.description('The unique identifier for the Amazon Web Services account.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/search-resources',
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      v.partial(
        v.object({
          bucketCriteria: v.pipe(
            v.partial(
              v.object({
                excludes: v.intersect([
                  SearchResourcesCriteriaBlockSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The property- and tag-based conditions that determine which buckets to exclude from the results.',
                    ),
                  ),
                ]),
                includes: v.intersect([
                  SearchResourcesCriteriaBlockSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The property- and tag-based conditions that determine which buckets to include in the results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
            ),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of items to include in each page of the response. The default value is 50.',
            ),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              'The nextToken string that specifies which page of results to return in a paginated response.',
            ),
          ),
          sortCriteria: v.pipe(
            v.partial(
              v.object({
                attributeName: v.intersect([
                  SearchResourcesSortAttributeNameSchema,
                  v.pipe(v.any(), v.description('The property to sort the results by.')),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
