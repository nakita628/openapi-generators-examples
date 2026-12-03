import { t, type UnwrapSchema } from 'elysia'
import {
  DailyScheduleSchema,
  ListJobsSortAttributeNameSchema,
  MonthlyScheduleSchema,
  OrderBySchema,
  S3BucketCriteriaForJobSchema,
  ScopingSchema,
  WeeklyScheduleSchema,
  ListOfListJobsFilterTermSchema,
  ListOfS3BucketDefinitionForJobSchema,
  StringSchema,
} from '../../components/schemas'

export const JobsModel = {
  CreateClassificationJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateClassificationJobBody: t.Object({
    allowListIds: t.Optional(
      t.Array(StringSchema, {
        description:
          'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
      }),
    ),
    clientToken: t.String({
      description:
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
    }),
    customDataIdentifierIds: t.Optional(
      t.Array(StringSchema, {
        description:
          "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A custom description of the job. The description can contain as many as 200 characters.',
      }),
    ),
    initialRun: t.Optional(
      t.Boolean({
        description:
          "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
      }),
    ),
    jobType: t.UnionEnum(['ONE_TIME', 'SCHEDULED'], {
      description: 'The schedule for running a classification job. Valid values are:',
      default: undefined,
    }),
    managedDataIdentifierIds: t.Optional(
      t.Array(StringSchema, {
        description:
          '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
      }),
    ),
    managedDataIdentifierSelector: t.Optional(
      t.UnionEnum(['ALL', 'EXCLUDE', 'INCLUDE', 'NONE'], {
        description:
          'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
        default: undefined,
      }),
    ),
    name: t.String({
      description: 'A custom name for the job. The name can contain as many as 500 characters.',
    }),
    s3JobDefinition: t.Object(
      {
        bucketCriteria: t.Optional(t.Intersect([S3BucketCriteriaForJobSchema, t.Unknown()])),
        bucketDefinitions: t.Optional(
          t.Intersect([ListOfS3BucketDefinitionForJobSchema, t.Unknown()]),
        ),
        scoping: t.Optional(t.Intersect([ScopingSchema, t.Unknown()])),
      },
      {
        description:
          "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
      },
    ),
    samplingPercentage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
      }),
    ),
    scheduleFrequency: t.Optional(
      t.Object(
        {
          dailySchedule: t.Optional(t.Intersect([DailyScheduleSchema, t.Unknown()])),
          monthlySchedule: t.Optional(t.Intersect([MonthlyScheduleSchema, t.Unknown()])),
          weeklySchedule: t.Optional(t.Intersect([WeeklyScheduleSchema, t.Unknown()])),
        },
        { description: 'Specifies the recurrence pattern for running a classification job.' },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      }),
    ),
  }),
  DescribeClassificationJobParams: t.Object({ jobId: t.String() }),
  DescribeClassificationJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateClassificationJobParams: t.Object({ jobId: t.String() }),
  UpdateClassificationJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateClassificationJobBody: t.Object({
    jobStatus: t.UnionEnum(['RUNNING', 'PAUSED', 'CANCELLED', 'COMPLETE', 'IDLE', 'USER_PAUSED'], {
      description: 'The status of a classification job. Possible values are:',
      default: undefined,
    }),
  }),
  ListClassificationJobsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListClassificationJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListClassificationJobsBody: t.Object({
    filterCriteria: t.Optional(
      t.Object(
        {
          excludes: t.Optional(t.Intersect([ListOfListJobsFilterTermSchema, t.Unknown()])),
          includes: t.Optional(t.Intersect([ListOfListJobsFilterTermSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies criteria for filtering the results of a request for information about classification jobs.',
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
          attributeName: t.Optional(t.Intersect([ListJobsSortAttributeNameSchema, t.Unknown()])),
          orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
        },
        {
          description:
            'Specifies criteria for sorting the results of a request for information about classification jobs.',
        },
      ),
    ),
  }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
