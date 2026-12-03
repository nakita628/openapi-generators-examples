import { t, type UnwrapSchema } from 'elysia'
import {
  CriterionSchema,
  FindingStatisticsSortAttributeNameSchema,
  FindingTypeSchema,
  OrderBySchema,
  StringSchema,
} from '../../components/schemas'

export const FindingsModel = {
  CreateSampleFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSampleFindingsBody: t.Object({
    findingTypes: t.Optional(
      t.Array(FindingTypeSchema, {
        description:
          "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
      }),
    ),
  }),
  GetFindingStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetFindingStatisticsBody: t.Object({
    findingCriteria: t.Optional(
      t.Object(
        { criterion: t.Optional(t.Intersect([CriterionSchema, t.Unknown()])) },
        {
          description:
            'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
        },
      ),
    ),
    groupBy: t.UnionEnum(
      [
        'resourcesAffected.s3Bucket.name',
        'type',
        'classificationDetails.jobId',
        'severity.description',
      ],
      {
        description:
          '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
        default: undefined,
      },
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximum number of items to include in each page of the response.',
      }),
    ),
    sortCriteria: t.Optional(
      t.Object(
        {
          attributeName: t.Optional(
            t.Intersect([FindingStatisticsSortAttributeNameSchema, t.Unknown()]),
          ),
          orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
        },
        {
          description:
            'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
        },
      ),
    ),
  }),
  GetFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetFindingsBody: t.Object({
    findingIds: t.Array(StringSchema, {
      description:
        'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
    }),
    sortCriteria: t.Optional(
      t.Object(
        {
          attributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
        },
        { description: 'Specifies criteria for sorting the results of a request for findings.' },
      ),
    ),
  }),
  GetSensitiveDataOccurrencesParams: t.Object({ findingId: t.String() }),
  GetSensitiveDataOccurrencesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSensitiveDataOccurrencesAvailabilityParams: t.Object({ findingId: t.String() }),
  GetSensitiveDataOccurrencesAvailabilityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFindingsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFindingsBody: t.Object({
    findingCriteria: t.Optional(
      t.Object(
        { criterion: t.Optional(t.Intersect([CriterionSchema, t.Unknown()])) },
        {
          description:
            'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
        },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximum number of items to include in each page of the response.',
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
        { description: 'Specifies criteria for sorting the results of a request for findings.' },
      ),
    ),
  }),
} as const

export type FindingsModel = {
  [k in keyof typeof FindingsModel]: UnwrapSchema<(typeof FindingsModel)[k]>
}
