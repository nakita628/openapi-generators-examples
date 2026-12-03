import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
        'criteria?': type({ '[string]': BucketCriteriaAdditionalPropertiesSchema }).describe(
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
        ),
        'maxResults?': type('number.integer').describe(
          'The maximum number of items to include in each page of the response. The default value is 50.',
        ),
        'nextToken?': type('string').describe(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
        'sortCriteria?': type({
          'attributeName?': type(StringSchema).and(
            type('unknown').describe(
              'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
            ),
          ),
          'orderBy?': type(OrderBySchema).and(
            type('unknown').describe(
              'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
            ),
          ),
        }).describe(
          'Specifies criteria for sorting the results of a query for information about S3 buckets.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/s3/statistics',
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
        'accountId?': type('string').describe(
          'The unique identifier for the Amazon Web Services account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/search-resources',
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
        'bucketCriteria?': type({
          'excludes?': type(SearchResourcesCriteriaBlockSchema).and(
            type('unknown').describe(
              'The property- and tag-based conditions that determine which buckets to exclude from the results.',
            ),
          ),
          'includes?': type(SearchResourcesCriteriaBlockSchema).and(
            type('unknown').describe(
              'The property- and tag-based conditions that determine which buckets to include in the results.',
            ),
          ),
        }).describe(
          'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
        ),
        'maxResults?': type('number.integer').describe(
          'The maximum number of items to include in each page of the response. The default value is 50.',
        ),
        'nextToken?': type('string').describe(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
        'sortCriteria?': type({
          'attributeName?': type(SearchResourcesSortAttributeNameSchema).and(
            type('unknown').describe('The property to sort the results by.'),
          ),
          'orderBy?': type(OrderBySchema).and(
            type('unknown').describe(
              'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
            ),
          ),
        }).describe(
          'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
