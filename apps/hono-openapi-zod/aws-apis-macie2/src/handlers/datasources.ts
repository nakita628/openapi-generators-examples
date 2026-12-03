import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ConflictExceptionSchema,
  StringSchema,
  DescribeBucketsResponseSchema,
  BucketCriteriaAdditionalPropertiesSchema,
  OrderBySchema,
  GetBucketStatisticsResponseSchema,
  SearchResourcesResponseSchema,
  SearchResourcesCriteriaBlockSchema,
  SearchResourcesSortAttributeNameSchema,
} from '../components'

export const datasourcesHandler = new Hono()
  .post(
    '/datasources/s3',
    describeRoute({
      operationId: 'DescribeBuckets',
      description:
        'Retrieves (queries) statistical data and other information about one or more S3 buckets that Amazon Macie monitors and analyzes for an account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeBucketsResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'GetBucketStatistics',
      description:
        'Retrieves (queries) aggregated statistical data about all the S3 buckets that Amazon Macie monitors and analyzes for an account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBucketStatisticsResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'SearchResources',
      description:
        'Retrieves (queries) statistical data and other information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SearchResourcesResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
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
    validator(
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
