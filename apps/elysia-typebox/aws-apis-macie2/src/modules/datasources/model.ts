import { t, type UnwrapSchema } from 'elysia'
import {
  BucketCriteriaAdditionalPropertiesSchema,
  OrderBySchema,
  SearchResourcesCriteriaBlockSchema,
  SearchResourcesSortAttributeNameSchema,
  StringSchema,
} from '../../components/schemas'

export const DatasourcesModel = {
  DescribeBucketsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeBucketsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeBucketsBody: t.Object({
    criteria: t.Optional(
      t.Record(t.String(), BucketCriteriaAdditionalPropertiesSchema, {
        description:
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of items to include in each page of the response. The default value is 50.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      }),
    ),
    sortCriteria: t.Optional(
      t.Object(
        {
          attributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
        },
        {
          description:
            'Specifies criteria for sorting the results of a query for information about S3 buckets.',
        },
      ),
    ),
  }),
  GetBucketStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBucketStatisticsBody: t.Object({
    accountId: t.Optional(
      t.String({ description: 'The unique identifier for the Amazon Web Services account.' }),
    ),
  }),
  SearchResourcesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  SearchResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchResourcesBody: t.Object({
    bucketCriteria: t.Optional(
      t.Object(
        {
          excludes: t.Optional(t.Intersect([SearchResourcesCriteriaBlockSchema, t.Unknown()])),
          includes: t.Optional(t.Intersect([SearchResourcesCriteriaBlockSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
        },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of items to include in each page of the response. The default value is 50.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      }),
    ),
    sortCriteria: t.Optional(
      t.Object(
        {
          attributeName: t.Optional(
            t.Intersect([SearchResourcesSortAttributeNameSchema, t.Unknown()]),
          ),
          orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
        },
        {
          description:
            'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
        },
      ),
    ),
  }),
} as const

export type DatasourcesModel = {
  [k in keyof typeof DatasourcesModel]: UnwrapSchema<(typeof DatasourcesModel)[k]>
}
